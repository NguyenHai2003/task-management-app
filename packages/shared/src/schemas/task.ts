import { z } from "zod";
import { TaskPriority } from "../enums/task";

export const createTaskSchema = z.object({
  title: z.string().min(1, "Title is required").max(255, "Title is too long"),
  description: z.string().optional(),
  priority: z.nativeEnum(TaskPriority).optional().default(TaskPriority.MEDIUM),
  dueDate: z.coerce.date().optional().refine((date) => !date || date > new Date(), { message: "Due date must be in the future" }),
});

export const updateTaskSchema = createTaskSchema.partial().extend({
  completed: z.boolean().optional()
});
