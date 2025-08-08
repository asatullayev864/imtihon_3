import Joi from 'joi';
import mongoose from 'mongoose';

class ProductValidator {
    static objectIdValidator = (value, helpers) => {
        if (!mongoose.Types.ObjectId.isValid(value)) {
            return helpers.error('any.invalid');
        }
        return value;
    };

    create() {
        return Joi.object({
            name: Joi.string().min(2).required().messages({
                'string.base': "Mahsulot nomi satr bo'lishi kerak",
                'string.min': "Mahsulot nomi kamida 2 ta belgidan iborat bo'lishi kerak",
                'any.required': "Mahsulot nomi kiritilishi shart"
            }),
            price: Joi.number().min(0).required().messages({
                'number.base': "Narx raqam bo'lishi kerak",
                'number.min': "Narx manfiy bo'lishi mumkin emas",
                'any.required': "Narx kiritilishi shart"
            }),
            quantity: Joi.number().min(0).required().messages({
                'number.base': "Miqdor raqam bo'lishi kerak",
                'number.min': "Miqdor manfiy bo'lishi mumkin emas",
                'any.required': "Miqdor kiritilishi shart"
            }),
            categoryId: Joi.string().required().messages({
                'any.required': "categoryId kiritilishi shart"
            }),
            clientId: Joi.string().required().messages({
                'any.required': "clientId kiritilishi shart"
            }),
            images: Joi.array().items(Joi.string().uri().messages({
                'string.uri': "Rasm URL formati noto'g'ri"
            })).optional()
        });
    }

    update() {
        return Joi.object({
            name: Joi.string().min(2).optional().messages({
                'string.base': "Mahsulot nomi satr bo'lishi kerak",
                'string.min': "Mahsulot nomi kamida 2 ta belgidan iborat bo'lishi kerak"
            }),
            price: Joi.number().min(0).optional().messages({
                'number.base': "Narx raqam bo'lishi kerak",
                'number.min': "Narx manfiy bo'lishi mumkin emas"
            }),
            quantity: Joi.number().min(0).optional().messages({
                'number.base': "Miqdor raqam bo'lishi kerak",
                'number.min': "Miqdor manfiy bo'lishi mumkin emas"
            }),
            categoryId: Joi.string().custom(ProductValidator.objectIdValidator, 'ObjectId validation').optional().messages({
                'any.invalid': "categoryId noto'g'ri"
            }),
            clientId: Joi.string().custom(ProductValidator.objectIdValidator, 'ObjectId validation').optional().messages({
                'any.invalid': "clientId noto'g'ri"
            }),
            images: Joi.array().items(Joi.string().uri().messages({
                'string.uri': "Rasm URL formati noto'g'ri"
            })).optional()
        });
    }
}

export default new ProductValidator();