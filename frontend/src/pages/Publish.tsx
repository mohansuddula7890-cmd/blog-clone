import axios from "axios"
import { Appbar } from "../components/Appbar"
import { useState, type ChangeEventHandler } from "react"
import { useNavigate } from "react-router-dom"

export const Publish=()=>{
    const[title,setTitle]=useState("");
    const[description,setDescription]=useState("");
    const navigate=useNavigate();
    return <div>
        <Appbar name={localStorage.getItem('name')??""}/>
        <div className="flex flex-col justify-center text-black pt-8 text-3xl font-bold text-left">Create new one :</div>
        <div className="flex justify-center w-full pt-15">
            <div className=" w-full">
                <input onChange={(e)=>{
                    setTitle(e.target.value)
                }} type="text" placeholder="Title"className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg block w-full p-2.5 "/>
                <TextEditor onChange={(e)=>{
                    setDescription(e.target.value)
                }}/>
                <div className="flex">
                <button  onClick={async ()=>{
                  const response= await  axios.post (`${import.meta.env.VITE_BACKEND_URL}/api/v1/blog/post`,{
                        title,
                        content:description,
                        authorId:localStorage.getItem("authorId")
                    },{
                        headers:{
                            Authorization:localStorage.getItem("token")
                        }
                    })
                    navigate(`/blog/${response.data.id}`)

                }} className=" inline-flex items-center px-5 py-2.5 text-sm font-medium text-center text-white bg-blue-700 rounded-lg  " type="submit">
                Publish post
            </button>
            </div>
            </div>
        </div>


    </div>
}
function TextEditor({onChange}:{onChange:ChangeEventHandler<HTMLTextAreaElement, HTMLTextAreaElement>}){
    return <div>
        <div className="w-full mb-4">
            <div className="flex items-center justify-between  border-b">
                <div className="py-2 bg-white rounded-b-lg w-full">
                    <label className="sr-only">Publish post</label>
                    <textarea  onChange={onChange}id="editor" rows={8} placeholder="write your blog ..."className="block w-full text-sm text-gray-800 bg-white
                    border-0 pl-2"/>
                </div>
            </div>
        </div>
    </div>
}