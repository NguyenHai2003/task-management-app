'use client'

import { useState, useMemo } from 'react';
import { Button } from '@/components/ui/button';
import { Pagination, PaginationContent, PaginationItem, PaginationLink, PaginationNext, PaginationPrevious } from '@/components/ui/pagination';
import { Plus } from 'lucide-react';
import { Task, TaskFilterStatus } from '@task/shared';

// Hooks & Components
import { useTasks } from '../hooks/useTasks';
import { TaskItem } from '../components/tasks/TaskItem';
import { TaskFormDialog } from '../components/tasks/TaskFormDialog';
import { TaskFilter } from '../components/tasks/TaskFilter';

const ITEMS_PER_PAGE = 5;

export default function TaskManagementApp() {
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState<TaskFilterStatus>(TaskFilterStatus.ALL);
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('createdAt');
  const [order, setOrder] = useState<'asc'|'desc'>('desc');

  const { tasks, meta, isLoading, addTask, toggleTask, deleteTask, editTask } = useTasks(
    currentPage, 
    ITEMS_PER_PAGE, 
    sortBy, 
    order, 
    searchQuery, 
    filterStatus
  );

  const [isAddOpen, setIsAddOpen] = useState(false);
  const [isEditOpen, setIsEditOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Partial<Task>>({});

  const totalPages = meta?.totalPages || 1;
  const totalCount = meta?.absoluteTotal || 0; 

  const handleFilterChange = (value: TaskFilterStatus) => {
    setFilterStatus(value);
    setCurrentPage(1);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setCurrentPage(1);
  };

  const handleStartEdit = (task: Task) => {
    setEditingTask({ ...task });
    setIsEditOpen(true);
  };

  const handleAddSave = async (task: Partial<Task>) => {
    await addTask(task);
  };

  const handleEditSave = async (task: Partial<Task>) => {
    if (task.id) {
      await editTask(task.id, task);
    }
  };

  const completedCount = meta?.completedTotal || 0;

  return (
    <div className="min-h-screen bg-background">
      <div className="container mx-auto max-w-5xl px-4 py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-foreground mb-2">Task Management</h1>
          <p className="text-muted-foreground">
            {isLoading ? 'Loading tasks...' : `${completedCount} of ${totalCount} tasks completed`}
          </p>
        </div>

        <TaskFilter 
          searchQuery={searchQuery}
          onSearchChange={handleSearchChange}
          filterStatus={filterStatus}
          onFilterChange={handleFilterChange}
        />

        {/* Task List Header */}
        <div className="flex gap-2 mb-6 justify-between items-center">
          <h2 className="text-xl font-semibold">Your Tasks</h2>
          <Button onClick={() => setIsAddOpen(true)} className="px-4">
            <Plus className="w-4 h-4 mr-2" />
            Add Task
          </Button>
        </div>

        {/* Task List */}
        <div className="space-y-3 mb-8">
          {tasks.length > 0 ? (
            tasks.map(task => (
              <TaskItem 
                key={task.id}
                task={task}
                onToggle={toggleTask}
                onDelete={deleteTask}
                onEdit={handleStartEdit}
              />
            ))
          ) : (
            <div className="text-center py-12">
              <p className="text-muted-foreground text-lg">
                {isLoading 
                  ? 'Loading...' 
                  : (totalCount > 0
                    ? 'No tasks match your filters'
                    : 'No tasks yet. Create one to get started!')}
              </p>
            </div>
          )}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="flex justify-center">
            <Pagination>
              <PaginationContent className="gap-1">
                <PaginationItem>
                  <PaginationPrevious
                    onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
                    className={currentPage === 1 ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                  />
                </PaginationItem>

                {Array.from({ length: totalPages }, (_, i) => i + 1).map(page => (
                  <PaginationItem key={page}>
                    <PaginationLink
                      onClick={() => setCurrentPage(page)}
                      isActive={currentPage === page}
                      className="cursor-pointer"
                    >
                      {page}
                    </PaginationLink>
                  </PaginationItem>
                ))}

                <PaginationItem>
                  <PaginationNext
                    onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
                    className={currentPage === totalPages ? 'pointer-events-none opacity-50' : 'cursor-pointer'}
                  />
                </PaginationItem>
              </PaginationContent>
            </Pagination>
          </div>
        )}
      </div>

      <TaskFormDialog 
        isOpen={isAddOpen}
        onClose={() => setIsAddOpen(false)}
        onSave={handleAddSave}
        title="Add New Task"
        description="Fill in the details for your new task."
      />

      <TaskFormDialog 
        isOpen={isEditOpen}
        onClose={() => setIsEditOpen(false)}
        onSave={handleEditSave}
        initialData={editingTask}
        title="Edit Task"
        description="Update the task details below."
      />
    </div>
  );
}
