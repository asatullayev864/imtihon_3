import Joi from 'joi';
import mongoose from 'mongoose';

class DeliveryValidator {

    create() {
        return Joi.object({
            orderId: Joi.string().required().messages({
                    'any.required': "orderId kiritilishi shart"
                }),
            address: Joi.string().min(5).required().messages({
                'string.base': "Manzil satr bo'lishi kerak",
                'string.min': "Manzil kamida 5 ta belgidan iborat bo'lishi kerak",
                'any.required': "Manzil kiritilishi shart"
            })
        });
    }

    update() {
        return Joi.object({
            orderId: Joi.string().optional(),
            address: Joi.string().min(5).optional().messages({
                'string.base': "Manzil satr bo'lishi kerak",
                'string.min': "Manzil kamida 5 ta belgidan iborat bo'lishi kerak"
            })
        });
    }
}

export default new DeliveryValidator();