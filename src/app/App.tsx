import { useState, useEffect } from 'react';
import { Sidebar } from './components/Sidebar';
import { ProjectHeader } from './components/ProjectHeader';
import {
  ProScriptClientsView,
  ProScriptDashboardView,
  ProScriptKnowledgeView,
  ProScriptOfficialDataView,
  ProScriptWorkbenchView,
} from './components/ProScriptViews';
import { NotificationPanel } from './components/NotificationPanel';
import { TopNotificationBar } from './components/TopNotificationBar';
import { AddTeamMemberDialog } from './components/AddTeamMemberDialog';
import { Toaster } from './components/ui/sonner';

type ViewType = 'dashboard' | 'workbench' | 'clients' | 'knowledge' | 'official';
type TopNotification = {
  id: string;
  type: 'success' | 'info' | 'warning' | 'completion' | 'team' | 'auto-update';
  message: string;
  action?: {
    label: string;
    onClick: () => void;
  };
};

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  const [currentProject, setCurrentProject] = useState('ProScript 工作中台');
  const [showAddMemberDialog, setShowAddMemberDialog] = useState(false);
  const [showNotificationPanel, setShowNotificationPanel] = useState(false);
  const [notifications, setNotifications] = useState([
    {
      id: '1',
      title: '新团队成员',
      message: 'Sarah 加入了我的看板项目',
      subtitle: '欢迎 Sarah',
      timestamp: new Date(Date.now() - 5 * 60 * 1000),
      type: 'team' as const,
      taskId: 'team-1',
      avatar: 'S',
      avatarColor: 'bg-cyan-500',
      action: '团队更新',
      isRead: false
    },
    {
      id: '2',
      title: '任务已完成',
      message: 'John 完成了“UX 研究阶段”',
      subtitle: '查看任务',
      timestamp: new Date(Date.now() - 10 * 60 * 1000),
      type: 'completion' as const,
      taskId: 'task-1',
      avatar: 'J',
      avatarColor: 'bg-blue-500',
      action: '任务更新',
      isRead: false
    },
    {
      id: '3',
      title: '已触发自动更新',
      message: '“设计评审”完成后，关联任务已自动更新',
      subtitle: '查看详情',
      timestamp: new Date(Date.now() - 15 * 60 * 1000),
      type: 'auto-update' as const,
      taskId: 'task-2',
      action: '查看变更',
      isRead: true
    },
  ]);

  // Top notification bar state
  const [topNotifications, setTopNotifications] = useState<TopNotification[]>([]);

  // Calculate unread notification count
  const unreadNotificationCount = notifications.filter(n => !n.isRead).length;

  // Simulate real-time notifications
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() < 0.1) {
        const notificationTypes = [
          {
            title: '任务已完成',
            message: '团队成员完成了一项任务',
            type: 'completion' as const,
            avatar: 'T',
            avatarColor: 'bg-green-500',
            action: '任务更新'
          },
          {
            title: '新团队成员',
            message: '新成员加入了项目',
            type: 'team' as const,
            avatar: 'N',
            avatarColor: 'bg-cyan-500',
            action: '团队更新'
          },
          {
            title: '自动更新',
            message: '关联任务已自动更新',
            type: 'auto-update' as const,
            action: '查看变更'
          }
        ];
        
        const randomType = notificationTypes[Math.floor(Math.random() * notificationTypes.length)];
        const newNotification = {
          id: Date.now().toString(),
          title: randomType.title,
          message: randomType.message,
          subtitle: randomType.type === 'team' ? '欢迎！' : '查看任务',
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
            message: '✅ 任务已成功完成，关联任务已自动更新',
            action: {
              label: '查看详情',
              onClick: () => console.log('查看完成详情')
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
      case 'dashboard':
        return <ProScriptDashboardView />;
      case 'workbench':
        return <ProScriptWorkbenchView />;
      case 'clients':
        return <ProScriptClientsView />;
      case 'knowledge':
        return <ProScriptKnowledgeView />;
      case 'official':
        return <ProScriptOfficialDataView />;
      default:
        return <ProScriptDashboardView />;
    }
  };

  return (
    <div className="size-full flex bg-[radial-gradient(circle_at_12%_10%,rgba(255,255,255,0.62),transparent_30%),radial-gradient(circle_at_86%_8%,rgba(186,230,253,0.42),transparent_28%),linear-gradient(135deg,#EAF6FF_0%,#DDF1FF_46%,#CFEFFF_100%)]">
      <Sidebar 
        currentProject={currentProject}
        onProjectChange={setCurrentProject}
        currentView={currentView}
        onViewChange={setCurrentView}
      />
      
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Top Notification Bar */}
        <TopNotificationBar
          notifications={topNotifications}
          onDismiss={(id) => setTopNotifications(prev => prev.filter(n => n.id !== id))}
        />
        
        <ProjectHeader 
          projectName={currentProject}
          onAddTeamMember={() => setShowAddMemberDialog(true)}
          onShowNotifications={() => setShowNotificationPanel(true)}
          notificationCount={unreadNotificationCount}
        />
        
        <div className="flex-1 overflow-hidden relative">
          {renderCurrentView()}
        </div>
      </main>

      {/* Center Popup Dialog for 添加团队成员 */}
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
