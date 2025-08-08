import { AppError } from "../error/AppError.js";

export const validate = (schemaValid) => {
    return function (req, res, next) {
        try {
            console.log('Validating body:', req.body);
            const schema = schemaValid(); // ❗️shu yerda schemaValid function bo'lishi shart

            const { error } = schema.validate(req.body);

            if (error) {
                throw new AppError(error?.details[0]?.message ?? 'Error input validator', 422);
            }

            next();
        } catch (error) {
            console.log(error);
            next(error);
        }
    };
};
