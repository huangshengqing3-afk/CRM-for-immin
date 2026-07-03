import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, CheckCircle, UserPlus, Clock, Zap } from 'lucide-react';
import { Button } from './ui/button';

interface TopNotification {
  id: string;
  type: 'success' | 'info' | 'warning' | 'completion' | 'team' | 'auto-update';
  message: string;
  action?: {
    label: string;
    onClick: () => void;
  };
}

interface TopNotificationBarProps {
  notifications: TopNotification[];
  onDismiss: (id: string) => void;
}

const getNotificationIcon = (type: string) => {
  switch (type) {
    case 'completion':
    case 'success':
      return CheckCircle;
    case 'team':
      return UserPlus;
    case 'warning':
      return Clock;
    case 'auto-update':
      return Zap;
    default:
      return CheckCircle;
  }
};

const getNotificationStyle = (type: string) => {
  switch (type) {
    case 'completion':
    case 'success':
      return 'bg-green-50 border-green-200 text-green-800';
    case 'team':
    case 'info':
      return 'bg-blue-50 border-blue-200 text-blue-800';
    case 'warning':
      return 'bg-yellow-50 border-yellow-200 text-yellow-800';
    case 'auto-update':
      return 'bg-purple-50 border-purple-200 text-purple-800';
    default:
      return 'bg-gray-50 border-gray-200 text-gray-800';
  }
};

export function TopNotificationBar({ notifications, onDismiss }: TopNotificationBarProps) {
  const [currentNotification, setCurrentNotification] = useState<TopNotification | null>(null);

  useEffect(() => {
    if (notifications.length > 0 && !currentNotification) {
      setCurrentNotification(notifications[0]);
    } else if (notifications.length === 0) {
      setCurrentNotification(null);
    }
  }, [notifications, currentNotification]);

  const handleDismiss = () => {
    if (currentNotification) {
      onDismiss(currentNotification.id);
      setCurrentNotification(null);
      
      // Show next notification if available
      const nextNotifications = notifications.filter(n => n.id !== currentNotification.id);
      if (nextNotifications.length > 0) {
        setTimeout(() => {
          setCurrentNotification(nextNotifications[0]);
        }, 300);
      }
    }
  };

  const handleAction = () => {
    if (currentNotification?.action) {
      currentNotification.action.onClick();
      handleDismiss();
    }
  };

  if (!currentNotification) return null;

  const Icon = getNotificationIcon(currentNotification.type);
  const notificationStyle = getNotificationStyle(currentNotification.type);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -50 }}
        transition={{ duration: 0.3, ease: "easeOut" }}
        className={`border-b shadow-sm ${notificationStyle}`}
      >
        <div className="max-w-7xl mx-auto px-6 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Icon className="w-5 h-5 flex-shrink-0" />
              <p className="text-sm font-medium flex-1">
                {currentNotification.message}
              </p>
            </div>
            
            <div className="flex items-center gap-2">
              {currentNotification.action && (
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={handleAction}
                  className="text-sm h-7 px-3 hover:bg-white/50"
                >
                  {currentNotification.action.label}
                </Button>
              )}
              
              <Button
                variant="ghost"
                size="sm"
                onClick={handleDismiss}
                className="h-7 w-7 p-0 hover:bg-white/50 rounded-full"
              >
                <X className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}