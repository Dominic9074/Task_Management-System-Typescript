import { Task, TaskStatus } from "../interfaces/task.interface";

export interface CreateTaskRequest extends Omit<Task,'id'>{}

export type UpdateTaskRequest = Partial<Pick<Task,'title'|'description'|'assignedTo'>>;

export interface UpdateTaskStatusRequest{
    status:TaskStatus
}

export type TaskResponse=Readonly<Task>


