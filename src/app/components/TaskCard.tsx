import { Calendar, MessageCircle, Paperclip, Link as LinkIcon, CheckSquare, Zap, Clock } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Progress } from './ui/progress';
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from './ui/tooltip';

interface Task {
  id: string;
  title: string;
  description?: string;
  priority: 'low' | 'medium' | 'high';
  status: 'todo' | 'progress' | 'review' | 'done';
  assignees: Array<{ id: string; name: string; avatar: string; color: string }>;
  dueDate?: string;
  progress?: { completed: number; total: number };
  linkedTasks?: string[];
  autoUpdated?: boolean;
  comments?: number;
  attachments?: number;
  lastUpdated?: Date;
}

interface TaskCardProps {
  task: Task;
  linkedTasks: Task[];
  isAutoUpdated?: boolean;
  autoUpdateHistory?: Array<{
    taskId: string;
    linkedTasks: string[];
    timestamp: Date;
  }>;
}

const priorityColors = {
  low: 'bg-green-100 text-green-700 border-green-200',
  medium: 'bg-yellow-100 text-yellow-700 border-yellow-200',
  high: 'bg-red-100 text-red-700 border-red-200'
};

const priorityDots = {
  low: 'bg-green-500',
  medium: 'bg-yellow-500',
  high: 'bg-red-500'
};

const priorityLabels = {
  low: '低',
  medium: '中',
  high: '高'
};

