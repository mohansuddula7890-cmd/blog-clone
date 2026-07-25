import { useState } from "react";
import { Link, useNavigate } from "react-router-dom"
import z from "zod";
import axios from "axios";
// import { BACKEND_URL } from "../config";

export const Auth=({type}:{type:"signup"|"signin"})=>{
    const navigate=useNavigate();
    const signupInput=z.object({
    email:z.string(),
    password:z.string().min(6),
    name:z.string().optional()
})
type SignupInput=z.infer<typeof signupInput>
    const [postInputs,setPostInputs]=useState<SignupInput>({
        name:"",
        email:"",
        password:""
    })
    async function sendRequest() {
        try{
            const response=await axios.post(`${import.meta.env.VITE_BACKEND_URL}/api/v1/user/${type=="signup"?"signup":"signin"}`,{
                name:postInputs.name,
                email:postInputs.email,
                password:postInputs.password
            });
            console.log(response.data);
            const jwt=response.data.jwt;
            const name=response.data.name;
            console.log(response.data.id);
            const userId=response.data.id;
            localStorage.setItem("token",jwt);
            localStorage.setItem("name",name);
            localStorage.setItem("authorId",userId);
            navigate("/blogs");

        }catch(error:any){
              alert(error.response.data.message);
        }
        
        
    }
    return <div className=" flex justify-center flex-col  h-screen ">
        <div className="flex justify-center ">
            <div>
                <div className="font-extrabold text-3xl px-15 text-black">
                    Create an account
                </div>
                <div className=" text-slate-400 ">
                    {type=="signin"?"Don't have an account ? ":"Already have an account ?"}
                    <Link to={type=="signup"?"/signin":"/signup"} className="pl-2 underline text-black">
                    {type=="signup"?"Login":"Signup"}
                    </Link>
                </div>
                <div className="pt-4">
                    {type=="signup"?<LabelledInput type="text" label="Name :" placeholder="Mohan" onChange={(e)=>{
                        setPostInputs((c) =>({
                            ...c,
                            name:e.target.value,

                        }))

                    }}/>:null}
                    <LabelledInput type="text" label="email :" placeholder="mohan@gmail.com" onChange={(e)=>{
                        setPostInputs({
                            ...postInputs,
                            email:e.target.value,

                        })

                    }}/>
                    <LabelledInput  type="password" label="Password :" placeholder="******" onChange={(e)=>{
                        setPostInputs((c) =>({
                            ...c,
                            password:e.target.value,

                        }))

                    }}/>
                    
                        <button  onClick={sendRequest} type="button" className="w-full  mt-8 p-2 rounded-lg bg-gray-500 text-black hover:bg-gray-400">{type=="signup"?"signup":"signin"}</button>
                    
                </div>
            </div>
        </div>
    </div>
}
interface LabelledInput{
    label:string;
    placeholder:string;
    type?:string;
    onChange:(e:React.ChangeEvent<HTMLInputElement>)=>void;
}
function LabelledInput({label,placeholder,type,onChange}:LabelledInput){
return <div className="p-1">
    <div className="text-left">
    <label className="block mb-2  text-bold font-medium text-gray-900" >
        {label}
    </label>
    </div>
    <input   onChange={onChange} type={type} id="first_name" className="bg-gray-50 border block p-2.5 border-gray-300 text-gray-900 text-sm rounded-lg w-full " placeholder={placeholder} required/>
</div>
}