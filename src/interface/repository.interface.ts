import { UserResponse } from "../dto/user.dto";
import { User } from "./user.interface";

export interface Repository<T> {
    create(data: T): Promise<UserResponse>;

    findById(id: number): Promise<T | UserResponse>;

    findAll(): Promise<T[]|UserResponse>;

    update(
        id: number,
        data: Partial<Omit<T,'id'>>
    ): Promise<T | UserResponse>;

    delete(id: number): Promise<void>;
}

export interface UserRepositoryInterface extends Repository<User>{
    findByEmail(email:string):Promise<User|UserResponse>;
}


