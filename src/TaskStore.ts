import { Task } from './Task.js';

export class TaskStore {
    private tasks: Task[] = [];

    public save(task: Task): void {
        this.tasks.push(task);
    }

    public getAll(): Task[] {
        return this.tasks;
    }
}