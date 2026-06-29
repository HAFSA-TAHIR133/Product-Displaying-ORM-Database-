import { useEffect } from "react";
import { useProduct } from "../context/ProductContext.jsx";

function ProductsPage() {

    const {products,fetchProducts,setSort,setCategory,setPage,page,sort,category}=useProduct();

    useEffect(() => {
        fetchProducts();
    }, []);

    useEffect(() => {
        fetchProducts();
    },[page,sort,category]);


    return (
        <div>

            <h1>Products</h1>

            <select onChange={(e) => setCategory(e.target.value)} id="select-category">
                <option value="">All</option>
                <option value="electronics">Electronics</option>
                <option value="clothing">Clothing</option>
                <option value="books">Books</option>
            </select>

            <select onChange={(e) => setSort(e.target.value)} id="select-sort-type">
                <option value="">Sort</option>
                <option value="asc">Ascending</option>
                <option value="desc">Descending</option>
            </select>
            {/* PRODUCTS LIST */}
            <div className="product-items">
                {products.map((p) => (
                    <div key={p.id}>
                        <h3>{p.name}</h3>
                        <p>{p.price}</p>
                        <img src={p.imageUrl} alt="image" style={{width:"100px"}}/>
                    </div>
                ))}
            </div>

        </div>
    );
}
export default ProductsPage;