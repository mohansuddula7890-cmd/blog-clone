import { useParams } from "react-router-dom";
import { useBlog } from "../hooks/index2";
import { FullBlog } from "../components/FullBlog";
export const Blog=()=>{
    //atomfamilies/selectorfamilies
    const {id}=useParams();
    // console.log(id);
     const {loading,blog}=useBlog({
         id:id||""
     });
        if(loading){
            return<div>
                loading...
            </div>
        }
        console.log(blog)
    return<div>
    <FullBlog blog={blog}/>
    </div>

}