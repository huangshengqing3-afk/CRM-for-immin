import { useState } from 'react';
import { ChevronLeft, ChevronRight, Calendar, Plus } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarFallback } from './ui/avatar';

interface Task {
  id: string;
  title: string;
  priority: 'low' | 'medium' | 'high';
  status: 'todo' | 'progress' | 'review' | 'done';
  assignees: Array<{ id: string; name: string; avatar: string; color: string }>;
  dueDate: Date;
}

// Generate sample 个任务 for calendar
const generateCalendarTasks = (): Task[] => {
  const tasks: Task[] = [];
  const now = new Date();
  
  // Sample 个任务 for the next few weeks
  const sampleTasks = [
    { title: '搭建开发环境', priority: 'high' as const, status: 'todo' as const },
    { title: '创建初始线框图', priority: 'high' as const, status: 'progress' as const },
    { title: '收集需求', priority: 'medium' as const, status: 'done' as const },
    { title: '设计高保真稿', priority: 'medium' as const, status: 'progress' as const },
    { title: '制定 UI 概念', priority: 'low' as const, status: 'review' as const },
    { title: '定义项目范围', priority: 'low' as const, status: 'done' as const },
    { title: '用户测试会议', priority: 'high' as const, status: 'todo' as const },
    { title: '代码评审会议', priority: 'medium' as const, status: 'progress' as const },
  ];

  const assignees = [
    { id: '1', name: 'John Doe', avatar: 'JD', color: 'bg-blue-500' },
    { id: '2', name: 'Mike Chen', avatar: 'MC', color: 'bg-green-500' },
    { id: '3', name: 'Sarah Wilson', avatar: 'SW', color: 'bg-purple-500' },
    { id: '4', name: 'Amanda Faris', avatar: 'AF', color: 'bg-orange-500' },
  ];

  sampleTasks.forEach((task, index) => {
    const dueDate = new Date(now);
    dueDate.setDate(now.getDate() + Math.floor(Math.random() * 30));
    
    tasks.push({
      id: `cal-task-${index + 1}`,
      title: task.title,
      priority: task.priority,
      status: task.status,
      assignees: [assignees[Math.floor(Math.random() * assignees.length)]],
      dueDate,
    });
  });

  return tasks;
};

const priorityColors = {
  low: 'bg-green-500',
  medium: 'bg-yellow-500',
  high: 'bg-red-500'
};

export function CalendarView() {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [tasks] = useState(generateCalendarTasks());

  const monthNames = [
    '一月', '二月', '三月', '四月', '五月', '六月',
    '七月', '八月', '九月', '十月', '十一月', '十二月'
  ];

  const daysOfWeek = ['周日', '周一', '周二', '周三', '周四', '周五', '周六'];

  const navigate周一th = (direction: 'prev' | 'next') => {
    setCurrentDate(prev => {
      const newDate = new Date(prev);
      if (direction === 'prev') {
        newDate.setMonth(prev.getMonth() - 1);
      } else {
        newDate.setMonth(prev.getMonth() + 1);
      }
      return newDate;
    });
  };

  const getDaysIn周一th = () => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const firstDayOfWeek = firstDay.getDay();
    const daysIn周一th = lastDay.getDate();

    const days = [];

    // Add empty cells for days before the first day of the month
    for (let i = 0; i < firstDayOfWeek; i++) {
      days.push(null);
    }

    // Add all days of the month
    for (let day = 1; day <= daysIn周一th; day++) {
      days.push(day);
    }

    return days;
  };

  const getTasksForDate = (day: number) => {
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return tasks.filter(task => {
      const taskDate = new Date(task.dueDate);
      return taskDate.toDateString() === date.toDateString();
    });
  };

  const is今天 = (day: number) => {
    const today = new Date();
    const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), day);
    return date.toDateString() === today.toDateString();
  };

  const days = getDaysIn周一th();

  return (
    <div className="p-6 h-full overflow-auto">
      <div className="max-w-7xl mx-auto">
        {/* Calendar Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <h2 className="text-2xl font-semibold">
              {monthNames[currentDate.getMonth()]} {currentDate.getFullYear()}
            </h2>
            <div className="flex items-center gap-1">
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate周一th('prev')}
              >
                <ChevronLeft className="w-4 h-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => navigate周一th('next')}
              >
                <ChevronRight className="w-4 h-4" />
              </Button>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setCurrentDate(new Date())}
            >
              今天
            </Button>
            <Button size="sm">
              <Plus className="w-4 h-4 mr-2" />
              添加事件
            </Button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="bg-white rounded-lg border overflow-hidden">
          {/* Days of Week Header */}
          <div className="grid grid-cols-7 border-b">
            {daysOfWeek.map((day) => (
              <div key={day} className="p-3 text-center font-medium text-muted-foreground bg-gray-50">
                {day}
              </div>
            ))}
          </div>

          {/* Calendar Days */}
          <div className="grid grid-cols-7">
            {days.map((day, index) => {
              const dayTasks = day ? getTasksForDate(day) : [];
              
              return (
                <div
                  key={index}
                  className={`min-h-32 p-2 border-r border-b relative ${
                    day ? 'hover:bg-gray-50 cursor-pointer' : 'bg-gray-100/50'
                  }`}
                >
                  {day && (
                    <>
                      {/* Day Number */}
                      <div className={`text-sm font-medium mb-1 ${
                        is今天(day) 
                          ? 'w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center'
                          : ''
                      }`}>
                        {day}
                      </div>

                      {/* Tasks */}
                      <div className="space-y-1">
                        {dayTasks.slice(0, 3).map((task) => (
                          <div
                            key={task.id}
                            className="text-xs p-1 rounded bg-gray-100 hover:bg-gray-200 transition-colors cursor-pointer"
                          >
                            <div className="flex items-center gap-1 mb-1">
                              <div className={`w-2 h-2 rounded-full ${priorityColors[task.priority]}`} />
                              <span className="truncate font-medium">{task.title}</span>
                            </div>
                            <div className="flex -space-x-1">
                              {task.assignees.map((assignee) => (
                                <Avatar key={assignee.id} className="w-4 h-4 border border-white">
                                  <AvatarFallback className={`${assignee.color} text-white text-xs`}>
                                    {assignee.avatar}
                                  </AvatarFallback>
                                </Avatar>
                              ))}
                            </div>
                          </div>
                        ))}
                        
                        {dayTasks.length > 3 && (
                          <div className="text-xs text-muted-foreground">
                            +{dayTasks.length - 3} 更多
                          </div>
                        )}
                      </div>
                    </>
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* Task Legend */}
        <div className="mt-4 flex items-center gap-4">
          <span className="text-sm font-medium">优先级:</span>
          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <span className="text-xs">高</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <span className="text-xs">中</span>
            </div>
            <div className="flex items-center gap-1">
              <div className="w-3 h-3 rounded-full bg-green-500" />
              <span className="text-xs">低</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}