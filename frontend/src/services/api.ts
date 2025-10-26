import axios from 'axios';
import { Task } from '../types/Task';

const API_BASE_URL = 'http://localhost:5000/api';

export const createTask = async (task: { title: string; description: string }): Promise<Task> => {
    const response = await axios.post(`${API_BASE_URL}/tasks`, task);
    return response.data;
};

export const getTasks = async (): Promise<Task[]> => {
    const response = await axios.get(`${API_BASE_URL}/tasks`);
    return response.data;
};

export const completeTask = async (id: number): Promise<void> => {
    await axios.delete(`${API_BASE_URL}/tasks/${id}`);
};