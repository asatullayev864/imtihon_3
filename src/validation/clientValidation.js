import Joi from 'joi';
import roles from '../const/index.js';

class ClientValidator {
    static passwordRegex =
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_\-+=\[\]{};':"\\|,.<>\/?])[A-Za-z\d!@#$%^&*()_\-+=\[\]{};':"\\|,.<>\/?]{8,}$/;

    create() {
        return Joi.object({
            fullName: Joi.string().trim().min(3).max(100).required().messages({
                'string.base': "Foydalanuvchi ismi satr bo'lishi kerak",
                'string.empty': "Foydalanuvchi ismi bo'sh bo'lishi mumkin emas",
                'string.min': "Foydalanuvchi ismi kamida 3 belgidan iborat bo'lishi kerak",
                'string.max': "Foydalanuvchi ismi 100 belgidan oshmasligi kerak",
                'any.required': "Foydalanuvchi ismi kiritilishi shart"
            }),
            phoneNumber: Joi.number().integer().min(1000000000).max(999999999999).required().messages({
                'number.base': "Telefon raqami faqat raqam bo'lishi kerak",
                'any.required': "Telefon raqami kiritilishi shart"
            }),
            password: Joi.string().pattern(ClientValidator.passwordRegex).required().messages({
                'string.pattern.base': "Parol kamida 8 belgidan iborat bo'lib, kichik harf, katta harf, raqam va maxsus belgi bo'lishi kerak",
                'any.required': "Parol kiritilishi shart"
            }),
            email: Joi.string().email().required().messages({
                'string.email': "Email noto'g'ri formatda",
                'any.required': "Email kiritilishi shart"
            }),
            isActive: Joi.boolean().default(true).messages({
                'boolean.base': "isActive qiymati faqat true yoki false bo'lishi kerak"
            }),
            role: Joi.string().valid(roles.CLIENT).optional().messages({
                'any.only': `Role faqat "${roles.CLIENT}" bo'lishi mumkin`
            }),
            device: Joi.string().valid('mobile', 'tablet', 'laptop', 'desktop').required().messages({
                'any.only': "Device faqat 'mobile', 'tablet', 'laptop' yoki 'desktop' bo'lishi mumkin",
                'any.required': "Device kiritilishi shart"
            })
        });
    }

    signin() {
        return Joi.object({
            email: Joi.string().email().required().messages({
                'number.base': "Email faqat string bo'lishi kerak",
                'any.required': "Email kiritilishi shart"
            }),
            password: Joi.string().required().messages({
                'string.base': "Parol satr bo'lishi kerak",
                'any.required': "Parol kiritilishi shart"
            })
        });
    }

    update() {
        return Joi.object({
            fullName: Joi.string().trim().min(3).max(100).optional().messages({
                'string.base': "Foydalanuvchi ismi satr bo'lishi kerak",
                'string.min': "Foydalanuvchi ismi kamida 3 belgidan iborat bo'lishi kerak",
                'string.max': "Foydalanuvchi ismi 100 belgidan oshmasligi kerak"
            }),
            phoneNumber: Joi.number().integer().min(1000000000).max(999999999999).optional().messages({
                'number.base': "Telefon raqami faqat raqam bo'lishi kerak"
            }),
            password: Joi.string().pattern(ClientValidator.passwordRegex).optional().messages({
                'string.pattern.base': "Parol kamida 8 belgidan iborat bo'lib, kichik harf, katta harf, raqam va maxsus belgi bo'lishi kerak"
            }),
            email: Joi.string().email().optional().messages({
                'string.email': "Email noto'g'ri formatda"
            }),
            isActive: Joi.boolean().optional().messages({
                'boolean.base': "isActive qiymati faqat true yoki false bo'lishi kerak"
            }),
            role: Joi.string().valid(roles.CLIENT).optional().messages({
                'any.only': `Role faqat "${roles.CLIENT}" bo'lishi mumkin`
            }),
            device: Joi.string().valid('mobile', 'tablet', 'laptop', 'desktop').optional().messages({
                'any.only': "Device faqat 'mobile', 'tablet', 'laptop' yoki 'desktop' bo'lishi mumkin"
            })
        });
    }

    password() {
        return Joi.object({
            oldPassword: Joi.string().pattern(ClientValidator.passwordRegex).required().messages({
                'string.pattern.base': "Eski parol formati noto'g'ri",
                'any.required': "Eski parol kiritilishi shart"
            }),
            newPassword: Joi.string().pattern(ClientValidator.passwordRegex).required().messages({
                'string.pattern.base': "Yangi parol formati noto'g'ri",
                'any.required': "Yangi parol kiritilishi shart"
            })
        });
    }

    forgetPassword() {
        return Joi.object({
            email: Joi.string().email().required().messages({
                'string.email': "Email noto'g'ri formatda",
                'any.required': "Email kiritilishi shart"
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
            newPassword: Joi.string().pattern(ClientValidator.passwordRegex).required().messages({
                'string.pattern.base': "Yangi parol formati noto'g'ri",
                'any.required': "Yangi parol kiritilishi shart"
            })
        });
    }
}

export default new ClientValidator();