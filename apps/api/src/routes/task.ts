import { Router } from "express";
import { getTasks, createTask, updateTask, deleteTask } from "../controllers/task";
import { API_ROUTES, createTaskSchema, updateTaskSchema } from "@task/shared";
import { validateRequest } from "../middlewares/validate";

export const taskRouter = Router();

taskRouter.get(API_ROUTES.TASKS, getTasks);
taskRouter.post(API_ROUTES.TASKS, validateRequest(createTaskSchema, 'body'), createTask);
taskRouter.patch(`${API_ROUTES.TASKS}/:id`, validateRequest(updateTaskSchema, 'body'), updateTask);
taskRouter.delete(`${API_ROUTES.TASKS}/:id`, deleteTask);
