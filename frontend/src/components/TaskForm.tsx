import React, { useState } from 'react';
import { createTask } from '../services/api';

interface TaskFormProps {
    onTaskCreated?: () => void;
}

const TaskForm: React.FC<TaskFormProps> = ({ onTaskCreated }) => {
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (title && description) {
            try {
                await createTask({ title, description });
                setTitle('');
                setDescription('');
                if (onTaskCreated) {
                    onTaskCreated();
                }
            } catch (error) {
                console.error('Error creating task:', error);
            }
        }
    };

    return (
        <form onSubmit={handleSubmit}>
            <div>
                <label htmlFor="title">Title:</label>
                <input
                    type="text"
                    id="title"
                    placeholder="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    required
                />
            </div>
            <div>
                <label htmlFor="description">Description:</label>
                <textarea
                    id="description"
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    required
                />
            </div>
            <button type="submit">Add</button>
        </form>
    );
};

export default TaskForm;