import { CreateTaskUseCase } from './CreateTaskUseCase';
import { TaskStore } from './TaskStore';

describe('CreateTask Use Case', () => {
    it('should create a new task and save it to the store', () => {
        const store = new TaskStore();
        const useCase = new CreateTaskUseCase(store);

        const task = useCase.execute('Learn Domain Entities');

        expect(task.id).toBeDefined();
        expect(task.title).toBe('Learn Domain Entities');
        expect(task.isComplete).toBe(false);
        expect(store.getAll().length).toBe(1);
    });
});