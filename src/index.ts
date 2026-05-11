import express from "express";
import type { Request, Response } from "express";
import { TaskStore } from "./TaskStore.js";
import { CreateTaskUseCase } from "./CreateTaskUseCase.js";

const app = express();
app.use(express.json());

const store = new TaskStore();
const createTaskUseCase = new CreateTaskUseCase(store);

app.post('/tasks', (req: Request, res: Response) => {
    const { title } = req.body;
    if (!title) {
        return res.status(400).json({ error: 'Title is required' });
    }
    const task = createTaskUseCase.execute(title);
    res.status(201).json(task);
});

app.get('/tasks', (req: Request, res: Response) => {
    res.json(store.getAll());
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});