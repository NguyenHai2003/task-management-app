import { prisma } from "../db/prisma";
import { CreateTaskInput, UpdateTaskInput } from "@task/shared";
import { AppError } from "../middlewares/error";

interface GetTasksOptions {
  page?: number;
  limit?: number;
  sortBy?: string;
  order?: "asc" | "desc";
  search?: string;
  status?: string;
}

export class TaskService {
  static async getTasks(options: GetTasksOptions = {}) {
    const page = options.page || 1;
    const limit = options.limit || 10;
    const sortBy = options.sortBy || "createdAt";
    const order = options.order || "desc";

    const skip = (page - 1) * limit;

    const where: any = {};
    if (options.search) {
      where.OR = [
        { title: { contains: options.search } },
        { description: { contains: options.search } }
      ];
    }
    if (options.status === 'Completed') where.completed = true;
    if (options.status === 'Pending') where.completed = false;

    const [tasks, total, absoluteTotal, completedTotal] = await Promise.all([
      prisma.task.findMany({
        where,
        skip,
        take: limit,
        orderBy: { [sortBy]: order }
      }),
      prisma.task.count({ where }),
      prisma.task.count(), // Absolute total regardless of filters
      prisma.task.count({ where: { completed: true } }) // Absolute completed regardless of filters
    ]);

    return {
      data: tasks,
      meta: {
        total,
        absoluteTotal,
        completedTotal,
        page,
        limit,
        totalPages: Math.ceil(total / limit)
      }
    };
  }

  static async createTask(data: CreateTaskInput) {
    return await prisma.task.create({
      data
    });
  }

  static async updateTask(id: string, data: UpdateTaskInput) {
    const existingTask = await prisma.task.findUnique({ where: { id } });
    if (!existingTask) {
      const error = new Error(`Task with ID ${id} not found`) as AppError;
      error.statusCode = 404;
      throw error;
    }

    return await prisma.task.update({
      where: { id },
      data
    });
  }

  static async deleteTask(id: string) {
    const existingTask = await prisma.task.findUnique({ where: { id } });
    if (!existingTask) {
      const error = new Error(`Task with ID ${id} not found`) as AppError;
      error.statusCode = 404;
      throw error;
    }

    await prisma.task.delete({
      where: { id }
    });
  }
}
