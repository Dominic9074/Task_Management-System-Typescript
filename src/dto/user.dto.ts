import { User } from "../interfaces/user.interface";

export type CreateUserRequest =Omit<User, "id">;

export interface LoginRequest {
    email: string;
    password: string;
}

export type UpdateUserRequest =Partial<Pick<User, "name" | "email">>;

export type UserResponse =Pick<User, "id" | "name" | "email" | "role">;