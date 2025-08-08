import { Router } from "express";
import controller from '../controller/admin.controller.js';
import { AuthGuard } from "../guards/auth.guard.js";
import { RolesGuard } from "../guards/role.guard.js";
import roles from "../const/index.js";
import { validate } from "../middleware/validate.js";
import adminValidation from "../validation/adminValidation.js";
import { requestLimiter } from "../utils/request-limit.js";

const router = Router();

router
    .post('/', AuthGuard, RolesGuard(roles.SUPERADMIN), validate(adminValidation.create), controller.createAdmin)
    .post('/signin', requestLimiter(60, 10), validate(adminValidation.signin), controller.signin)
    .post('/token', controller.generateNewToken)
    .post('/signout', AuthGuard, controller.signOut)

    .get('/', AuthGuard, RolesGuard(roles.SUPERADMIN), controller.findAll)
    .get('/:id', AuthGuard, RolesGuard('SUPERADMIN', 'ID'), controller.findById)

    .patch('/password/:id', AuthGuard, RolesGuard(roles.SUPERADMIN, 'ID'), validate(adminValidation.password), controller.updatePasswordForAdmin)
    .patch('/forget-password', validate(adminValidation.forgetPassword), controller.forgetPassword)
    .patch('/confirm-otp', validate(adminValidation.confirmOTP), controller.confirmOTP)
    .patch('/confirm-password', validate(adminValidation.confirmPassword), controller.confirmPassword)
    .patch('/:id', AuthGuard, RolesGuard('SUPERADMIN', 'ID'), validate(adminValidation.update), controller.update)

    .delete('/:id', AuthGuard, RolesGuard('SUPERADMIN'), controller.delete)

export default router;