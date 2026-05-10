import { Task } from './Task.js';
import { TaskStore } from './TaskStore.js';
import { randomUUID } from 'crypto';

export class CreateTaskUseCase {
    private store: TaskStore;

    constructor(store: TaskStore) {
        this.store = store;
    }

    public execute(title: string): Task {
        const task = new Task(randomUUID(), title);
        this.store.save(task);
        return task;
    }
}