import { useMemo, useState } from 'react';
import {
  AlertTriangle,
  Archive,
  ArrowDown,
  ArrowUp,
  BarChart3,
  Bell,
  BookOpen,
  Calendar,
  CheckCircle,
  ChevronRight,
  Copy,
  Download,
  FileUp,
  FileText,
  Filter,
  FolderOpen,
  LineChart,
  Plus,
  Search,
  Settings,
  Shield,
  Upload,
  Users,
  Workflow,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart as ReLineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip as ChartTooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { toast } from 'sonner';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetDescription } from './ui/sheet';
import { Switch } from './ui/switch';
import { Textarea } from './ui/textarea';

type Client = {
  name: string;
  project: string;
  writer: string;
  submitDate: string;
  status: string;
  email: string;
  fileNo: string;
  officerNo: string;
  note: string;
  trackingNo: string;
};

type ClientSortKey = 'index' | 'submitDate';
type SortDirection = 'asc' | 'desc';
type ClientDraft = Client;

const glassPageClass = 'h-full overflow-auto bg-[radial-gradient(circle_at_16%_10%,rgba(255,255,255,0.70),transparent_32%),radial-gradient(circle_at_84%_12%,rgba(186,230,253,0.38),transparent_30%),linear-gradient(135deg,#EEF6FF_0%,#E6F3FF_48%,#DDF5F8_100%)] p-6';
const glassCardClass = 'rounded-lg border-white/75 bg-white/62 shadow-[0_24px_70px_rgba(96,165,250,0.10)] backdrop-blur-2xl';
const glassPanelClass = 'rounded-lg border border-white/75 bg-white/54 shadow-[0_16px_42px_rgba(96,165,250,0.09)] backdrop-blur-xl';

const emptyClientDraft: ClientDraft = {
  name: '',
  project: '',
  writer: '',
  submitDate: '',
  status: '待建档',
  email: '',
  fileNo: '',
  officerNo: '',
  note: '',
  trackingNo: '',
};

const kpis = [
  { id: 'active', title: '全公司活跃 Case', value: '428', note: '较上月 +12.4%', icon: FolderOpen, tone: 'text-[#4056F4]' },
  { id: 'approved', title: '本月获批', value: '36', note: '通过率 86.7%', icon: CheckCircle, tone: 'text-green-600' },
  { id: 'exceptions', title: '需干预异常', value: '14', note: '3 个高优先级', icon: AlertTriangle, tone: 'text-red-600' },
  { id: 'load', title: '平均文案负荷', value: '78%', note: '容量健康', icon: BarChart3, tone: 'text-sky-600' },
];

const projectDistribution = [
  { name: '美国', value: 142 },
  { name: '加拿大', value: 86 },
  { name: '香港', value: 54 },
  { name: '日本', value: 31 },
  { name: '澳洲', value: 24 },
];

const approvalTrend = [
  { month: '1月', approved: 18, target: 30 },
  { month: '2月', approved: 22, target: 30 },
  { month: '3月', approved: 23, target: 30 },
  { month: '4月', approved: 31, target: 30 },
  { month: '5月', approved: 36, target: 30 },
  { month: '6月', approved: 21, target: 30 },
  { month: '7月', approved: 39, target: 30 },
];

const caseStatus = [
  { name: '获批', value: 158, color: '#38BDF8' },
  { name: 'RFE', value: 42, color: '#4C63D9' },
  { name: '拒签', value: 8, color: '#2563EB' },
  { name: '处理中', value: 3, color: '#67E8F9' },
];

const writerLoad = [
  { name: 'Anna', load: 70 },
  { name: 'Ben', load: 48 },
  { name: 'Chen', load: 88 },
  { name: 'Dora', load: 62 },
  { name: 'Eva', load: 36 },
  { name: 'Finn', load: 76 },
  { name: 'Grace', load: 54 },
];

const initialClients: Client[] = [
  { name: '林若安', project: 'EB1A', writer: 'Mia Chen', submitDate: '2026年6月2日', status: '已递交', email: 'client-a@example.com', fileNo: 'EB1A-FILE-260602-018', officerNo: 'IOE-2606-1182', note: '等待收据通知', trackingNo: 'SF26060288' },
  { name: '周亦航', project: 'EB1A & NIW', writer: 'Mia Chen', submitDate: '2026年5月8日', status: '已递交', email: 'client-b@example.com', fileNo: 'EBN-FILE-260508-044', officerNo: 'IOE-2605-0924', note: '主案材料已归档', trackingNo: 'DHL26050831' },
  { name: '许知远', project: 'EB1A', writer: 'Mia Chen', submitDate: '2026年5月8日', status: 'RFE', email: 'client-c@example.com', fileNo: 'RFE-FILE-260508-027', officerNo: 'EX-2605-8220', note: 'RFE 回复准备中', trackingNo: 'UPS26050872' },
  { name: '沈嘉树', project: 'EB1A', writer: 'Noah Li', submitDate: '2026年4月22日', status: '已递交', email: 'client-d@example.com', fileNo: 'EB1A-FILE-260422-061', officerNo: 'IOE-2604-4501', note: '等待指纹通知', trackingNo: 'SF26042210' },
  { name: '顾晨曦', project: 'L1', writer: 'Ava Wang', submitDate: '2026年4月1日', status: '获批', email: 'client-e@example.com', fileNo: 'L1-FILE-260401-009', officerNo: 'XM-2604-1090', note: '获批通知已发送', trackingNo: 'FDX26040139' },
  { name: '宋嘉宁', project: 'NIW', writer: 'Eva Zhou', submitDate: '2026年3月23日', status: '获批', email: 'client-g@example.com', fileNo: 'NIW-FILE-260323-011', officerNo: 'IOE-2603-5028', note: '成功案例可沉淀', trackingNo: 'DHL26032314' },
];

const productionCases = [
  { client: '肖博亚', caseNo: 'US-EB1A-24087', project: 'EB1A', stage: '推荐信修改', due: '2026-07-03', countdown: '剩余 2 天', updated: '今天 10:24', urgent: true },
  { client: 'Rita Brown', caseNo: 'CA-SUV-24016', project: 'SUV', stage: '商业计划书', due: '2026-07-08', countdown: '剩余 7 天', updated: '昨天 18:12' },
  { client: '宁乐', caseNo: 'JP-HSP-24029', project: 'HSP', stage: '资料补件', due: '2026-07-12', countdown: '剩余 11 天', updated: '今天 09:05' },
  { client: 'Michael Wang', caseNo: 'HK-QMAS-24112', project: 'QMAS', stage: '主文书初稿', due: '2026-07-15', countdown: '剩余 14 天', updated: '周一 15:40' },
];

