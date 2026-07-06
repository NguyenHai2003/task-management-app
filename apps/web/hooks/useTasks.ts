import { useState, useEffect, useCallback } from 'react';
import { Task, TaskPriority, API_ROUTES } from '@task/shared';

const BASE_URL = process.env.NEXT_PUBLIC_API_URL;
const API_URL = `${BASE_URL}${API_ROUTES.TASKS}`;

export const useTasks = (
  page: number = 1, 
  limit: number = 5, 
  sortBy: string = 'createdAt', 
  order: 'asc' | 'desc' = 'desc',
  search: string = '',
  status: string = 'ALL'
) => {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [meta, setMeta] = useState({ total: 0, absoluteTotal: 0, completedTotal: 0, totalPages: 1, page: 1, limit: 5 });
  const [isLoading, setIsLoading] = useState(false);

  const fetchTasks = useCallback(async () => {
    setIsLoading(true);
    try {
      const queryParams = new URLSearchParams({
        page: page.toString(),
        limit: limit.toString(),
        sortBy,
        order,
      });
      if (search) queryParams.append('search', search);
      if (status !== 'ALL') queryParams.append('status', status);

      const res = await fetch(`${API_URL}?${queryParams}`);
      if (!res.ok) throw new Error('Failed to fetch tasks');
      const responseData = await res.json();
      setTasks(responseData.data); // Support `{ data, meta }` format
      if (responseData.meta) {
        setMeta(responseData.meta);
      }
    } catch (err) {
      console.error("Failed to fetch tasks", err);
    } finally {
      setIsLoading(false);
    }
  }, [page, limit, sortBy, order, search, status]);

  useEffect(() => {
    fetchTasks();
  }, [fetchTasks, page, limit, sortBy, order, search, status]);

  // Helper to extract error message from API response
  const handleApiError = async (res: Response) => {
    let errorMessage = 'An unexpected error occurred';
    try {
      const result = await res.json();
      if (res.status === 400 && result.errors) {
        errorMessage = result.errors.map((e: any) => e.message).join(' | ');
      } else {
        errorMessage = result.message || errorMessage;
      }
    } catch (e) {
      // Ignore JSON parse error
    }
    throw new Error(errorMessage);
  };

  const addTask = async (newTask: Partial<Task>) => {
    const payload = {
      title: newTask.title,
      description: newTask.description || undefined,
      priority: newTask.priority || TaskPriority.MEDIUM,
      dueDate: newTask.dueDate ? new Date(newTask.dueDate as any).toISOString() : undefined
    };

    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    if (res.ok) {
      await fetchTasks(); 
    } else {
      await handleApiError(res);
    }
  };

  const toggleTask = async (id: string) => {
    const task = tasks.find(t => t.id === id);
    if (!task) return;
    
    // Optimistic update
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, completed: !t.completed } : t)));
    
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ completed: !task.completed })
      });
      if (!res.ok) {
        await handleApiError(res);
      } else {
        await fetchTasks(); 
      }
    } catch (err) {
      console.error("Failed to toggle task", err);
      // Revert on failure
      setTasks(prev => prev.map(t => (t.id === id ? { ...t, completed: task.completed } : t)));
      // Rethrow for UI to show a toast if needed
      throw err;
    }
  };

  const deleteTask = async (id: string) => {
    const previousTasks = [...tasks];
    // Optimistic update
    setTasks(prev => prev.filter(task => task.id !== id));
    
    try {
      const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
      if (!res.ok) {
        await handleApiError(res);
      } else {
        await fetchTasks();
      }
    } catch (err) {
      console.error("Failed to delete task", err);
      // Revert on failure
      setTasks(previousTasks);
      throw err;
    }
  };

  const editTask = async (id: string, updatedFields: Partial<Task>) => {
    const originalTask = tasks.find(t => t.id === id);
    if (!originalTask) return;

    const payload = {
      title: updatedFields.title,
      description: updatedFields.description || undefined,
      priority: updatedFields.priority || TaskPriority.MEDIUM,
      dueDate: updatedFields.dueDate ? new Date(updatedFields.dueDate as any).toISOString() : undefined,
    };
    
    // Optimistic update
    setTasks(prev => prev.map(t => (t.id === id ? { ...t, ...updatedFields } as Task : t)));
    
    try {
      const res = await fetch(`${API_URL}/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      
      if (!res.ok) {
        await handleApiError(res);
      }
      
      // Refresh to get precise server timestamps
      fetchTasks();
    } catch (err) {
      console.error("Failed to edit task", err);
      // Revert on failure
      setTasks(prev => prev.map(t => (t.id === id ? originalTask : t)));
      throw err;
    }
  };

  return {
    tasks,
    meta,
    isLoading,
    addTask,
    toggleTask,
    deleteTask,
    editTask,
    refresh: fetchTasks
  };
};
