import { Router } from "express";
import { UserRepository } from "../repositories/user.repository";
import { UserService } from "../services/user.service";
import { UserController } from "../controller/user.controller";


const userRepository=new UserRepository();

const userService= new UserService(userRepository);

const userController=new UserController(userService);

const router=Router();

router.post('/',(req,res)=>{
    userController.createUser(req,res)
})

router.get('/',(req,res)=>{
    userController.getAllUsers(req,res);
})

router.put('/:id',(req,res)=>{
    userController.updateUser(req,res)
})

router.delete('/:id',(req,res)=>{
    userController.deleteUser(req,res)
})

router.post('/login',(req,res)=>{
    userController.login(req,res);
})

export default router;