export function TaskCard({ task, linkedTasks, isAutoUpdated, autoUpdateHistory }: TaskCardProps) {
  const progressPercentage = task.progress ? (task.progress.completed / task.progress.total) * 100 : 0;
  const isCompleted = progressPercentage === 100;

  const formatTimeAgo = (date: Date) => {
    const now = new Date();
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
    
    if (diffInMinutes < 1) return '刚刚';
    if (diffInMinutes < 60) return `${diffInMinutes}分钟前`;
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}小时前`;
    return `${Math.floor(diffInMinutes / 1440)}天前`;
  };

  const getAutoUpdateTooltipContent = () => {
    const relevantHistory = autoUpdateHistory?.filter(h => 
      h.taskId === task.id || h.linkedTasks.includes(task.id)
    ) || [];

    if (relevantHistory.length === 0 && linkedTasks.length === 0) return null;

    return (
      <div className="space-y-3 max-w-sm">
        {isAutoUpdated && (
          <div className="pb-2 border-b border-gray-200">
            <div className="flex items-center gap-2 mb-1">
              <Zap className="w-3 h-3 text-[#4056F4]" />
              <span className="text-xs font-medium text-[#4056F4]">已自动更新</span>
            </div>
            <p className="text-xs text-gray-600">
              由于关联任务发生变化，此任务已自动更新。
            </p>
          </div>
        )}
        
        {linkedTasks.length > 0 && (
          <div>
            <p className="text-xs font-medium text-gray-900 mb-2">关联任务 ({linkedTasks.length}):</p>
            <div className="space-y-1">
              {linkedTasks.slice(0, 3).map((linkedTask) => (
                <div key={linkedTask.id} className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full ${priorityDots[linkedTask.priority]}`} />
                  <span className="text-xs text-gray-600 truncate">{linkedTask.title}</span>
                </div>
              ))}
              {linkedTasks.length > 3 && (
                <p className="text-xs text-gray-500">+{linkedTasks.length - 3} 更多</p>
              )}
            </div>
          </div>
        )}

        {relevantHistory.length > 0 && (
          <div className="pt-2 border-t border-gray-200">
            <p className="text-xs font-medium text-gray-900 mb-2">最近自动更新：</p>
            <div className="space-y-1">
              {relevantHistory.slice(0, 2).map((history, index) => (
                <div key={index} className="flex items-center gap-2">
                  <Clock className="w-3 h-3 text-gray-400" />
                  <span className="text-xs text-gray-600">
                    {formatTimeAgo(history.timestamp)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    );
  };

  return (
    <TooltipProvider>
      <Card className={`p-4 task-card-hover cursor-pointer bg-white border border-plethora-gray-200 rounded-xl relative overflow-hidden ${
        isAutoUpdated 
          ? 'ring-2 ring-[#4056F4] bg-[#4056F4]/5 shadow-lg animate-smooth-glow' 
          : ''
      }`}>
        {/* 自动-update animation overlay */}
        {isAutoUpdated && (
          <div className="absolute inset-0 bg-gradient-to-r from-[#4056F4]/10 to-transparent animate-pulse-slow pointer-events-none" />
        )}

        {/* Header with 优先级 and 自动-update indicator */}
        <div className="flex justify-between items-start mb-3 relative z-10">
          <Badge 
            variant="outline" 
            className={`text-xs font-medium px-2 py-1 ${priorityColors[task.priority]} capitalize`}
          >
            <div className={`w-2 h-2 rounded-full mr-1 ${priorityDots[task.priority]}`} />
            {priorityLabels[task.priority]}
          </Badge>
          
          {isAutoUpdated && (
            <Tooltip>
              <TooltipTrigger>
                <div className="flex items-center gap-1 px-2 py-1 bg-[#4056F4]/10 rounded-full animate-bounce-in">
                  <Zap className="w-3 h-3 text-[#4056F4] animate-pulse" />
                  <span className="text-xs text-[#4056F4] font-medium">自动</span>
                </div>
              </TooltipTrigger>
              <TooltipContent>
                <p className="text-xs">由关联任务自动更新</p>
              </TooltipContent>
            </Tooltip>
          )}
        </div>

        {/* Task Title */}
        <h4 className="font-medium text-plethora-gray-900 mb-2 leading-tight relative z-10">{task.title}</h4>
        
        {/* Task Description */}
        {task.description && (
          <p className="text-sm text-plethora-gray-600 mb-4 leading-relaxed line-clamp-2 relative z-10">
            {task.description}
          </p>
        )}

        {/* 检查清单 Progress */}
        {task.progress && (
          <div className="mb-4 relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <CheckSquare className={`w-4 h-4 ${isCompleted ? 'text-plethora-success' : 'text-plethora-gray-400'}`} />
              <span className={`text-sm ${isCompleted ? 'text-plethora-success font-medium' : 'text-plethora-gray-500'}`}>
                检查清单 {task.progress.completed}/{task.progress.total}
              </span>
              {isCompleted && (
                <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200 animate-bounce-in">
                  完成
                </Badge>
              )}
            </div>
            <div className="w-full bg-plethora-gray-200 rounded-full h-2">
              <div 
                className={`h-2 rounded-full transition-all duration-500 ${
                  isCompleted ? 'bg-plethora-success' : 'bg-[#4056F4]'
                }`}
                style={{ width: `${progressPercentage}%` }}
              />
            </div>
          </div>
        )}

        {/* 关联任务 Indicator with Enhanced Tooltip */}
        {linkedTasks.length > 0 && (
          <Tooltip>
            <TooltipTrigger asChild>
              <div className="flex items-center text-xs text-plethora-gray-500 mb-3 p-2 bg-plethora-gray-50 rounded-lg hover:bg-[#4056F4]/5 transition-colors cursor-help relative z-10">
                <LinkIcon className="w-3 h-3 mr-1" />
                <span className="font-medium">{linkedTasks.length} 个关联任务</span>
                {isAutoUpdated && (
                  <Zap className="w-3 h-3 ml-2 text-[#4056F4]" />
                )}
              </div>
            </TooltipTrigger>
            <TooltipContent side="left" className="max-w-sm">
              {getAutoUpdateTooltipContent()}
            </TooltipContent>
          </Tooltip>
        )}

        {/* Bottom Section */}
        <div className="flex items-center justify-between pt-2 relative z-10">
          {/* Left side - 分配ees and Stats */}
          <div className="flex items-center gap-3">
            {/* 分配ees */}
            <div className="flex -space-x-2">
              {task.assignees.slice(0, 2).map((assignee) => (
                <Tooltip key={assignee.id}>
                  <TooltipTrigger>
                    <Avatar className="w-6 h-6 border-2 border-white">
                      <AvatarFallback className={`${assignee.color} text-white text-xs font-medium`}>
                        {assignee.avatar}
                      </AvatarFallback>
                    </Avatar>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p className="text-xs">{assignee.name}</p>
                  </TooltipContent>
                </Tooltip>
              ))}
              {task.assignees.length > 2 && (
                <div className="w-6 h-6 bg-plethora-gray-100 border-2 border-white rounded-full flex items-center justify-center">
                  <span className="text-xs text-plethora-gray-600 font-medium">
                    +{task.assignees.length - 2}
                  </span>
                </div>
              )}
            </div>

            {/* Stats */}
            <div className="flex items-center gap-3">
              {task.comments && task.comments > 0 && (
                <div className="flex items-center gap-1 text-xs text-plethora-gray-500">
                  <MessageCircle className="w-3 h-3" />
                  <span>{task.comments}</span>
                </div>
              )}
              {task.attachments && task.attachments > 0 && (
                <div className="flex items-center gap-1 text-xs text-plethora-gray-500">
                  <Paperclip className="w-3 h-3" />
                  <span>{task.attachments}</span>
                </div>
              )}
            </div>
          </div>

          {/* Right side - 截止：Date */}
          {task.dueDate && (
            <div className="flex items-center gap-1 text-xs text-plethora-gray-500">
              <Calendar className="w-3 h-3" />
              <span>{task.dueDate}</span>
            </div>
          )}
        </div>

        {/* Last 更新于 Indicator */}
        {task.lastUpdated && (
          <div className="mt-2 pt-2 border-t border-plethora-gray-100 relative z-10">
            <span className="text-xs text-plethora-gray-400">
              更新于 {formatTimeAgo(task.lastUpdated)}
            </span>
          </div>
        )}
      </Card>
    </TooltipProvider>
  );
}
