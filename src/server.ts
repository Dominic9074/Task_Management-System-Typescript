import  express  from "express";
import UserRouter from './routes/user.route'
import TaskRouter from './routes/task.route'
 
const app = express();

app.use(express.json());

app.use('/users',UserRouter)
app.use('/task',TaskRouter)

app.listen(3000,()=>{
    console.log('server started running')
})


