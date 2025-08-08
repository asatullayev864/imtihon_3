import Joi from 'joi';
import adminValidation from './adminValidation';

class OrderValidator{

    static phoneRegex = /^(\+?[1-9]\d{0,3})?[-.\s]?(\(?[1-9]\d{0,4}\)?)?[-.\s]?\d{1,4}[-.\s]?\d{1,4}[-.\s]?\d{0,9}$/;

    create() {
        return Joi.object({
            first_name: Joi.string().min(2).max(50).required(),
            last_name: Joi.string().min(2).max(50).required(),
            age: Joi.number().integer().min(16).max(100).required(),
            group_id: Joi.number().integer().required(),
            email: Joi.string().email().required(),
            phone: Joi.string().pattern(OrderValidator.phoneRegex).required() // +998901234567 format
        });
    }

    update() {
        return Joi.object({
            first_name: Joi.string().min(2).max(50),
            last_name: Joi.string().min(2).max(50),
            age: Joi.number().integer().min(16).max(100),
            group_id: Joi.number().integer(),
            email: Joi.string().email(),
            phone: Joi.string().pattern(OrderValidator.phoneRegex)
        }).min(1);
    }
}

export default new OrderValidator();