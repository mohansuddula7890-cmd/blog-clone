import { useEffect, useState } from "react"
import { useNavigate } from "react-router-dom";
// import { BACKEND_URL } from "../config";
import axios from "axios";
type Blog = {
    id: string;
    title: string;
    content: string;
    author: {
        name: string;
    };
};
 export  const useBlogs=()=>{
    const navigate=useNavigate();
    const [loading,setLoading]=useState<boolean>(true);
    const[blogs,setBlogs]=useState<Blog[]>([]);
    const token = localStorage.getItem("token")??"";

    
    useEffect( ()=>{
        
        axios.get(`${import.meta.env.VITE_BACKEND_URL}/api/v1/blog/bulk`,{
        headers:{
            Authorization:token
        }}
         ).then(response =>{
            setBlogs(response.data.blogs);
            setLoading(false);
         })
    },[navigate,token])
    
    return{
        loading,
        blogs
    }
}