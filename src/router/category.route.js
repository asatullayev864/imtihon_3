import Router from 'express';
import controller from '../controller/category.controller.js';
import { AuthGuard } from '../guards/auth.guard.js';
import { validate } from '../middleware/validate.js';
import categoryValidation from '../validation/categoryValidation.js';
import { RolesGuard } from '../guards/role.guard.js';
import roles from '../const/index.js';

const router = Router();

router
    .post('/', AuthGuard, RolesGuard(roles.SUPERADMIN), validate(categoryValidation.create), controller.createCategory)
    .get('/', AuthGuard, RolesGuard(roles.SUPERADMIN), controller.findAll)
    .get('/:id', AuthGuard, RolesGuard('SUPERADMIN', 'ID'), controller.findById)
    .patch('/:id', AuthGuard, RolesGuard('SUPERADMIN', 'ID'), validate(categoryValidation.update), controller.update)

export default router;