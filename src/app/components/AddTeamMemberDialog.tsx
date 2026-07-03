import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Mail, X, Send, UserPlus, Users, Info } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from './ui/dialog';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { toast } from 'sonner';

interface AddTeamMemberDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function AddTeamMemberDialog({ open, onOpenChange }: AddTeamMemberDialogProps) {
  const [emailAddress, setEmailAddress] = useState('');
  const [fullName, setFullName] = useState('');
  const [selectedRole, setSelectedRole] = useState('成员');
  const [personalMessage, setPersonalMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const resetForm = () => {
    setEmailAddress('');
    setFullName('');
    setSelectedRole('成员');
    setPersonalMessage('');
    setIsLoading(false);
  };

  const handleClose = () => {
    onOpenChange(false);
    setTimeout(resetForm, 300);
  };

  const handleSendInvitation = async () => {
    if (!emailAddress.trim()) {
      toast.error('请输入邮箱地址');
      return;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailAddress)) {
      toast.error('请输入有效的邮箱地址');
      return;
    }

    setIsLoading(true);

    // Simulate sending invitation
    await new Promise(resolve => setTimeout(resolve, 1500));

    toast.success('邀请已成功发送！', {
      description: `${fullName || emailAddress} 将收到一封邀请邮件`,
      action: {
        label: "查看",
        onClick: () => console.log("查看已发送邀请"),
      },
    });

    setIsLoading(false);
    handleClose();
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="sm:max-w-lg max-w-[95vw] w-full">
        <DialogHeader>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-[#4056F4]/10 rounded-xl flex items-center justify-center">
                <UserPlus className="w-6 h-6 text-[#4056F4]" />
              </div>
              <div>
                <DialogTitle className="text-xl font-semibold text-plethora-gray-900">
                  添加团队成员
                </DialogTitle>
                <p className="text-sm text-plethora-gray-600 mt-1">
                  向新团队成员发送邮件邀请
                </p>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
          {/* 邮箱地址 */}
          <div className="space-y-2">
            <Label htmlFor="email" className="text-sm font-medium text-plethora-gray-900">
              邮箱地址 *
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="name@company.com"
              value={emailAddress}
              onChange={(e) => setEmailAddress(e.target.value)}
              className="w-full h-11 border-plethora-gray-200 focus:border-[#4056F4] focus:ring-[#4056F4] bg-white text-sm"
              disabled={isLoading}
            />
          </div>

          {/* 姓名 */}
          <div className="space-y-2">
            <Label htmlFor="fullName" className="text-sm font-medium text-plethora-gray-900">
              姓名 <span className="text-plethora-gray-400 font-normal">（可选）</span>
            </Label>
            <Input
              id="fullName"
              type="text"
              placeholder="请输入姓名"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full h-11 border-plethora-gray-200 focus:border-[#4056F4] focus:ring-[#4056F4] bg-white text-sm"
              disabled={isLoading}
            />
          </div>

          {/* 角色 Selection */}
          <div className="space-y-2">
            <Label htmlFor="role" className="text-sm font-medium text-plethora-gray-900">
              角色
            </Label>
            <Select value={selectedRole} onValueChange={setSelectedRole} disabled={isLoading}>
              <SelectTrigger className="w-full h-11 border-plethora-gray-200 focus:border-[#4056F4] focus:ring-[#4056F4] bg-white text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="管理员">
                  <div className="flex flex-col items-start">
                    <span className="font-medium">管理员</span>
                    <span className="text-xs text-plethora-gray-500">可使用全部功能</span>
                  </div>
                </SelectItem>
                <SelectItem value="成员">
                  <div className="flex flex-col items-start">
                    <span className="font-medium">成员</span>
                    <span className="text-xs text-plethora-gray-500">可正常使用项目功能</span>
                  </div>
                </SelectItem>
                <SelectItem value="访客">
                  <div className="flex flex-col items-start">
                    <span className="font-medium">访客</span>
                    <span className="text-xs text-plethora-gray-500">仅可查看内容</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* 个人留言 */}
          <div className="space-y-2">
            <Label htmlFor="message" className="text-sm font-medium text-plethora-gray-900">
              个人留言 <span className="text-plethora-gray-400 font-normal">（可选）</span>
            </Label>
            <Textarea
              id="message"
              placeholder="添加欢迎语或项目背景..."
              value={personalMessage}
              onChange={(e) => setPersonalMessage(e.target.value)}
              className="w-full border-plethora-gray-200 focus:border-[#4056F4] focus:ring-[#4056F4] bg-white text-sm resize-none"
              rows={4}
              disabled={isLoading}
            />
          </div>

          {/* Info Box */}
          <div className="bg-[#4056F4]/5 border border-[#4056F4]/20 p-4 rounded-xl">
            <div className="flex items-start gap-3">
              <div className="w-8 h-8 bg-[#4056F4]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                <Info className="w-4 h-4 text-[#4056F4]" />
              </div>
              <div>
                <h4 className="text-sm font-medium text-[#4056F4] mb-1">邮件邀请</h4>
                <p className="text-xs text-plethora-gray-700 leading-relaxed">
                  邀请邮件将包含项目详情和加入团队的安全链接。
                  接受邀请后将获得{selectedRole}权限。
                </p>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-3 pt-2">
            <Button
              variant="outline"
              onClick={handleClose}
              className="flex-1 h-11 border-plethora-gray-200 text-plethora-gray-700 hover:bg-plethora-gray-50"
              disabled={isLoading}
            >
              取消
            </Button>
            <Button
              onClick={handleSendInvitation}
              className="flex-1 h-11 bg-[#4056F4] hover:bg-[#4056F4]/90 text-white font-medium"
              disabled={!emailAddress.trim() || isLoading}
            >
              {isLoading ? (
                <>
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-4 h-4 mr-2"
                  >
                    <Mail className="w-4 h-4" />
                  </motion.div>
                  发送中...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  发送邀请
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}