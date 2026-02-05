import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../ui/table';
import { Badge } from '../ui/badge';
import RunJobButton from './RunJobButton';
import { Job } from '../../backend';
import { formatTimestamp, formatPriority, formatStatus } from '../../lib/formatters';
import { Eye } from 'lucide-react';
import { Button } from '../ui/button';

interface JobsTableProps {
  jobs: Job[];
  onViewJob: (jobId: bigint) => void;
  onRunJob: (jobId: bigint) => Promise<void>;
}

export default function JobsTable({ jobs, onViewJob, onRunJob }: JobsTableProps) {
  if (jobs.length === 0) {
    return (
      <div className="text-center py-12">
        <p className="text-muted-foreground">No jobs found matching your filters.</p>
      </div>
    );
  }

  return (
    <div className="rounded-md border overflow-hidden">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>Task Name</TableHead>
            <TableHead>Priority</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Created</TableHead>
            <TableHead>Updated</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {jobs.map((job) => (
            <TableRow key={job.id.toString()}>
              <TableCell className="font-medium">{job.taskName}</TableCell>
              <TableCell>
                <Badge variant={formatPriority(job.priority).variant}>
                  {formatPriority(job.priority).label}
                </Badge>
              </TableCell>
              <TableCell>
                <Badge variant={formatStatus(job.status).variant}>
                  {formatStatus(job.status).label}
                </Badge>
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {formatTimestamp(job.createdAt)}
              </TableCell>
              <TableCell className="text-sm text-muted-foreground">
                {formatTimestamp(job.updatedAt)}
              </TableCell>
              <TableCell className="text-right">
                <div className="flex items-center justify-end gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => onViewJob(job.id)}
                    className="gap-1"
                  >
                    <Eye className="h-4 w-4" />
                    View
                  </Button>
                  <RunJobButton job={job} onRunJob={onRunJob} />
                </div>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
