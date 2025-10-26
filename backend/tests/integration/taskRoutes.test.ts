import request from 'supertest';
import app from '../../src/app';

describe('Task Routes Integration Tests', () => {
  beforeAll(async () => {
    // Setup database connection and any necessary seed data
  });

  afterAll(async () => {
    // Cleanup database and close connection
  });

  it('should create a new task', async () => {
    const newTask = {
      title: 'Test Task',
      description: 'This is a test task',
    };

    const response = await request(app)
      .post('/api/tasks')
      .send(newTask)
      .expect(201);

    expect(response.body).toHaveProperty('id');
    expect(response.body.title).toBe(newTask.title);
    expect(response.body.description).toBe(newTask.description);
    expect(response.body.completed).toBe(false);
  });

  it('should retrieve the most recent 5 tasks', async () => {
    const response = await request(app)
      .get('/api/tasks')
      .expect(200);

    expect(Array.isArray(response.body)).toBe(true);
    expect(response.body.length).toBeLessThanOrEqual(5);
  });

  it('should mark a task as completed', async () => {
    // First create a task
    const newTask = await request(app)
      .post('/api/tasks')
      .send({ title: 'Task to complete', description: 'This task will be completed' })
      .expect(201);

    // Then complete it using DELETE
    await request(app)
      .delete(`/api/tasks/${newTask.body.id}`)
      .expect(200);

    // Verify it's not in the active tasks list
    const response = await request(app)
      .get('/api/tasks')
      .expect(200);

    // Fix the syntax error here - use function instead of arrow function
    const completedTask = response.body.find(function(task: any) {
      return task.id === newTask.body.id;
    });
    expect(completedTask).toBeUndefined();
  });
});