import { Router } from "express";
import adminRouter from './admin.route.js';
import sallerRouter from './saller.route.js';
import clientRouter from './client.route.js';
import categoryRouter from './category.route.js';
import productRouter from './product.route.js';

const router = Router();

router
    .use('/admin', adminRouter)
    .use('/saller', sallerRouter)
    .use('/client', clientRouter)
    .use('/category', categoryRouter)
    .use('/product', productRouter)

export default router;