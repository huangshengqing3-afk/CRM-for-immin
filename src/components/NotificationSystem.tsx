import { useState, useEffect, forwardRef } from 'react';
import { motion, AnimatePresence, PanInfo } from 'motion/react';
import { X, Bell, CheckCircle, UserPlus, Clock, Zap, ArrowRight } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

interface Notification {
  id: string;
  title: string;
  message: string;
  subtitle?: string;
  timestamp: Date;
  type: 'team' | 'completion' | 'comment' | 'deadline' | 'auto-update';
  taskId?: string;
  relatedTasks?: string[];
  avatar?: string;
  avatarColor?: string;
  action?: string;
  priority?: 'low' | 'medium' | 'high';
  isRead?: boolean;
}

interface NotificationSystemProps {
  notifications: Notification[];
  onDismiss: (id: string) => void;
  onNavigate: (taskId: string) => void;
}

const getNotificationIcon = (type: string) => {
  switch (type) {
    case 'completion':
      return CheckCircle;
    case 'team':
      return UserPlus;
    case 'comment':
      return Bell;
    case 'deadline':
      return Clock;
    case 'auto-update':
      return Zap;
    default:
      return Bell;
  }
};

const getNotificationColor = (type: string) => {
  switch (type) {
    case 'completion':
      return 'bg-green-50 border-green-200';
    case 'team':
      return 'bg-blue-50 border-blue-200';
    case 'comment':
      return 'bg-purple-50 border-purple-200';
    case 'deadline':
      return 'bg-red-50 border-red-200';
    case 'auto-update':
      return 'bg-[#4056F4]/5 border-[#4056F4]/20';
    default:
      return 'bg-gray-50 border-gray-200';
  }
};

const formatTimestamp = (date: Date) => {
  const now = new Date();
  const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60));
  
  if (diffInMinutes < 1) return '1m ago';
  if (diffInMinutes < 60) return `${diffInMinutes}m ago`;
  if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`;
  return `${Math.floor(diffInMinutes / 1440)}d ago`;
};

const NotificationCard = forwardRef<HTMLDivElement, {
  notification: Notification;
  onDismiss: (id: string) => void;
  onNavigate: (taskId: string) => void;
}>(({ notification, onDismiss, onNavigate }, ref) => {
  const [isHovered, setIsHovered] = useState(false);
  const Icon = getNotificationIcon(notification.type);

  const handleNavigate = () => {
    if (notification.taskId) {
      onNavigate(notification.taskId);
    }
  };

  const handleDismiss = (e?: React.MouseEvent) => {
    e?.stopPropagation();
    onDismiss(notification.id);
  };

  return (
    <Card 
      ref={ref}
      className={`p-3 hover:shadow-md transition-all bg-white border relative overflow-hidden cursor-pointer ${getNotificationColor(notification.type)} ${
        !notification.isRead ? 'ring-1 ring-[#4056F4]/20' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleNavigate}
    >
      {/* Unread indicator */}
      {!notification.isRead && (
        <div className="absolute top-2 right-2 w-2 h-2 bg-[#4056F4] rounded-full" />
      )}

      <div className="flex items-start gap-3">
        {/* Notification Icon or Avatar */}
        <div className="flex-shrink-0">
          {notification.avatar ? (
            <Avatar className="w-7 h-7">
              <AvatarFallback className={`${notification.avatarColor} text-white text-xs font-medium`}>
                {notification.avatar}
              </AvatarFallback>
            </Avatar>
          ) : (
            <div className={`w-7 h-7 rounded-full flex items-center justify-center ${
              notification.type === 'completion' ? 'bg-green-100' :
              notification.type === 'team' ? 'bg-blue-100' :
              notification.type === 'auto-update' ? 'bg-[#4056F4]/10' :
              'bg-gray-100'
            }`}>
              <Icon className={`w-3 h-3 ${
                notification.type === 'completion' ? 'text-green-600' :
                notification.type === 'team' ? 'text-blue-600' :
                notification.type === 'auto-update' ? 'text-[#4056F4]' :
                'text-gray-600'
              }`} />
            </div>
          )}
        </div>
        
        <div className="flex-1 min-w-0">
          {/* Header with close button */}
          <div className="flex items-center justify-between mb-1">
            <span className="text-sm font-medium text-plethora-gray-900 truncate">
              {notification.title}
            </span>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: isHovered ? 1 : 0 }}
              transition={{ duration: 0.15 }}
            >
              <Button
                variant="ghost"
                size="sm"
                className="h-5 w-5 p-0 hover:bg-plethora-gray-100"
                onClick={handleDismiss}
              >
                <X className="w-3 h-3" />
              </Button>
            </motion.div>
          </div>
          
          {/* Message */}
          <p className="text-xs text-plethora-gray-600 mb-2 leading-relaxed line-clamp-2">
            {notification.message}
          </p>
          
          {/* Footer */}
          <div className="flex items-center justify-between">
            <span className="text-xs text-plethora-gray-400">
              {formatTimestamp(notification.timestamp)}
            </span>
            
            {notification.action && (
              <Button
                size="sm"
                variant="ghost"
                className="h-6 px-2 text-xs text-[#4056F4] hover:bg-[#4056F4]/10 font-medium"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNavigate();
                }}
              >
                {notification.action}
                <ArrowRight className="w-3 h-3 ml-1" />
              </Button>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
});

