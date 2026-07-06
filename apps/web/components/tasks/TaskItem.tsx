import { Task, TaskPriority } from '@task/shared';
import { Badge } from '@/components/ui/badge';
import { CheckCircle2, Circle, CalendarIcon, Edit2, Trash2 } from 'lucide-react';

interface TaskItemProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (task: Task) => void;
}

export function TaskItem({ task, onToggle, onDelete, onEdit }: TaskItemProps) {
  return (
    <div className="flex items-start gap-4 p-4 bg-card border border-border rounded-lg hover:border-primary/50 transition-colors">
      {/* Checkbox */}
      <button
        onClick={() => onToggle(task.id)}
        className="flex-shrink-0 mt-1 focus:outline-none focus:ring-2 focus:ring-primary rounded"
      >
        {task.completed ? (
          <CheckCircle2 className="w-6 h-6 text-primary" />
        ) : (
          <Circle className="w-6 h-6 text-muted-foreground hover:text-foreground transition-colors" />
        )}
      </button>

      {/* Task Content */}
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-3 mb-1">
          <p
            className={`text-base font-medium transition-all truncate ${
              task.completed
                ? 'line-through text-muted-foreground'
                : 'text-foreground'
            }`}
          >
            {task.title}
          </p>
          {task.priority && (
            <Badge 
              variant={task.priority === TaskPriority.HIGH ? 'destructive' : task.priority === TaskPriority.MEDIUM ? 'default' : 'secondary'} 
              className="text-xs"
            >
              {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
            </Badge>
          )}
        </div>
        
        {task.description && (
          <p className={`text-sm mb-2 ${task.completed ? 'text-muted-foreground/60' : 'text-muted-foreground'}`}>
            {task.description}
          </p>
        )}
        
        {task.dueDate && (
          <div className="flex items-center text-xs text-muted-foreground font-medium">
            <CalendarIcon className="w-3.5 h-3.5 mr-1.5" />
            {new Date(task.dueDate).toLocaleDateString()}
          </div>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-2 flex-shrink-0 mt-1">
        <button
          onClick={() => onEdit(task)}
          className="inline-flex items-center justify-center rounded-md border border-input bg-background hover:bg-accent hover:text-accent-foreground h-9 w-9 p-0"
        >
          <Edit2 className="w-4 h-4" />
        </button>
        <button
          onClick={() => {
            if (window.confirm('Are you sure you want to delete this task?')) {
              onDelete(task.id);
            }
          }}
          className="inline-flex items-center justify-center rounded-md border border-input bg-background hover:bg-destructive/10 hover:text-destructive h-9 w-9 p-0"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
