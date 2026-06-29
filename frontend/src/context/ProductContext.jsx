import { createContext,useContext,useState } from "react";

import {fetchProductAPIs} from '../services/ProductServices.jsx';

export const ProductContext=createContext(null);

export const ProductProvider = ({children})=>{
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);

    const [page, setPage] = useState(1);
    const [sort, setSort] = useState("");
    const [category, setCategory] = useState("");

    const fetchProducts = async () => {
        setLoading(true);
        const data = await fetchProductAPIs({page,limit: 10,sort,category});

        setProducts(data);
        setLoading(false);
    };

    return (
        <ProductContext.Provider value={{products,loading,page,setPage,sort,
            setSort,category,setCategory,fetchProducts
        }}>
            {children}
        </ProductContext.Provider>
    );
    
};

export const useProduct=()=> {
    return useContext(ProductContext)};
