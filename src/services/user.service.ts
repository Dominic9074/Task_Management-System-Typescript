
import { User } from "../interfaces/user.interface";
import { UserRepositoryInterface } from "../interfaces/repository.interface";


export class UserService{
    constructor(
        private userRepository:UserRepositoryInterface
    ){}

    async createUser(user:Omit<User,'id'>):Promise<User>{
        const existingUser= await this.userRepository.findByEmail(user.email);

        if(existingUser){
            throw new Error('email already exist');
        }

        return this.userRepository.create(user);
    }

    async getUserById(id:number):Promise<User>{
        const user = await this.userRepository.findById(id);
        if(!user){
            throw new Error('user not found')
        }
        return user;
    }

    async getAllUsers(): Promise<User[]> {

        return this.userRepository.findAll();
    }

    async updateUser(id:number,data:Partial<Omit<User,'id'>>):Promise<User>{
        const user = await this.userRepository.update(id,data);

        if(!user){
            throw new Error ('user not Found')
        }

        return user;
    }

    async deleteUser(id:number):Promise<void>{
        const user=await this.userRepository.findById(id)

        if(!user){
            throw new Error('user not found')
        }
        await this.userRepository.delete(id)

    }

}