NotificationCard.displayName = 'NotificationCard';

export function NotificationSystem({ notifications, onDismiss, onNavigate }: NotificationSystemProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [unreadCount, setUnreadCount] = useState(0);
  const [autoHideTimer, setAutoHideTimer] = useState<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const unread = notifications.filter(n => !n.isRead).length;
    setUnreadCount(unread);

    // Auto-show panel when new notifications arrive
    if (notifications.length > 0 && !isVisible) {
      setIsVisible(true);

      // Auto-hide after 5 seconds
      const timer = setTimeout(() => {
        setIsVisible(false);
      }, 5000);

      setAutoHideTimer(timer);
    }

    return () => {
      if (autoHideTimer) {
        clearTimeout(autoHideTimer);
      }
    };
  }, [notifications, isVisible]);

  // Clear timer when manually interacting with panel
  const handleManualInteraction = () => {
    if (autoHideTimer) {
      clearTimeout(autoHideTimer);
      setAutoHideTimer(null);
    }
  };

  const handleToggleVisibility = () => {
    handleManualInteraction();
    setIsVisible(!isVisible);
  };

  const handleDismissNotification = (id: string) => {
    handleManualInteraction();
    onDismiss(id);
  };

  const handleNavigateToTask = (taskId: string) => {
    handleManualInteraction();
    onNavigate(taskId);
  };

  return (
    <>
      {/* Notification Toggle Button - Fixed position */}
      <div className="fixed top-4 right-4 z-50">
        <Button
          variant="outline"
          size="sm"
          onClick={handleToggleVisibility}
          className={`h-10 w-10 p-0 rounded-full shadow-lg bg-white border-plethora-gray-200 hover:bg-plethora-gray-50 ${
            unreadCount > 0 ? 'ring-2 ring-[#4056F4]/20' : ''
          }`}
        >
          <Bell className="w-4 h-4" />
          {unreadCount > 0 && (
            <div className="absolute -top-1 -right-1 w-5 h-5 bg-[#4056F4] text-white rounded-full flex items-center justify-center text-xs font-medium">
              {unreadCount > 9 ? '9+' : unreadCount}
            </div>
          )}
        </Button>
      </div>

      {/* Sliding Notification Panel */}
      <AnimatePresence>
        {isVisible && (
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className="fixed top-16 right-0 w-80 h-[calc(100vh-4rem)] bg-white border-l border-plethora-gray-200 shadow-xl z-40 overflow-hidden"
            onMouseEnter={handleManualInteraction}
            onMouseLeave={() => {
              // Restart auto-hide timer when mouse leaves
              if (!autoHideTimer) {
                const timer = setTimeout(() => {
                  setIsVisible(false);
                }, 3000);
                setAutoHideTimer(timer);
              }
            }}
          >
            {/* Header */}
            <div className="p-4 border-b border-plethora-gray-200 bg-plethora-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <h3 className="font-medium text-plethora-gray-900">Notifications</h3>
                  {unreadCount > 0 && (
                    <Badge variant="secondary" className="bg-[#4056F4] text-white text-xs px-2 py-1">
                      {unreadCount}
                    </Badge>
                  )}
                </div>
                
                <div className="flex items-center gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 w-7 p-0 text-plethora-gray-500 hover:text-plethora-gray-700"
                    onClick={() => {
                      // Mark all as read
                      notifications.forEach(n => n.isRead = true);
                      setUnreadCount(0);
                      handleManualInteraction();
                    }}
                  >
                    <CheckCircle className="w-4 h-4" />
                  </Button>
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 w-7 p-0 text-plethora-gray-500 hover:text-plethora-gray-700"
                    onClick={() => setIsVisible(false)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Notifications List */}
            <div className="p-3 space-y-2 overflow-y-auto h-full pb-20 custom-scrollbar">
              <AnimatePresence mode="popLayout">
                {notifications.map((notification) => (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 50, transition: { duration: 0.2 } }}
                    className="cursor-pointer"
                  >
                    <NotificationCard
                      notification={notification}
                      onDismiss={handleDismissNotification}
                      onNavigate={handleNavigateToTask}
                    />
                  </motion.div>
                ))}
              </AnimatePresence>
              
              {notifications.length === 0 && (
                <motion.div 
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex flex-col items-center justify-center py-12 text-center"
                >
                  <div className="w-16 h-16 bg-plethora-gray-100 rounded-full flex items-center justify-center mb-4">
                    <Bell className="w-8 h-8 text-plethora-gray-400" />
                  </div>
                  <p className="text-plethora-gray-600 text-sm font-medium mb-1">All caught up!</p>
                  <p className="text-plethora-gray-500 text-xs">No new notifications</p>
                </motion.div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}