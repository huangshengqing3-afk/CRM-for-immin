import { Calendar, Filter, Plus, Search, Share, UserPlus, Bell } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';

type ViewType = 'overview' | 'kanban' | 'activities' | 'timeline';

interface ProjectHeaderProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
  projectName: string;
  onAddTeamMember?: () => void;
  onShowNotifications?: () => void;
  notificationCount?: number;
}

const teamAvatars = [
  { id: '1', name: 'AF', color: 'bg-orange-500' },
  { id: '2', name: 'JD', color: 'bg-blue-500' },
  { id: '3', name: 'SW', color: 'bg-purple-500' },
  { id: '4', name: 'MC', color: 'bg-green-500' },
];

export function ProjectHeader({ 
  currentView, 
  onViewChange, 
  projectName, 
  onAddTeamMember,
  onShowNotifications,
  notificationCount = 0
}: ProjectHeaderProps) {
  return (
    <div className="border-b border-plethora-gray-200 bg-white">
      <div className="px-6 py-4">
        {/* Project Info */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-[#4056F4] to-purple-600 rounded-xl flex items-center justify-center">
                <span className="text-white text-lg">📋</span>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-plethora-gray-900">{projectName}</h1>
                <p className="text-sm text-plethora-gray-500">Track your project and goal with full AI Assistants</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Team Avatars */}
            <div className="flex -space-x-2 mr-4">
              {teamAvatars.map((avatar) => (
                <Avatar key={avatar.id} className="w-8 h-8 border-2 border-white">
                  <AvatarFallback className={`${avatar.color} text-white text-xs font-medium`}>
                    {avatar.name}
                  </AvatarFallback>
                </Avatar>
              ))}
              <div className="w-8 h-8 bg-plethora-gray-100 border-2 border-white rounded-full flex items-center justify-center">
                <span className="text-xs text-plethora-gray-500 font-medium">+2</span>
              </div>
            </div>
            
            {/* Notification Button */}
            <Button 
              variant="outline" 
              size="sm" 
              className="text-sm h-9 border-plethora-gray-200 text-plethora-gray-700 hover:bg-plethora-gray-50 relative"
              onClick={onShowNotifications}
            >
              <Bell className="w-4 h-4 mr-2" />
              Notifications
              {notificationCount > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs bg-[#4056F4] hover:bg-[#4056F4] border-0 flex items-center justify-center"
                >
                  {notificationCount > 9 ? '9+' : notificationCount}
                </Badge>
              )}
            </Button>
            
            {/* Add Team Member Button */}
            <Button 
              variant="outline" 
              size="sm" 
              className="text-sm h-9 border-plethora-gray-200 text-plethora-gray-700 hover:bg-plethora-gray-50"
              onClick={onAddTeamMember}
            >
              <UserPlus className="w-4 h-4 mr-2" />
              Add Member
            </Button>
            
            <Button variant="outline" size="sm" className="text-sm h-9 border-plethora-gray-200 text-plethora-gray-700 hover:bg-plethora-gray-50">
              <Share className="w-4 h-4 mr-2" />
              Share
            </Button>
          </div>
        </div>

        {/* Views and Controls */}
        <div className="flex items-center justify-between">
          <Tabs value={currentView} onValueChange={(value) => onViewChange(value as ViewType)}>
            <TabsList className="bg-plethora-gray-100 p-1 h-10">
              <TabsTrigger 
                value="overview" 
                className="px-4 py-2 text-sm font-medium data-[state=active]:bg-white data-[state=active]:text-plethora-gray-900 data-[state=active]:shadow-sm text-plethora-gray-600"
              >
                Overview
              </TabsTrigger>
              <TabsTrigger 
                value="kanban"
                className="px-4 py-2 text-sm font-medium data-[state=active]:bg-white data-[state=active]:text-plethora-gray-900 data-[state=active]:shadow-sm text-plethora-gray-600"
              >
                Kanban
              </TabsTrigger>
              <TabsTrigger 
                value="activities"
                className="px-4 py-2 text-sm font-medium data-[state=active]:bg-white data-[state=active]:text-plethora-gray-900 data-[state=active]:shadow-sm text-plethora-gray-600"
              >
                Activities
              </TabsTrigger>
              <TabsTrigger 
                value="timeline"
                className="px-4 py-2 text-sm font-medium data-[state=active]:bg-white data-[state=active]:text-plethora-gray-900 data-[state=active]:shadow-sm text-plethora-gray-600"
              >
                Timeline
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-plethora-gray-500">
              <Calendar className="w-4 h-4" />
              <span>Mar 11, 2025</span>
            </div>
            
            <Button variant="outline" size="sm" className="text-sm h-9 border-plethora-gray-200 text-plethora-gray-700 hover:bg-plethora-gray-50">
              <Filter className="w-4 h-4 mr-2" />
              Filter
            </Button>
            
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-plethora-gray-400" />
              <Input 
                placeholder="Search tasks..."
                className="pl-9 w-64 bg-white border-plethora-gray-200 h-9 text-plethora-gray-700 placeholder:text-plethora-gray-400"
              />
            </div>
            
            <Button size="sm" className="bg-[#4056F4] text-white hover:bg-[#4056F4]/90 h-9 font-medium">
              <Plus className="w-4 h-4 mr-2" />
              Add Task
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}