const workflowTemplates = {
  eb1a: {
    title: 'EB1A 客户启动流程',
    desc: '从建档到递交包复核，适合新签约美国杰出人才项目。',
    status: '草稿 / 7 个节点',
    lanes: [
      { title: '启动', nodes: ['客户启动会', '材料清单生成'] },
      { title: '制作', nodes: ['亮点挖掘', '推荐信撰写', '主文书初稿'] },
      { title: '复核', nodes: ['法务二审', '递交包复核'] },
    ],
  },
  rfe: {
    title: 'RFE 补件响应流程',
    desc: '用于收到补件通知后的拆解、证据补强、复核和提交。',
    status: '运行中 / 5 个节点',
    lanes: [
      { title: '拆解', nodes: ['补件要求拆解', '责任人分配'] },
      { title: '补强', nodes: ['证据补强', '客户确认'] },
      { title: '提交', nodes: ['法务二审', '提交确认'] },
    ],
  },
  hk: {
    title: '香港优才材料收集流程',
    desc: '覆盖家庭成员、雇主证明、资产证明、翻译件和递交前检查。',
    status: '模板 / 9 个节点',
    lanes: [
      { title: '收集', nodes: ['客户协同', '雇主证明', '资产证明'] },
      { title: '整理', nodes: ['翻译件', '学历证明', '家庭成员'] },
      { title: '递交', nodes: ['递交检查', '客户确认', '归档'] },
    ],
  },
};

function PageTitle({ eyebrow, title, subtitle, actions }: { eyebrow: string; title: string; subtitle: string; actions?: React.ReactNode }) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div>
        <p className="text-xs font-medium uppercase tracking-wide text-plethora-gray-500">{eyebrow}</p>
        <h2 className="mt-1 text-2xl font-semibold text-plethora-gray-900">{title}</h2>
        <p className="mt-1 text-sm text-plethora-gray-500">{subtitle}</p>
      </div>
      {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
    </div>
  );
}

function StatusBadge({ status }: { status: string }) {
  const tone =
    status === '获批' ? 'bg-green-100 text-green-800' :
    status === 'RFE' || status === '补件中' ? 'bg-yellow-100 text-yellow-800' :
    status === '已递交' ? 'bg-blue-100 text-blue-800' :
    'bg-plethora-gray-100 text-plethora-gray-700';
  return <Badge variant="secondary" className={tone}>{status}</Badge>;
}

