import { Router } from "express";
import controller from '../controller/client.controller.js';
import { AuthGuard } from "../guards/auth.guard.js";
import { RolesGuard } from "../guards/role.guard.js";
import roles from "../const/index.js";
import { validate } from "../middleware/validate.js";
import clientValidation from "../validation/clientValidation.js";
import { requestLimiter } from "../utils/request-limit.js";

const router = Router();

router
    .post('/', AuthGuard, RolesGuard(roles.SUPERADMIN), validate(() => clientValidation.create()), controller.createClient)
    .post('/signin', requestLimiter(60, 10), validate(() => clientValidation.signin()), controller.signin)
    .post('/token', controller.generateNewToken)
    .post('/signout', AuthGuard, controller.signOut)

    .get('/', AuthGuard, RolesGuard(roles.SUPERADMIN), controller.findAll)
    .get('/:id', AuthGuard, RolesGuard(roles.SUPERADMIN, 'ID'), controller.findById)

    .patch('/password/:id', AuthGuard, RolesGuard(roles.SUPERADMIN, 'ID'), validate(clientValidation.password), controller.updatePassword)
    .patch('/forget-password', validate(clientValidation.forgetPassword), controller.forgetPassword)
    .patch('/confirm-otp', validate(clientValidation.confirmOTP), controller.confirmOTP)
    .patch('/confirm-password', validate(clientValidation.confirmPassword), controller.confirmPassword)
    .patch('/:id', AuthGuard, RolesGuard('SUPERADMIN', 'ID'), validate(clientValidation.update), controller.updateClient)

    .delete('/:id', AuthGuard, RolesGuard(roles.SUPERADMIN), controller.delete)

export default router;
