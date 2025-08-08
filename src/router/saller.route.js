import { Router } from "express";
import controller from '../controller/saller.controller.js';
import { AuthGuard } from "../guards/auth.guard.js";
import { RolesGuard } from "../guards/role.guard.js";
import roles from "../const/index.js";
import { validate } from "../middleware/validate.js";
import sallerValidation from "../validation/sallerValidation.js";
import { requestLimiter } from "../utils/request-limit.js";

const router = Router();

router
    .post('/', AuthGuard, RolesGuard(roles.SUPERADMIN), validate(() => sallerValidation.create()), controller.createSaller)
    .post('/signin', requestLimiter(60, 10), validate(() => sallerValidation.signin()), controller.signin)
    .post('/token', controller.generateNewToken)
    .post('/signout', AuthGuard, controller.signOut)

    .get('/', AuthGuard, RolesGuard(roles.SUPERADMIN), controller.findAll)
    .get('/:id', AuthGuard, RolesGuard(roles.SUPERADMIN, 'ID'), controller.findById)
    .patch('/password/:id', AuthGuard, RolesGuard(roles.SUPERADMIN, 'ID'), validate(() => sallerValidation.password), controller.updatePassword)

    .patch('/password/:id', AuthGuard, RolesGuard(roles.SUPERADMIN, 'ID'), validate(sallerValidation.password), controller.updatePassword)
    .patch('/forget-password', validate(sallerValidation.forgetPassword), controller.forgetPassword)
    .patch('/confirm-otp', validate(sallerValidation.confirmOTP), controller.confirmOTP)
    .patch('/confirm-password', validate(sallerValidation.confirmPassword), controller.confirmPassword)
    .patch('/:id', AuthGuard, RolesGuard('SUPERADMIN', 'ID'), validate(sallerValidation.update), controller.update)

    .delete('/:id', AuthGuard, RolesGuard(roles.SUPERADMIN), controller.delete)

export default router;
