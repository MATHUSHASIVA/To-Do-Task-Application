// Mock the database configuration completely
jest.mock('../src/config/database', () => ({
  sequelize: {
    authenticate: jest.fn().mockResolvedValue(undefined),
    sync: jest.fn().mockResolvedValue(undefined),
    close: jest.fn().mockResolvedValue(undefined),
  },
  connectDatabase: jest.fn().mockResolvedValue(undefined),
}));

// Mock the Task model
const mockTask = {
  create: jest.fn(),
  findAll: jest.fn(),
  findByPk: jest.fn(),
  init: jest.fn(),
};

jest.mock('../src/models/Task', () => ({
  Task: mockTask
}));

// Setup default mock behaviors for integration tests
beforeEach(() => {
  // Reset all mocks
  jest.clearAllMocks();
  
  // Mock Task.create to return a task-like object
  mockTask.create.mockImplementation((taskData: any) => ({
    id: Math.floor(Math.random() * 1000) + 1,
    title: taskData.title,
    description: taskData.description,
    completed: taskData.completed || false,
    createdAt: new Date(),
    updatedAt: new Date(),
  }));

  // Mock Task.findAll to return an array of tasks
  mockTask.findAll.mockResolvedValue([
    {
      id: 1,
      title: 'Sample Task 1',
      description: 'Sample Description 1',
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    },
    {
      id: 2,
      title: 'Sample Task 2',
      description: 'Sample Description 2',
      completed: false,
      createdAt: new Date(),
      updatedAt: new Date(),
    }
  ]);

  // Mock Task.findByPk to return a task-like object with save method
  mockTask.findByPk.mockImplementation((id: string) => ({
    id: parseInt(id),
    title: 'Sample Task',
    description: 'Sample Description',
    completed: false,
    save: jest.fn().mockResolvedValue(true),
    createdAt: new Date(),
    updatedAt: new Date(),
  }));
});

// Global test cleanup
afterAll(async () => {
  // Wait a bit for any async operations to complete
  await new Promise(resolve => setTimeout(resolve, 100));
});