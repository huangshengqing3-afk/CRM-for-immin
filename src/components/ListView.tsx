import { useState } from 'react';
import { Calendar, MessageCircle, Paperclip, MoreVertical, Link as LinkIcon } from 'lucide-react';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Progress } from './ui/progress';
import { Button } from './ui/button';
import { Checkbox } from './ui/checkbox';
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from './ui/dropdown-menu';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

interface Task {
  id: string;
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high';
  status: 'todo' | 'progress' | 'review' | 'done';
  assignees: Array<{ id: string; name: string; avatar: string; color: string }>;
  dueDate?: string;
  progress?: number;
  linkedTasks?: string[];
  comments?: number;
  attachments?: number;
}

const tasks: Task[] = [
  {
    id: 'task-1',
    title: 'Set Up Development Environment',
    description: 'Prepare the technical environment where the website will be built.',
    priority: 'high',
    status: 'todo',
    assignees: [
      { id: '1', name: 'John Doe', avatar: 'JD', color: 'bg-blue-500' },
      { id: '2', name: 'Mike Chen', avatar: 'MC', color: 'bg-green-500' }
    ],
    dueDate: 'Nov 2nd, 2024',
    progress: 0,
    linkedTasks: ['task-2', 'task-3'],
    comments: 2,
    attachments: 0
  },
  {
    id: 'task-2',
    title: 'Create Initial Wireframes',
    description: 'Develop the basic structure and layout of the website\'s key pages.',
    priority: 'high',
    status: 'progress',
    assignees: [
      { id: '3', name: 'Sarah Wilson', avatar: 'SW', color: 'bg-purple-500' }
    ],
    dueDate: 'Nov 3rd, 2024',
    progress: 80,
    linkedTasks: ['task-1'],
    comments: 2,
    attachments: 6
  },
  {
    id: 'task-3',
    title: 'Gather Requirements',
    description: 'Collect all necessary information, assets, and specifications for the website.',
    priority: 'medium',
    status: 'done',
    assignees: [
      { id: '4', name: 'Amanda Faris', avatar: 'AF', color: 'bg-orange-500' }
    ],
    dueDate: 'Nov 2nd, 2024',
    progress: 100,
    linkedTasks: ['task-1', 'task-4'],
    comments: 3,
    attachments: 9
  },
  {
    id: 'task-4',
    title: 'Design High-Fidelity Mockups',
    description: 'Create detailed mockups that represent the final design of the website.',
    priority: 'medium',
    status: 'progress',
    assignees: [
      { id: '1', name: 'John Doe', avatar: 'JD', color: 'bg-blue-500' },
      { id: '3', name: 'Sarah Wilson', avatar: 'SW', color: 'bg-purple-500' }
    ],
    dueDate: 'Nov 2nd, 2024',
    progress: 0,
    linkedTasks: ['task-3'],
    comments: 6,
    attachments: 1
  },
  {
    id: 'task-5',
    title: 'Develop UI Concepts',
    description: 'Craft the visual design concepts that will define the look and feel of the website.',
    priority: 'medium',
    status: 'progress',
    assignees: [
      { id: '1', name: 'John Doe', avatar: 'JD', color: 'bg-blue-500' },
      { id: '2', name: 'Mike Chen', avatar: 'MC', color: 'bg-green-500' }
    ],
    dueDate: 'Nov 3rd, 2024',
    progress: 50,
    linkedTasks: ['task-4'],
    comments: 5,
    attachments: 3
  },
  {
    id: 'task-6',
    title: 'Define Project Scope',
    description: 'Outline the project goals, deliverables, timeline, and constraints.',
    priority: 'low',
    status: 'done',
    assignees: [
      { id: '4', name: 'Amanda Faris', avatar: 'AF', color: 'bg-orange-500' }
    ],
    dueDate: 'Nov 2nd, 2024',
    progress: 100,
    linkedTasks: [],
    comments: 5,
    attachments: 2
  }
];

const priorityColors = {
  low: 'bg-green-100 text-green-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-red-100 text-red-800'
};

const statusColors = {
  todo: 'bg-gray-100 text-gray-800',
  progress: 'bg-blue-100 text-blue-800',
  review: 'bg-purple-100 text-purple-800',
  done: 'bg-green-100 text-green-800'
};

