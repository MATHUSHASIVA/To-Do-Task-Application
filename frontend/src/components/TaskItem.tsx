import React from 'react';
import { Task } from '../types/Task';

interface TaskItemProps {
    task: Task;
    onComplete: (id: number) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, onComplete }) => {
    return (
        <div className="task-item">
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <button onClick={() => onComplete(task.id)}>Done</button>
        </div>
    );
};

export default TaskItem;