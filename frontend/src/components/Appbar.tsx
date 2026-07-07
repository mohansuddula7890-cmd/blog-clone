import { Link, useNavigate } from "react-router-dom"
import { Avatar } from "./Avatar"

export const Appbar=({name}:{name:string})=>{
    const navigate=useNavigate();
    return <div className="border-b flex justify-between px-10 py-4">
        <Link to={'/blogs'} className="flex flex-col justify-center cursor-pointer">
            <div>
                Medium
            </div>
        </Link>
        <div>
            <Avatar name={name} />
            
            <button  onClick={()=>{
                    navigate('/post')
                }} className=" inline-flex items-center ml-3 text-sm font-medium text-center text-white bg-blue-600 rounded-lg  " type="submit">
                Publish post
            </button>
            
        </div>
        
    </div>
}