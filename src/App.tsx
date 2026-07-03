import { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { ProjectHeader } from './components/ProjectHeader';
import { KanbanBoard } from './components/KanbanBoard';
import { ListView } from './components/ListView';
import { CalendarView } from './components/CalendarView';
import { OverviewDashboard } from './components/OverviewDashboard';
import { NotificationPanel } from './components/NotificationPanel';
import { TopNotificationBar } from './components/TopNotificationBar';
import { AddTeamMemberDialog } from './components/AddTeamMemberDialog';
import { Toaster } from './components/ui/sonner';

type ViewType = 'overview' | 'kanban' | 'activities' | 'timeline';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('kanban');
  const [currentProject, setCurrentProject] = useState('My Kanban Project');
  const [showAddMemberDialog, setShowAddMemberDialog] = useState(false);
  const [showNotificationPanel, setShowNotificationPanel] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      title: 'New Team Member',
      message: 'Sarah joined the My Kanban Project',
      subtitle: 'Welcome Sarah',
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      type: 'team' as const,
      taskId: 'team-1',
      avatar: 'S',
      avatarColor: 'bg-purple-500',
      action: 'Team Update',
      isRead: false
    },
    {
      id: '2',
      title: 'Task Completed',
      message: 'John completed "UX Research Phase"',
      subtitle: 'View Task',
      timestamp: new Date(Date.now() - 10 * 60 * 1000),
      type: 'completion' as const,
      taskId: 'task-1',
      avatar: 'J',
      avatarColor: 'bg-blue-500',
      action: 'Task Update',
      isRead: false
    },
    {
      id: '3',
      title: 'Auto-Update Triggered',
      message: 'Linked tasks updated automatically when "Design Review" was completed',
      subtitle: 'View Details',
      timestamp: new Date(Date.now() - 15 * 60 * 1000),
      type: 'auto-update' as const,
      taskId: 'task-2',
      action: 'View Changes',
      isRead: true
    },
  ]);

  // Top notification bar state
  const [topNotifications, setTopNotifications] = useState([
    {
      id: 'top-1',
      type: 'success' as const,
      message: '🎉 Welcome to Plethora! Your project management workspace is ready.',
      action: {
        label: 'Get Started',
        onClick: () => console.log('Getting started')
      }
    }
  ]);

  // Calculate unread notification count
  const unreadNotificationCount = notifications.filter(n => !n.isRead).length;

  // Simulate real-time notifications
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.1) {
        const notificationTypes = [
          {
            title: 'Task Completed',
            message: 'Team member completed a task',
            type: 'completion' as const,
            avatar: 'T',
            avatarColor: 'bg-green-500',
            action: 'Task Update'
          },
          {
            title: 'New Team Member',
            message: 'New member joined the project',
            type: 'team' as const,
            avatar: 'N',
            avatarColor: 'bg-purple-500',
            action: 'Team Update'
          },
          {
            title: 'Auto-Update',
            message: 'Linked tasks were automatically updated',
            type: 'auto-update' as const,
            action: 'View Changes'
          }
        ];
        
        const randomType = notificationTypes[Math.floor(Math.random() * notificationTypes.length)];
        const newNotification = {
          id: Date.now().toString(),
          title: randomType.title,
          message: randomType.message,
          subtitle: randomType.type === 'team' ? 'Welcome!' : 'View Task',
          timestamp: new Date(),
          type: randomType.type,
          taskId: `task-${Math.floor(Math.random() * 10)}`,
          avatar: randomType.avatar,
          avatarColor: randomType.avatarColor,
          action: randomType.action,
          isRead: false
        };
        setNotifications(prev => [newNotification, ...prev.slice(0, 9)]);

        // Add top notification for task completions
        if (randomType.type === 'completion') {
          const topNotification = {
            id: `top-${Date.now()}`,
            type: 'completion' as const,
            message: '✅ Task completed successfully - linked tasks have been auto-updated',
            action: {
              label: 'View Details',
              onClick: () => console.log('View completion details')
            }
          };
          setTopNotifications(prev => [topNotification, ...prev.slice(0, 2)]);
        }
      }
    }, 25000);

    return () => clearInterval(interval);
  }, []);

  const renderCurrentView = () => {
    switch (currentView) {
      case 'overview':
        return <OverviewDashboard />;
      case 'kanban':
        return <KanbanBoard />;
      case 'activities':
        return <ListView />;
      case 'timeline':
        return <CalendarView />;
      default:
        return <KanbanBoard />;
    }
  };

  return (
    <div className="size-full flex bg-background">
      <Sidebar 
        currentProject={currentProject}
        onProjectChange={setCurrentProject}
      />
      
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Top Notification Bar */}
        <TopNotificationBar
          notifications={topNotifications}
          onDismiss={(id) => setTopNotifications(prev => prev.filter(n => n.id !== id))}
        />
        
        <ProjectHeader 
          currentView={currentView}
          onViewChange={setCurrentView}
          projectName={currentProject}
          onAddTeamMember={() => setShowAddMemberDialog(true)}
          onShowNotifications={() => setShowNotificationPanel(true)}
          notificationCount={unreadNotificationCount}
        />
        
        <div className="flex-1 overflow-hidden relative">
          {renderCurrentView()}
        </div>
      </main>

      {/* Center Popup Dialog for Add Team Member */}
      <AddTeamMemberDialog
        open={showAddMemberDialog}
        onOpenChange={setShowAddMemberDialog}
      />

      {/* Notification Panel */}
      <NotificationPanel
        notifications={notifications}
        onDismiss={(id) => setNotifications(prev => prev.filter(n => n.id !== id))}
        onNavigate={(taskId) => {
          console.log(`Navigate to task: ${taskId}`);
        }}
        isOpen={showNotificationPanel}
        onClose={() => setShowNotificationPanel(false)}
      />
      
      <Toaster />
    </div>
  );
}