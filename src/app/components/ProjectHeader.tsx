import { Calendar, Filter, Plus, Search, Share, UserPlus, Bell } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';

interface ProjectHeaderProps {
  projectName: string;
  onAddTeamMember?: () => void;
  onShowNotifications?: () => void;
  notificationCount?: number;
}

export function ProjectHeader({ 
  projectName, 
  onAddTeamMember,
  onShowNotifications,
  notificationCount = 0
}: ProjectHeaderProps) {
  return (
    <div className="border-b border-white/55 bg-[linear-gradient(100deg,rgba(239,248,255,0.88)_0%,rgba(219,239,255,0.78)_48%,rgba(207,239,255,0.84)_100%)] shadow-[0_18px_46px_rgba(96,165,250,0.16)] backdrop-blur-2xl">
      <div className="px-6 py-4">
        {/* Project Info */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-white/64 rounded-2xl shadow-[inset_0_1px_0_rgba(255,255,255,0.58),0_10px_26px_rgba(96,165,250,0.14)] flex items-center justify-center backdrop-blur-xl">
                <span className="text-white text-lg">📋</span>
              </div>
              <div>
                <h1 className="text-xl font-semibold text-[#17324D]">{projectName}</h1>
                <p className="text-sm text-[#5B7A99]">用 Plethora 工作区管理文案团队、客户档案、SOP 与官方数据</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {/* Notification Button */}
            <Button 
              variant="outline" 
              size="sm" 
              className="text-sm h-9 rounded-full border-white/62 bg-white/58 text-[#17324D] shadow-[inset_0_1px_0_rgba(255,255,255,0.58),0_8px_18px_rgba(96,165,250,0.10)] hover:bg-white/78 relative"
              onClick={onShowNotifications}
            >
              <Bell className="w-4 h-4 mr-2" />
              通知
              {notificationCount > 0 && (
                <Badge 
                  variant="destructive" 
                  className="absolute -top-1 -right-1 h-5 w-5 p-0 text-xs bg-[#4C63D9] hover:bg-[#4C63D9] border-2 border-white flex items-center justify-center"
                >
                  {notificationCount > 9 ? '9+' : notificationCount}
                </Badge>
              )}
            </Button>
            
            {/* 添加团队成员 Button */}
            <Button 
              variant="outline" 
              size="sm" 
              className="text-sm h-9 rounded-full border-white/62 bg-white/58 text-[#17324D] shadow-[inset_0_1px_0_rgba(255,255,255,0.58),0_8px_18px_rgba(96,165,250,0.10)] hover:bg-white/78"
              onClick={onAddTeamMember}
            >
              <UserPlus className="w-4 h-4 mr-2" />
              添加成员
            </Button>
            
            <Button variant="outline" size="sm" className="text-sm h-9 rounded-full border-white/62 bg-white/58 text-[#17324D] shadow-[inset_0_1px_0_rgba(255,255,255,0.58),0_8px_18px_rgba(96,165,250,0.10)] hover:bg-white/78">
              <Share className="w-4 h-4 mr-2" />
              分享
            </Button>
          </div>
        </div>

        {/* Controls */}
        <div className="flex items-center justify-end">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 text-sm text-[#5B7A99]">
              <Calendar className="w-4 h-4" />
              <span>2025年3月11日</span>
            </div>
            
            <Button variant="outline" size="sm" className="text-sm h-9 rounded-full border-white/62 bg-white/58 text-[#17324D] shadow-[inset_0_1px_0_rgba(255,255,255,0.58),0_8px_18px_rgba(96,165,250,0.10)] hover:bg-white/78">
              <Filter className="w-4 h-4 mr-2" />
              筛选
            </Button>
            
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-[#5B7A99]" />
              <Input 
                placeholder="搜索客户、Case、SOP..."
                className="pl-9 w-64 rounded-full bg-white/58 border-white/62 h-9 text-[#17324D] placeholder:text-[#6E8AA5] shadow-inner backdrop-blur-xl"
              />
            </div>
            
            <Button size="sm" className="bg-[#4C63D9] text-white hover:bg-[#3448B8] h-9 rounded-full font-medium shadow-[0_10px_22px_rgba(76,99,217,0.22)]">
              <Plus className="w-4 h-4 mr-2" />
              添加任务
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
