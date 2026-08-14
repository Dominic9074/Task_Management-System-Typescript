export type TaskStatus= 'pending' | 'in-progress' | 'complete';

export interface Task {
    id:number;
    title:string;
    description:string;
    status:TaskStatus;
    assignedTo:string;
    createdBy:string;
}


