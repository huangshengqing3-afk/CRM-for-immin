import { useState } from 'react';
import { 
  BarChart3,
  BookOpen,
  BriefcaseBusiness,
  Plus,
  Database,
  FileBadge
} from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { AddTeamMemberDialog } from './AddTeamMemberDialog';

type ViewType = 'dashboard' | 'workbench' | 'clients' | 'knowledge' | 'official';

interface SidebarProps {
  currentProject: string;
  onProjectChange: (project: string) => void;
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
}

const workspaceItems = [
  { 
    value: 'dashboard',
    name: '仪表盘',
    icon: BarChart3,
  },
  { 
    value: 'workbench',
    name: '工作台',
    icon: BriefcaseBusiness,
  },
  { 
    value: 'clients',
    name: '客户库',
    icon: Database,
  },
  { 
    value: 'knowledge',
    name: '知识库',
    icon: BookOpen,
  },
  { 
    value: 'official',
    name: '官方数据',
    icon: FileBadge,
  }
];

const teamMembers = [
  { id: '1', name: 'Amanda Faris', avatar: 'AF', status: 'online', email: 'amanda@plethora.app' },
  { id: '2', name: 'John Doe', avatar: 'JD', status: 'busy', email: 'john@plethora.app' },
  { id: '3', name: 'Sarah Wilson', avatar: 'SW', status: 'away', email: 'sarah@plethora.app' },
  { id: '4', name: 'Mike Chen', avatar: 'MC', status: 'offline', email: 'mike@plethora.app' }
];

const workStatuses = [
  { id: 'typing', label: '键盘起火中', icon: '🔥' },
  { id: 'outbound', label: '外出跑业务中', icon: '🏃' },
  { id: 'meeting', label: '沉浸式会议中', icon: '🎧' },
  { id: 'focus', label: '专注构思中', icon: '💡' },
  { id: 'leave', label: '请假休息中', icon: '🛏️' },
];