export function ProScriptDashboardView() {
  const [filterOpen, setFilterOpen] = useState(false);
  const [activeFilters, setActiveFilters] = useState({ project: '全部', status: '全部', year: '全部' });

  return (
    <div className={glassPageClass}>
      <div className="w-full space-y-6">
        <PageTitle
          eyebrow="Company Dashboard"
          title="文案团队总体看板"
          subtitle="实时查看项目分布、获批趋势、案件状态与文案负荷，今天有 7 个节点需要关注。"
          actions={
            <>
              <Button variant="outline" size="sm" onClick={() => setFilterOpen(true)}><Filter className="mr-2 size-4" />筛选</Button>
              <Button size="sm" className="bg-[#4C63D9] text-white hover:bg-[#3448B8]"><Download className="mr-2 size-4" />导出报告</Button>
            </>
          }
        />

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {kpis.map((item) => (
            <Card key={item.id} className={glassPanelClass}>
              <CardContent className="flex items-center justify-between p-4">
                <div>
                  <p className="text-sm text-plethora-gray-500">{item.title}</p>
                  <strong className="mt-1 block text-2xl text-plethora-gray-900">{item.value}</strong>
                  <span className={`text-xs ${item.tone}`}>{item.note}</span>
                </div>
                <div className="rounded-lg bg-white/70 p-2 shadow-inner">
                  <item.icon className={`size-5 ${item.tone}`} />
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <Card className={glassCardClass}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base"><BarChart3 className="size-5" />项目分布</CardTitle>
              <p className="text-sm text-plethora-gray-500">按国家/地区统计当前在办项目</p>
            </CardHeader>
            <CardContent className="space-y-3">
              {projectDistribution.map((item) => (
                <div key={item.name} className="grid grid-cols-[64px_1fr_42px] items-center gap-3">
                  <span className="text-sm text-plethora-gray-600">{item.name}</span>
                  <div className="h-2 rounded-full bg-white/55 shadow-inner">
                    <div className="h-2 rounded-full bg-gradient-to-r from-[#4C63D9] via-[#6D83F7] to-[#23B8AA] shadow-[0_8px_18px_rgba(76,99,217,0.18)]" style={{ width: `${(item.value / 150) * 100}%` }} />
                  </div>
                  <strong className="text-sm">{item.value}</strong>
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className={glassCardClass}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base"><LineChart className="size-5" />获批趋势</CardTitle>
              <p className="text-sm text-plethora-gray-500">近 7 个月获批量走势</p>
            </CardHeader>
            <CardContent className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <ReLineChart data={approvalTrend}>
                  <defs>
                    <linearGradient id="approvalLineGradient" x1="0" y1="0" x2="1" y2="0">
                      <stop offset="0%" stopColor="#4C63D9" />
                      <stop offset="55%" stopColor="#BAE6FD" />
                      <stop offset="100%" stopColor="#67E8F9" />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(80,92,123,0.22)" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <ChartTooltip />
                  <Line type="monotone" dataKey="target" stroke="#d1d5db" strokeDasharray="4 4" dot={false} name="目标" />
                  <Line type="monotone" dataKey="approved" stroke="url(#approvalLineGradient)" strokeWidth={3} name="获批" />
                </ReLineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          <Card className={glassCardClass}>
            <CardHeader className="pb-3">
              <CardTitle className="text-base">案件状态</CardTitle>
              <p className="text-sm text-plethora-gray-500">获批、RFE、拒签与处理中构成</p>
            </CardHeader>
            <CardContent className="flex items-center gap-4 pb-5 pt-0">
              <div className="h-40 flex-1 rounded-2xl border border-white/75 bg-white/55 p-3 shadow-inner backdrop-blur-2xl">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={caseStatus} dataKey="value" innerRadius={38} outerRadius={64} stroke="rgba(255,255,255,0.72)" strokeWidth={2}>
                      {caseStatus.map((item) => <Cell key={item.name} fill={item.color} />)}
                    </Pie>
                    <ChartTooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-1.5 rounded-2xl border border-white/75 bg-white/58 p-3 shadow-inner backdrop-blur-2xl">
                {caseStatus.map((item) => (
                  <div key={item.name} className="grid grid-cols-[12px_56px_1fr] items-center gap-2 text-sm text-[#17324D]">
                    <span className="size-2.5 rounded-full" style={{ backgroundColor: item.color }} />
                    <span>{item.name}</span>
                    <strong className="text-right">{item.value}</strong>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className={glassCardClass}>
            <CardHeader>
              <CardTitle className="text-base">文案负荷</CardTitle>
              <p className="text-sm text-plethora-gray-500">文案人员当前接案量与处理压力</p>
            </CardHeader>
            <CardContent className="px-6 pb-6">
              <div className="h-64 rounded-2xl border border-white/75 bg-white/55 p-4 shadow-inner backdrop-blur-2xl">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={writerLoad}>
                    <defs>
                      <linearGradient id="barHealthyGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#4C63D9" />
                        <stop offset="100%" stopColor="#38BDF8" />
                      </linearGradient>
                      <linearGradient id="barWarningGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#2563EB" />
                        <stop offset="100%" stopColor="#0EA5E9" />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="rgba(96,165,250,0.18)" />
                    <XAxis dataKey="name" axisLine={{ stroke: 'rgba(96,165,250,0.24)' }} tickLine={false} />
                    <YAxis axisLine={{ stroke: 'rgba(96,165,250,0.24)' }} tickLine={false} />
                    <ChartTooltip />
                    <Bar dataKey="load" name="负荷" radius={[10, 10, 4, 4]}>
                      {writerLoad.map((item) => <Cell key={item.name} fill={item.load >= 80 ? 'url(#barWarningGradient)' : 'url(#barHealthyGradient)'} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
          <AlertCard title="异常提醒" badge="14 条" items={['US-EB1A-24087 三方背调超期 3 天', '客户王女士资料补件 9 天未更新']} />
          <AlertCard title="节点提醒" badge="7 个节点" items={['Chen / US-NIW-24031 距离 USCIS 回复截止 5 天', '加拿大 SUV 项目资料已完成 92%，递交窗口即将开启']} />
        </div>
      </div>

      {filterOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/30" onClick={() => setFilterOpen(false)}>
          <aside className="h-full w-96 border-l border-white/70 bg-white/72 p-5 shadow-[0_24px_70px_rgba(30,42,80,0.18)] backdrop-blur-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b pb-4">
              <h3 className="font-semibold">数据筛选</h3>
              <Button variant="ghost" size="sm" onClick={() => setFilterOpen(false)}>关闭</Button>
            </div>
            <div className="mt-5 space-y-5">
              <FilterGroup label="项目" value={activeFilters.project} options={['全部', '美国', '加拿大', '澳洲', '香港', '日本']} onChange={(project) => setActiveFilters((prev) => ({ ...prev, project }))} />
              <FilterGroup label="案件状态" value={activeFilters.status} options={['全部', '制作中', '审理中', '获批', '补料', '拒签', 'NVC', '面签']} onChange={(status) => setActiveFilters((prev) => ({ ...prev, status }))} />
              <FilterGroup label="年份" value={activeFilters.year} options={['全部', '2026', '2025', '2024', '2023', '2022', '2021']} onChange={(year) => setActiveFilters((prev) => ({ ...prev, year }))} />
              <Input placeholder="输入文字搜索" />
              <Input placeholder="输入文案名字搜索" />
            </div>
            <div className="mt-6 flex gap-2">
              <Button variant="outline" className="flex-1" onClick={() => setActiveFilters({ project: '全部', status: '全部', year: '全部' })}>重置</Button>
              <Button className="flex-1 bg-[#4C63D9] text-white hover:bg-[#3448B8]" onClick={() => { setFilterOpen(false); toast.success('筛选条件已应用'); }}>确认</Button>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

function FilterGroup({ label, value, options, onChange }: { label: string; value: string; options: string[]; onChange: (value: string) => void }) {
  return (
    <div>
      <Label className="text-sm font-medium">{label}</Label>
      <div className="mt-2 flex flex-wrap gap-2">
        {options.map((option) => (
          <Button key={option} type="button" size="sm" variant={value === option ? 'default' : 'outline'} className={value === option ? 'bg-[#4C63D9] text-white hover:bg-[#3448B8]' : ''} onClick={() => onChange(option)}>
            {option}
          </Button>
        ))}
      </div>
    </div>
  );
}

function AlertCard({ title, badge, items }: { title: string; badge: string; items: string[] }) {
  return (
    <Card className={glassCardClass}>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-base">{title}</CardTitle>
        <Badge variant="outline">{badge}</Badge>
      </CardHeader>
      <CardContent className="space-y-3">
        {items.map((item, index) => (
          <div key={item} className="flex items-start gap-3 rounded-lg border border-white/70 bg-white/55 p-3 shadow-inner">
            <div className={`flex size-7 items-center justify-center rounded-full text-xs font-semibold ${index === 0 ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>
              {index === 0 ? '!' : '△'}
            </div>
            <div className="text-sm text-plethora-gray-700">{item}</div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

export function ProScriptWorkbenchView() {
  const [pinned, setPinned] = useState<string[]>([]);

  return (
    <div className={glassPageClass}>
      <div className="mx-auto max-w-7xl space-y-6">
        <PageTitle
          eyebrow="Workspace"
          title="早上好，张小云"
          subtitle="今天有 4 个项目需要跟进，2 个日程节点即将到期。"
          actions={<Button className="bg-[#4C63D9] text-white hover:bg-[#3448B8]"><Download className="mr-2 size-4" />导出日历任务表</Button>}
        />

        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_380px]">
          <Card className={glassCardClass}>
            <CardHeader>
              <CardTitle>今日优先级</CardTitle>
              <p className="text-sm text-plethora-gray-500">建议先处理临近截止、客户待补件和法务复核中的项目。</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {['临近截止 2 项', '客户待补件 5 项', '法务复核中 3 项'].map((item) => (
                  <div key={item} className="rounded-lg border border-white/75 bg-white/56 p-4 shadow-inner backdrop-blur-xl">
                    <strong>{item}</strong>
                    <p className="mt-2 text-sm text-plethora-gray-500">已同步到工作台任务列表</p>
                  </div>
                ))}
              </div>
              <div className="mt-5 rounded-lg bg-[#E0F2FE]/55 p-4 shadow-inner backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">本月提交目标</span>
                  <strong>12 / 15</strong>
                </div>
                <div className="mt-3 h-2 rounded-full bg-white/60 shadow-inner">
                  <div className="h-2 rounded-full bg-gradient-to-r from-[#4C63D9] via-[#6D83F7] to-[#23B8AA]" style={{ width: '80%' }} />
                </div>
                <p className="mt-2 text-xs text-plethora-gray-500">距离月度目标还差 3 个项目</p>
              </div>
            </CardContent>
          </Card>

          <Card className={glassCardClass}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Calendar className="size-5" />2026年7月</CardTitle>
              <p className="text-sm text-plethora-gray-500">本月日历与制作节点分布</p>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-7 gap-1 text-center text-xs">
                {['日', '一', '二', '三', '四', '五', '六'].map((day) => <span key={day} className="text-plethora-gray-500">{day}</span>)}
                {Array.from({ length: 35 }).map((_, index) => {
                  const day = index - 2;
                  const active = [1, 3, 7, 15, 23].includes(day);
                  return (
                    <div key={index} className={`rounded-md p-2 ${day === 1 ? 'bg-gradient-to-br from-[#4C63D9] to-[#23B8AA] text-white shadow-[0_10px_20px_rgba(76,99,217,0.20)]' : active ? 'bg-white/70 text-[#4056F4] shadow-inner' : 'bg-white/42 text-plethora-gray-700'}`}>
                      {day > 0 && day <= 31 ? day : ''}
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        <Card className="rounded-lg">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>制作中列表</CardTitle>
              <p className="text-sm text-plethora-gray-500">当前正在推进的文案任务与关键截止时间</p>
            </div>
            <Button variant="ghost" size="sm">查看全部 <ChevronRight className="ml-1 size-4" /></Button>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <table className="w-full min-w-[840px] text-sm">
              <thead className="text-left text-plethora-gray-500">
                <tr className="border-b">
                  <th className="py-3">客户</th>
                  <th>项目</th>
                  <th>当前环节</th>
                  <th>预计提交</th>
                  <th>倒计时</th>
                  <th>最近更新</th>
                  <th>置顶</th>
                </tr>
              </thead>
              <tbody>
                {[...productionCases].sort((a, b) => Number(pinned.includes(b.caseNo)) - Number(pinned.includes(a.caseNo))).map((item) => (
                  <tr key={item.caseNo} className="border-b last:border-0">
                    <td className="py-3"><strong>{item.client}</strong><p className="text-xs text-plethora-gray-500">case {item.caseNo}</p></td>
                    <td>{item.project}</td>
                    <td>{item.stage}</td>
                    <td>{item.due}</td>
                    <td><Badge variant="secondary" className={item.urgent ? 'bg-yellow-100 text-yellow-800' : 'bg-blue-100 text-blue-800'}>{item.countdown}</Badge></td>
                    <td>{item.updated}</td>
                    <td><Button variant="ghost" size="sm" onClick={() => setPinned((prev) => prev.includes(item.caseNo) ? prev.filter((id) => id !== item.caseNo) : [...prev, item.caseNo])}>{pinned.includes(item.caseNo) ? '★' : '☆'}</Button></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

export function ProScriptClientsView() {
  const [clients, setClients] = useState(initialClients);
  const [query, setQuery] = useState('');
  const [projectFilter, setProjectFilter] = useState('全部项目');
  const [writerFilter, setWriterFilter] = useState('全部文案');
  const [statusFilter, setStatusFilter] = useState('全部状态');
  const [sortKey, setSortKey] = useState<ClientSortKey>('index');
  const [sortDirection, setSortDirection] = useState<SortDirection>('asc');
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<ClientDraft>(emptyClientDraft);
  const [attachedFileName, setAttachedFileName] = useState('');

  const projectOptions = useMemo(() => ['全部项目', ...Array.from(new Set(clients.map((client) => client.project)))], [clients]);
  const writerOptions = useMemo(() => ['全部文案', ...Array.from(new Set(clients.map((client) => client.writer).filter(Boolean)))], [clients]);
  const statusOptions = useMemo(() => ['全部状态', ...Array.from(new Set(clients.map((client) => client.status)))], [clients]);

  const filtered = useMemo(() => {
    const keyword = query.trim().toLowerCase();
    const filteredClients = clients.filter((client) => {
      const matchesKeyword = !keyword || Object.values(client).some((value) => value.toLowerCase().includes(keyword));
      const matchesProject = projectFilter === '全部项目' || client.project === projectFilter;
      const matchesWriter = writerFilter === '全部文案' || client.writer === writerFilter;
      const matchesStatus = statusFilter === '全部状态' || client.status === statusFilter;
      return matchesKeyword && matchesProject && matchesWriter && matchesStatus;
    });

    const dateValue = (date: string) => {
      const match = date.match(/(\d{4})年(\d{1,2})月(\d{1,2})日/);
      if (!match) return 0;
      return new Date(Number(match[1]), Number(match[2]) - 1, Number(match[3])).getTime();
    };

    return [...filteredClients].sort((a, b) => {
      const direction = sortDirection === 'asc' ? 1 : -1;
      if (sortKey === 'submitDate') {
        return (dateValue(a.submitDate) - dateValue(b.submitDate)) * direction;
      }
      return (clients.indexOf(a) - clients.indexOf(b)) * direction;
    });
  }, [clients, projectFilter, query, sortDirection, sortKey, statusFilter, writerFilter]);

  const toggleSort = (key: ClientSortKey) => {
    if (sortKey === key) {
      setSortDirection((current) => current === 'asc' ? 'desc' : 'asc');
      return;
    }
    setSortKey(key);
    setSortDirection(key === 'submitDate' ? 'desc' : 'asc');
  };

  const saveClient = () => {
    if (!draft.name || !draft.project) {
      toast.error('请至少填写客户姓名和项目');
      return;
    }
    const stamp = new Date().toISOString().slice(2, 10).replaceAll('-', '');
    const projectCode = draft.project.replace(/[^A-Za-z0-9]/g, '').slice(0, 4).toUpperCase() || 'CASE';
    setClients((prev) => [{
      name: draft.name,
      email: draft.email || '待填写',
      project: draft.project,
      writer: draft.writer || '待分配',
      status: draft.status || '待建档',
      note: draft.note || '新建客户档案',
      submitDate: draft.submitDate || '待填写',
      fileNo: draft.fileNo || `${projectCode}-FILE-${stamp}`,
      officerNo: draft.officerNo || '待分配',
      trackingNo: draft.trackingNo || '待填写',
    }, ...prev]);
    setOpen(false);
    setDraft(emptyClientDraft);
    setAttachedFileName('');
    toast.success('客户档案已保存');
  };

  return (
    <div className={glassPageClass}>
      <div className="mx-auto max-w-7xl space-y-6">
        <PageTitle
          eyebrow="Client Database"
          title="客户库"
          subtitle="全公司 Case 档案视图，支持按项目、文案、递交时间、案件状态和档案号快速检索。"
          actions={
            <>
              <Button variant="outline"><Upload className="mr-2 size-4" />导入客户</Button>
              <Button className="bg-[#4C63D9] text-white hover:bg-[#3448B8]" onClick={() => setOpen(true)}><Plus className="mr-2 size-4" />新建客户档案</Button>
            </>
          }
        />
        <div className="flex flex-wrap gap-3">
          <div className="relative min-w-80 flex-1">
            <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-plethora-gray-400" />
            <Input value={query} onChange={(e) => setQuery(e.target.value)} placeholder="搜索客户名 / 邮箱 / 档案号 / 审理官编号..." className="pl-9" />
          </div>
          <Select value={projectFilter} onValueChange={setProjectFilter}>
            <SelectTrigger className="w-32 border-white/70 bg-white/65 backdrop-blur-xl">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {projectOptions.map((project) => <SelectItem key={project} value={project}>{project}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={writerFilter} onValueChange={setWriterFilter}>
            <SelectTrigger className="w-32 border-white/70 bg-white/65 backdrop-blur-xl">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {writerOptions.map((writer) => <SelectItem key={writer} value={writer}>{writer}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-32 border-white/70 bg-white/65 backdrop-blur-xl">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              {statusOptions.map((status) => <SelectItem key={status} value={status}>{status}</SelectItem>)}
            </SelectContent>
          </Select>
          <Button variant="outline" onClick={() => { setQuery(''); setProjectFilter('全部项目'); setWriterFilter('全部文案'); setStatusFilter('全部状态'); }}>
            重置筛选
          </Button>
          <Button className="bg-[#4C63D9] text-white hover:bg-[#3448B8]">导出表格</Button>
        </div>
        <Card className="rounded-lg">
          <CardContent className="overflow-x-auto p-0">
            <table className="w-full min-w-[1460px] table-fixed text-sm">
              <thead className="bg-white/55 text-left text-plethora-gray-500 backdrop-blur-xl">
                <tr>
                  <th className="w-20 px-3 py-3 font-medium">
                    <SortHeader label="序号" active={sortKey === 'index'} direction={sortDirection} onClick={() => toggleSort('index')} />
                  </th>
                  <th className="w-24 px-3 py-3 font-medium">客户</th>
                  <th className="w-28 px-3 py-3 font-medium"><FilterHeader label="项目" active={projectFilter !== '全部项目'} /></th>
                  <th className="w-28 px-3 py-3 font-medium"><FilterHeader label="文案" active={writerFilter !== '全部文案'} /></th>
                  <th className="w-32 px-3 py-3 font-medium">
                    <SortHeader label="递交时间" active={sortKey === 'submitDate'} direction={sortDirection} onClick={() => toggleSort('submitDate')} />
                  </th>
                  <th className="w-28 px-3 py-3 font-medium"><FilterHeader label="案件状态" active={statusFilter !== '全部状态'} /></th>
                  <th className="w-44 px-3 py-3 font-medium">邮箱</th>
                  <th className="w-48 px-3 py-3 font-medium">档案号</th>
                  <th className="w-36 px-3 py-3 font-medium">审理官编号</th>
                  <th className="w-40 px-3 py-3 font-medium">备注</th>
                  <th className="w-36 px-3 py-3 font-medium">快递单号</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map((client) => (
                  <tr key={client.fileNo} className="border-t">
                    <td className="whitespace-nowrap px-3 py-3">{clients.indexOf(client) + 1}</td>
                    <td className="whitespace-nowrap px-3 py-3 font-medium">{client.name}</td>
                    <td className="whitespace-nowrap px-3 py-3"><Badge variant="outline">{client.project}</Badge></td>
                    <td className="whitespace-nowrap px-3 py-3">{client.writer}</td>
                    <td className="whitespace-nowrap px-3 py-3">{client.submitDate}</td>
                    <td className="whitespace-nowrap px-3 py-3"><StatusBadge status={client.status} /></td>
                    <td className="whitespace-nowrap px-3 py-3">{client.email}</td>
                    <td className="whitespace-nowrap px-3 py-3">{client.fileNo}</td>
                    <td className="whitespace-nowrap px-3 py-3">{client.officerNo}</td>
                    <td className="whitespace-nowrap px-3 py-3">{client.note}</td>
                    <td className="whitespace-nowrap px-3 py-3">{client.trackingNo}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </div>

      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent className="w-full overflow-hidden p-0 sm:max-w-xl">
          <SheetHeader className="border-b px-6 py-5">
            <SheetTitle>新建客户档案</SheetTitle>
            <SheetDescription>从右侧快速建档。只填写客户姓名和项目即可先保存，其余信息可以稍后补齐。</SheetDescription>
          </SheetHeader>
          <div className="flex-1 space-y-5 overflow-y-auto px-6 py-5">
            <div
              className="rounded-lg border border-dashed border-white/80 bg-white/48 p-5 text-center shadow-inner backdrop-blur-xl transition-colors hover:border-[#4C63D9] hover:bg-white/65"
              onDragOver={(event) => event.preventDefault()}
              onDrop={(event) => {
                event.preventDefault();
                const file = event.dataTransfer.files[0];
                if (!file) return;
                setAttachedFileName(file.name);
                toast.success(`已添加文件：${file.name}`);
              }}
            >
              <FileUp className="mx-auto mb-3 size-6 text-[#4056F4]" />
              <p className="font-medium text-plethora-gray-900">拖入客户文件辅助建档</p>
              <p className="mt-1 text-sm text-plethora-gray-500">支持先拖入合同、表格、材料包等文件，再手动补充表头信息。</p>
              {attachedFileName && <Badge variant="secondary" className="mt-3">{attachedFileName}</Badge>}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Field label="客户姓名"><Input value={draft.name} onChange={(e) => setDraft((prev) => ({ ...prev, name: e.target.value }))} placeholder="例如：陈晓伟" /></Field>
              <Field label="项目"><Input value={draft.project} onChange={(e) => setDraft((prev) => ({ ...prev, project: e.target.value }))} placeholder="例如：EB1A / NIW / L1" /></Field>
              <Field label="文案"><Select value={draft.writer} onValueChange={(writer) => setDraft((prev) => ({ ...prev, writer }))}><SelectTrigger><SelectValue placeholder="请选择文案" /></SelectTrigger><SelectContent>{['Mia Chen', 'Noah Li', 'Ava Wang', 'Eva Zhou', '张小云', '待分配'].map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent></Select></Field>
              <Field label="递交时间"><Input value={draft.submitDate} onChange={(e) => setDraft((prev) => ({ ...prev, submitDate: e.target.value }))} placeholder="例如：2026年7月2日" /></Field>
              <Field label="案件状态"><Select value={draft.status} onValueChange={(status) => setDraft((prev) => ({ ...prev, status }))}><SelectTrigger><SelectValue /></SelectTrigger><SelectContent>{['待建档', '制作中', '已递交', 'RFE', '补件中', '获批', '拒签'].map((item) => <SelectItem key={item} value={item}>{item}</SelectItem>)}</SelectContent></Select></Field>
              <Field label="邮箱"><Input value={draft.email} onChange={(e) => setDraft((prev) => ({ ...prev, email: e.target.value }))} placeholder="client@example.com" /></Field>
              <Field label="档案号"><Input value={draft.fileNo} onChange={(e) => setDraft((prev) => ({ ...prev, fileNo: e.target.value }))} placeholder="留空自动生成" /></Field>
              <Field label="审理官编号"><Input value={draft.officerNo} onChange={(e) => setDraft((prev) => ({ ...prev, officerNo: e.target.value }))} placeholder="例如：IOE-2607-0188" /></Field>
              <Field label="快递单号"><Input value={draft.trackingNo} onChange={(e) => setDraft((prev) => ({ ...prev, trackingNo: e.target.value }))} placeholder="例如：SF26070288" /></Field>
              <Field label="备注"><Textarea value={draft.note} onChange={(e) => setDraft((prev) => ({ ...prev, note: e.target.value }))} placeholder="记录下一步跟进事项" className="min-h-24" /></Field>
            </div>
          </div>
          <SheetFooter className="border-t border-white/70 bg-white/72 px-6 py-4 backdrop-blur-xl">
            <div className="flex justify-end gap-2">
              <Button variant="outline" onClick={() => { setDraft(emptyClientDraft); setAttachedFileName(''); }}>清空</Button>
              <Button className="bg-[#4C63D9] text-white hover:bg-[#3448B8]" onClick={saveClient}>保存档案</Button>
            </div>
          </SheetFooter>
        </SheetContent>
      </Sheet>
    </div>
  );
}

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div className="space-y-2"><Label>{label}</Label>{children}</div>;
}

function SortHeader({ label, active, direction, onClick }: { label: string; active: boolean; direction: SortDirection; onClick: () => void }) {
  const Icon = direction === 'asc' ? ArrowUp : ArrowDown;
  return (
    <button type="button" onClick={onClick} className={`inline-flex min-w-max items-center gap-1 whitespace-nowrap rounded px-1 py-0.5 text-left font-medium leading-none transition-colors hover:text-[#4056F4] ${active ? 'text-[#4056F4]' : ''}`}>
      <span>{label}</span>
      {active ? <Icon className="size-3.5 shrink-0" /> : <ArrowDown className="size-3.5 shrink-0 opacity-30" />}
    </button>
  );
}

function FilterHeader({ label, active }: { label: string; active: boolean }) {
  return (
    <span className={`inline-flex min-w-max items-center gap-1 whitespace-nowrap rounded px-1 py-0.5 leading-none ${active ? 'text-[#4056F4]' : ''}`}>
      <span>{label}</span>
      <Filter className={`size-3.5 shrink-0 ${active ? '' : 'opacity-30'}`} />
    </span>
  );
}

export function ProScriptKnowledgeView() {
  const [category, setCategory] = useState('推荐');
  const [workflowKey, setWorkflowKey] = useState<keyof typeof workflowTemplates>('eb1a');
  const workflow = workflowTemplates[workflowKey];
  const categories = ['我的模板', '推荐', '成功案例', 'SOP 流程', '工作手册', '指南', '日报周报', '信息收集', '客户沟通', '签证递交', 'RFE 应对', '公司自定义'];
  const templates = ['个人工作日报', '会议纪要', '待办清单', 'EB1A 申请 SOP', '成功案例拆解', '客户材料指南'];

  return (
    <div className={glassPageClass}>
      <div className="mx-auto max-w-7xl space-y-6">
        <PageTitle
          eyebrow="Knowledge Library"
          title="知识库 / 模板库"
          subtitle="预设成功案例、SOP、工作手册和指南模板，也支持团队上传自定义流程文件。"
          actions={<><Button variant="outline">新建分类</Button><Button className="bg-[#4C63D9] text-white hover:bg-[#3448B8]">创建流程模板</Button></>}
        />
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[240px_1fr]">
          <Card className="rounded-lg">
            <CardHeader><CardTitle className="text-base">模板库</CardTitle></CardHeader>
            <CardContent className="space-y-1">
              {categories.map((item) => (
                <Button key={item} variant={category === item ? 'secondary' : 'ghost'} className={`w-full justify-start ${category === item ? 'bg-[#E7E8FF] text-[#4056F4]' : ''}`} onClick={() => setCategory(item)}>
                  {item}
                </Button>
              ))}
            </CardContent>
          </Card>
          <div className="space-y-6">
            <div className="flex gap-3">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-plethora-gray-400" />
                <Input className="pl-9" placeholder="搜索模板、SOP、成功案例、指南..." />
              </div>
              <Button variant="outline">全部</Button>
              <Button className="bg-[#4C63D9] text-white hover:bg-[#3448B8]"><Upload className="mr-2 size-4" />上传资料</Button>
            </div>
            <Card className="rounded-lg">
              <CardHeader className="flex flex-row items-center justify-between"><div><CardTitle>推荐模板</CardTitle><p className="text-sm text-plethora-gray-500">适合文案团队快速复用的标准模板</p></div><Badge variant="outline">12 个模板</Badge></CardHeader>
              <CardContent className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
                {templates.map((title, index) => (
                  <div key={title} className="rounded-lg border p-4">
                    <div className="flex items-center gap-3">
                      <div className="flex size-9 items-center justify-center rounded-lg bg-[#E7E8FF] font-semibold text-[#4056F4]">{index + 1}</div>
                      <strong>{title}</strong>
                    </div>
                    <div className="mt-4 space-y-2 rounded-lg bg-white/48 p-3 shadow-inner backdrop-blur-xl">
                      <div className="h-2 w-3/4 rounded bg-plethora-gray-200" />
                      <div className="h-2 w-1/2 rounded bg-plethora-gray-200" />
                      <div className="grid grid-cols-3 gap-2 pt-2">
                        <div className="h-10 rounded bg-white/62" />
                        <div className="h-10 rounded bg-white/62" />
                        <div className="h-10 rounded bg-white/62" />
                      </div>
                    </div>
                    <div className="mt-4 flex items-center justify-between text-sm text-plethora-gray-500"><span>{category} / 文案复用</span><Button size="sm" variant="outline">使用</Button></div>
                  </div>
                ))}
              </CardContent>
            </Card>
            <WorkflowStudio workflowKey={workflowKey} setWorkflowKey={setWorkflowKey} workflow={workflow} />
          </div>
        </div>
      </div>
    </div>
  );
}

function WorkflowStudio({ workflowKey, setWorkflowKey, workflow }: { workflowKey: keyof typeof workflowTemplates; setWorkflowKey: (key: keyof typeof workflowTemplates) => void; workflow: typeof workflowTemplates[keyof typeof workflowTemplates] }) {
  const [selectedNode, setSelectedNode] = useState('客户启动会');
  return (
    <Card className="rounded-lg">
      <CardHeader><CardTitle className="flex items-center gap-2"><Workflow className="size-5" />SOP 流程设计</CardTitle><p className="text-sm text-plethora-gray-500">把客户启动、材料收集、文案复核和递交提醒沉淀成可复用的团队 SOP。</p></CardHeader>
      <CardContent className="grid grid-cols-1 gap-4 xl:grid-cols-[240px_1fr_260px]">
        <div className="space-y-2">
          {Object.entries(workflowTemplates).map(([key, item]) => <Button key={key} variant={workflowKey === key ? 'secondary' : 'outline'} className="h-auto w-full justify-start whitespace-normal p-3 text-left" onClick={() => setWorkflowKey(key as keyof typeof workflowTemplates)}>{item.title}</Button>)}
        </div>
        <div className="rounded-lg border p-4">
          <div className="mb-4 flex items-center justify-between"><div><strong>{workflow.title}</strong><p className="text-sm text-plethora-gray-500">{workflow.desc}</p></div><Badge>{workflow.status}</Badge></div>
          <div className="grid grid-cols-1 gap-3 md:grid-cols-3">
            {workflow.lanes.map((lane) => <div key={lane.title} className="rounded-lg bg-white/48 p-3 shadow-inner backdrop-blur-xl"><div className="mb-3 flex items-center justify-between text-sm font-medium"><span>{lane.title}</span><Badge variant="outline">{lane.nodes.length}</Badge></div>{lane.nodes.map((node) => <button key={node} className={`mb-2 w-full rounded-lg border bg-white/62 p-3 text-left text-sm backdrop-blur-xl ${selectedNode === node ? 'border-[#4C63D9] text-[#4056F4]' : 'border-white/70'}`} onClick={() => setSelectedNode(node)}>{node}</button>)}</div>)}
          </div>
        </div>
        <div className="rounded-lg border p-4">
          <strong>节点详情</strong>
          <div className="mt-3 space-y-2 text-sm text-plethora-gray-600">
            <p>当前选中：{selectedNode}</p>
            <p>负责人：客户经理</p>
            <p>自动化：会后 10 分钟生成材料清单</p>
          </div>
          <div className="mt-5 space-y-4">
            {['截止日前提醒客户', '生成内部待办', '完成后归档文件'].map((item, index) => <div key={item} className="flex items-center justify-between gap-3"><span className="text-sm">{item}</span><Switch defaultChecked={index < 2} /></div>)}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

export function ProScriptOfficialDataView() {
  const [country, setCountry] = useState('美国 USCIS');
  const countries = ['美国 USCIS', '加拿大 IRCC', '澳洲 Home Affairs', '香港入境处', '日本出入国在留管理厅', '英国 Home Office'];
  return (
    <div className={glassPageClass}>
      <div className="mx-auto max-w-7xl space-y-6">
        <PageTitle eyebrow="Official Data" title="官方数据看板" subtitle="实时查看不同国家/地区移民局数据、排期变化、批准率与趋势预警。" actions={<><Button variant="outline">导出报告</Button><Button className="bg-[#4C63D9] text-white hover:bg-[#3448B8]">同步数据</Button></>} />
        <div className="flex flex-wrap gap-2">{countries.map((item) => <Button key={item} variant={country === item ? 'default' : 'outline'} className={country === item ? 'bg-[#4C63D9] text-white hover:bg-[#3448B8]' : ''} onClick={() => setCountry(item)}>{item}</Button>)}</div>
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_340px]">
          <Card className="rounded-lg">
            <CardHeader><CardTitle>中国大陆排期表 Visa Bulletin</CardTitle><p className="text-sm text-plethora-gray-500">2026 年 7 月最新签证公告牌数据，当前视图：{country}</p></CardHeader>
            <CardContent className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-sm">
                <thead className="text-left text-plethora-gray-500"><tr className="border-b"><th className="py-3">类别</th><th>表 A</th><th>表 B</th><th>本月变化</th></tr></thead>
                <tbody>
                  {[
                    ['EB-1 杰出人才', '2022-11-08', '2023-01-01', '无变化'],
                    ['EB-2 高等学位', '2020-03-22', '2020-10-01', '无变化'],
                    ['EB-3 本科/技术', '2020-04-01', '2020-11-15', '无变化'],
                    ['EB-4 特殊移民', '2021-01-01', '2021-02-01', '小幅前进'],
                    ['EB-5 Set Aside', 'Current', 'Current', '保持开放'],
                  ].map((row) => <tr key={row[0]} className="border-b last:border-0"><td className="py-3 font-medium">{row[0]}</td><td>{row[1]}</td><td>{row[2]}</td><td>{row[3]}</td></tr>)}
                </tbody>
              </table>
            </CardContent>
          </Card>
          <div className="space-y-6">
            <Card><CardContent className="p-5"><strong className="text-3xl text-[#4056F4]">84%</strong><p className="mt-2 font-medium">2025 财年批准率</p><p className="text-sm text-plethora-gray-500">12,402 批准总数，较上一财年增长 4.2%</p></CardContent></Card>
            <Card><CardContent className="p-5"><strong className="text-3xl text-green-600">4.8年</strong><p className="mt-2 font-medium">预计平均等待时间</p><p className="text-sm text-plethora-gray-500">配额消耗率 92.4%，EB-2 / EB-3 可能存在排期风险。</p></CardContent></Card>
            <Card><CardHeader><CardTitle className="text-base">近期公告变动</CardTitle></CardHeader><CardContent className="space-y-3 text-sm"><p>2026 年 7 月公告：EB-1 类别继续保持稳定。</p><p>2026 年 6 月公告：EB-2 中国大陆表 A 前进 1 个月。</p><p>2026 年 5 月公告：职业移民各类别排期小幅推进。</p></CardContent></Card>
          </div>
        </div>
      </div>
    </div>
  );
}

export function ProScriptProfileView() {
  const [status, setStatus] = useState('在线办公');
  const statuses = ['在线办公', '专注模式', '会议中', '休假中'];
  return (
    <div className={glassPageClass}>
      <div className="mx-auto max-w-7xl space-y-6">
        <PageTitle eyebrow="Account Center" title="个人信息" subtitle="管理个人资料、工作状态、通知偏好、安全设置与团队权限。" actions={<><Button variant="outline" onClick={() => toast.success('用户 ID 已复制')}><Copy className="mr-2 size-4" />复制用户 ID</Button><Button className="bg-[#4C63D9] text-white hover:bg-[#3448B8]">保存设置</Button></>} />
        <div className="grid grid-cols-1 gap-6 xl:grid-cols-[360px_1fr]">
          <div className="space-y-6">
            <Card><CardContent className="p-5"><div className="flex items-center gap-4"><div className="flex size-16 items-center justify-center rounded-full bg-[linear-gradient(135deg,#4C63D9,#23B8AA)] text-2xl font-semibold text-white">张</div><div><h3 className="text-lg font-semibold">张小云</h3><p className="text-sm text-plethora-gray-500">高级文案顾问 / ProScript 上海团队</p><Badge className="mt-2 bg-green-100 text-green-800">{status}</Badge></div></div><div className="mt-5 space-y-3 text-sm"><p><span className="text-plethora-gray-500">账号 ID：</span>PS-USER-2607-018</p><p><span className="text-plethora-gray-500">邮箱：</span>xiaoyun.zhang@proscript.local</p><p><span className="text-plethora-gray-500">角色权限：</span>文案主管 / 流程设计者</p><p><span className="text-plethora-gray-500">本周负荷：</span>78% · 14 个活跃 Case</p></div></CardContent></Card>
            <Card><CardHeader><CardTitle className="text-base">工作状态</CardTitle></CardHeader><CardContent className="space-y-2">{statuses.map((item) => <Button key={item} variant={status === item ? 'secondary' : 'outline'} className={`w-full justify-start ${status === item ? 'bg-[#E7E8FF] text-[#4056F4]' : ''}`} onClick={() => setStatus(item)}>{item}</Button>)}</CardContent></Card>
          </div>
          <div className="space-y-6">
            <div className="grid grid-cols-1 gap-4 md:grid-cols-4">{[
              ['编辑资料', '姓名、职位、头像、联系方式', FileText],
              ['账号安全', '密码、双重验证、登录设备', Shield],
              ['通知中心', '邮件、站内信、截止日提醒', Bell],
              ['API 与集成', '日历、邮件、文件库和自动化', Settings],
            ].map(([title, desc, Icon]) => <Card key={title as string}><CardContent className="p-4"><Icon className="mb-3 size-5 text-[#4056F4]" /><strong>{title as string}</strong><p className="mt-2 text-xs text-plethora-gray-500">{desc as string}</p></CardContent></Card>)}</div>
            <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
              <Card><CardHeader><CardTitle className="text-base">偏好设置</CardTitle></CardHeader><CardContent className="space-y-4">{['任务到期前提醒', '客户消息摘要', '自动打开上次工作区', '深色侧栏'].map((item, index) => <div key={item} className="flex items-center justify-between"><div><strong className="text-sm">{item}</strong><p className="text-xs text-plethora-gray-500">{index < 2 ? '已启用团队协作提醒' : '可按个人习惯开启'}</p></div><Switch defaultChecked={index < 2} /></div>)}</CardContent></Card>
              <Card><CardHeader><CardTitle className="text-base">本周工作概览</CardTitle></CardHeader><CardContent className="grid grid-cols-2 gap-3">{[['完成节点', '26'], ['复核通过率', '92%'], ['待处理任务', '7'], ['模板复用', '18']].map(([label, value]) => <div key={label} className="rounded-lg bg-plethora-gray-50 p-4"><span className="text-xs text-plethora-gray-500">{label}</span><strong className="mt-1 block text-xl">{value}</strong></div>)}</CardContent></Card>
            </div>
            <Card><CardHeader><CardTitle className="text-base">近期活动</CardTitle></CardHeader><CardContent className="space-y-3">{['发布 RFE 补件响应流程', '导出客户库表格', '完成陈晓伟文件复核'].map((item, index) => <div key={item} className="flex items-center justify-between rounded-lg border p-3"><div className="flex items-center gap-3"><Badge variant="outline">0{index + 1}</Badge><span>{item}</span></div><span className="text-sm text-plethora-gray-500">{index === 0 ? '10:42' : index === 1 ? '09:20' : '昨天'}</span></div>)}</CardContent></Card>
          </div>
        </div>
      </div>
    </div>
  );
}
