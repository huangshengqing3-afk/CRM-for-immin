import { TrendingUp, Users, Calendar, CheckCircle, Clock, AlertTriangle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';

const projectStats = [
  {
    title: '任务总数',
    value: '24',
    change: '+12%',
    changeType: 'positive' as const,
    icon: CheckCircle,
  },
  {
    title: '已完成',
    value: '18',
    change: '+8%',
    changeType: 'positive' as const,
    icon: CheckCircle,
  },
  {
    title: '进行中',
    value: '4',
    change: '-2%',
    changeType: 'negative' as const,
    icon: Clock,
  },
  {
    title: '已逾期',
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
  { week: '第1周', completed: 4, planned: 6 },
  { week: '第2周', completed: 7, planned: 8 },
  { week: '第3周', completed: 5, planned: 7 },
  { week: '第4周', completed: 8, planned: 9 },
];

const taskStatusData = [
  { name: '已完成', value: 18, color: '#23B8AA' },
  { name: '进行中', value: 4, color: '#4C63D9' },
  { name: '待办', value: 2, color: '#F5B84B' },
  { name: '已逾期', value: 2, color: '#F07083' },
];

const upcomingDeadlines = [
  {
    id: '1',
    title: '设计系统文档',
    dueDate: '2025年3月15日',
    priority: 'high' as const,
    assignee: { name: 'Sarah Wilson', avatar: 'SW', color: 'bg-purple-500' },
    daysLeft: 4,
  },
  {
    id: '2',
    title: 'API 集成测试',
    dueDate: '2025年3月18日',
    priority: 'medium' as const,
    assignee: { name: 'John Doe', avatar: 'JD', color: 'bg-blue-500' },
    daysLeft: 7,
  },
  {
    id: '3',
    title: '用户验收测试',
    dueDate: '2025年3月22日',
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

const priorityLabels = {
  low: '低',
  medium: '中',
  high: '高'
};

export function OverviewDashboard() {
  return (
    <div className="p-6 space-y-6 overflow-auto bg-[radial-gradient(circle_at_12%_8%,rgba(76,99,217,0.16),transparent_30%),radial-gradient(circle_at_82%_12%,rgba(35,184,170,0.14),transparent_28%),linear-gradient(135deg,#f6f8ff_0%,#eef3f8_45%,#f7faf8_100%)]">
      {/* Stats 概览 */}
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
                    {stat.change} 较上周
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
        {/* 每周进展 Chart */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              每周进展
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={200}>
              <BarChart data={weeklyProgress}>
                <defs>
                  <linearGradient id="overviewCompletedGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#23B8AA" />
                    <stop offset="100%" stopColor="#48B57A" />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="rgba(80,92,123,0.22)" />
                <XAxis dataKey="week" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="completed" fill="url(#overviewCompletedGradient)" name="已完成" />
                <Bar dataKey="planned" fill="rgba(255,255,255,0.62)" name="计划" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Task Status Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>任务分布</CardTitle>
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
        {/* 团队表现 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="w-5 h-5" />
              团队表现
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
                        已完成 {member.completed} 项，进行中 {member.inProgress} 项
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

        {/* 即将到期 */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              即将到期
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
                      <p className="text-xs text-muted-foreground">截止：{task.dueDate}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Badge variant="secondary" className={priorityColors[task.priority]}>
                      {priorityLabels[task.priority]}
                    </Badge>
                    <span className={`text-xs px-2 py-1 rounded ${
                      task.daysLeft <= 3 ? 'bg-red-100 text-red-800' :
                      task.daysLeft <= 7 ? 'bg-yellow-100 text-yellow-800' :
                      'bg-green-100 text-green-800'
                    }`}>
                      {task.daysLeft}天后到期
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* 项目健康度 概览 */}
      <Card>
        <CardHeader>
          <CardTitle>项目健康度</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-semibold text-green-600 mb-1">87%</div>
              <p className="text-sm text-muted-foreground">按时完成的任务</p>
              <Progress value={87} className="mt-2" />
            </div>
            
            <div className="text-center">
              <div className="text-2xl font-semibold text-blue-600 mb-1">4.2</div>
              <p className="text-sm text-muted-foreground">平均任务评分</p>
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
              <p className="text-sm text-muted-foreground">提前计划天数</p>
              <div className="text-xs text-green-600 mt-1">✓ 有望提前交付</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
