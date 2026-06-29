import ProductService from '../services/productServices.js';

class ProductController{
    async getProducts(req,res,next){
        try{
            const products=await ProductService.getProducts(req.query);
            res.status(200).json(products);

        }
        catch(error){
            next(error);
        }
    }

    async getProductById(req,res,next){
        try{
            const product=await ProductService.getProductById(req.params.id);
            res.status(200).json(product);

        }
        catch(error){
            next(error);
        }
    }

    async createProduct(req,res,next){
        try{
            const newProduct = await ProductService.createProduct(req.body);
            res.status(201).json(newProduct); 
    }   
    catch (error) {
            next(error);
    }
    }
};
export default new ProductController();