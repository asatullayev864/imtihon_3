import Joi from 'joi';
import roles from '../const/index.js';



class SallerValidator {
    static phoneRegex = /^(\+?[1-9]\d{0,3})?[-.\s]?(\(?[1-9]\d{0,4}\)?)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{0,9}$/;

     create() {
        return Joi.object({
            fullName: Joi.string().min(2).required().messages({
                'string.base': "To'liq ism matn bo'lishi kerak",
                'string.min': "To'liq ism kamida 2 belgidan iborat bo'lishi kerak",
                'any.required': "To'liq ism kiritilishi shart"
            }),
            phoneNumber: Joi.string().pattern(SallerValidator.phoneRegex).required().messages({
                'string.pattern.base': "Telefon raqam noto'g'ri formatda",
                'any.required': "Telefon raqam kiritilishi shart"
            }),
            email: Joi.string().email().optional().messages({
                'string.email': "Email noto'g'ri formatda"
            }),
            password: Joi.string().min(6).required().messages({
                'string.min': "Parol kamida 6 belgidan iborat bo'lishi kerak",
                'any.required': "Parol kiritilishi shart"
            }),
            wallet: Joi.number().required().messages({
                'number.base': "Hamyon qiymati raqam bo'lishi kerak",
                'any.required': "Hamyon qiymati kiritilishi shart"
            }),
            device: Joi.string().valid('mobile', 'tablet', 'laptop', 'desktop').optional().messages({
                'any.only': "Device faqat 'mobile', 'tablet', 'laptop' yoki 'desktop' bo'lishi mumkin"
            }),
            role: Joi.string().valid(roles.SALLER, roles.ADMIN, roles.SUPERADMIN).optional().messages({
                'any.only': "Role noto‘g‘ri qiymatga ega"
            }),
        });
    }

    signin() {
        return Joi.object({
            email: Joi.string().email().required().messages({
                'any.required': "Email kiritilishi shart"
            }),
            password: Joi.string().required().messages({
                'any.required': "Parol kiritilishi shart"
            }),
        });
    }

    update() {
        return Joi.object({
            fullName: Joi.string().min(2).optional().messages({
                'string.base': "To'liq ism matn bo'lishi kerak",
                'string.min': "To'liq ism kamida 2 belgidan iborat bo'lishi kerak"
            }),
            phoneNumber: Joi.string().pattern(SallerValidator.phoneRegex).optional().messages({
                'string.pattern.base': "Telefon raqam noto'g'ri formatda"
            }),
            email: Joi.string().email().optional().messages({
                'string.email': "Email noto'g'ri formatda"
            }),
            wallet: Joi.number().optional().messages({
                'number.base': "Hamyon qiymati raqam bo'lishi kerak"
            }),
            device: Joi.string().valid('mobile', 'tablet', 'laptop', 'desktop').optional().messages({
                'any.only': "Device faqat 'mobile', 'tablet', 'laptop' yoki 'desktop' bo'lishi mumkin"
            }),
            isActive: Joi.boolean().optional(),
        });
    }

    password() {
        return Joi.object({
            oldPassword: Joi.string().min(6).required().messages({
                'any.required': "Eski parol kiritilishi shart"
            }),
            newPassword: Joi.string().min(6).required().messages({
                'any.required': "Yangi parol kiritilishi shart"
            }),
        });
    }

    forgetPassword() {
        return Joi.object({
            email: Joi.string().email().required().messages({
                'any.required': "Email kiritilishi shart"
            }),
        });
    }

    confirmOTP() {
        return Joi.object({
            email: Joi.string().email().optional().messages({
                'any.required': "Email kiritilishi shart"
            }),
            otp: Joi.string().length(6).required().messages({
                'any.required': "OTP kiritilishi shart"
            }),
        });
    }

    confirmPassword() {
        return Joi.object({
            email: Joi.string().email().optional(),
            newPassword: Joi.string().min(6).required().messages({
                'any.required': "Yangi parol kiritilishi shart"
            }),
        });
    }
}

export default new SallerValidator();