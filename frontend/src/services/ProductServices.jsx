
const BASE_URL="http://localhost:3000/api/v1/products";

export const fetchProductAPIs = async (params)=>{
    const query = new URLSearchParams(params).toString();

    const result = await fetch(`${BASE_URL}?${query}`);
    return await result.json();
};
