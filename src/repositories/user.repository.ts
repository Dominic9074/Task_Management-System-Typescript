import { pool } from "../config/DB";
import { UserRepositoryInterface } from "../interface/repository.interface";
import { User } from "../interface/user.interface";
import { UserResponse } from "../dto/user.dto";



export class UserRepository implements UserRepositoryInterface{

    async create(user:Omit<User,'id'>):Promise<UserResponse>{

        try{
            const [result]=await pool.execute('INSERT INTO users VALUES(?,?,?,?)',[user.name,user.email,user.password,user.role]);

        return {success:true,message:'User created Successfully'}
        }catch(err){
            return {success:false,message:'User created Unsuccessful'} 
        }

    }

    async findById(id: number): Promise<User | UserResponse> {
        try{
            const [result]=await pool.execute('SELECT * FROM users WHERE id=?',[id]);
            const user =result as User[]

            return user.length > 0 ? user[0]:{success:false,message:'user not found'};
        }catch(err){
            console.log(err)
            return {success:false,message:''};
        }
    }

    async findAll(): Promise<User[] |UserResponse> {
        try{
            const [result]= await pool.execute('SELECT * FROM users');
            const users =result as User[]
            return  users;
        }catch(err){
            console.log(err)
            return {success:false,message:'users not found'}
        }
    }

    async update(id: number, data: Partial<Omit<User, "id">>): Promise<User | UserResponse> {
        try{
             if (data.name !== undefined) {
                await pool.execute(
                    `UPDATE users
                    SET name = ?
                    WHERE id = ?`,
                    [data.name, id]
                );
            }

            if (data.email !== undefined) {
                await pool.execute(
                    `UPDATE users
                    SET email = ?
                    WHERE id = ?`,
                    [data.email, id]
                );
            }

            if (data.password !== undefined) {
                await pool.execute(
                    `UPDATE users
                    SET password = ?
                    WHERE id = ?`,
                    [data.password, id]
                );
            }

            if (data.role !== undefined) {
                await pool.execute(
                    `UPDATE users
                    SET role = ?
                    WHERE id = ?`,
                    [data.role, id]
                );
            }

            return this.findById(id);
        }catch(error){
            console.log(error);
            return {success:false,message:'User Not updated'}
        }
    }

    async findByEmail(email: string): Promise<User | UserResponse> {
        try{
            const [result]=await pool.execute(`
            SELECT * FROM users
            WHERE email=?
            `,[email]);

            const user = result as User[];

            return user[0];
        }catch(err){
            console.log(err);
            return {success:false,message:'user not found'}
        }
            
    }

    async delete(id: number): Promise<void> {

        await pool.execute(
            `DELETE FROM users
             WHERE id = ?`,
            [id]
        );
    }

}

