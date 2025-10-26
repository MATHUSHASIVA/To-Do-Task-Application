import React from 'react';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import TaskForm from '../../src/components/TaskForm';
import * as api from '../../src/services/api';

// Mock the API module
jest.mock('../../src/services/api', () => ({
  createTask: jest.fn(),
  getTasks: jest.fn(),
  completeTask: jest.fn(),
}));

const mockedApi = api as jest.Mocked<typeof api>;

describe('TaskForm', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  test('renders TaskForm component', () => {
    render(<TaskForm />);
    const titleInput = screen.getByPlaceholderText(/title/i);
    const descriptionInput = screen.getByPlaceholderText(/description/i);
    const submitButton = screen.getByRole('button', { name: /add/i });

    expect(titleInput).toBeInTheDocument();
    expect(descriptionInput).toBeInTheDocument();
    expect(submitButton).toBeInTheDocument();
  });

  test('allows user to input title and description', () => {
    render(<TaskForm />);
    const titleInput = screen.getByPlaceholderText(/title/i) as HTMLInputElement;
    const descriptionInput = screen.getByPlaceholderText(/description/i) as HTMLTextAreaElement;

    fireEvent.change(titleInput, { target: { value: 'Test Task' } });
    fireEvent.change(descriptionInput, { target: { value: 'This is a test task.' } });

    expect(titleInput.value).toBe('Test Task');
    expect(descriptionInput.value).toBe('This is a test task.');
  });

  test('calls onTaskCreated when form is submitted successfully', async () => {
    const mockOnTaskCreated = jest.fn();
    mockedApi.createTask.mockResolvedValueOnce({
      id: 1,
      title: 'Test Task',
      description: 'This is a test task.',
      completed: false
    });

    render(<TaskForm onTaskCreated={mockOnTaskCreated} />);
    
    const titleInput = screen.getByPlaceholderText(/title/i);
    const descriptionInput = screen.getByPlaceholderText(/description/i);
    const submitButton = screen.getByRole('button', { name: /add/i });

    fireEvent.change(titleInput, { target: { value: 'Test Task' } });
    fireEvent.change(descriptionInput, { target: { value: 'This is a test task.' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(mockedApi.createTask).toHaveBeenCalledWith({
        title: 'Test Task',
        description: 'This is a test task.'
      });
      expect(mockOnTaskCreated).toHaveBeenCalled();
    });
  });

  test('clears form after successful submission', async () => {
    mockedApi.createTask.mockResolvedValueOnce({
      id: 1,
      title: 'Test Task',
      description: 'This is a test task.',
      completed: false
    });

    render(<TaskForm />);
    
    const titleInput = screen.getByPlaceholderText(/title/i) as HTMLInputElement;
    const descriptionInput = screen.getByPlaceholderText(/description/i) as HTMLTextAreaElement;
    const submitButton = screen.getByRole('button', { name: /add/i });

    fireEvent.change(titleInput, { target: { value: 'Test Task' } });
    fireEvent.change(descriptionInput, { target: { value: 'This is a test task.' } });
    fireEvent.click(submitButton);

    await waitFor(() => {
      expect(titleInput.value).toBe('');
      expect(descriptionInput.value).toBe('');
    });
  });
});