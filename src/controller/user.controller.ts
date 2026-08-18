import {Request,Response} from 'express'
import { UserService } from '../services/user.service'
import { CreateUserRequest,UpdateUserRequest,UserResponse } from '../dto/user.dto';


export class UserController {
    constructor(
        private userService:UserService
    ){};

    async createUser(req:Request,res:Response):Promise<void>{
        try{
            const data:CreateUserRequest=req.body;

            const user=await this.userService.createUser(data);

            const response:UserResponse={
                id:user.id,
                name:user.name,
                email:user.email,
                role:user.role
            };
            res.status(201).json({
                success:true,
                message:'user created successfully',
                data:response
            })

        }catch(err){
            res.status(401).json({
                success:false,
                message:(err as Error).message
            })
        }
    }

    async getAllUsers(req:Request,res:Response):Promise<void>{
        try{
            const users = await this.userService.getAllUsers();

            const response:UserResponse[]=users.map(user=>({
                id:user.id,
                name:user.name,
                email:user.email,
                role:user.role
            }))

            res.status(201).json({
                success:true,
                message:'users fetched successfully',
                data:response
            })

        }catch(err){
            res.status(500).json({
                success:false,
                message:(err as Error).message
            })
        }
    }

    async updateUser(req:Request,res:Response):Promise<void>{
        try{
            const id=Number(req.params.id)
            const data:UpdateUserRequest=req.body;

            const user = await this.userService.updateUser(id,data);

            const response:UserResponse={
                id:user.id,
                name: user.name,
                email: user.email,
                role: user.role
            }

            res.status(201).json({
                success:true,
                message:'user updated successfully',
                data:response
            })
        }catch(error){
            res.status(500).json({
                success:false,
                message:(error as Error).message
            })
        }
    }

    async deleteUser(req:Request,res:Response):Promise<void>{
        try{
            const id=Number(req.params.id);

            await this.userService.deleteUser(id);
            res.status(200).json({
                success:true,
                message:'user deleted successfully'
            })
        }catch(error){
            res.status(500).json({
                success:false,
                message:(error as Error).message
            })
        }
    }

    async login(req:Request,res:Response):Promise<void>{
        try{
            const {email,password}=req.body;

            const user=await this.userService.login(email,password);

            const response:UserResponse=user;

            res.status(200).json({
                success:true,
                message:'user successfully signedIn'
            })
        }catch(err){
            res.status(500).json({
                success:false,
                message:(err as Error).message
            })
        }
    }
}
