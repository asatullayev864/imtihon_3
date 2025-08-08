import Joi from 'joi';
import roles from '../const/index.js';

class AdminValidator {
    static passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=\[\]{};':"\\|,.<>\/?])[A-Za-z\d!@#$%^&*()_\-+=\[\]{};':"\\|,.<>\/?]{8,}$/;

    create() {
        return Joi.object({
            email: Joi.string().email().required().messages({
                'any.required': "Foydalanuvchi emaili kiritilishi shart"
            }),
            userName: Joi.string().min(2).required().messages({
                'string.base': "Foydalanuvchi nomi satr bo'lishi kerak",
                'string.min': "Foydalanuvchi nomi kamida 2 ta belgidan iborat bo'lishi kerak",
                'any.required': "Foydalanuvchi nomi kiritilishi shart"
            }),
            password: Joi.string().pattern(AdminValidator.passwordRegex).required().messages({
                'string.pattern.base': "Parol kamida 8 ta belgidan iborat bo'lib, unda kichik harf, katta harf, raqam va maxsus belgi bo'lishi kerak",
                'any.required': "Parol kiritilishi shart"
            }),
            role: Joi.string().valid(roles.SUPERADMIN, roles.ADMIN).optional().messages({
                'any.only': `Role faqat quyidagilardan biri bo'lishi mumkin: ${roles.SUPERADMIN}, ${roles.ADMIN}`
            }),
            device: Joi.string().valid('mobile', 'tablet', 'laptop', 'desktop').required().messages({
                'any.only': "Device faqat 'mobile', 'tablet', 'laptop' yoki 'desktop' bo'lishi mumkin",
                'any.required': "Device kiritilishi shart"
            })
        });
    }

    signin() {
        return Joi.object({
            userName: Joi.string().required().messages({
                'string.base': "Foydalanuvchi nomi satr bo'lishi kerak",
                'any.required': "Foydalanuvchi nomi kiritilishi shart"
            }),
            password: Joi.string().required().messages({
                'string.base': "Parol satr bo'lishi kerak",
                'any.required': "Parol kiritilishi shart"
            }),
        });
    }

    update() {
        return Joi.object({
            userName: Joi.string().optional().messages({
                'string.base': "Foydalanuvchi nomi satr bo'lishi kerak"
            }),
            password: Joi.string().pattern(AdminValidator.passwordRegex).optional().messages({
                'string.pattern.base': "Parol kamida 8 ta belgidan iborat bo'lib, unda kichik harf, katta harf, raqam va maxsus belgi bo‘lishi kerak"
            }),
            role: Joi.string().valid(roles.SUPERADMIN, roles.ADMIN).optional().messages({
                'any.only': `Role faqat quyidagilardan biri bo'lishi mumkin: ${roles.SUPERADMIN}, ${roles.ADMIN}`
            }),
            device: Joi.string().valid('mobile', 'tablet', 'laptop', 'desktop').optional().messages({
                'any.only': "Device faqat 'mobile', 'tablet', 'laptop' yoki 'desktop' bo'lishi mumkin"
            })
        });
    }

    password() {
        return Joi.object({
            oldPassword: Joi.string().pattern(AdminValidator.passwordRegex).required().messages({
                'string.pattern.base': "Eski parol formati noto'g'ri",
                'any.required': "Eski parol kiritilishi shart"
            }),
            newPassword: Joi.string().pattern(AdminValidator.passwordRegex).required().messages({
                'string.pattern.base': "Yangi parol formati noto'g'ri",
                'any.required': "Yangi parol kiritilishi shart"
            }),
        });
    }

    forgetPassword() {
        return Joi.object({
            email: Joi.string().email().required().messages({
                'any.required': "Foydalanuvchi emaili kiritilishi shart"
            })
        });
    }

    confirmOTP() {
        return Joi.object({
            email: Joi.string().email().optional(),
            otp: Joi.string().length(6).required().messages({
                'string.length': "OTP 6 belgidan iborat bo'lishi kerak",
                'any.required': "OTP kiritilishi shart"
            })
        });
    }

    confirmPassword() {
        return Joi.object({
            email: Joi.string().email().optional(),
            newPassword: Joi.string().pattern(AdminValidator.passwordRegex).required().messages({
                'string.pattern.base': "Yangi parol formati noto'g'ri",
                'any.required': "Yangi parol kiritilishi shart"
            })
        });
    }
}

export default new AdminValidator();