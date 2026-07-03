import { useState, useEffect } from 'react';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import { TaskCard } from './TaskCard';
import { Plus, Zap, Sparkles, Trophy } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { toast } from 'sonner';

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

const initialTasks: Task[] = [
  // To-do (3 tasks)
  {
    id: 'task-1',
    title: 'Review UX Feedback',
    description: 'Using tools for upcoming design review. Analyze current feedback and provide recommendation.',
    priority: 'high',
    status: 'todo',
    assignees: [
      { id: '1', name: 'John Doe', avatar: 'JD', color: 'bg-blue-500' },
      { id: '2', name: 'Mike Chen', avatar: 'MC', color: 'bg-green-500' }
    ],
    dueDate: 'Mar 20',
    progress: { completed: 3, total: 4 },
    linkedTasks: ['task-2', 'task-5'],
    comments: 1,
    attachments: 2
  },
  {
    id: 'task-2',
    title: 'Site Map Website',
    description: 'Using tools for upcoming design review. Create comprehensive sitemap and navigation structure.',
    priority: 'low',
    status: 'todo',
    assignees: [
      { id: '3', name: 'Sarah Wilson', avatar: 'SW', color: 'bg-purple-500' }
    ],
    dueDate: 'Mar 20',
    progress: { completed: 0, total: 1 },
    linkedTasks: ['task-1'],
    comments: 1,
    attachments: 2
  },
  {
    id: 'task-3',
    title: 'Check User Flow',
    description: 'Using tools for upcoming design review. Analyze and optimize user journey mapping.',
    priority: 'low',
    status: 'todo',
    assignees: [
      { id: '4', name: 'Amanda Faris', avatar: 'AF', color: 'bg-orange-500' }
    ],
    dueDate: 'Mar 16',
    progress: { completed: 2, total: 3 },
    linkedTasks: [],
    comments: 2,
    attachments: 1
  },

  // On Progress (4 tasks)
  {
    id: 'task-4',
    title: 'Research Best Practices',
    description: 'Using tools for upcoming design review. Research industry best practices and competitors.',
    priority: 'low',
    status: 'progress',
    assignees: [
      { id: '1', name: 'John Doe', avatar: 'JD', color: 'bg-blue-500' },
      { id: '3', name: 'Sarah Wilson', avatar: 'SW', color: 'bg-purple-500' }
    ],
    dueDate: 'Mar 26',
    progress: { completed: 3, total: 12 },
    linkedTasks: ['task-1'],
    comments: 2,
    attachments: 3
  },
  {
    id: 'task-5',
    title: 'Develop For Team UX',
    description: 'Using tools for upcoming design review. Develop comprehensive UX strategy for team.',
    priority: 'medium',
    status: 'progress',
    assignees: [
      { id: '2', name: 'Mike Chen', avatar: 'MC', color: 'bg-green-500' }
    ],
    dueDate: 'Mar 15',
    progress: { completed: 2, total: 3 },
    linkedTasks: ['task-1', 'task-6'],
    comments: 5,
    attachments: 1
  },
  {
    id: 'task-6',
    title: 'Check Style Guide',
    description: 'Using tools for upcoming design review. Validate design consistency with established style guide.',
    priority: 'high',
    status: 'progress',
    assignees: [
      { id: '4', name: 'Amanda Faris', avatar: 'AF', color: 'bg-orange-500' }
    ],
    dueDate: 'Mar 22',
    progress: { completed: 2, total: 2 },
    linkedTasks: ['task-7'],
    comments: 2,
    attachments: 2
  },
  {
    id: 'task-7',
    title: 'Design Team Meeting',
    description: 'Weekly sync to align on project goals and deliverables.',
    priority: 'medium',
    status: 'progress',
    assignees: [
      { id: '1', name: 'John Doe', avatar: 'JD', color: 'bg-blue-500' },
      { id: '2', name: 'Mike Chen', avatar: 'MC', color: 'bg-green-500' }
    ],
    dueDate: 'Mar 18',
    progress: { completed: 1, total: 1 },
    linkedTasks: ['task-6'],
    comments: 3,
    attachments: 0
  },

  // In Review (3 tasks)
  {
    id: 'task-8',
    title: 'Wireframe Validation',
    description: 'Review and validate wireframes with stakeholders.',
    priority: 'high',
    status: 'review',
    assignees: [
      { id: '3', name: 'Sarah Wilson', avatar: 'SW', color: 'bg-purple-500' }
    ],
    dueDate: 'Mar 14',
    progress: { completed: 2, total: 2 },
    linkedTasks: [],
    comments: 4,
    attachments: 6
  },
  {
    id: 'task-9',
    title: 'User Testing Results',
    description: 'Analyze and compile user testing feedback.',
    priority: 'medium',
    status: 'review',
    assignees: [
      { id: '4', name: 'Amanda Faris', avatar: 'AF', color: 'bg-orange-500' }
    ],
    dueDate: 'Mar 20',
    progress: { completed: 1, total: 3 },
    linkedTasks: [],
    comments: 2,
    attachments: 4
  },
  {
    id: 'task-10',
    title: 'Design Documentation',
    description: 'Complete design system documentation.',
    priority: 'low',
    status: 'review',
    assignees: [
      { id: '1', name: 'John Doe', avatar: 'JD', color: 'bg-blue-500' }
    ],
    dueDate: 'Mar 25',
    progress: { completed: 3, total: 4 },
    linkedTasks: [],
    comments: 1,
    attachments: 8
  }
];