export function ListView() {
  const [selectedTasks, setSelectedTasks] = useState<string[]>([]);

  const toggleTaskSelection = (taskId: string) => {
    setSelectedTasks(prev => 
      prev.includes(taskId) 
        ? prev.filter(id => id !== taskId)
        : [...prev, taskId]
    );
  };

  const selectAllTasks = () => {
    setSelectedTasks(selectedTasks.length === tasks.length ? [] : tasks.map(task => task.id));
  };

  return (
    <div className="p-6 h-full overflow-auto">
      <TooltipProvider>
        <div className="bg-white rounded-lg border">
          {/* Table Header */}
          <div className="border-b p-4">
            <div className="flex items-center gap-4">
              <Checkbox 
                checked={selectedTasks.length === tasks.length}
                onCheckedChange={selectAllTasks}
              />
              <div className="flex items-center gap-2">
                <span className="font-medium">
                  {selectedTasks.length > 0 
                    ? `${selectedTasks.length} selected`
                    : `${tasks.length} tasks`
                  }
                </span>
                {selectedTasks.length > 0 && (
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">Update Status</Button>
                    <Button variant="outline" size="sm">Assign</Button>
                    <Button variant="outline" size="sm">Delete</Button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Table Content */}
          <div className="divide-y">
            {tasks.map((task) => (
              <div key={task.id} className="p-4 hover:bg-gray-50 transition-colors">
                <div className="flex items-center gap-4">
                  {/* Checkbox */}
                  <Checkbox 
                    checked={selectedTasks.includes(task.id)}
                    onCheckedChange={() => toggleTaskSelection(task.id)}
                  />

                  {/* Task Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex-1 min-w-0">
                        <h3 className="font-medium truncate">{task.title}</h3>
                        {task.description && (
                          <p className="text-sm text-muted-foreground mt-1 line-clamp-1">
                            {task.description}
                          </p>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-2 ml-4">
                        {/* Priority */}
                        <Badge variant="secondary" className={priorityColors[task.priority]}>
                          {task.priority}
                        </Badge>
                        
                        {/* Status */}
                        <Badge variant="secondary" className={statusColors[task.status]}>
                          {task.status}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      {/* Left Section */}
                      <div className="flex items-center gap-4">
                        {/* Assignees */}
                        <div className="flex -space-x-2">
                          {task.assignees.slice(0, 3).map((assignee) => (
                            <Tooltip key={assignee.id}>
                              <TooltipTrigger>
                                <Avatar className="w-6 h-6 border-2 border-background">
                                  <AvatarFallback className={`${assignee.color} text-white text-xs`}>
                                    {assignee.avatar}
                                  </AvatarFallback>
                                </Avatar>
                              </TooltipTrigger>
                              <TooltipContent>
                                <p>{assignee.name}</p>
                              </TooltipContent>
                            </Tooltip>
                          ))}
                          {task.assignees.length > 3 && (
                            <div className="w-6 h-6 bg-muted border-2 border-background rounded-full flex items-center justify-center">
                              <span className="text-xs text-muted-foreground">
                                +{task.assignees.length - 3}
                              </span>
                            </div>
                          )}
                        </div>

                        {/* Due Date */}
                        {task.dueDate && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Calendar className="w-3 h-3" />
                            {task.dueDate}
                          </div>
                        )}

                        {/* Linked Tasks */}
                        {task.linkedTasks && task.linkedTasks.length > 0 && (
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <LinkIcon className="w-3 h-3" />
                                {task.linkedTasks.length}
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>{task.linkedTasks.length} linked task{task.linkedTasks.length !== 1 ? 's' : ''}</p>
                            </TooltipContent>
                          </Tooltip>
                        )}
                      </div>

                      {/* Right Section */}
                      <div className="flex items-center gap-4">
                        {/* Progress */}
                        {task.progress !== undefined && task.progress > 0 && (
                          <div className="flex items-center gap-2 min-w-24">
                            <Progress value={task.progress} className="h-2 w-16" />
                            <span className="text-xs text-muted-foreground min-w-8">
                              {task.progress}%
                            </span>
                          </div>
                        )}

                        {/* Comments & Attachments */}
                        <div className="flex items-center gap-3 text-muted-foreground">
                          {task.comments && task.comments > 0 && (
                            <div className="flex items-center gap-1 text-xs">
                              <MessageCircle className="w-3 h-3" />
                              {task.comments}
                            </div>
                          )}
                          {task.attachments && task.attachments > 0 && (
                            <div className="flex items-center gap-1 text-xs">
                              <Paperclip className="w-3 h-3" />
                              {task.attachments}
                            </div>
                          )}
                        </div>

                        {/* Actions */}
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm" className="h-6 w-6 p-0">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>Edit Task</DropdownMenuItem>
                            <DropdownMenuItem>Duplicate</DropdownMenuItem>
                            <DropdownMenuItem>Move to...</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </TooltipProvider>
    </div>
  );
}