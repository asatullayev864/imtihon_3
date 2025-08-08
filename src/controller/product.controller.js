import { AppError } from "../error/AppError.js";
import Product from "../models/product.model.js";
import { successRes } from "../utils/success-res.js";
import { BaseController } from "./base.controller.js";

class ProductController extends BaseController {
    constructor() {
        super(Product);
    }

    async createProduct(req, res, next) {
        try {
            const { name, price, quantity, categoryId, clientId } = req.body;
            let images = [];

            if (req.files && req.files.length > 0) {
                images = req.files.map(file => file.filename);
            } else if (req.body.images) {
                if (Array.isArray(req.body.images)) {
                    images = req.body.images;
                } else if (typeof req.body.images === 'string') {
                    try {
                        images = JSON.parse(req.body.images);
                    } catch {
                        images = [req.body.images];
                    }
                }
            }

            const existsProduct = await Product.findOne({ name });
            if (existsProduct) {
                throw new AppError('Product already exists', 409);
            }

            const product = await Product.create({
                name,
                price,
                quantity,
                categoryId,
                clientId,
                images
            });

            return successRes(res, product, 201);
        } catch (error) {
            next(error);
        }
    }

    async getAllProducts(req, res, next) {
        try {
            const products = await Product.find()
                .populate('categoryId', 'name image')
                .populate('clientId', 'name email');

            return successRes(res, products);
        } catch (error) {
            next(error);
        }
    }

    async getProductById(req, res, next) {
        try {
            const { id } = req.params;
            const product = await Product.findById(id)
                .populate('categoryId', 'name image')
                .populate('clientId', 'name email');

            if (!product) {
                throw new AppError('Product not found', 404);
            }

            return successRes(res, product);
        } catch (error) {
            next(error);
        }
    }
}

export default new ProductController();