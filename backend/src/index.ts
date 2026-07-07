import { Hono } from 'hono'
import { cors } from 'hono/cors';
import { userRouter } from './routes/user';
import { blogRouter } from './routes/blog';
//telling of .env file syntax(names)
type Bindings = {
  DATABASE_URL: string;
  JWT_TOKEN:string
};

const app = new Hono<{ 
    Bindings: Bindings ,
   
}>();
app.use("/api/*",cors())
app.route("/api/v1/user",userRouter);
app.route("/api/v1/blog",blogRouter);


export default app


