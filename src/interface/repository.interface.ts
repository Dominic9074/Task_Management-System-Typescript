import { User } from "./user.interface";

export interface Repository<T> {
    create(data: Omit<T, "id">): Promise<T>;

    findById(id: number): Promise<T | null>;

    findAll(): Promise<T[]>;

    update(
        id: number,
        data: Partial<Omit<T, "id">>
    ): Promise<T | null>;

    delete(id: number): Promise<void>;
}

export interface UserRepositoryInterface extends Repository<User> {
    findByEmail(email: string): Promise<User | null>;
}