import { Router } from "express";
import { TaskRepository } from "../repositories/task.repository";
import { TaskService } from "../services/task.service";
import { TaskController } from "../controller/task.controller";



const taskRepository= new TaskRepository();
const taskService=new TaskService(taskRepository);
const taskController=new TaskController(taskService)

const router=Router();

router.post('/',(req,res)=>{
    taskController.createTask(req,res)
})

router.get('/',(req,res)=>{
    taskController.getAllTask(req,res)
})

router.delete("/:id", (req, res) =>
    taskController.deleteTask(req, res)
);


export default router;