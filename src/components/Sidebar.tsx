import { useState } from 'react';
import { 
  Home, 
  Clock, 
  Star, 
  Archive, 
  Settings, 
  Plus,
  ChevronDown,
  Search,
  FolderOpen
} from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { AddTeamMemberDialog } from './AddTeamMemberDialog';

interface SidebarProps {
  currentProject: string;
  onProjectChange: (project: string) => void;
}

const projects = [
  { 
    name: 'My Kanban Project', 
    status: 'active',
    avatar: '📋',
    color: 'bg-gradient-to-br from-blue-500 to-purple-600',
    isActive: true
  },
  { 
    name: 'Brand Mingle', 
    status: 'active',
    avatar: 'BM',
    color: 'bg-green-500'
  },
  { 
    name: 'Story Wave', 
    status: 'active',
    avatar: 'SW',
    color: 'bg-purple-500'
  },
  { 
    name: 'ContentPulse', 
    status: 'active',
    avatar: 'CP',
    color: 'bg-orange-500'
  }
];

const teamMembers = [
  { id: '1', name: 'Amanda Faris', avatar: 'AF', status: 'online', email: 'amanda@plethora.app' },
  { id: '2', name: 'John Doe', avatar: 'JD', status: 'busy', email: 'john@plethora.app' },
  { id: '3', name: 'Sarah Wilson', avatar: 'SW', status: 'away', email: 'sarah@plethora.app' },
  { id: '4', name: 'Mike Chen', avatar: 'MC', status: 'offline', email: 'mike@plethora.app' }
];

