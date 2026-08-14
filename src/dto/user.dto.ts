import { Role } from "../interface/user.interface";
import { User } from "../interface/user.interface";


export interface CreateUserRequest{
    id:number;
    name:string;
    email:string;
    password:string;
    role:Role;
}

export interface LoginRequest{
    email:string;
    password:string;
}

export type UserResponse=Pick<User, 'id'|'name'|'email'|'role'>

export type UpdateUserRequest =Partial<Pick<User,'name'|'email'>>

