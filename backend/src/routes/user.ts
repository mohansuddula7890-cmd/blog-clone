import { Hono } from 'hono'
import { PrismaClient } from '../generated/prisma/client'
import { withAccelerate } from '@prisma/extension-accelerate'
import { sign ,verify} from 'hono/jwt';

//telling of .env file syntax(names)
type Bindings = {
  DATABASE_URL: string;
  JWT_TOKEN:string
};
type Variables={
    userId:string
}
export const userRouter= new Hono<{ Bindings: Bindings ,
    Variables:Variables
}>();

userRouter.post("/signup", async (c)=>{
    try{
        // console.log(c.env.DATABASE_URL.substring(0, 30));
    const prisma=new PrismaClient({
        accelerateUrl:c.env.DATABASE_URL,
    }).$extends(withAccelerate())
    const body=await c.req.json();
    const existingUser = await prisma.user.findUnique({

  where: {

    email: body.email,

  },

});

if (existingUser) {

  return c.json(

    {

      message: "User already exists",

    },

    409

  );

}
    const user=await prisma.user.create({
        data:{
            name:body.name,
            email:body.email,
            password:body.password
        }
    })
    const token=await sign({id:user.id},c.env.JWT_TOKEN);
    const name=user.name;

     return c.json({
        jwt:token,
        name:name,
        id:user.id
     })
}catch(e){
    console.log(e)
    return c.text(String(e), 500);
}

})


userRouter.post("/signin", async (c) => {
      try{
    const prisma=new PrismaClient({
        accelerateUrl:c.env.DATABASE_URL
    }).$extends(withAccelerate());
    const body=await c.req.json();
    const user=await prisma.user.findUnique({
        where:{
            email:body.email,
            password:body.password
        }
    })
    if(!user){
        c.status(403);
        return c.json({
            error:"user not found,wrong creds"
        })
    }
        const name=user.name;

    const token=await sign({id:user.id},c.env.JWT_TOKEN);
    return c.json({
        jwt:token,
        name:name,
        id:user.id
    })
  }catch(e){
     console.log(e);
    return c.text(String(e),500)
}

})