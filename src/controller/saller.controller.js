import config from "../config/index.js";
import { AppError } from "../error/AppError.js";
import Saller from "../models/saller.model.js";
import { successRes } from "../utils/success-res.js";
import token from "../utils/Token.js";
import redis from '../utils/Redis.js';
import { generateOTP } from "../utils/generate-otp.js";
import { sendOTPtoMail } from "../utils/send-mail.js";
import crypto from "../utils/Crypto.js";
import { BaseController } from "./base.controller.js";

class SallerController extends BaseController {
    constructor() {
        super(Saller);
    }

    async createSaller(req, res, next) {
        try {
            const { fullName, phoneNumber, password, email, role, device, wallet } = req.body;

            const existsPhone = await Saller.findOne({ phoneNumber });
            if (existsPhone) {
                throw new AppError('Phone number already registered', 409);
            }

            if (email) {
                const existsEmail = await Saller.findOne({ email });
                if (existsEmail) {
                    throw new AppError('Email already registered', 409);
                }
            }

            const hashedPassword = await crypto.encrypt(password);

            const saller = await Saller.create({
                fullName,
                phoneNumber,
                hashedPassword,
                email,
                role,
                device,
                wallet
            });

            return successRes(res, saller, 201);
        } catch (error) {
            next(error);
        }
    }

    async signin(req, res, next) {
        try {
            const { email, password } = req.body;

            const saller = await Saller.findOne({ email });
            if (!saller) {
                throw new AppError('Email or password incorrect', 400);
            }

            const isMatchPassword = await crypto.decrypt(password, saller.hashedPassword ?? '');
            if (!isMatchPassword) {
                throw new AppError('Phone number or password incorrect', 400);
            }

            const payload = {
                id: saller._id,
                role: saller.role,
                isActive: saller.isActive
            };

            const accessToken = token.generateAccessToken(payload);
            const refreshToken = token.generateRefreshToken(payload);

            res.cookie('refreshTokenSaller', refreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                maxAge: 30 * 24 * 60 * 60 * 1000
            });

            return successRes(res, {
                token: accessToken,
                saller
            });
        } catch (error) {
            next(error);
        }
    }

    async generateNewToken(req, res, next) {
        try {
            const refreshToken = req.cookies?.refreshTokenSaller;
            if (!refreshToken) {
                throw new AppError('Refresh token not found', 401);
            }

            const verifiedToken = token.verifyToken(refreshToken, config.TOKEN.REFRESH_KEY);
            if (!verifiedToken) {
                throw new AppError('Refresh token expired or invalid', 401);
            }

            const saller = await Saller.findById(verifiedToken?.id);
            if (!saller) {
                throw new AppError('Forbidden user', 403);
            }

            const payload = {
                id: saller._id,
                role: saller.role,
                isActive: saller.isActive
            };

            const accessToken = token.generateAccessToken(payload);
            return successRes(res, { token: accessToken });
        } catch (error) {
            next(error);
        }
    }

    async signOut(req, res, next) {
        try {
            const refreshToken = req.cookies?.refreshTokenSaller;
            if (!refreshToken) {
                throw new AppError('Refresh token not found', 401);
            }

            const verifiedToken = token.verifyToken(refreshToken, config.TOKEN.REFRESH_KEY);
            if (!verifiedToken) {
                throw new AppError('Refresh token expired or invalid', 401);
            }

            res.clearCookie('refreshTokenSaller');

            return res.status(200).json({
                statusCode: 200,
                message: 'Successfully signed out'
            });
        } catch (error) {
            next(error);
        }
    }

    async updateSaller(req, res, next) {
        try {
            const { id } = req.params;
            const saller = await BaseController.checkById(Saller, id);
            const { phoneNumber, email, password } = req.body;

            if (phoneNumber) {
                const existsPhone = await Saller.findOne({ phoneNumber });
                if (existsPhone && existsPhone._id.toString() !== id) {
                    throw new AppError('Phone number already registered', 409);
                }
            }

            if (email) {
                const existsEmail = await Saller.findOne({ email });
                if (existsEmail && existsEmail._id.toString() !== id) {
                    throw new AppError('Email already registered', 409);
                }
            }

            let hashedPassword = saller.hashedPassword;
            if (password) {
                hashedPassword = await crypto.encrypt(password);
            }

            const updatedSaller = await Saller.findByIdAndUpdate(id, {
                ...req.body,
                hashedPassword
            }, { new: true });

            return successRes(res, updatedSaller);
        } catch (error) {
            next(error);
        }
    }

    async updatePassword(req, res, next) {
        try {
            const { id } = req.params;
            const saller = await BaseController.checkById(Saller, id);
            const { oldPassword, newPassword } = req.body;

            const isMatchPassword = await crypto.decrypt(oldPassword, saller.hashedPassword);
            if (!isMatchPassword) {
                throw new AppError('Incorrect old password', 400);
            }

            const hashedPassword = await crypto.encrypt(newPassword);
            const updatedSaller = await Saller.findByIdAndUpdate(id, { hashedPassword }, { new: true });

            return successRes(res, updatedSaller);
        } catch (error) {
            next(error);
        }
    }

    async forgetPassword(req, res, next) {
        try {
            const { email } = req.body;
            const saller = await Saller.findOne({ email });
            if (!saller) {
                throw new AppError('Email address not found', 404);
            }

            const otp = generateOTP();
            sendOTPtoMail(email, otp);
            await redis.setData(email, otp);

            return successRes(res, {
                email,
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
            const saller = await Saller.findOne({ email });

            if (!saller) {
                throw new AppError('Email address not found', 404);
            }

            const hashedPassword = await crypto.encrypt(newPassword);
            const updatedSaller = await Saller.findByIdAndUpdate(saller._id, { hashedPassword }, { new: true });

            return successRes(res, updatedSaller);
        } catch (error) {
            next(error);
        }
    }
}

export default new SallerController();