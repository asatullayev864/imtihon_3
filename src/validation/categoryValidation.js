import Joi from 'joi';

class CategoryValidator {
    create() {
        return Joi.object({
            name: Joi.string().min(2).required().messages({
                'string.base': "Kategoriya nomi satr bo'lishi kerak",
                'string.min': "Kategoriya nomi kamida 2 ta belgidan iborat bo'lishi kerak",
                'any.required': "Kategoriya nomi kiritilishi shart"
            }),
            image: Joi.string().uri().optional().messages({
                'string.uri': "Rasm URL formati noto'g'ri"
            })
        });
    }

    update() {
        return Joi.object({
            name: Joi.string().min(2).optional().messages({
                'string.base': "Kategoriya nomi satr bo'lishi kerak",
                'string.min': "Kategoriya nomi kamida 2 ta belgidan iborat bo'lishi kerak"
            }),
            image: Joi.string().uri().optional().messages({
                'string.uri': "Rasm URL formati noto'g'ri"
            })
        });
    }
}

export default new CategoryValidator();