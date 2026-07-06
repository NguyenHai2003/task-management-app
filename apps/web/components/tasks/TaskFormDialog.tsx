import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Task, TaskPriority, createTaskSchema } from '@task/shared';
import { z } from 'zod';

interface TaskFormDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onSave: (task: Partial<Task>) => Promise<void>;
  initialData?: Partial<Task>;
  title: string;
  description: string;
}

export function TaskFormDialog({ isOpen, onClose, onSave, initialData, title, description }: TaskFormDialogProps) {
  const [apiError, setApiError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting }
  } = useForm<any>({
    resolver: zodResolver(createTaskSchema),
    defaultValues: {
      title: '',
      description: '',
      priority: TaskPriority.MEDIUM,
      dueDate: undefined
    }
  });

  // Watch for Select components (which don't work natively with basic register)
  const priorityValue = watch('priority');

  useEffect(() => {
    if (isOpen) {
      setApiError(null);
      reset({
        title: initialData?.title || '',
        description: initialData?.description || '',
        priority: (initialData?.priority as TaskPriority) || TaskPriority.MEDIUM,
        // Convert Date to YYYY-MM-DD for the date input
        dueDate: initialData?.dueDate 
          ? new Date(initialData.dueDate).toISOString().split('T')[0] 
          : undefined
      });
    }
  }, [isOpen, initialData, reset]);

  const onSubmit = async (data: any) => {
    setApiError(null);
    try {
      await onSave({
        ...initialData, // keep ID if editing
        ...data,
        dueDate: data.dueDate ? new Date(data.dueDate).toISOString() : undefined
      });
      onClose();
    } catch (error: any) {
      setApiError(error.message || 'An unexpected error occurred');
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          <DialogDescription>{description}</DialogDescription>
        </DialogHeader>

        {apiError && (
          <div className="p-3 bg-red-100 text-red-700 rounded-md text-sm">
            {apiError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 pt-4">
          <div>
            <label className="text-sm font-medium mb-1.5 block">Title *</label>
            <Input 
              {...register('title')}
              placeholder="Task title" 
              className={errors.title ? "border-red-500" : ""}
            />
            {errors.title && <p className="text-red-500 text-xs mt-1">{errors.title.message as string}</p>}
          </div>
          
          <div>
            <label className="text-sm font-medium mb-1.5 block">Description</label>
            <textarea 
              {...register('description')}
              className={`flex min-h-[80px] w-full rounded-md border bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${errors.description ? "border-red-500" : "border-input"}`}
              placeholder="Task description" 
            />
            {errors.description && <p className="text-red-500 text-xs mt-1">{errors.description.message as string}</p>}
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium mb-1.5 block">Priority</label>
              <Select 
                value={priorityValue} 
                onValueChange={(val) => setValue('priority', val as TaskPriority)}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Priority" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value={TaskPriority.LOW}>Low</SelectItem>
                  <SelectItem value={TaskPriority.MEDIUM}>Medium</SelectItem>
                  <SelectItem value={TaskPriority.HIGH}>High</SelectItem>
                </SelectContent>
              </Select>
              {errors.priority && <p className="text-red-500 text-xs mt-1">{errors.priority.message as string}</p>}
            </div>
            
            <div>
              <label className="text-sm font-medium mb-1.5 block">Due Date</label>
              <Input 
                type="date" 
                {...register('dueDate')}
                className={errors.dueDate ? "border-red-500" : ""}
              />
              {errors.dueDate && <p className="text-red-500 text-xs mt-1">{errors.dueDate.message as string}</p>}
            </div>
          </div>
          
          <div className="flex gap-2 justify-end pt-4">
            <Button type="button" variant="outline" onClick={onClose}>Cancel</Button>
            <Button type="submit" disabled={isSubmitting}>
              {isSubmitting ? 'Saving...' : 'Save Task'}
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
