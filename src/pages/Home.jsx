import { useEffect, useState } from "react"
import Product from "../components/Product"
const Home=()=>{
    const API_URL="https://fakestoreapi.com/products"
    const [loading,setLoading]=useState(false)
    const [products,setProducts]=useState([])
    
    async function fetchProductData(){
        setLoading(true)
        try{
            let response=await fetch(`${API_URL}`)
            let data= await response.json();

            setProducts(data)
        }
        catch(error){
            console.log(error);
            console.log("Data fetch karne me error aa gaya")

        }
        setLoading(false);
    }
    useEffect(()=>{
        fetchProductData();
    },[])

   
    return (
    <div>
        {loading?
            <div className="spinner"></div>:
            products.length>0? 
            <div className="grid lg:grid-cols-4
                                 sm:grid-cols-2
                                 m:grid-cols-3
                                 xs-grid-cols-1
            grid-cols-4 max-w-6xl p-2 mx-auto space-y-10 space-x-5 min-h-[80vh] items-center"
            >{products.map(product=>(<Product key={product.id} product={product}/>))}</div>
            
            :(<div>No Product Found</div>)
        }
    </div>)
}
export default Home