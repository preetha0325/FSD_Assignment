import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select';
import { Label } from '../ui/label';
import { Card, CardContent } from '../ui/card';
import { Filter } from 'lucide-react';

interface JobsFiltersProps {
  filters: {
    status: string;
    priority: string;
  };
  onFiltersChange: (filters: { status: string; priority: string }) => void;
}

export default function JobsFilters({ filters, onFiltersChange }: JobsFiltersProps) {
  const handleStatusChange = (status: string) => {
    onFiltersChange({ ...filters, status });
  };

  const handlePriorityChange = (priority: string) => {
    onFiltersChange({ ...filters, priority });
  };

  return (
    <Card>
      <CardContent className="pt-6">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2 text-muted-foreground">
            <Filter className="h-4 w-4" />
            <span className="text-sm font-medium">Filters</span>
          </div>
          <div className="flex flex-wrap gap-4 flex-1">
            <div className="space-y-2 min-w-[180px]">
              <Label htmlFor="status-filter" className="text-xs">
                Status
              </Label>
              <Select value={filters.status} onValueChange={handleStatusChange}>
                <SelectTrigger id="status-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Statuses</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="running">Running</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2 min-w-[180px]">
              <Label htmlFor="priority-filter" className="text-xs">
                Priority
              </Label>
              <Select value={filters.priority} onValueChange={handlePriorityChange}>
                <SelectTrigger id="priority-filter">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Priorities</SelectItem>
                  <SelectItem value="low">Low</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="high">High</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