const columns = [
  { 
    id: 'todo', 
    title: 'To-do', 
    count: 3,
    color: 'bg-gray-50',
    textColor: 'text-plethora-gray-700',
    dotColor: 'bg-plethora-gray-400'
  },
  { 
    id: 'progress', 
    title: 'On Progress', 
    count: 4,
    color: 'bg-blue-50',
    textColor: 'text-[#4056F4]',
    dotColor: 'bg-[#4056F4]'
  },
  { 
    id: 'review', 
    title: 'In Review', 
    count: 3,
    color: 'bg-purple-50',
    textColor: 'text-purple-700',
    dotColor: 'bg-purple-500'
  },
  { 
    id: 'done', 
    title: 'Done', 
    count: 0,
    color: 'bg-green-50',
    textColor: 'text-green-700',
    dotColor: 'bg-green-500'
  }
];

interface FireworksProps {
  isVisible: boolean;
  taskTitle: string;
}

function Fireworks({ isVisible, taskTitle }: FireworksProps) {
  if (!isVisible) return null;

  // Create multiple firework bursts
  const fireworkPositions = [
    { x: '20%', y: '30%', delay: 0 },
    { x: '80%', y: '25%', delay: 0.3 },
    { x: '60%', y: '40%', delay: 0.6 },
    { x: '40%', y: '20%', delay: 0.9 },
    { x: '75%', y: '45%', delay: 1.2 }
  ];

  return (
    <div className="fixed inset-0 pointer-events-none z-50">
      {fireworkPositions.map((pos, index) => (
        <div
          key={index}
          className="firework absolute"
          style={{
            left: pos.x,
            top: pos.y,
            animationDelay: `${pos.delay}s`
          }}
        >
          {/* Central burst */}
          <div className="firework-center animate-firework-burst" />
          
          {/* Radiating sparks */}
          {Array.from({ length: 12 }).map((_, sparkIndex) => {
            const angle = (sparkIndex * 30) * (Math.PI / 180);
            const distance = 100 + Math.random() * 50;
            const dx = Math.cos(angle) * distance;
            const dy = Math.sin(angle) * distance;
            
            return (
              <div
                key={sparkIndex}
                className="firework-particle animate-firework-spark"
                style={{
                  background: `hsl(${Math.random() * 360}, 70%, 60%)`,
                  '--dx': `${dx}px`,
                  '--dy': `${dy}px`,
                  animationDelay: `${pos.delay + sparkIndex * 0.05}s`
                } as React.CSSProperties}
              />
            );
          })}
        </div>
      ))}
      
      {/* Congratulatory message */}
      <div className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-center animate-celebration-bounce">
        <div className="bg-white/95 backdrop-blur-sm border-2 border-green-200 rounded-xl p-6 shadow-2xl">
          <div className="flex items-center justify-center mb-3">
            <Trophy className="w-8 h-8 text-yellow-500 mr-2" />
            <span className="text-2xl">🎉</span>
          </div>
          <h3 className="text-xl font-bold text-green-700 mb-2">Task Completed!</h3>
          <p className="text-sm text-green-600 max-w-xs">
            Great job completing "{taskTitle}"
          </p>
        </div>
      </div>
    </div>
  );
}

