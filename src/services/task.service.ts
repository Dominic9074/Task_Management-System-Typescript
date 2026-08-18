import { Repository } from "../interfaces/repository.interface";
import { Task } from "../interfaces/task.interface";


export class TaskService{
    
    constructor(
        private taskRepository:Repository<Task>
    ){}

    async createTask(task:Omit<Task,'id'>):Promise<Task>{
        return this.taskRepository.create(task);
    }

    async getTaskById(id:number):Promise<Task>{
        const task=await this.taskRepository.findById(id);
        if(!task){
            throw new Error('task not found')
        }
        return task;
    }

    async getAllTask():Promise<Task[]>{
        return this.taskRepository.findAll();
    }

    async updateTask(id:number,data:Partial<Omit<Task,'id'>>):Promise<Task>{
        const task=await this.taskRepository.update(id,data);

        if(!task){
            throw new Error ('task not Updated')
        }

        return task;

    }

    async deleteTask(id: number): Promise<void> {

        const task =
            await this.taskRepository.findById(id);

        if (!task) {
            throw new Error("Task not found");
        }

        await this.taskRepository.delete(id);
    }

}










