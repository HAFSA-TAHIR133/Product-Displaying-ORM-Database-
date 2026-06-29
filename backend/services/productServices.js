import Product from '../models/product.js';


class ProductService{
    async getProducts(queryParams){
        const {page=1,limit=10,category,sort}=queryParams;
        // for pagination 
        const offset = (page-1)*limit;

        // where cluase - filtering
        const whereClause={};
        if(category){
            whereClause.category=category;
        }
        // order by cluase -sorting
        const orderClause=[];
        if(sort === "asc"){
            orderClause.push(['price','ASC']);
        }
        if(sort === "desc"){
            orderClause.push(['price','DESC']);
        }
        // query to select the product
        const products = await Product.findAll({
            where:whereClause,
            order:orderClause,
            limit:parseInt(limit),
            offset:parseInt(offset)
        })
            
        return products;
        
    }
    // get a single product
    async getProductById(id){
        const product = await Product.findByPk(id);
        return product;
    }

    // create product
    async createProduct(data){
       return await Product.create(data);
    }
}

export default new ProductService();