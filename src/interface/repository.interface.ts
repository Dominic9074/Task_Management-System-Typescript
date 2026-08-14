import { User } from "./user.interface";
import { Task } from "./task.interface";

export interface Repository<T> {
    create(data: T): Promise<T>;

    findById(id: string): Promise<T | null>;

    findAll(): Promise<T[]>;

    update(
        id: string,
        data: Partial<T>
    ): Promise<T | null>;

    delete(id: string): Promise<void>;
}

export interface UserRepository extends Repository<User>{
    findByEmail(email:string):Promise<User|null>;
}
