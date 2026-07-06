import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { TaskFilterStatus } from '@task/shared';

interface TaskFilterProps {
  searchQuery: string;
  onSearchChange: (value: string) => void;
  filterStatus: TaskFilterStatus;
  onFilterChange: (value: TaskFilterStatus) => void;
}

export function TaskFilter({ searchQuery, onSearchChange, filterStatus, onFilterChange }: TaskFilterProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
      <Input
        placeholder="Search tasks..."
        value={searchQuery}
        onChange={(e) => onSearchChange(e.target.value)}
        className="h-10"
      />
      <Select value={filterStatus} onValueChange={(val) => onFilterChange(val as TaskFilterStatus)}>
        <SelectTrigger className="h-10">
          <SelectValue placeholder="Filter by status" />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value={TaskFilterStatus.ALL}>All Tasks</SelectItem>
          <SelectItem value={TaskFilterStatus.COMPLETED}>Completed</SelectItem>
          <SelectItem value={TaskFilterStatus.PENDING}>Pending</SelectItem>
        </SelectContent>
      </Select>
    </div>
  );
}
