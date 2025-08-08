import Router from 'express';
import controller from '../controller/product.controller.js';
import { AuthGuard } from '../guards/auth.guard.js';
import { validate } from '../middleware/validate.js';
import { RolesGuard } from '../guards/role.guard.js';
import roles from '../const/index.js';
import productValidation from '../validation/productValidation.js';

const router = Router();

router
    .post('/', AuthGuard, RolesGuard(roles.SUPERADMIN), validate(productValidation.create), controller.create)
    .get('/', AuthGuard, RolesGuard(roles.SUPERADMIN), controller.getAllProducts)
    .get('/:id', AuthGuard, RolesGuard('SUPERADMIN', 'ID'), controller.getProductById)
    .patch('/:id', AuthGuard, RolesGuard('SUPERADMIN', 'ID'), validate(productValidation.update), controller.update)

export default router;