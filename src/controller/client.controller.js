import config from "../config/index.js";
import { AppError } from "../error/AppError.js";
import Client from "../models/client.model.js";
import { successRes } from "../utils/success-res.js";
import token from "../utils/Token.js";
import redis from '../utils/Redis.js';
import { generateOTP } from "../utils/generate-otp.js";
import { sendOTPtoMail } from "../utils/send-mail.js";
import crypto from "../utils/Crypto.js";
import { BaseController } from "./base.controller.js";

class ClientController extends BaseController {
    constructor() {
        super(Client);
    }

    async createClient(req, res, next) {
        try {
            const { fullName, phoneNumber, password, email, role, device, isActive } = req.body;
            const existsPhone = await Client.findOne({ phoneNumber });

            if (existsPhone) {
                throw new AppError('Phone number already registered', 409);
            }
            if (email) {
                const existsEmail = await Client.findOne({ email });
                if (existsEmail) {
                    throw new AppError('Email already registered', 409);
                }
            }

            const hashedPassword = await crypto.encrypt(password);
            const client = await Client.create({
                fullName,
                phoneNumber,
                hashedPassword,
                email,
                role,
                device,
                isActive
            });
            return successRes(res, client, 201);
        } catch (error) {
            next(error);
        }
    }

    async signin(req, res, next) {
        try {
            const { email, password } = req.body;
            const client = await Client.findOne({ email });


            if (!client) {
                throw new AppError('Email or password incorrect', 400);
            }

            const isMatchPassword = await crypto.decrypt(password, client.hashedPassword ?? '');
            if (!isMatchPassword) {
                throw new AppError('Email or password incorrect', 400);
            }

            const payload = {
                id: client._id,
                role: client.role,
                isActive: client.isActive
            };
            const accessToken = token.generateAccessToken(payload);
            const refreshToken = token.generateRefreshToken(payload);

            res.cookie('refreshTokenClient', refreshToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                maxAge: 30 * 24 * 60 * 60 * 1000
            });
            return successRes(res, {
                token: accessToken,
                client
            });
        } catch (error) {
            next(error);
        }
    }

    async generateNewToken(req, res, next) {
        try {
            const refreshToken = req.cookies?.refreshTokenClient;
            if (!refreshToken) {
                throw new AppError('Refresh token not found', 401);
            }
            const verifiedToken = token.verifyToken(refreshToken, config.TOKEN.REFRESH_KEY);
            if (!verifiedToken) {
                throw new AppError('Refresh token expired or invalid', 401);
            }

            const client = await Client.findById(verifiedToken?.id);
            if (!client) {
                throw new AppError('Forbidden user', 403);
            }

            const payload = {
                id: client._id,
                role: client.role,
                isActive: client.isActive
            };

            const accessToken = token.generateAccessToken(payload);
            return successRes(res, { token: accessToken });
        } catch (error) {
            next(error);
        }
    }

    async signOut(req, res, next) {
        try {
            const refreshToken = req.cookies?.refreshTokenClient;
            if (!refreshToken) {
                throw new AppError('Refresh token not found', 401);
            }

            const verifiedToken = token.verifyToken(refreshToken, config.TOKEN.REFRESH_KEY);
            if (!verifiedToken) {
                throw new AppError('Refresh token expired or invalid', 401);
            }
            res.clearCookie('refreshTokenClient');

            return res.status(200).json({
                statusCode: 200,
                message: 'Successfully signed out'
            });
        } catch (error) {
            next(error);
        }
    }

    async updateClient(req, res, next) {
        try {
            const { id } = req.params;
            const client = await BaseController.checkById(Client, id);
            const { phoneNumber, email, password } = req.body;

            if (phoneNumber) {
                const existsPhone = await Client.findOne({ phoneNumber });
                if (existsPhone && existsPhone._id.toString() !== id) {
                    throw new AppError('Phone number already registered', 409);
                }
            }
            if (email) {
                const existsEmail = await Client.findOne({ email });
                if (existsEmail && existsEmail._id.toString() !== id) {
                    throw new AppError('Email already registered', 409);
                }
            }
            let hashedPassword = client.hashedPassword;
            if (password) {
                hashedPassword = await crypto.encrypt(password);
            }

            const updatedClient = await Client.findByIdAndUpdate(id, {
                ...req.body,
                hashedPassword
            }, { new: true });

            return successRes(res, updatedClient);
        } catch (error) {
            next(error);
        }
    }

    async updatePassword(req, res, next) {
        try {
            const { id } = req.params;
            const client = await BaseController.checkById(Client, id);
            const { oldPassword, newPassword } = req.body;

            const isMatchPassword = await crypto.decrypt(oldPassword, client.hashedPassword);
            if (!isMatchPassword) {
                throw new AppError('Incorrect old password', 400);
            }

            const hashedPassword = await crypto.encrypt(newPassword);
            const updatedClient = await Client.findByIdAndUpdate(id, { hashedPassword }, { new: true });

            return successRes(res, updatedClient);
        } catch (error) {
            next(error);
        }
    }

    async forgetPassword(req, res, next) {
        try {
            const { email } = req.body;
            const client = await Client.findOne({ email });
            if (!client) {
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
            const client = await Client.findOne({ email });

            if (!client) {
                throw new AppError('Email address not found', 404);
            }

            const hashedPassword = await crypto.encrypt(newPassword);
            const updatedClient = await Client.findByIdAndUpdate(client._id, { hashedPassword }, { new: true });

            return successRes(res, updatedClient);
        } catch (error) {
            next(error);
        }
    }
}

export default new ClientController();