export function Sidebar({ currentProject, onProjectChange, currentView, onViewChange }: SidebarProps) {
  const [showAddMember, setShowAddMember] = useState(false);
  const [isExpanded, setIsExpanded] = useState(false);
  const [showStatusMenu, setShowStatusMenu] = useState(false);
  const [currentStatus, setCurrentStatus] = useState(workStatuses[0]);
  const labelClass = isExpanded ? 'opacity-100' : 'w-0 overflow-hidden opacity-0';
  const iconGapClass = isExpanded ? 'mr-3' : 'mr-0';

  return (
    <div
      className={`border-r border-white/70 bg-white/90 shadow-[18px_0_50px_rgba(96,165,250,0.14)] backdrop-blur-2xl flex flex-col h-full transition-all duration-300 ease-in-out ${isExpanded ? 'w-64' : 'w-16'}`}
      onMouseEnter={() => setIsExpanded(true)}
      onMouseLeave={() => setIsExpanded(false)}
    >
      {/* Header */}
      <div className="h-[84px] p-4 border-b border-sky-100/70 flex items-center">
        <div className={`flex items-center ${isExpanded ? 'gap-2' : 'justify-center'}`}>
          <div className="w-8 h-8 shrink-0 rounded-full bg-white shadow-[0_10px_26px_rgba(96,165,250,0.18)] flex items-center justify-center">
            <span className="text-[#4056F4] font-semibold text-sm">P</span>
          </div>
          <span className={`font-semibold text-[#17324D] transition-all duration-200 ${labelClass}`}>Plethora</span>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto p-4">
        {/* 项目 Section */}
        <div className="mb-6">
          <div className={`flex items-center ${isExpanded ? 'justify-between' : 'justify-center'} mb-3`}>
            <span className={`text-xs font-medium text-[#5B7A99] uppercase tracking-wide transition-all duration-200 ${labelClass}`}>项目</span>
            <Button variant="ghost" size="sm" className="h-6 w-6 p-0 text-[#3E6D98] hover:bg-white/45 hover:text-[#1E5EA8]">
              <Plus className="w-3 h-3" />
            </Button>
          </div>
          
          <div className="space-y-1">
            {workspaceItems.map((item) => {
              const Icon = item.icon;
              return (
              <Button
                key={item.value}
                variant="ghost"
                onClick={() => {
                  onProjectChange('ProScript 工作中台');
                  onViewChange(item.value as ViewType);
                }}
                className={`w-full justify-start text-left p-2 h-10 rounded-lg font-normal ${
                  currentView === item.value 
                    ? 'bg-white/72 text-[#4056F4] shadow-[inset_0_1px_0_rgba(255,255,255,0.72),0_8px_18px_rgba(76,99,217,0.14)] hover:bg-white/82' 
                    : 'text-[#315F86] hover:bg-white/45 hover:text-[#1E5EA8]'
                } ${isExpanded ? '' : 'justify-center px-0'}`}
                title={item.name}
              >
                <div className={`w-6 h-6 shrink-0 rounded-md flex items-center justify-center ${currentView === item.value ? 'bg-[#E7E8FF] text-[#4056F4]' : 'bg-white/52 text-[#3E6D98]'} ${iconGapClass}`}>
                  <Icon className="w-3.5 h-3.5" />
                </div>
                <span className={`truncate text-sm transition-all duration-200 ${labelClass}`}>{item.name}</span>
              </Button>
              );
            })}
            
            <Button
              variant="ghost"
              className={`w-full text-[#5B7A99] hover:bg-white/45 hover:text-[#1E5EA8] rounded-lg p-2 h-10 font-normal ${isExpanded ? 'justify-start' : 'justify-center px-0'}`}
              title="更多功能"
            >
              <span className={`w-6 h-6 flex items-center justify-center text-[#6E8AA5] ${iconGapClass}`}>...</span>
              <span className={`text-sm transition-all duration-200 ${labelClass}`}>更多功能</span>
            </Button>
          </div>
        </div>

        {/* 团队 Section */}
        <div className="mb-6">
          <div className={`flex items-center ${isExpanded ? 'justify-between' : 'justify-center'} mb-3`}>
            <span className={`text-xs font-medium text-[#5B7A99] uppercase tracking-wide transition-all duration-200 ${labelClass}`}>团队</span>
            <Button 
              variant="ghost" 
              size="sm" 
              className="h-6 w-6 p-0 text-[#3E6D98] hover:bg-white/45 hover:text-[#1E5EA8]"
              onClick={() => setShowAddMember(true)}
            >
              <Plus className="w-3 h-3" />
            </Button>
          </div>
          
          <div className="space-y-1">
            {teamMembers.slice(0, 2).map((member) => (
              <div key={member.id} title={member.name} className={`flex items-center p-2 rounded-lg hover:bg-white/45 group ${isExpanded ? 'gap-3' : 'justify-center'}`}>
                <div className="relative">
                  <Avatar className="w-6 h-6">
                    <AvatarFallback className="bg-white/62 text-xs text-[#1E5EA8] font-medium">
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
                <span className={`text-[#315F86] text-sm truncate transition-all duration-200 ${labelClass}`}>{member.name}</span>
              </div>
            ))}
            
            <Button
              variant="ghost"
              className={`w-full text-[#5B7A99] hover:bg-white/45 hover:text-[#1E5EA8] rounded-lg p-2 h-10 font-normal ${isExpanded ? 'justify-start' : 'justify-center px-0'}`}
              title="更多"
            >
              <span className={`w-6 h-6 flex items-center justify-center text-[#6E8AA5] ${iconGapClass}`}>...</span>
              <span className={`text-sm transition-all duration-200 ${labelClass}`}>更多</span>
            </Button>
          </div>
        </div>

        {/* 最近 Section */}
        <div>
          <div className={`flex items-center ${isExpanded ? 'justify-between' : 'justify-center'} mb-3`}>
            <span className={`text-xs font-medium text-[#5B7A99] uppercase tracking-wide transition-all duration-200 ${labelClass}`}>最近</span>
          </div>
          
          <div className="space-y-1">
            <Button
              variant="ghost"
              className={`w-full text-[#315F86] hover:bg-white/45 hover:text-[#1E5EA8] rounded-lg p-2 h-10 font-normal ${isExpanded ? 'justify-start' : 'justify-center px-0'}`}
              title="我的看板项目"
            >
              <div className={`w-6 h-6 shrink-0 rounded-md bg-white/52 flex items-center justify-center ${iconGapClass}`}>
                <span className="text-xs">📋</span>
              </div>
              <span className={`text-sm truncate transition-all duration-200 ${labelClass}`}>我的看板项目</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-sky-100/70">
        <div className="relative">
          <Button
            variant="ghost"
            title={`${currentStatus.icon} ${currentStatus.label}`}
            onClick={() => {
              setIsExpanded(true);
              setShowStatusMenu((open) => !open);
            }}
            className={`w-full text-[#315F86] hover:bg-white/45 hover:text-[#1E5EA8] rounded-2xl h-auto min-h-12 font-normal ${isExpanded ? 'justify-start p-2' : 'justify-center p-0'}`}
          >
            <div className={`w-9 h-9 shrink-0 rounded-full bg-[linear-gradient(135deg,#4C63D9,#23B8AA)] shadow-[0_10px_24px_rgba(76,99,217,0.22)] flex items-center justify-center ${isExpanded ? 'mr-3' : 'mr-0'}`}>
              <span className="text-white text-sm font-semibold">张</span>
            </div>
            <div className={`min-w-0 text-left transition-all duration-200 ${labelClass}`}>
              <div className="truncate text-sm font-semibold leading-5">张小云</div>
              <div className="truncate text-xs text-[#6E8AA5] leading-4">{currentStatus.icon} {currentStatus.label}</div>
            </div>
          </Button>

          {showStatusMenu && (
            <div className={`absolute bottom-[58px] z-50 rounded-[24px] border border-white/45 bg-white/80 p-3 shadow-[0_24px_60px_rgba(15,76,129,0.26)] backdrop-blur-2xl ${isExpanded ? 'left-0 right-0' : 'left-0 w-64'}`}>
              <div className="mb-2 flex items-center gap-3 rounded-2xl bg-white/54 p-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(135deg,#4C63D9,#23B8AA)] text-white font-semibold">
                  张
                </div>
                <div className="min-w-0">
                  <div className="truncate text-base font-semibold text-[#20263B]">张小云</div>
                  <div className="truncate text-sm text-[#66708C]">{currentStatus.label}</div>
                </div>
              </div>

              <div className="space-y-1">
                {workStatuses.map((status) => (
                  <button
                    key={status.id}
                    type="button"
                    onClick={() => {
                      setCurrentStatus(status);
                      setShowStatusMenu(false);
                    }}
                    className={`flex w-full items-center gap-3 rounded-2xl px-3 py-2.5 text-left text-sm font-semibold transition-colors ${
                      currentStatus.id === status.id
                        ? 'bg-[#E7E8FF] text-[#4056F4]'
                        : 'text-[#26304A] hover:bg-white/70'
                    }`}
                  >
                    <span className="w-6 text-base">{status.icon}</span>
                    <span>{status.label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      <AddTeamMemberDialog 
        open={showAddMember}
        onOpenChange={setShowAddMember}
      />
    </div>
  );
}
