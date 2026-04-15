
import React from 'react';
import { motion } from 'motion/react';
import { 
  Radar, 
  RadarChart, 
  PolarGrid, 
  PolarAngleAxis, 
  PolarRadiusAxis, 
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  AreaChart,
  Area
} from 'recharts';
import { 
  TrendingUp, 
  AlertTriangle, 
  Users, 
  Target, 
  ArrowUpRight, 
  ArrowDownRight,
  Download,
  Zap,
  Sparkles,
  ArrowRight,
  Lightbulb
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

const RADAR_DATA = [
  { subject: '设备操作', A: 120, B: 110, fullMark: 150 },
  { subject: '安全规范', A: 98, B: 130, fullMark: 150 },
  { subject: '质量检测', A: 86, B: 130, fullMark: 150 },
  { subject: '故障处理', A: 99, B: 100, fullMark: 150 },
  { subject: '带教能力', A: 85, B: 90, fullMark: 150 },
  { subject: '工艺调优', A: 65, B: 85, fullMark: 150 },
];

const TREND_DATA = [
  { name: '1月', score: 65 },
  { name: '2月', score: 68 },
  { name: '3月', score: 75 },
  { name: '4月', score: 82 },
  { name: '5月', score: 88 },
  { name: '6月', score: 92 },
];

const KPI_CARDS = [
  { label: '人才健康度', value: '88.4', unit: '分', trend: '+2.4%', up: true, icon: Target, color: 'emerald' },
  { label: '能力缺口率', value: '12.5', unit: '%', trend: '-5.2%', up: false, icon: AlertTriangle, color: 'amber' },
  { label: '高风险岗位', value: '3', unit: '个', trend: '持平', up: null, icon: Zap, color: 'rose' },
  { label: '活跃学习率', value: '94.2', unit: '%', trend: '+8.1%', up: true, icon: Users, color: 'blue' },
];

export default function Dashboard() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">岗位技能分析看板</h2>
          <p className="text-slate-500 mt-1">全厂级人才数字化驾驶舱，量化培训成果与能力瓶颈</p>
        </div>
        <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-600 px-4 py-2 rounded-xl hover:bg-slate-50 transition-all shadow-sm">
          <Download size={18} />
          导出分析报告
        </button>
      </div>

      {/* KPI Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {KPI_CARDS.map((card, idx) => (
          <div key={idx} className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className={cn(
                "w-12 h-12 rounded-2xl flex items-center justify-center",
                card.color === 'emerald' && "bg-emerald-50 text-emerald-600",
                card.color === 'amber' && "bg-amber-50 text-amber-600",
                card.color === 'rose' && "bg-rose-50 text-rose-600",
                card.color === 'blue' && "bg-blue-50 text-blue-600",
              )}>
                <card.icon size={24} />
              </div>
              {card.up !== null && (
                <div className={cn(
                  "flex items-center gap-1 text-xs font-bold px-2 py-1 rounded-lg",
                  card.up ? "bg-emerald-50 text-emerald-600" : "bg-rose-50 text-rose-600"
                )}>
                  {card.up ? <ArrowUpRight size={14} /> : <ArrowDownRight size={14} />}
                  {card.trend}
                </div>
              )}
            </div>
            <p className="text-slate-500 text-sm font-medium">{card.label}</p>
            <div className="flex items-baseline gap-1 mt-1">
              <span className="text-3xl font-bold text-slate-900">{card.value}</span>
              <span className="text-slate-400 text-sm font-medium">{card.unit}</span>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Radar Chart */}
        <div className="lg:col-span-2 bg-white p-8 rounded-3xl border border-slate-200 shadow-sm flex flex-col">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="font-bold text-slate-900">岗位技能雷达图</h3>
              <p className="text-xs text-slate-400 mt-1">当前岗位：挤出机主操 • 样本数：42人</p>
            </div>
            <div className="flex items-center gap-4 text-xs font-bold">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-emerald-500" />
                <span className="text-slate-600">标准分</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-slate-300" />
                <span className="text-slate-400">实际分</span>
              </div>
            </div>
          </div>
          
          <div className="flex-1 min-h-[350px]">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart cx="50%" cy="50%" outerRadius="80%" data={RADAR_DATA}>
                <PolarGrid stroke="#f1f5f9" />
                <PolarAngleAxis dataKey="subject" tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <PolarRadiusAxis angle={30} domain={[0, 150]} tick={false} axisLine={false} />
                <Radar
                  name="标准分"
                  dataKey="B"
                  stroke="#10b981"
                  fill="#10b981"
                  fillOpacity={0.1}
                />
                <Radar
                  name="实际分"
                  dataKey="A"
                  stroke="#cbd5e1"
                  fill="#cbd5e1"
                  fillOpacity={0.3}
                />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
              </RadarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Risk Diagnosis */}
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-900">薄弱项自动诊断</h3>
            <button className="text-emerald-600 p-2 hover:bg-emerald-50 rounded-xl transition-colors">
              <TrendingUp size={20} />
            </button>
          </div>
          
          <div className="space-y-6">
            {[
              { label: '工艺参数调优', gap: 20, risk: '高' },
              { label: '带教能力', gap: 15, risk: '中' },
              { label: '故障快速处理', gap: 12, risk: '中' },
              { label: '设备开机自检', gap: 8, risk: '低' },
              { label: '安全红线意识', gap: 5, risk: '低' },
            ].map((item, idx) => (
              <div key={idx} className="space-y-2">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-700">{item.label}</span>
                  <span className={cn(
                    item.risk === '高' ? "text-rose-600" : item.risk === '中' ? "text-amber-600" : "text-emerald-600"
                  )}>
                    缺口 {item.gap}%
                  </span>
                </div>
                <div className="h-2 bg-slate-100 rounded-full overflow-hidden">
                  <motion.div 
                    initial={{ width: 0 }}
                    animate={{ width: `${item.gap * 4}%` }}
                    className={cn(
                      "h-full rounded-full",
                      item.risk === '高' ? "bg-rose-500" : item.risk === '中' ? "bg-amber-500" : "bg-emerald-500"
                    )}
                  />
                </div>
              </div>
            ))}
          </div>

          <button className="w-full mt-10 bg-emerald-50 text-emerald-700 font-bold py-4 rounded-2xl hover:bg-emerald-100 transition-all flex items-center justify-center gap-2">
            <Zap size={18} />
            一键下发专项补强
          </button>
        </div>
      </div>

      {/* Bottom Row */}
      {/* AI Insights Row - NEW */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-xl">
          <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
          <div className="flex items-start gap-6 relative z-10">
            <div className="w-14 h-14 bg-emerald-500/20 rounded-2xl flex items-center justify-center backdrop-blur-xl border border-white/10 shrink-0">
              <Sparkles size={28} className="text-emerald-400" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-xl font-bold">AI 智能洞察</h3>
                <span className="px-2 py-0.5 bg-emerald-500/20 text-emerald-400 text-[10px] font-bold rounded-full border border-emerald-500/30 uppercase tracking-wider">实时分析中</span>
              </div>
              <div className="space-y-4">
                <div className="flex items-start gap-3 p-3 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                  <div className="w-8 h-8 rounded-lg bg-rose-500/20 flex items-center justify-center text-rose-400 shrink-0">
                    <AlertTriangle size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-200">人才断档风险预警</p>
                    <p className="text-xs text-slate-400 mt-1">生产二组“挤出机主操”岗位因近期 2 人离职，技能储备率降至 <span className="text-rose-400 font-bold">62%</span>。建议立即启动专项人才培养计划。</p>
                    <button className="mt-2 text-emerald-400 text-[10px] font-bold flex items-center gap-1 group-hover:underline">
                      查看培养建议 <ArrowRight size={10} />
                    </button>
                  </div>
                </div>
                <div className="flex items-start gap-3 p-3 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
                  <div className="w-8 h-8 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
                    <Lightbulb size={16} />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-slate-200">发现“民间专家”</p>
                    <p className="text-xs text-slate-400 mt-1">员工 <span className="text-blue-400 font-bold">张益达</span> 在每日问答中贡献了 5 条优质实操答案，建议将其列为“内部讲师”候选人。</p>
                    <button className="mt-2 text-emerald-400 text-[10px] font-bold flex items-center gap-1 group-hover:underline">
                      一键发起邀约 <ArrowRight size={10} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm">
          <div className="flex items-center justify-between mb-6">
            <h4 className="font-bold text-slate-900">培训策略自动调优</h4>
            <Zap size={18} className="text-amber-500" />
          </div>
          <div className="space-y-4">
            <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100">
              <p className="text-xs text-amber-800 font-bold mb-1">检测到知识薄弱点</p>
              <p className="text-xs text-amber-700 leading-relaxed">
                “高压线缆绝缘处理”章节错题率连续 3 天 {'>'} 35%。
              </p>
              <div className="mt-3 pt-3 border-t border-amber-200/50">
                <p className="text-[10px] text-amber-600 font-bold uppercase mb-2">AI 建议调整：</p>
                <ul className="space-y-1">
                  <li className="text-[10px] text-amber-700 flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-amber-400" />
                    考试频率：每周 1 次 → 每日 1 次
                  </li>
                  <li className="text-[10px] text-amber-700 flex items-center gap-2">
                    <div className="w-1 h-1 rounded-full bg-amber-400" />
                    题型占比：增加 20% 实操案例题
                  </li>
                </ul>
                <button className="mt-3 w-full py-2 bg-amber-600 text-white rounded-lg text-[10px] font-bold hover:bg-amber-700 transition-colors">
                  确认并应用策略
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm">
          <h3 className="font-bold text-slate-900 mb-6">全员能力进化曲线</h3>
          <div className="h-[250px]">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={TREND_DATA}>
                <defs>
                  <linearGradient id="colorScore" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#10b981" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '16px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="score" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorScore)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-sm relative overflow-hidden">
          <div className="flex justify-between items-center mb-6">
            <h3 className="font-bold text-slate-900">人员全员热力图</h3>
            <span className="text-xs text-slate-400 font-medium">Top 20 核心骨干</span>
          </div>
          <div className="grid grid-cols-10 gap-2">
            {Array.from({ length: 50 }).map((_, i) => (
              <div 
                key={i} 
                className={cn(
                  "aspect-square rounded-md transition-all hover:scale-110 cursor-pointer",
                  i % 7 === 0 ? "bg-emerald-600" : 
                  i % 5 === 0 ? "bg-emerald-400" : 
                  i % 3 === 0 ? "bg-emerald-200" : "bg-emerald-50"
                )}
                title={`员工 ID: ${1000 + i}`}
              />
            ))}
          </div>
          <div className="mt-6 flex items-center justify-end gap-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">
            <span>低等级</span>
            <div className="flex gap-1">
              <div className="w-3 h-3 rounded-sm bg-emerald-50" />
              <div className="w-3 h-3 rounded-sm bg-emerald-200" />
              <div className="w-3 h-3 rounded-sm bg-emerald-400" />
              <div className="w-3 h-3 rounded-sm bg-emerald-600" />
            </div>
            <span>高等级</span>
          </div>
        </div>
      </div>
    </div>
  );
}
