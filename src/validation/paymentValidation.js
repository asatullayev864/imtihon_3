import Joi from 'joi';

class PaymentValidation {
    create() {
        return Joi.object({
            orderId: Joi.string().required().messages({
                    "string.pattern.base": "orderId yaroqli ObjectId bo'lishi kerak",
                    "any.required": "orderId majburiy"
                }),
            status: Joi.string().valid('expected', 'completed', 'failed', 'cancelled').default('expected').messages({
                    "any.only": "status faqat expected, completed, failed yoki cancelled bo'lishi kerak"
                })
        });
    }

    update() {
        return Joi.object({
            orderId: Joi.string().messages({
                    "string.pattern.base": "orderId yaroqli ObjectId bo'lishi kerak"
                }),
            status: Joi.string().valid('expected', 'completed', 'failed', 'cancelled').messages({
                    "any.only": "status faqat expected, completed, failed yoki cancelled bo'lishi kerak"
                })
        }).min(1)
            .messages({
                'object.min': 'Kamida bitta maydon yuborishingiz kerak'
            });
    }
}

export default new PaymentValidation();