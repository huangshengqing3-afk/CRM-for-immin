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
    title: '搭建开发环境',
    description: '准备网站开发所需的技术环境。',
    priority: 'high',
    status: 'todo',
    assignees: [
      { id: '1', name: 'John Doe', avatar: 'JD', color: 'bg-blue-500' },
      { id: '2', name: 'Mike Chen', avatar: 'MC', color: 'bg-green-500' }
    ],
    dueDate: '2024年11月2日',
    progress: 0,
    linkedTasks: ['task-2', 'task-3'],
    comments: 2,
    attachments: 0
  },
  {
    id: 'task-2',
    title: '创建初始线框图',
    description: 'Develop the basic structure and layout of the website\'s key pages.',
    priority: 'high',
    status: 'progress',
    assignees: [
      { id: '3', name: 'Sarah Wilson', avatar: 'SW', color: 'bg-purple-500' }
    ],
    dueDate: '2024年11月3日',
    progress: 80,
    linkedTasks: ['task-1'],
    comments: 2,
    attachments: 6
  },
  {
    id: 'task-3',
    title: '收集需求',
    description: '收集网站所需的信息、素材和规格说明。',
    priority: 'medium',
    status: 'done',
    assignees: [
      { id: '4', name: 'Amanda Faris', avatar: 'AF', color: 'bg-orange-500' }
    ],
    dueDate: '2024年11月2日',
    progress: 100,
    linkedTasks: ['task-1', 'task-4'],
    comments: 3,
    attachments: 9
  },
  {
    id: 'task-4',
    title: '设计高保真稿',
    description: '创建接近最终效果的详细设计稿。',
    priority: 'medium',
    status: 'progress',
    assignees: [
      { id: '1', name: 'John Doe', avatar: 'JD', color: 'bg-blue-500' },
      { id: '3', name: 'Sarah Wilson', avatar: 'SW', color: 'bg-purple-500' }
    ],
    dueDate: '2024年11月2日',
    progress: 0,
    linkedTasks: ['task-3'],
    comments: 6,
    attachments: 1
  },
  {
    id: 'task-5',
    title: '制定 UI 概念',
    description: '设计定义网站视觉风格的 UI 概念。',
    priority: 'medium',
    status: 'progress',
    assignees: [
      { id: '1', name: 'John Doe', avatar: 'JD', color: 'bg-blue-500' },
      { id: '2', name: 'Mike Chen', avatar: 'MC', color: 'bg-green-500' }
    ],
    dueDate: '2024年11月3日',
    progress: 50,
    linkedTasks: ['task-4'],
    comments: 5,
    attachments: 3
  },
  {
    id: 'task-6',
    title: '定义项目范围',
    description: '明确项目目标、交付物、时间线和限制。',
    priority: 'low',
    status: 'done',
    assignees: [
      { id: '4', name: 'Amanda Faris', avatar: 'AF', color: 'bg-orange-500' }
    ],
    dueDate: '2024年11月2日',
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

const priorityLabels = {
  low: '低',
  medium: '中',
  high: '高'
};

const statusLabels = {
  todo: '待办',
  progress: '进行中',
  review: '评审中',
  done: '已完成'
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
                    ? `${selectedTasks.length} 已选择`
                    : `${tasks.length} 个任务`
                  }
                </span>
                {selectedTasks.length > 0 && (
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">更新状态</Button>
                    <Button variant="outline" size="sm">分配</Button>
                    <Button variant="outline" size="sm">删除</Button>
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
                        {/* 优先级 */}
                        <Badge variant="secondary" className={priorityColors[task.priority]}>
                          {priorityLabels[task.priority]}
                        </Badge>
                        
                        {/* 状态 */}
                        <Badge variant="secondary" className={statusColors[task.status]}>
                          {statusLabels[task.status]}
                        </Badge>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      {/* Left Section */}
                      <div className="flex items-center gap-4">
                        {/* 分配ees */}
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

                        {/* 截止：Date */}
                        {task.dueDate && (
                          <div className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Calendar className="w-3 h-3" />
                            {task.dueDate}
                          </div>
                        )}

                        {/* 关联任务 */}
                        {task.linkedTasks && task.linkedTasks.length > 0 && (
                          <Tooltip>
                            <TooltipTrigger>
                              <div className="flex items-center gap-1 text-xs text-muted-foreground">
                                <LinkIcon className="w-3 h-3" />
                                {task.linkedTasks.length}
                              </div>
                            </TooltipTrigger>
                            <TooltipContent>
                              <p>{task.linkedTasks.length} 个关联任务</p>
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
                            <DropdownMenuItem>编辑任务</DropdownMenuItem>
                            <DropdownMenuItem>复制</DropdownMenuItem>
                            <DropdownMenuItem>移动到...</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">
                              删除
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
