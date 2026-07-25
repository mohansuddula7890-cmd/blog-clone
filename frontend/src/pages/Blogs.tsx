import {  useNavigate } from "react-router-dom";
import { Appbar } from "../components/Appbar"
import { BlogCard } from "../components/BlogCard"
import { useBlogs } from "../hooks/index";

export const Blogs=()=>{
    const navigate=useNavigate()
    const name=localStorage.getItem("name");
    
    const {loading,blogs}=useBlogs()?? {

    loading: true,

    blogs: []

};
    if(loading){
        return<div>
            loading...
        </div>
    }
    console.log(blogs)
    return<div>
        <Appbar name={name??""}/>
        
            
        {blogs.map(blog=>
        <div className="">
        <button type="submit" onClick={ ()=>{
            navigate((`/blog/${blog.id}`))}
            } className="w-full ">
            <BlogCard 
            content={blog.content} 
            authorName={blog.author.name||"Anonymus"}
            title={blog.title}
            publishedDate="12th Dec 2026"/>
        </button>
        </div>

        )}

            
        
    </div>
}