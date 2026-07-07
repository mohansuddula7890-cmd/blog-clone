import { useEffect, useState } from "react"
// import { BACKEND_URL } from "../config";
import axios from "axios";
 export const useBlog=({id}:{id:string})=>{
    const [loading,setLoading]=useState(true);
    const[blog,setBlog]=useState<any>(null);
    useEffect(()=>{
        //  console.log(localStorage.getItem("token"));
         axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/v1/blog/${id}`,{
            headers:{
                Authorization:localStorage.getItem("token")
            }}
         ).then(response =>{
            setBlog(response.data.blog);
            setLoading(false);
         })
    },[id])
    return{
        loading,
        blog
    }
}