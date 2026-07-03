import { useState, useEffect, forwardRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Bell, CheckCircle, UserPlus, Clock, Zap, ArrowRight, MarkdownIcon } from 'lucide-react';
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

interface NotificationPanelProps {
  notifications: Notification[];
  onDismiss: (id: string) => void;
  onNavigate: (taskId: string) => void;
  isOpen: boolean;
  onClose: () => void;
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
      className={`p-4 hover:shadow-md transition-all bg-white border relative overflow-hidden cursor-pointer ${getNotificationColor(notification.type)} ${
        !notification.isRead ? 'ring-1 ring-[#4056F4]/20' : ''
      }`}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={handleNavigate}
    >
      {/* Unread indicator */}
      {!notification.isRead && (
        <div className="absolute top-3 right-3 w-2 h-2 bg-[#4056F4] rounded-full" />
      )}

      <div className="flex items-start gap-3">
        {/* Notification Icon or Avatar */}
        <div className="flex-shrink-0">
          {notification.avatar ? (
            <Avatar className="w-8 h-8">
              <AvatarFallback className={`${notification.avatarColor} text-white text-xs font-medium`}>
                {notification.avatar}
              </AvatarFallback>
            </Avatar>
          ) : (
            <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
              notification.type === 'completion' ? 'bg-green-100' :
              notification.type === 'team' ? 'bg-blue-100' :
              notification.type === 'auto-update' ? 'bg-[#4056F4]/10' :
              'bg-gray-100'
            }`}>
              <Icon className={`w-4 h-4 ${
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
          <div className="flex items-center justify-between mb-2">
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
                className="h-6 w-6 p-0 hover:bg-plethora-gray-100 rounded-full"
                onClick={handleDismiss}
              >
                <X className="w-3 h-3" />
              </Button>
            </motion.div>
          </div>
          
          {/* Message */}
          <p className="text-sm text-plethora-gray-600 mb-3 leading-relaxed">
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
                className="h-7 px-3 text-xs text-[#4056F4] hover:bg-[#4056F4]/10 font-medium"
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

export function NotificationPanel({ notifications, onDismiss, onNavigate, isOpen, onClose }: NotificationPanelProps) {
  const [unreadCount, setUnreadCount] = useState(0);

  useEffect(() => {
    const unread = notifications.filter(n => !n.isRead).length;
    setUnreadCount(unread);
  }, [notifications]);

  const handleDismissNotification = (id: string) => {
    onDismiss(id);
  };

  const handleNavigateToTask = (taskId: string) => {
    onNavigate(taskId);
    onClose(); // Close panel after navigation
  };

  const handleMarkAllAsRead = () => {
    notifications.forEach(n => n.isRead = true);
    setUnreadCount(0);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40"
            onClick={onClose}
          />

          {/* Notification Panel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: -20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -20 }}
            transition={{ duration: 0.2 }}
            className="fixed top-20 right-6 w-96 max-h-[calc(100vh-6rem)] bg-white rounded-xl shadow-xl z-50 overflow-hidden"
          >
            {/* Header */}
            <div className="p-4 border-b border-plethora-gray-200 bg-plethora-gray-50">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-[#4056F4]/10 rounded-lg flex items-center justify-center">
                    <Bell className="w-4 h-4 text-[#4056F4]" />
                  </div>
                  <div className="flex items-center gap-2">
                    <h3 className="font-medium text-plethora-gray-900">Notifications</h3>
                    {unreadCount > 0 && (
                      <Badge variant="secondary" className="bg-[#4056F4] text-white text-xs px-2 py-1">
                        {unreadCount} new
                      </Badge>
                    )}
                  </div>
                </div>
                
                <div className="flex items-center gap-2">
                  {unreadCount > 0 && (
                    <Button
                      variant="ghost"
                      size="sm"
                      className="h-7 px-3 text-xs text-[#4056F4] hover:bg-[#4056F4]/10"
                      onClick={handleMarkAllAsRead}
                    >
                      Mark all read
                    </Button>
                  )}
                  
                  <Button
                    variant="ghost"
                    size="sm"
                    className="h-7 w-7 p-0 text-plethora-gray-500 hover:text-plethora-gray-700 hover:bg-plethora-gray-100 rounded-full"
                    onClick={onClose}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Notifications List */}
            <div className="p-3 space-y-2 overflow-y-auto max-h-[calc(100vh-12rem)] custom-scrollbar">
              <AnimatePresence mode="popLayout">
                {notifications.map((notification) => (
                  <motion.div
                    key={notification.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20, transition: { duration: 0.2 } }}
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
        </>
      )}
    </AnimatePresence>
  );
}