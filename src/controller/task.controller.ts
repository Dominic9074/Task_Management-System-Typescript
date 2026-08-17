import {Request,Response} from 'express'
import { TaskService } from '../services/task.service'
import { CreateTaskRequest,UpdateTaskRequest,TaskResponse } from '../dto/task.dto'

export class taskController{
    constructor(
        private taskService:TaskService
    ){};

    async createTask(req:Request,res:Response):Promise<void>{
        try{
            const data:CreateTaskRequest=req.body;
            const task=await this.taskService.createTask(data);

            const response:TaskResponse=task

            res.status(200).json({
                success:true,
                message:'task created successfully',
                data:response
            })

        }catch(error){
            res.status(500).json({
                status:false,
                message:(error as Error).message
            })
        }
    }

    async getAllTask(req:Request,res:Response):Promise<void>{
        try {

            const tasks =await this.taskService.getAllTask();

            const response: TaskResponse[] =
                tasks.map(task => ({
                    id: task.id,
                    title: task.title,
                    description: task.description,
                    status: task.status,
                    assignedTo: task.assignedTo,
                    createdBy: task.createdBy
                }));

            res.status(200).json({
                success: true,
                data: response
            });

        } catch (error) {

            res.status(500).json({
                success: false,
                message: "Failed to fetch tasks"
            });
        }
    }

    async deleteTask(req: Request,res: Response): Promise<void> {
        try {
            const id = Number(req.params.id);

            await this.taskService.deleteTask(id);

            res.status(200).json({
                success: true,
                message: "Task deleted successfully"
            });

        } catch (error) {

            res.status(404).json({
                success: false,
                message: (error as Error).message
            });
        }
    }
}


