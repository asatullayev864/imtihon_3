import { AppError } from "../error/AppError.js";

export const RolesGuard = (...roles) => {
    return async function (req, res, next) {
        try {
            if (
                (req.user?.role && roles.includes(req.user.role)) ||
                (roles.includes('ID') && req.params?.id === req.user?.id)
            ) {
                return next();
            }
        } catch (error) {
            next(error);
        }
    }
}