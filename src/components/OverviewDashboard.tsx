import { TrendingUp, Users, Calendar, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const projectStats = [
  {
    title: 'Total Tasks',
    value: '24',
    change: '+12%',
    changeType: 'positive' as const,
    icon: CheckCircle,
  },
  {
    title: 'Completed',
    value: '18',
    change: '+8%',
    changeType: 'positive' as const,
    icon: CheckCircle,
  },
  {
    title: 'In Progress',
    value: '4',
    change: '-2%',
    changeType: 'negative' as const,
    icon: Clock,
  },
  {
    title: 'Overdue',
    value: '2',
    change: '+1',
    changeType: 'negative' as const,
    icon: AlertTriangle,
  },
];

const teamPerformance = [
  { name: 'Amanda Faris', completed: 8, inProgress: 2, avatar: 'AF', color: 'bg-orange-500' },
  { name: 'John Doe', completed: 6, inProgress: 1, avatar: 'JD', color: 'bg-blue-500' },
  { name: 'Sarah Wilson', completed: 4, inProgress: 3, avatar: 'SW', color: 'bg-purple-500' },
  { name: 'Mike Chen', completed: 3, inProgress: 2, avatar: 'MC', color: 'bg-green-500' },
];

const weeklyProgress = [
  { week: 'Week 1', completed: 4, planned: 6 },
  { week: 'Week 2', completed: 7, planned: 8 },
  { week: 'Week 3', completed: 5, planned: 7 },
  { week: 'Week 4', completed: 8, planned: 9 },
];

const taskStatusData = [
  { name: 'Completed', value: 18, color: '#10b981' },
  { name: 'In Progress', value: 4, color: '#3b82f6' },
  { name: 'To Do', value: 2, color: '#f59e0b' },
  { name: 'Overdue', value: 2, color: '#ef4444' },
];

const upcomingDeadlines = [
  {
    id: '1',
    title: 'Design System Documentation',
    dueDate: 'Mar 15, 2025',
    priority: 'high' as const,
    assignee: { name: 'Sarah Wilson', avatar: 'SW', color: 'bg-purple-500' },
    daysLeft: 4,
  },
  {
    id: '2',
    title: 'API Integration Testing',
    dueDate: 'Mar 18, 2025',
    priority: 'medium' as const,
    assignee: { name: 'John Doe', avatar: 'JD', color: 'bg-blue-500' },
    daysLeft: 7,
  },
  {
    id: '3',
    title: 'User Acceptance Testing',
    dueDate: 'Mar 22, 2025',
    priority: 'high' as const,
    assignee: { name: 'Amanda Faris', avatar: 'AF', color: 'bg-orange-500' },
    daysLeft: 11,
  },
];

const priorityColors = {
  low: 'bg-green-100 text-green-800',
  medium: 'bg-yellow-100 text-yellow-800',
  high: 'bg-red-100 text-red-800'
};

export function OverviewDashboard() {
  return (
    <div className="p-6 space-y-6 overflow-auto">
      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {projectStats.map((stat, index) => (
          <Card key={index}>
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-muted-foreground">{stat.title}</p>
                  <p className="text-2xl font-semibold">{stat.value}</p>
                  <p className={`text-xs ${
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`}>
                    {stat.change} from last week
                  </p>
                </div>
                <div className={`p-2 rounded-lg ${
                  stat.changeType === 'positive' ? 'bg-green-100' : 'bg-red-100'
                }`}>
                  <stat.icon className={`w-4 h-4 ${
                    stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'
                  }`} />
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Progress Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Weekly Progress
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={weeklyProgress}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="completed" fill="#10b981" name="Completed" />
                <Bar dataKey="planned" fill="#e5e7eb" name="Planned" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Task Status Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Task Distribution</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between">
              <ResponsiveContainer width="60%" height={200}>
                <PieChart>
                  <Pie
                    data={taskStatusData}
                    cx="50%"
                    cy="50%"
                    innerRadius={40}
                    outerRadius={80}
                    dataKey="value"
                  >
                    {taskStatusData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
              
              <div className="space-y-2">
                {taskStatusData.map((item, index) => (
                  <div key={index} className="flex items-center gap-2">
                    <div 
                      className="w-3 h-3 rounded-full"
                      style={{ backgroundColor: item.color }}
                    />
                    <span className="text-sm">{item.name}</span>
                    <span className="text-sm font-medium">{item.value}</span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Team Performance */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              Team Performance
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {teamPerformance.map((member, index) => (
                <div key={index} className="flex items-center gap-3">
                  <Avatar className="w-8 h-8">
                    <AvatarFallback className={`${member.color} text-white text-xs`}>
                      {member.avatar}
                    </AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-medium text-sm">{member.name}</span>
                      <span className="text-xs text-muted-foreground">
                        {member.completed} completed, {member.inProgress} in progress
                      </span>
                    </div>
                    <Progress 
                      value={(member.completed / (member.completed + member.inProgress)) * 100} 
                      className="h-2"
                    />
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Deadlines */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              Upcoming Deadlines
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {upcomingDeadlines.map((task) => (
                <div key={task.id} className="flex items-center justify-between p-3 rounded-lg border">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-6 h-6">
                      <AvatarFallback className={`${task.assignee.color} text-white text-xs`}>
                        {task.assignee.avatar}
                      </AvatarFallback>
                    </Avatar>
                    
                    <div>
                      <h4 className="font-medium text-sm">{task.title}</h4>
                      <p className="text-xs text-muted-foreground">Due {task.dueDate}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className={priorityColors[task.priority]}>
                      {task.priority}
                    </Badge>
                    <span className={`text-xs px-2 py-1 rounded ${
                      task.daysLeft <= 3 ? 'bg-red-100 text-red-800' :
                      task.daysLeft <= 7 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {task.daysLeft}d left
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Project Health Overview */}
      <Card>
        <CardHeader>
          <CardTitle>Project Health</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-semibold text-green-600 mb-1">87%</div>
              <p className="text-sm text-muted-foreground">Tasks Completed On Time</p>
              <Progress value={87} className="mt-2" />
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-semibold text-blue-600 mb-1">4.2</div>
              <p className="text-sm text-muted-foreground">Average Task Rating</p>
              <div className="flex justify-center mt-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <div
                    key={star}
                    className={`w-3 h-3 ${star <= 4 ? 'bg-yellow-400' : 'bg-gray-200'} rounded-full mr-1`}
                  />
                ))}
              </div>
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-semibold text-purple-600 mb-1">12</div>
              <p className="text-sm text-muted-foreground">Days Ahead of Schedule</p>
              <div className="text-xs text-green-600 mt-1">✓ On track for early delivery</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}