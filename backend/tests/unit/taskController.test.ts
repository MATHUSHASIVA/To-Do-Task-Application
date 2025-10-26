import { Request, Response } from 'express';
import TaskController from '../../src/controllers/taskController';

// Mock the Task model
jest.mock('../../src/models/Task', () => ({
    Task: {
        create: jest.fn(),
        findAll: jest.fn(),
        findByPk: jest.fn(),
    }
}));

import { Task } from '../../src/models/Task';
const mockTask = Task as jest.Mocked<typeof Task>;

describe('TaskController Unit Tests', () => {
    let taskController: TaskController;
    let req: Partial<Request>;
    let res: Partial<Response>;

    beforeEach(() => {
        taskController = new TaskController();
        req = {};
        res = {
            status: jest.fn().mockReturnThis(),
            json: jest.fn()
        };
        jest.clearAllMocks();
    });

    describe('createTask', () => {
        it('should create a new task and return it', async () => {
            req.body = {
                title: 'Test Task',
                description: 'This is a test task'
            };

            const mockTaskData = {
                id: 1,
                title: 'Test Task',
                description: 'This is a test task',
                completed: false,
                createdAt: new Date(),
                updatedAt: new Date()
            };

            mockTask.create.mockResolvedValue(mockTaskData);

            await taskController.createTask(req as Request, res as Response);

            expect(mockTask.create).toHaveBeenCalledWith({
                title: 'Test Task',
                description: 'This is a test task',
                completed: false
            });
            expect(res.status).toHaveBeenCalledWith(201);
            expect(res.json).toHaveBeenCalledWith(mockTaskData);
        });

        it('should handle errors when creating a task', async () => {
            req.body = {
                title: 'Test Task',
                description: 'This is a test task'
            };

            const error = new Error('Database error');
            mockTask.create.mockRejectedValue(error);

            await taskController.createTask(req as Request, res as Response);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({
                message: 'Error creating task',
                error
            });
        });
    });

    describe('getTasks', () => {
        it('should return the most recent 5 tasks', async () => {
            const mockTasks = [
                { id: 1, title: 'Task 1', description: 'Description 1', completed: false },
                { id: 2, title: 'Task 2', description: 'Description 2', completed: false }
            ] as any;

            mockTask.findAll.mockResolvedValue(mockTasks);

            await taskController.getTasks(req as Request, res as Response);

            expect(mockTask.findAll).toHaveBeenCalledWith({
                where: { completed: false },
                limit: 5,
                order: [['createdAt', 'DESC']]
            });
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith(mockTasks);
        });

        it('should handle errors when fetching tasks', async () => {
            const error = new Error('Database error');
            mockTask.findAll.mockRejectedValue(error);

            await taskController.getTasks(req as Request, res as Response);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({
                message: 'Error fetching tasks',
                error
            });
        });
    });

    describe('completeTask', () => {
        it('should mark a task as completed', async () => {
            req.params = { id: '1' };

            const mockTaskInstance = {
                id: 1,
                completed: false,
                save: jest.fn().mockResolvedValue(true)
            } as any;

            mockTask.findByPk.mockResolvedValue(mockTaskInstance);

            await taskController.completeTask(req as Request, res as Response);

            expect(mockTask.findByPk).toHaveBeenCalledWith('1');
            expect(mockTaskInstance.completed).toBe(true);
            expect(mockTaskInstance.save).toHaveBeenCalled();
            expect(res.status).toHaveBeenCalledWith(200);
            expect(res.json).toHaveBeenCalledWith({ message: 'Task completed' });
        });

        it('should handle task not found', async () => {
            req.params = { id: '999' };

            mockTask.findByPk.mockResolvedValue(null);

            await taskController.completeTask(req as Request, res as Response);

            expect(res.status).toHaveBeenCalledWith(404);
            expect(res.json).toHaveBeenCalledWith({ message: 'Task not found' });
        });

        it('should handle errors when completing task', async () => {
            req.params = { id: '1' };
            const error = new Error('Database error');

            mockTask.findByPk.mockRejectedValue(error);

            await taskController.completeTask(req as Request, res as Response);

            expect(res.status).toHaveBeenCalledWith(500);
            expect(res.json).toHaveBeenCalledWith({
                message: 'Error completing task',
                error
            });
        });
    });
});