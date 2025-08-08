import config from "../config/index.js";
import { AppError } from "../error/AppError.js";
import Admin from "../models/admin.model.js";
import { successRes } from "../utils/success-res.js";
import token from "../utils/Token.js";
import redis from '../utils/Redis.js';
import { generateOTP } from "../utils/generate-otp.js";
import { sendOTPtoMail } from "../utils/send-mail.js";
import crypto from "../utils/Crypto.js";
import { BaseController } from "./base.controller.js";

class AdminController extends BaseController {
    constructor() {
        super(Admin);
    }

    async createAdmin(req, res, next) {
        try {
            const { email, userName, password, role, device } = req.body;

            const existsName = await Admin.findOne({ userName });
            if (existsName) {
                throw new AppError('Username already exists', 409);
            }

            const hashedPassword = await crypto.encrypt(password);
            const admin = await Admin.create({
                email,
                userName,
                hashedPassword: hashedPassword,
                role,
                device
            });

            return successRes(res, admin, 201);
        } catch (error) {
            next(error);
        }
    }

    async signin(req, res, next) {
        try {
            const { userName, password } = req.body;
            const admin = await Admin.findOne({ userName });
            if (!admin) {
                throw new AppError('Username or password incorrect', 400);
            }

            const isMatchPassword = await crypto.decrypt(password, admin.hashedPassword ?? '');
            if (!isMatchPassword) {
                throw new AppError('Username or password incorrect', 400);
            }

            const payload = {
                id: admin._id,
                role: admin.role,
                isActive: admin.isActive
            };

            const accessToken = token.generateAccessToken(payload);
            const refreshToken = token.generateRefreshToken(payload);

            res.cookie('refreshTokenAdmin', refreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                maxAge: 30 * 24 * 60 * 60 * 1000
            });

            return successRes(res, {
                token: accessToken,
                admin
            });
        } catch (error) {
            next(error);
        }
    }

    async generateNewToken(req, res, next) {
        try {
            const refreshToken = req.cookies?.refreshTokenAdmin;
            if (!refreshToken) {
                throw new AppError('Refresh token not found', 401);
            }

            const verifiedToken = token.verifyToken(refreshToken, config.TOKEN.REFRESH_KEY);
            if (!verifiedToken) {
                throw new AppError('Refresh token expired or invalid', 401);
            }

            const admin = await Admin.findById(verifiedToken?.id);
            if (!admin) {
                throw new AppError('Forbidden user', 403);
            }

            const payload = {
                id: admin._id,
                role: admin.role,
                isActive: admin.isActive
            };

            const accessToken = token.generateAccessToken(payload);
            return successRes(res, {
                token: accessToken
            });
        } catch (error) {
            next(error);
        }
    }

    async signOut(req, res, next) {
        try {
            const refreshToken = req.cookies?.refreshTokenAdmin;
            if (!refreshToken) {
                throw new AppError('Refresh token not found', 401);
            }

            const verifiedToken = token.verifyToken(refreshToken, config.TOKEN.REFRESH_KEY);
            if (!verifiedToken) {
                throw new AppError('Refresh token expired or invalid', 401);
            }

            res.clearCookie('refreshTokenAdmin');

            return res.status(200).json({
                statusCode: 200,
                message: 'Successfully signed out'
            });
        } catch (error) {
            next(error);
        }
    }

    async updateAdmin(req, res, next) {
        try {
            const { id } = req.params.id;
            const admin = await BaseController.checkById(id);
            const { userName } = req.body;

            if (userName) {
                const exists = await Admin.findOne({ name });
                if (exists && exists.userName !== userName) {
                    throw new AppError('Username already exists', 409);
                }
            }
            let hashedPassword = admin.hashedPassword;
            if (password) {
                if (req.user?.role != admin.role) {
                    throw new AppError('Not eccess to change password for admin', 403);
                }
                hashedPassword = await crypto.encrypt(password);
            }
            const updateAdmin = await Admin.findByIdAndUpdate(id, {
                ...req.body, hashedPassword
            }, { new: true });
            return successRes(res, updateAdmin);
        } catch (error) {
            next(error);
        }
    }

    async updatePasswordForAdmin(req, res, next) {
        try {
            const { id } = req.params;
            const admin = await BaseController.checkById(Admin, id);
            const { oldPassword, newPassword } = req.body;
            const isMatchPassword = await crypto.decrypt(oldPassword, admin.hashedPassword);
            if (!isMatchPassword) {
                throw new AppError('Incorrect old password', 400);
            }
            const hashedPassword = await crypto.encrypt(newPassword);
            const updateAdmin = await Admin.findByIdAndUpdate(id, { hashedPassword }, { new: true });
            return successRes(res, updateAdmin);
        } catch (error) {
            next(error);
        }
    }

    async forgetPassword(req, res, next) {
        try {
            const { email } = req.body;
            const admin = await Admin.findOne({ email });
            console.log(admin);
            if (!admin) {
                throw new AppError('Email address id not found', 404);
            }
            const otp = generateOTP();
            sendOTPtoMail(email, otp);
            await redis.setData(email, otp);
            console.log('OTP:', otp);
            return successRes(res, {
                email: email,
                OTP: otp,
                expireOTP: '5 minutes'
            });
        } catch (error) {
            next(error);
        }
    }

    async confirmOTP(req, res, next) {
        try {
            const { email, otp } = req.body;
            const checkOTP = await redis.getData(email);
            console.log(checkOTP);
            if (!checkOTP) {
                throw new AppError('OTP expired or not found', 400);
            }

            if (checkOTP !== otp) {
                throw new AppError('OTP incorrect', 400);
            }

            await redis.deleteData(email);
            return successRes(res, {
                confirmPasswordURL: config.CONFIRM_PASSWORD_URL,
                requestMethod: 'PATCH',
                email
            });
        } catch (error) {
            next(error);
        }
    }

    async confirmPassword(req, res, next) {
        try {
            const { email, newPassword } = req.body;

            const admin = await Admin.findOne({ email });

            if (!email) {
                throw new AppError('Email address not found', 404);
            }

            const hashedPassword = await crypto.encrypt(newPassword);
            
            const updateAdmin = await Admin.findByIdAndUpdate(admin._id, { hashedPassword }, { new: true });
            
            return successRes(res, updateAdmin);
        } catch (error) {

        }
    }
}

export default new AdminController();