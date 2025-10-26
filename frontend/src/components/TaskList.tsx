import React, { useEffect, useState } from 'react';
import TaskItem from './TaskItem';
import { getTasks, completeTask } from '../services/api';
import { Task } from '../types/Task';

interface TaskListProps {
    refreshTrigger?: number;
}

const TaskList: React.FC<TaskListProps> = ({ refreshTrigger }) => {
    const [tasks, setTasks] = useState<Task[]>([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        const fetchTasks = async () => {
            setLoading(true);
            try {
                const fetchedTasks = await getTasks();
                setTasks(fetchedTasks);
            } catch (error) {
                console.error('Error fetching tasks:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchTasks();
    }, [refreshTrigger]);

    const handleComplete = async (id: number) => {
        try {
            await completeTask(id);
            setTasks(tasks.filter(task => task.id !== id));
        } catch (error) {
            console.error('Error completing task:', error);
        }
    };

    if (loading) {
        return <div>Loading tasks...</div>;
    }

    return (
        <div className="task-list">
            {tasks.length === 0 ? (
                <p>No tasks available. Create your first task above!</p>
            ) : (
                tasks.slice(0, 5).map(task => (
                    <TaskItem key={task.id} task={task} onComplete={handleComplete} />
                ))
            )}
        </div>
    );
};

export default TaskList;