import { useState } from 'react';
import { motion } from 'motion/react';
import { Mail, X, Send, Info } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Card } from './ui/card';
import { toast } from 'sonner';

interface AddTeamMemberPanelProps {
  isVisible: boolean;
  onClose: () => void;
}

export function AddTeamMemberPanel({ isVisible, onClose }: AddTeamMemberPanelProps) {
  const [emailAddress, setEmailAddress] = useState('');
  const [fullName, setFullName] = useState('');
  const [selectedRole, setSelectedRole] = useState('Member');
  const [personalMessage, setPersonalMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const resetForm = () => {
    setEmailAddress('');
    setFullName('');
    setSelectedRole('Member');
    setPersonalMessage('');
    setIsLoading(false);
  };

  const handleClose = () => {
    onClose();
    resetForm();
  };

  const handleSendInvitation = async () => {
    if (!emailAddress.trim()) {
      toast.error('Please enter an email address');
      return;
    }

    // Validate email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(emailAddress)) {
      toast.error('Please enter a valid email address');
      return;
    }

    setIsLoading(true);

    // Simulate sending invitation
    await new Promise(resolve => setTimeout(resolve, 1500));

    toast.success('Invitation sent successfully!', {
      description: `${fullName || emailAddress} will receive an email invitation`,
      action: {
        label: "View",
        onClick: () => console.log("View sent invitation"),
      },
    });

    setIsLoading(false);
    resetForm();
    onClose();
  };

  if (!isVisible) return null;

  return (
    <motion.div
      initial={{ x: '100%', opacity: 0 }}
      animate={{ x: 0, opacity: 1 }}
      exit={{ x: '100%', opacity: 0 }}
      transition={{ duration: 0.3, ease: 'easeOut' }}
      className="fixed top-16 right-0 w-96 h-[calc(100vh-4rem)] bg-white border-l border-plethora-gray-200 shadow-xl z-30 overflow-y-auto custom-scrollbar"
    >
      <Card className="h-full border-0 rounded-none shadow-none">
        <div className="p-6 space-y-6">
          {/* Header */}
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                <Mail className="w-5 h-5 text-blue-600" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-plethora-gray-900 mb-1">
                  Add Team Member
                </h2>
                <p className="text-sm text-plethora-gray-600 leading-relaxed">
                  Send an email invitation to your new team member
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={handleClose}
              className="h-8 w-8 p-0 hover:bg-plethora-gray-100 rounded-full flex-shrink-0"
            >
              <X className="w-4 h-4" />
            </Button>
          </div>

          {/* Form */}
          <div className="space-y-5">
            {/* Email Address */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-plethora-gray-900">
                Email Address *
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="name@company.com"
                value={emailAddress}
                onChange={(e) => setEmailAddress(e.target.value)}
                className="w-full border-plethora-gray-200 focus:border-[#4056F4] focus:ring-[#4056F4] bg-plethora-gray-50 text-sm"
                disabled={isLoading}
              />
            </div>

            {/* Full Name */}
            <div className="space-y-2">
              <Label htmlFor="fullName" className="text-sm font-medium text-plethora-gray-900">
                Full Name
              </Label>
              <Input
                id="fullName"
                type="text"
                placeholder="Enter full name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full border-plethora-gray-200 focus:border-[#4056F4] focus:ring-[#4056F4] bg-plethora-gray-50 text-sm"
                disabled={isLoading}
              />
            </div>

            {/* Role */}
            <div className="space-y-2">
              <Label htmlFor="role" className="text-sm font-medium text-plethora-gray-900">
                Role
              </Label>
              <Select value={selectedRole} onValueChange={setSelectedRole} disabled={isLoading}>
                <SelectTrigger className="w-full border-plethora-gray-200 focus:border-[#4056F4] focus:ring-[#4056F4] bg-plethora-gray-50 text-sm">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Admin">Admin</SelectItem>
                  <SelectItem value="Member">Member</SelectItem>
                  <SelectItem value="Viewer">Viewer</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Personal Message */}
            <div className="space-y-2">
              <Label htmlFor="message" className="text-sm font-medium text-plethora-gray-900">
                Personal Message <span className="text-plethora-gray-500 font-normal">(Optional)</span>
              </Label>
              <Textarea
                id="message"
                placeholder="Add a welcome message or project context..."
                value={personalMessage}
                onChange={(e) => setPersonalMessage(e.target.value)}
                className="w-full border-plethora-gray-200 focus:border-[#4056F4] focus:ring-[#4056F4] bg-plethora-gray-50 text-sm resize-none"
                rows={4}
                disabled={isLoading}
              />
            </div>

            {/* Action Buttons */}
            <div className="flex gap-3 pt-2">
              <Button
                variant="outline"
                onClick={handleClose}
                className="flex-1 border-plethora-gray-200 text-plethora-gray-700 hover:bg-plethora-gray-50 text-sm"
                disabled={isLoading}
              >
                Cancel
              </Button>
              <Button
                onClick={handleSendInvitation}
                className="flex-1 bg-[#28A745] hover:bg-[#28A745]/90 text-white font-medium text-sm"
                disabled={!emailAddress.trim() || isLoading}
              >
                {isLoading ? (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-4 h-4 mr-2"
                  >
                    <Mail className="w-4 h-4" />
                  </motion.div>
                ) : (
                  <Send className="w-4 h-4 mr-2" />
                )}
                {isLoading ? 'Sending...' : 'Send Invitation'}
              </Button>
            </div>

            {/* Info Note */}
            <div className="bg-blue-50 border border-blue-200 p-3 rounded-lg">
              <div className="flex items-start gap-2">
                <Info className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                <div>
                  <p className="text-xs font-medium text-blue-800 mb-1">Note:</p>
                  <p className="text-xs text-blue-700 leading-relaxed">
                    The invitation email will include project details and a secure link to join your team.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}