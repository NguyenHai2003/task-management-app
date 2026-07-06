import { describe, it, expect } from 'vitest';
import { createTaskSchema, updateTaskSchema } from './task';
import { TaskPriority } from '../enums/task';

describe('Task Validation Schemas', () => {
  describe('createTaskSchema', () => {
    it('should pass validation with valid required data', () => {
      const validData = {
        title: 'Fix critical bug in production',
        priority: TaskPriority.HIGH,
        dueDate: '2026-12-31',
      };
      
      const result = createTaskSchema.safeParse(validData);
      expect(result.success).toBe(true);
    });

    it('should apply MEDIUM priority as default if omitted', () => {
      const data = { title: 'Do laundry' };
      
      const result = createTaskSchema.parse(data);
      expect(result.priority).toBe(TaskPriority.MEDIUM);
    });

    it('should fail validation if title is missing or empty', () => {
      const resultEmpty = createTaskSchema.safeParse({ title: '' });
      expect(resultEmpty.success).toBe(false);
      
      if (!resultEmpty.success) {
         expect(resultEmpty.error.issues[0].message).toBe('Title is required');
      }

      const resultMissing = createTaskSchema.safeParse({});
      expect(resultMissing.success).toBe(false);
    });
    it('should fail validation if dueDate is in the past', () => {
      const pastDate = new Date();
      pastDate.setDate(pastDate.getDate() - 1); // 1 day in the past

      const resultPast = createTaskSchema.safeParse({ title: 'Test', dueDate: pastDate.toISOString() });
      expect(resultPast.success).toBe(false);
      if (!resultPast.success) {
         expect(resultPast.error.issues[0].message).toBe('Due date must be in the future');
      }
    });
  });

  describe('updateTaskSchema', () => {
    it('should allow partial updates (e.g., only updating completed status)', () => {
      const result = updateTaskSchema.safeParse({ completed: true });
      expect(result.success).toBe(true);
    });

    it('should reject invalid priority values during update', () => {
      const result = updateTaskSchema.safeParse({ priority: 'INVALID_PRIORITY' });
      expect(result.success).toBe(false);
    });
  });
});
