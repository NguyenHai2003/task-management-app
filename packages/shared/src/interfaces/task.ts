import { z } from "zod";
import { createTaskSchema, updateTaskSchema } from "../schemas/task";
import { TaskPriority } from "../enums/task";

export type CreateTaskInput = z.infer<typeof createTaskSchema>;
export type UpdateTaskInput = z.infer<typeof updateTaskSchema>;

export interface Task {
  id: string;
  title: string;
  description: string | null;
  priority: TaskPriority | string;
  dueDate: Date | null;
  completed: boolean;
  createdAt: Date;
  updatedAt: Date;
}
