import express from "express";
import ProductController from "../controllers/productControllers.js";
import validateProduct from "../middlewares/validationMiddleware.js";

const router = express.Router();

router.get('/',ProductController.getProducts);
router.get('/:id',ProductController.getProductById);

router.post('/createProduct',validateProduct,ProductController.createProduct)

export default router;
