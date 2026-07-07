import { Hono } from 'hono'
import { PrismaClient } from '../generated/prisma/client'
import { withAccelerate } from '@prisma/extension-accelerate'
import { sign ,verify} from 'hono/jwt';
type Bindings = {
  DATABASE_URL: string;
  JWT_TOKEN:string
};
type Variables={
    userId:string
}
export const blogRouter= new Hono<{ Bindings: Bindings ,
    Variables:Variables
}>();
blogRouter.use("/*",async(c,next)=>{
    try{
      const header= c.req.header("Authorization")||"";
    //if token is bearer then we can add another condition
    //const token=header.split(" ")[1];
    const response= await verify(header,c.env.JWT_TOKEN,"HS256")as{
        id:string;
    };
    if(response.id){
         c.set('userId',response.id)
         await next();
     }
   
}
catch(e){
    c.status(403)
    return c.json({
        message:"unauthorizes"
    })
}
})
blogRouter.post("/post",async(c)=>{
    try{
    const body= await c.req.json();
     const authorId=c.get("userId");
    const prisma=new PrismaClient({
        accelerateUrl:c.env.DATABASE_URL,
    }).$extends(withAccelerate())
    console.log(body);
    const blog=await prisma.blog.create({
        data:{
            title:body.title,
            content:body.content,
            authorId:body.authorId
        }
    })
    return c.json({
        id:blog.id
    })
    // return c.json({
    //     id:123
    // })
}catch(e){
    return c.text(String(e),500);
}
})
blogRouter.put("/update",async(c)=>{
    const body=await c.req.json();
    const prisma=new PrismaClient({
        accelerateUrl:c.env.DATABASE_URL,
    }).$extends(withAccelerate())
    const blog=await prisma.blog.update ({
        where:{
            id:body.id
        },
        data:{
            title:body.title,
            content:body.content
        }
    })
    return c.json({
        id:blog.id
    })
})
blogRouter.get("/bulk",async(c)=>{
     const prisma=new PrismaClient({
        accelerateUrl:c.env.DATABASE_URL,
    }).$extends(withAccelerate())
    const blogs=await prisma.blog.findMany({
        select:{
            content:true,
            title:true,
            id:true,
            author:{
                select:{
                    name:true
                }
            }
        }
    });
    return c.json({
    blogs
    })
})

blogRouter.get("/:id",async(c)=>{
    // const body=await c.req.json();
     const id=c.req.param("id");

    const prisma=new PrismaClient({
        accelerateUrl:c.env.DATABASE_URL,
    }).$extends(withAccelerate())
    try{
        const blog=await prisma.blog.findFirst({
            where:{
                id:id
            },
            select:{
            content:true,
            title:true,
            id:true,
            author:{
                select:{
                    name:true
                }
            }
        }

        })
        return c.json({
            blog
        })
    }catch(e){
        c.status(411);
        // console.log(e);
        return c.json({
            message:"Error while fetching blog post"
        });
    }
})


