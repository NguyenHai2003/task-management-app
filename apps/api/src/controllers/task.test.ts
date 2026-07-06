import { describe, it, expect, vi, beforeEach } from 'vitest';
import { getTasks, createTask, updateTask, deleteTask } from './task';
import { TaskService } from '../services/task';
import { Request, Response, NextFunction } from 'express';

// 1. Mock TaskService
vi.mock('../services/task', () => ({
  TaskService: {
    getTasks: vi.fn(),
    createTask: vi.fn(),
    updateTask: vi.fn(),
    deleteTask: vi.fn(),
  }
}));

// 2. Mock Express Response
const mockResponse = () => {
  const res: any = {};
  res.status = vi.fn().mockReturnValue(res);
  res.json = vi.fn().mockReturnValue(res);
  res.send = vi.fn().mockReturnValue(res);
  return res as Response;
};

describe('Task Controllers', () => {
  beforeEach(() => {
    vi.clearAllMocks(); // Clear mocks before each test
  });

  describe('getTasks', () => {
    it('should fetch and return a list of tasks successfully', async () => {
      const mockTasks = [{ id: '1', title: 'Task 1' }];
      vi.mocked(TaskService.getTasks).mockResolvedValue(mockTasks as any);

      const req = {} as Request;
      const res = mockResponse();
      const next = vi.fn() as NextFunction;

      await getTasks(req as any, res, next);

      expect(TaskService.getTasks).toHaveBeenCalledTimes(1);
      expect(res.json).toHaveBeenCalledWith(mockTasks);
    });

    it('should call next(error) if service throws', async () => {
      const error = new Error('DB Error');
      vi.mocked(TaskService.getTasks).mockRejectedValue(error);

      const req = {} as Request;
      const res = mockResponse();
      const next = vi.fn() as NextFunction;

      await getTasks(req as any, res, next);

      expect(next).toHaveBeenCalledWith(error);
    });
  });

  describe('createTask', () => {
    it('should create a new task and return 201 status', async () => {
      const req = { body: { title: 'New Task' } } as Request;
      const res = mockResponse();
      const next = vi.fn() as NextFunction;

      const createdTask = { id: '1', ...req.body };
      vi.mocked(TaskService.createTask).mockResolvedValue(createdTask as any);

      await createTask(req as any, res, next);

      expect(TaskService.createTask).toHaveBeenCalledWith(req.body);
      expect(res.status).toHaveBeenCalledWith(201);
      expect(res.json).toHaveBeenCalledWith(createdTask);
    });
  });

  describe('updateTask', () => {
    it('should update task successfully', async () => {
      const req = { params: { id: '1' }, body: { title: 'Updated' } } as unknown as Request;
      const res = mockResponse();
      const next = vi.fn() as NextFunction;

      const updatedTask = { id: '1', title: 'Updated' };
      vi.mocked(TaskService.updateTask).mockResolvedValue(updatedTask as any);

      await updateTask(req as any, res, next);

      expect(TaskService.updateTask).toHaveBeenCalledWith('1', req.body);
      expect(res.json).toHaveBeenCalledWith(updatedTask);
    });
  });

  describe('deleteTask', () => {
    it('should delete task and return 204 No Content', async () => {
      const req = { params: { id: '1' } } as unknown as Request;
      const res = mockResponse();
      const next = vi.fn() as NextFunction;

      vi.mocked(TaskService.deleteTask).mockResolvedValue(undefined);

      await deleteTask(req as any, res, next);

      expect(TaskService.deleteTask).toHaveBeenCalledWith('1');
      expect(res.status).toHaveBeenCalledWith(204);
      expect(res.send).toHaveBeenCalled();
    });
  });
});
