import { pool } from "../config/DB";
import { Repository } from "../interfaces/repository.interface";
import { Task } from "../interfaces/task.interface";

export class TaskRepository implements Repository<Task> {

    async create(
        task: Omit<Task, "id">
    ): Promise<Task> {

        const [result] = await pool.execute(
            `
            INSERT INTO tasks
            (title, description, status, assigned_to, created_by)
            VALUES (?, ?, ?, ?, ?)
            `,
            [
                task.title,
                task.description,
                task.status,
                task.assignedTo,
                task.createdBy
            ]
        );

        const insertId = (result as any).insertId;

        return {
            id: insertId,
            ...task
        };
    }

    async findById(
        id: number
    ): Promise<Task | null> {

        const [result] = await pool.execute(
            `
            SELECT
                id,
                title,
                description,
                status,
                assigned_to AS assignedTo,
                created_by AS createdBy
            FROM tasks
            WHERE id = ?
            `,
            [id]
        );

        const tasks = result as Task[];

        return tasks.length > 0
            ? tasks[0]
            : null;
    }

    async findAll(): Promise<Task[]> {

        const [result] = await pool.execute(
            `
            SELECT
                id,
                title,
                description,
                status,
                assigned_to AS assignedTo,
                created_by AS createdBy
            FROM tasks
            `
        );

        return result as Task[];
    }

    async update(
        id: number,
        data: Partial<Omit<Task, "id">>
    ): Promise<Task | null> {

        if (data.title !== undefined) {
            await pool.execute(
                `UPDATE tasks SET title = ? WHERE id = ?`,
                [data.title, id]
            );
        }

        if (data.description !== undefined) {
            await pool.execute(
                `UPDATE tasks SET description = ? WHERE id = ?`,
                [data.description, id]
            );
        }

        if (data.status !== undefined) {
            await pool.execute(
                `UPDATE tasks SET status = ? WHERE id = ?`,
                [data.status, id]
            );
        }

        if (data.assignedTo !== undefined) {
            await pool.execute(
                `UPDATE tasks SET assigned_to = ? WHERE id = ?`,
                [data.assignedTo, id]
            );
        }

        return this.findById(id);
    }

    async delete(id: number): Promise<void> {

        await pool.execute(
            `
            DELETE FROM tasks
            WHERE id = ?
            `,
            [id]
        );
    }
}