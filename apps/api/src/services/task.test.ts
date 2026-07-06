import { describe, it, expect, vi, beforeEach } from 'vitest';
import { TaskService } from './task';
import { prisma } from '../db/prisma';
import { TaskPriority } from '@task/shared';

vi.mock('../db/prisma', () => ({
  prisma: {
    task: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    }
  }
}));

describe('TaskService', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('getTasks', () => {
    it('should return a list of tasks', async () => {
      const mockTasks = [{ id: '1', title: 'Task 1' }];
      vi.mocked(prisma.task.findMany).mockResolvedValue(mockTasks as any);

      const result = await TaskService.getTasks();

      expect(prisma.task.findMany).toHaveBeenCalledWith({ orderBy: { createdAt: 'desc' } });
      expect(result).toEqual(mockTasks);
    });
  });

  describe('createTask', () => {
    it('should create a task', async () => {
      const input = { title: 'New Task', priority: TaskPriority.MEDIUM };
      const createdTask = { id: '1', ...input };
      vi.mocked(prisma.task.create).mockResolvedValue(createdTask as any);

      const result = await TaskService.createTask(input);

      expect(prisma.task.create).toHaveBeenCalledWith({ data: input });
      expect(result).toEqual(createdTask);
    });
  });

  describe('updateTask', () => {
    it('should update task if it exists', async () => {
      const input = { title: 'Updated Task' };
      const existingTask = { id: '1', title: 'Old Task' };
      vi.mocked(prisma.task.findUnique).mockResolvedValue(existingTask as any);
      vi.mocked(prisma.task.update).mockResolvedValue({ ...existingTask, ...input } as any);

      const result = await TaskService.updateTask('1', input);

      expect(prisma.task.update).toHaveBeenCalledWith({
        where: { id: '1' },
        data: input
      });
      expect(result.title).toBe('Updated Task');
    });

    it('should throw 404 error if task does not exist', async () => {
      vi.mocked(prisma.task.findUnique).mockResolvedValue(null);

      await expect(TaskService.updateTask('999', {})).rejects.toThrowError(/Task with ID 999 not found/);
    });
  });

  describe('deleteTask', () => {
    it('should delete task if it exists', async () => {
      vi.mocked(prisma.task.findUnique).mockResolvedValue({ id: '1', title: 'Task' } as any);

      await TaskService.deleteTask('1');

      expect(prisma.task.delete).toHaveBeenCalledWith({ where: { id: '1' } });
    });

    it('should throw 404 error if task does not exist', async () => {
      vi.mocked(prisma.task.findUnique).mockResolvedValue(null);

      await expect(TaskService.deleteTask('999')).rejects.toThrowError(/Task with ID 999 not found/);
    });
  });
});
