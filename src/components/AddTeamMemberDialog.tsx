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
    onOpenChange(false);
    setTimeout(resetForm, 300);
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
                  Add Team Member
                </DialogTitle>
                <p className="text-sm text-plethora-gray-600 mt-1">
                  Send an email invitation to your new team member
                </p>
              </div>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-6 py-4">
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
              className="w-full h-11 border-plethora-gray-200 focus:border-[#4056F4] focus:ring-[#4056F4] bg-white text-sm"
              disabled={isLoading}
            />
          </div>

          {/* Full Name */}
          <div className="space-y-2">
            <Label htmlFor="fullName" className="text-sm font-medium text-plethora-gray-900">
              Full Name <span className="text-plethora-gray-400 font-normal">(Optional)</span>
            </Label>
            <Input
              id="fullName"
              type="text"
              placeholder="Enter full name"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              className="w-full h-11 border-plethora-gray-200 focus:border-[#4056F4] focus:ring-[#4056F4] bg-white text-sm"
              disabled={isLoading}
            />
          </div>

          {/* Role Selection */}
          <div className="space-y-2">
            <Label htmlFor="role" className="text-sm font-medium text-plethora-gray-900">
              Role
            </Label>
            <Select value={selectedRole} onValueChange={setSelectedRole} disabled={isLoading}>
              <SelectTrigger className="w-full h-11 border-plethora-gray-200 focus:border-[#4056F4] focus:ring-[#4056F4] bg-white text-sm">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Admin">
                  <div className="flex flex-col items-start">
                    <span className="font-medium">Admin</span>
                    <span className="text-xs text-plethora-gray-500">Full access to all features</span>
                  </div>
                </SelectItem>
                <SelectItem value="Member">
                  <div className="flex flex-col items-start">
                    <span className="font-medium">Member</span>
                    <span className="text-xs text-plethora-gray-500">Standard access to project features</span>
                  </div>
                </SelectItem>
                <SelectItem value="Viewer">
                  <div className="flex flex-col items-start">
                    <span className="font-medium">Viewer</span>
                    <span className="text-xs text-plethora-gray-500">Read-only access to view content</span>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Personal Message */}
          <div className="space-y-2">
            <Label htmlFor="message" className="text-sm font-medium text-plethora-gray-900">
              Personal Message <span className="text-plethora-gray-400 font-normal">(Optional)</span>
            </Label>
            <Textarea
              id="message"
              placeholder="Add a welcome message or project context..."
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
                <h4 className="text-sm font-medium text-[#4056F4] mb-1">Email Invitation</h4>
                <p className="text-xs text-plethora-gray-700 leading-relaxed">
                  The invitation email will include project details and a secure link to join your team.
                  They'll have {selectedRole} access once they accept the invitation.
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
              Cancel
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
                  Sending...
                </>
              ) : (
                <>
                  <Send className="w-4 h-4 mr-2" />
                  Send Invitation
                </>
              )}
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}