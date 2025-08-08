import Joi from 'joi';

class WalletValidation {
    create() {
        return Joi.object({
            cardNumber: Joi.number().integer().min(1000000000000000).max(9999999999999999).required().messages({
                "number.base": "Karta raqami raqam bo'lishi kerak",
                "number.min": "Karta raqami 16 xonali bo'lishi kerak",
                "number.max": "Karta raqami 16 xonali bo'lishi kerak",
                "any.required": "Karta raqami kiritilishi shart"
            }),

            cash: Joi.number().min(0).default(0).messages({
                "number.base": "Pul miqdori raqam bo'lishi kerak",
                "number.min": "Pul miqdori manfiy bo'lishi mumkin emas"
            }),

            clientId: Joi.string().required().messages({
                "string.pattern.base": "clientId noto'g'ri formatda",
                "any.required": "clientId kiritilishi shart"
            }),

            sallerId: Joi.string().required().messages({
                "string.pattern.base": "sallerId noto'g'ri formatda",
                "any.required": "sallerId kiritilishi shart"
            })
        });
    }

    update() {
        return Joi.object({
            cardNumber: Joi.number().integer().min(1000000000000000).max(9999999999999999).messages({
                'number.base': "Karta raqami raqam bo'lishi kerak",
                'number.min': "Karta raqami 16 xonali bo'lishi kerak",
                'number.max': "Karta raqami 16 xonali bo'lishi kerak"
            }),

            cash: Joi.number().min(0).messages({
                'number.base': "Pul miqdori raqam bo'lishi kerak",
                'number.min': "Pul miqdori manfiy bo'lishi mumkin emas"
            }),

            clientId: Joi.string().regex(/^[0-9a-fA-F]{24}$/).messages({
                'string.pattern.base': "clientId noto'g'ri formatda"
            }),

            sallerId: Joi.string().regex(/^[0-9a-fA-F]{24}$/).messages({
                'string.pattern.base': "sallerId noto'g'ri formatda"
            })
        }).min(1);
    }
}

export default new WalletValidation;