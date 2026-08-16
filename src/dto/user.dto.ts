import { Role } from "../interface/user.interface";
import { User } from "../interface/user.interface";


export type CreateUserRequest=Omit<User,'id'>;


export interface LoginRequest{
    email:string;
    password:string;
}


export type UserResponse={
    success:boolean;
    message:string;
}

export type UpdateUserRequest =Partial<Pick<User,'name'|'email'>>