export function KanbanBoard() {
  const [tasks, setTasks] = useState(initialTasks);
  const [recentlyUpdated, setRecentlyUpdated] = useState<string[]>([]);
  const [autoUpdateHistory, setAutoUpdateHistory] = useState<Array<{
    taskId: string;
    linkedTasks: string[];
    timestamp: Date;
  }>>([]);
  const [showFireworks, setShowFireworks] = useState(false);
  const [completedTaskTitle, setCompletedTaskTitle] = useState('');

  // Create fireworks animation
  const createFireworks = (taskTitle: string) => {
    setCompletedTaskTitle(taskTitle);
    setShowFireworks(true);
    
    // Hide fireworks after animation
    setTimeout(() => {
      setShowFireworks(false);
    }, 4000);
  };

  const handleDragEnd = (result: any) => {
    if (!result.destination) return;

    const { source, destination, draggableId } = result;
    
    if (source.droppableId === destination.droppableId && source.index === destination.index) {
      return;
    }

    const draggedTask = tasks.find(task => task.id === draggableId);
    if (!draggedTask) return;

    // Check if task is being moved to "done" status
    const isTaskCompletion = destination.droppableId === 'done';

    const updatedTasks = tasks.map(task => {
      if (task.id === draggableId) {
        const updatedTask = { 
          ...task, 
          status: destination.droppableId as Task['status'],
          lastUpdated: new Date()
        };
        
        // Auto-update linked tasks with smooth transitions
        const linkedTasksToUpdate = task.linkedTasks || [];
        if (linkedTasksToUpdate.length > 0) {
          setRecentlyUpdated(linkedTasksToUpdate);
          
          // Add to auto-update history
          setAutoUpdateHistory(prev => [{
            taskId: task.id,
            linkedTasks: linkedTasksToUpdate,
            timestamp: new Date()
          }, ...prev.slice(0, 9)]);

          // Show toast notification with different message for completion
          if (isTaskCompletion) {
            toast.success(
              `🎉 Task "${task.title}" completed!`,
              {
                description: `${linkedTasksToUpdate.length} linked task${linkedTasksToUpdate.length !== 1 ? 's' : ''} auto-updated`,
                action: {
                  label: "View",
                  onClick: () => console.log("View auto-update details"),
                },
              }
            );
          } else {
            toast.success(
              `Task "${task.title}" moved to ${destination.droppableId}`,
              {
                description: `${linkedTasksToUpdate.length} linked task${linkedTasksToUpdate.length !== 1 ? 's' : ''} auto-updated`,
                action: {
                  label: "View",
                  onClick: () => console.log("View auto-update details"),
                },
              }
            );
          }
        } else if (isTaskCompletion) {
          // Show completion toast even without linked tasks
          toast.success(`🎉 Task "${task.title}" completed!`);
        }
        
        // Trigger fireworks and congratulations for task completion
        if (isTaskCompletion) {
          createFireworks(task.title);
        }
        
        // Clear the highlight after 4 seconds
        setTimeout(() => {
          setRecentlyUpdated([]);
        }, 4000);
        
        return updatedTask;
      }

      // Auto-update linked tasks with smooth animation
      if (draggedTask.linkedTasks?.includes(task.id)) {
        return {
          ...task,
          autoUpdated: true,
          lastUpdated: new Date()
        };
      }

      return task;
    });

    setTasks(updatedTasks);

    // Clear auto-update flag after animation
    setTimeout(() => {
      setTasks(prev => prev.map(task => ({ ...task, autoUpdated: false })));
    }, 4000);
  };

  const getTasksByStatus = (status: string) => {
    return tasks.filter(task => task.status === status);
  };

  const getLinkedTasks = (taskId: string) => {
    const task = tasks.find(t => t.id === taskId);
    return tasks.filter(t => task?.linkedTasks?.includes(t.id));
  };

  // Update column counts dynamically
  const updatedColumns = columns.map(column => ({
    ...column,
    count: getTasksByStatus(column.id).length
  }));

  return (
    <div className="p-6 h-full overflow-x-auto bg-plethora-gray-50/30 relative">
      {/* Fireworks Component */}
      <Fireworks isVisible={showFireworks} taskTitle={completedTaskTitle} />

      {/* Auto-Update Indicator */}
      {recentlyUpdated.length > 0 && (
        <div className="mb-4 flex items-center gap-2 p-3 bg-[#4056F4]/10 border border-[#4056F4]/20 rounded-lg animate-bounce-in">
          <Zap className="w-4 h-4 text-[#4056F4] animate-pulse" />
          <span className="text-sm font-medium text-[#4056F4]">
            Auto-updating {recentlyUpdated.length} linked task{recentlyUpdated.length !== 1 ? 's' : ''}...
          </span>
        </div>
      )}

      <DragDropContext onDragEnd={handleDragEnd}>
        <div className="flex gap-6 min-w-max max-w-7xl mx-auto">
          {updatedColumns.map((column) => (
            <div key={column.id} className="w-80">
              {/* Column Header */}
              <div className="flex items-center gap-2 mb-4 px-1">
                <div className={`w-2 h-2 rounded-full ${column.dotColor}`} />
                <h3 className={`font-medium ${column.textColor}`}>{column.title}</h3>
                <Badge 
                  variant="secondary" 
                  className="bg-white/80 text-plethora-gray-600 border border-plethora-gray-200/50 font-normal"
                >
                  {column.count}
                </Badge>
              </div>

              <Droppable droppableId={column.id}>
                {(provided, snapshot) => (
                  <div
                    ref={provided.innerRef}
                    {...provided.droppableProps}
                    className={`space-y-3 min-h-96 rounded-lg p-2 transition-all duration-300 ${
                      snapshot.isDraggingOver 
                        ? column.id === 'done' 
                          ? 'bg-green-50/50 ring-2 ring-green-300/50 shadow-lg' 
                          : 'bg-[#4056F4]/5 ring-2 ring-[#4056F4]/20' 
                        : ''
                    }`}
                  >
                    {getTasksByStatus(column.id).map((task, index) => (
                      <Draggable key={task.id} draggableId={task.id} index={index}>
                        {(provided, snapshot) => (
                          <div
                            ref={provided.innerRef}
                            {...provided.draggableProps}
                            {...provided.dragHandleProps}
                            className={`transition-all duration-300 ${
                              snapshot.isDragging ? 'rotate-2 scale-105 shadow-2xl' : ''
                            } ${
                              recentlyUpdated.includes(task.id) 
                                ? 'ring-2 ring-[#4056F4] shadow-lg animate-pulse-slow' 
                                : ''
                            }`}
                          >
                            <TaskCard 
                              task={task} 
                              linkedTasks={getLinkedTasks(task.id)}
                              isAutoUpdated={recentlyUpdated.includes(task.id) || task.autoUpdated}
                              autoUpdateHistory={autoUpdateHistory.filter(h => 
                                h.taskId === task.id || h.linkedTasks.includes(task.id)
                              )}
                            />
                          </div>
                        )}
                      </Draggable>
                    ))}
                    {provided.placeholder}
                    
                    <Button
                      variant="ghost"
                      className={`w-full border-2 border-dashed transition-all duration-200 rounded-xl h-12 ${
                        column.id === 'done' 
                          ? 'border-green-300 hover:border-green-400 text-green-600 hover:text-green-700 bg-white/50 hover:bg-green-50'
                          : 'border-plethora-gray-300 hover:border-[#4056F4] text-plethora-gray-500 hover:text-[#4056F4] bg-white/50 hover:bg-[#4056F4]/5'
                      }`}
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Add Task
                    </Button>
                  </div>
                )}
              </Droppable>
            </div>
          ))}
        </div>
      </DragDropContext>
    </div>
  );
}