import { User } from "./user.interface";
import { Task } from "./task.interface";

export interface UserRepository {
    create(user:User):Promise<User>;
    findById(id:number):Promise<User | null>;
    findByEmail(email:string):Promise<User | null>;
    update(id:number,data:Partial<User>):Promise<User | null>;
    delete(id:number):void;
}

export interface TaskRepository {
    create(user:User):Promise<User>;
    findById(id:number):Promise<User | null>;
    findByEmail(email:string):Promise<User | null>;
    update(id:number,data:Partial<User>):Promise<User | null>;
    delete(id:number):void;
}