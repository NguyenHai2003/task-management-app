import { Request, Response, NextFunction } from "express";
import { CreateTaskInput, UpdateTaskInput } from "@task/shared";
import { TaskService } from "../services/task";

export const getTasks = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const page = req.query.page ? parseInt(req.query.page as string) : undefined;
    const limit = req.query.limit ? parseInt(req.query.limit as string) : undefined;
    const sortBy = req.query.sortBy as string | undefined;
    const order = req.query.order as "asc" | "desc" | undefined;
    const search = req.query.search as string | undefined;
    const status = req.query.status as string | undefined;

    const result = await TaskService.getTasks({ page, limit, sortBy, order, search, status });
    res.json(result);
  } catch (error) {
    next(error);
  }
};

export const createTask = async (req: Request<{}, {}, CreateTaskInput>, res: Response, next: NextFunction) => {
  try {
    const task = await TaskService.createTask(req.body);
    res.status(201).json(task);
  } catch (error) {
    next(error);
  }
};

export const updateTask = async (req: Request<{ id: string }, {}, UpdateTaskInput>, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    const task = await TaskService.updateTask(id, req.body);
    res.json(task);
  } catch (error) {
    next(error);
  }
};

export const deleteTask = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { id } = req.params;
    await TaskService.deleteTask(id);
    res.status(204).send();
  } catch (error) {
    next(error);
  }
};
