import { describe, it, expect, vi } from 'vitest';
import { validateRequest } from './validate';
import { z } from 'zod';
import { Request, Response, NextFunction } from 'express';

// Helper function để mock Express Response gọn gàng
const mockResponse = () => {
  const res: any = {};
  res.status = vi.fn().mockReturnValue(res);
  res.json = vi.fn().mockReturnValue(res);
  return res as Response;
};

describe('validateRequest Middleware', () => {
  const testSchema = z.object({
    name: z.string().min(2),
    age: z.number().int().positive()
  });

  it('should call next() without error if payload is valid', async () => {
    const req = { body: { name: 'John', age: 30 } } as Request;
    const res = mockResponse();
    const next = vi.fn() as NextFunction;

    const middleware = validateRequest(testSchema, 'body');
    await middleware(req, res, next);

    expect(next).toHaveBeenCalledTimes(1);
    expect(next).toHaveBeenCalledWith(); // Called successfully without passing error
  });

  it('should return 400 Bad Request with formatted validation errors if payload is invalid', async () => {
    const req = { body: { name: 'J', age: -5 } } as Request;
    const res = mockResponse();
    const next = vi.fn() as NextFunction;

    const middleware = validateRequest(testSchema, 'body');
    await middleware(req, res, next);

    expect(next).not.toHaveBeenCalled(); // Should not proceed to controller
    expect(res.status).toHaveBeenCalledWith(400);
    expect(res.json).toHaveBeenCalledWith(
      expect.objectContaining({
        status: 'error',
        message: 'Validation failed',
        errors: expect.any(Array) // Zod error array
      })
    );
  });
});
