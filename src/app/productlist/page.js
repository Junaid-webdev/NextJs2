'use client'
import { useEffect,useState } from "react"
export default function Page(){

const [product,setProduct]=useState([]);

useEffect(async()=>{
let data = await fetch("https://fakestoreapi.com/products");
data = await data.json();
setProduct(data)
console.log(data);

},[])

    return<>
 <h2>Product List</h2>   
 {
    product.map((item)=>(   
        <h3 key={item.id}>{item.title}</h3>
    ))
 }
    </>
}
