"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.updateTaskSchema = exports.createTaskSchema = void 0;
var zod_1 = require("zod");
var task_1 = require("../enums/task");
exports.createTaskSchema = zod_1.z.object({
    title: zod_1.z.string().min(1, "Title is required").max(255, "Title is too long"),
    description: zod_1.z.string().optional(),
    priority: zod_1.z.nativeEnum(task_1.TaskPriority).optional().default(task_1.TaskPriority.MEDIUM),
    dueDate: zod_1.z.coerce.date().optional().refine(function (date) { return !date || date > new Date(); }, { message: "Due date must be in the future" }),
});
exports.updateTaskSchema = exports.createTaskSchema.partial().extend({
    completed: zod_1.z.boolean().optional()
});
