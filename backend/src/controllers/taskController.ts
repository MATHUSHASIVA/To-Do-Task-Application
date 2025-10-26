import { Request, Response } from 'express';
import { Task } from '../models/Task';

class TaskController {
    async createTask(req: Request, res: Response) {
        const { title, description } = req.body;
        try {
            const newTask = await Task.create({ title, description, completed: false });
            return res.status(201).json(newTask);
        } catch (error) {
            return res.status(500).json({ message: 'Error creating task', error });
        }
    }

    async getTasks(req: Request, res: Response) {
        try {
            const tasks = await Task.findAll({ 
                where: { completed: false }, 
                limit: 5, 
                order: [['createdAt', 'DESC']] 
            });
            return res.status(200).json(tasks);
        } catch (error) {
            return res.status(500).json({ message: 'Error fetching tasks', error });
        }
    }

    async completeTask(req: Request, res: Response) {
        const { id } = req.params;
        try {
            const task = await Task.findByPk(id);
            if (!task) {
                return res.status(404).json({ message: 'Task not found' });
            }
            task.completed = true;
            await task.save();
            return res.status(200).json({ message: 'Task completed' });
        } catch (error) {
            return res.status(500).json({ message: 'Error completing task', error });
        }
    }
}

export default TaskController;