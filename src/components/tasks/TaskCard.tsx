import { useState } from 'react';
import { format } from 'date-fns';
import { Calendar, Edit2, Trash2, Share2, Check, Circle } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Task, TaskPriority, TaskStatus } from '@/hooks/useTasks';
import { TaskDialog } from './TaskDialog';
import { ShareTaskDialog } from './ShareTaskDialog';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';

interface TaskCardProps {
  task: Task;
  onUpdate: (id: string, updates: Partial<Task>) => Promise<any>;
  onDelete: (id: string) => Promise<boolean>;
  onToggleComplete: (id: string) => Promise<any>;
}

const priorityStyles: Record<TaskPriority, string> = {
  low: 'bg-success/10 text-success border-success/20',
  medium: 'bg-warning/10 text-warning border-warning/20',
  high: 'bg-destructive/10 text-destructive border-destructive/20',
};

const statusLabels: Record<TaskStatus, string> = {
  todo: 'To Do',
  in_progress: 'In Progress',
  completed: 'Completed',
};

export function TaskCard({ task, onUpdate, onDelete, onToggleComplete }: TaskCardProps) {
  const [editOpen, setEditOpen] = useState(false);
  const [shareOpen, setShareOpen] = useState(false);
  const [deleteOpen, setDeleteOpen] = useState(false);

  const isCompleted = task.status === 'completed';

  return (
    <>
      <Card className={cn(
        'group transition-all duration-200 hover:shadow-md animate-fade-in',
        isCompleted && 'opacity-60'
      )}>
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <button
              onClick={() => onToggleComplete(task.id)}
              className={cn(
                'mt-0.5 flex-shrink-0 rounded-full p-0.5 transition-colors',
                isCompleted
                  ? 'text-success'
                  : 'text-muted-foreground hover:text-primary'
              )}
            >
              {isCompleted ? (
                <Check className="h-5 w-5" />
              ) : (
                <Circle className="h-5 w-5" />
              )}
            </button>

            <div className="flex-1 min-w-0">
              <div className="flex items-start justify-between gap-2">
                <h3 className={cn(
                  'font-medium text-foreground leading-tight',
                  isCompleted && 'line-through'
                )}>
                  {task.title}
                </h3>
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => setShareOpen(true)}
                  >
                    <Share2 className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7"
                    onClick={() => setEditOpen(true)}
                  >
                    <Edit2 className="h-3.5 w-3.5" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-7 w-7 text-destructive hover:text-destructive"
                    onClick={() => setDeleteOpen(true)}
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </Button>
                </div>
              </div>

              {task.description && (
                <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                  {task.description}
                </p>
              )}

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <Badge variant="outline" className={priorityStyles[task.priority]}>
                  {task.priority}
                </Badge>
                <Badge variant="secondary" className="text-xs">
                  {statusLabels[task.status]}
                </Badge>
                {task.due_date && (
                  <span className="flex items-center gap-1 text-xs text-muted-foreground">
                    <Calendar className="h-3 w-3" />
                    {format(new Date(task.due_date), 'MMM d, yyyy')}
                  </span>
                )}
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      <TaskDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        task={task}
        onSubmit={async (data) => {
          await onUpdate(task.id, data);
          setEditOpen(false);
        }}
      />

      <ShareTaskDialog
        open={shareOpen}
        onOpenChange={setShareOpen}
        task={task}
      />

      <AlertDialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <AlertDialogContent className="bg-card">
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Task</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete "{task.title}"? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={() => onDelete(task.id)}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
