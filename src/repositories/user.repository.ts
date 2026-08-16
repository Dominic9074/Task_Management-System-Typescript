import { pool } from "../config/DB";
import { UserRepositoryInterface } from "../interface/repository.interface";
import { User } from "../interface/user.interface";


export class UserRepository
    implements UserRepositoryInterface {


    // Create a new user
    async create(
        user: Omit<User, "id">
    ): Promise<User> {

        const [result] = await pool.execute(
            `
            INSERT INTO users
            (name, email, password, role)
            VALUES (?, ?, ?, ?)
            `,
            [
                user.name,
                user.email,
                user.password,
                user.role
            ]
        );

        const insertId = (result as any).insertId;

        return {
            id: insertId,
            ...user
        };
    }


    // Find user by ID
    async findById(
        id: number
    ): Promise<User | null> {

        const [result] = await pool.execute(
            `
            SELECT *
            FROM users
            WHERE id = ?
            `,
            [id]
        );

        const users = result as User[];

        return users.length > 0
            ? users[0]
            : null;
    }


    // Find all users
    async findAll(): Promise<User[]> {

        const [result] = await pool.execute(
            `
            SELECT *
            FROM users
            `
        );

        return result as User[];
    }


    // Find user by email
    // This will be used by authentication later.
    async findByEmail(
        email: string
    ): Promise<User | null> {

        const [result] = await pool.execute(
            `
            SELECT *
            FROM users
            WHERE email = ?
            `,
            [email]
        );

        const users = result as User[];

        return users.length > 0
            ? users[0]
            : null;
    }


    // Update user
    async update(
        id: number,
        data: Partial<Omit<User, "id">>
    ): Promise<User | null> {


        if (data.name !== undefined) {

            await pool.execute(
                `
                UPDATE users
                SET name = ?
                WHERE id = ?
                `,
                [data.name, id]
            );
        }


        if (data.email !== undefined) {

            await pool.execute(
                `
                UPDATE users
                SET email = ?
                WHERE id = ?
                `,
                [data.email, id]
            );
        }


        if (data.password !== undefined) {

            await pool.execute(
                `
                UPDATE users
                SET password = ?
                WHERE id = ?
                `,
                [data.password, id]
            );
        }


        if (data.role !== undefined) {

            await pool.execute(
                `
                UPDATE users
                SET role = ?
                WHERE id = ?
                `,
                [data.role, id]
            );
        }


        return this.findById(id);
    }


    // Delete user
    async delete(id: number): Promise<void> {

        await pool.execute(
            `
            DELETE FROM users
            WHERE id = ?
            `,
            [id]
        );
    }
}