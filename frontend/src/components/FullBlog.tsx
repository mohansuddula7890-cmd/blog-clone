import { Appbar } from "./Appbar"
import { Avatar } from "./Avatar"
interface Blog{
    content:string,
    title:string,
    id:string,
    author:{
            name:string
    }
}
export const FullBlog=({blog}:{blog:Blog})=>{
    return <div>
        <Appbar name={blog.author.name||"Anonymous"}/>
        {/* <div className="flex justify-center"> */}
            <div className="grid grid-cols-12 px-10 w-full max-w-screen-2xl pt-12">
                <div className=" col-span-8 px-4 text-left">
                    <div className="text-5xl font-extrabold text-black">
                        {blog.title}
                    </div>
                    <div className="text-slate-500 pt-2">
                        Posted on 2nd December 2026
                    </div>
                    <div className="mt-4">
                        {blog.content}
                    </div>
                </div>
                <div className="col-span-4 ">
                    <div className="text-slate-600 text-lg text-left">
                        Author :
                    </div>
                    <div className="flex w-full p-2">
                        <div className="pr-2 flex flex-col justify-center">
                            <Avatar name={blog.author.name||"Anonymous"}/>
                        </div>
                        <div className="text-left">
                            <div className="text-xl font-bold  text-black ">
                                {blog.author.name||"Anonymous"}
                            </div>
                            <div className="pt-2 text-slate-500">
                                Random catch phrase about the author's ability to grab the user's attention

                            </div>
                        </div>

                    </div>

                    

                </div>
            </div>

        {/* </div> */}
    </div>
}