export function Sidebar({ currentProject, onProjectChange }: SidebarProps) {
  const [showAddMember, setShowAddMember] = useState(false);

  return (
    <div className="w-64 bg-white border-r border-plethora-gray-200 flex flex-col h-full">
      {/* Header */}
      <div className="p-4 border-b border-plethora-gray-200">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 bg-gradient-to-br from-[#4056F4] to-purple-600 rounded-lg flex items-center justify-center">
            <span className="text-white font-medium text-sm">P</span>
          </div>
          <span className="font-semibold text-foreground">Plethora</span>
        </div>
        
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-plethora-gray-400" />
          <Input 
            placeholder="Search..."
            className="pl-9 bg-plethora-gray-50 border-plethora-gray-200 text-sm h-9 text-plethora-gray-700 placeholder:text-plethora-gray-400"
          />
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto p-4">
        {/* Main Navigation */}
        <div className="space-y-1 mb-6">
          <Button variant="ghost" className="w-full justify-start text-plethora-gray-700 hover:bg-plethora-gray-50 rounded-lg h-9 font-normal">
            <Home className="w-4 h-4 mr-3" />
            For you
          </Button>
          <Button variant="ghost" className="w-full justify-start text-plethora-gray-700 hover:bg-plethora-gray-50 rounded-lg h-9 font-normal">
            <Clock className="w-4 h-4 mr-3" />
            Recent
          </Button>
          <Button variant="ghost" className="w-full justify-start text-plethora-gray-700 hover:bg-plethora-gray-50 rounded-lg h-9 font-normal">
            <Star className="w-4 h-4 mr-3" />
            Starred
          </Button>
          <Button variant="ghost" className="w-full justify-start text-plethora-gray-700 hover:bg-plethora-gray-50 rounded-lg h-9 font-normal">
            <Archive className="w-4 h-4 mr-3" />
            Apps
          </Button>
          <Button variant="ghost" className="w-full justify-start text-plethora-gray-700 hover:bg-plethora-gray-50 rounded-lg h-9 font-normal">
            <FolderOpen className="w-4 h-4 mr-3" />
            Plans
          </Button>
        </div>

        {/* Projects Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-plethora-gray-500 uppercase tracking-wide">Projects</span>
            <Button variant="ghost" size="sm" className="h-6 w-6 p-0 hover:bg-plethora-gray-100">
              <Plus className="w-3 h-3" />
            </Button>
          </div>
          
          <div className="space-y-1">
            {projects.map((project) => (
              <Button
                key={project.name}
                variant="ghost"
                onClick={() => onProjectChange(project.name)}
                className={`w-full justify-start text-left p-2 h-10 rounded-lg font-normal ${
                  currentProject === project.name 
                    ? 'bg-[#4056F4]/10 text-[#4056F4] hover:bg-[#4056F4]/15' 
                    : 'text-plethora-gray-700 hover:bg-plethora-gray-50'
                }`}
              >
                <div className={`w-6 h-6 mr-3 rounded flex items-center justify-center text-xs ${
                  typeof project.avatar === 'string' && project.avatar.length === 1 ? '' : project.color
                }`}>
                  {typeof project.avatar === 'string' && project.avatar.length === 1 ? (
                    <span className="text-white font-medium">{project.avatar}</span>
                  ) : (
                    <span className="text-sm">{project.avatar}</span>
                  )}
                </div>
                <span className="truncate text-sm">{project.name}</span>
              </Button>
            ))}
            
            <Button
              variant="ghost"
              className="w-full justify-start text-plethora-gray-500 hover:bg-plethora-gray-50 rounded-lg p-2 h-10 font-normal"
            >
              <span className="w-6 h-6 mr-3 flex items-center justify-center text-plethora-gray-400">...</span>
              <span className="text-sm">More projects</span>
            </Button>
          </div>
        </div>

        {/* Teams Section */}
        <div className="mb-6">
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-plethora-gray-500 uppercase tracking-wide">Teams</span>
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-6 w-6 p-0 hover:bg-plethora-gray-100"
              onClick={() => setShowAddMember(true)}
            >
              <Plus className="w-3 h-3" />
            </Button>
          </div>
          
          <div className="space-y-1">
            {teamMembers.slice(0, 2).map((member) => (
              <div key={member.id} className="flex items-center gap-3 p-2 rounded-lg hover:bg-plethora-gray-50 group">
                <div className="relative">
                  <Avatar className="w-6 h-6">
                    <AvatarFallback className="bg-plethora-gray-100 text-xs text-plethora-gray-600 font-medium">
                      {member.avatar}
                    </AvatarFallback>
                  </Avatar>
                  <div 
                    className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-white ${
                      member.status === 'online' ? 'bg-plethora-success' :
                      member.status === 'busy' ? 'bg-plethora-error' :
                      member.status === 'away' ? 'bg-plethora-warning' : 'bg-plethora-gray-400'
                    }`}
                  />
                </div>
                <span className="text-plethora-gray-700 text-sm truncate">{member.name}</span>
              </div>
            ))}
            
            <Button
              variant="ghost"
              className="w-full justify-start text-plethora-gray-500 hover:bg-plethora-gray-50 rounded-lg p-2 h-10 font-normal"
            >
              <span className="w-6 h-6 mr-3 flex items-center justify-center text-plethora-gray-400">...</span>
              <span className="text-sm">More</span>
            </Button>
          </div>
        </div>

        {/* Recent Section */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <span className="text-xs font-medium text-plethora-gray-500 uppercase tracking-wide">Recent</span>
          </div>
          
          <div className="space-y-1">
            <Button
              variant="ghost"
              className="w-full justify-start text-plethora-gray-700 hover:bg-plethora-gray-50 rounded-lg p-2 h-10 font-normal"
            >
              <div className="w-6 h-6 mr-3 rounded bg-blue-100 flex items-center justify-center">
                <span className="text-xs">📋</span>
              </div>
              <span className="text-sm truncate">My Kanban Project</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-plethora-gray-200">
        <Button variant="ghost" className="w-full justify-start text-plethora-gray-700 hover:bg-plethora-gray-50 rounded-lg h-10 font-normal">
          <div className="w-6 h-6 mr-3 rounded-full bg-[#4056F4] flex items-center justify-center">
            <span className="text-white text-xs font-medium">JD</span>
          </div>
          <span className="text-sm">John Doe</span>
        </Button>
      </div>

      <AddTeamMemberDialog 
        open={showAddMember}
        onOpenChange={setShowAddMember}
      />
    </div>
  );
}