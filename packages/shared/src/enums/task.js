"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.TaskFilterStatus = exports.TaskPriority = void 0;
var TaskPriority;
(function (TaskPriority) {
    TaskPriority["LOW"] = "Low";
    TaskPriority["MEDIUM"] = "Medium";
    TaskPriority["HIGH"] = "High";
})(TaskPriority || (exports.TaskPriority = TaskPriority = {}));
var TaskFilterStatus;
(function (TaskFilterStatus) {
    TaskFilterStatus["ALL"] = "All";
    TaskFilterStatus["COMPLETED"] = "Completed";
    TaskFilterStatus["PENDING"] = "Pending";
})(TaskFilterStatus || (exports.TaskFilterStatus = TaskFilterStatus = {}));
