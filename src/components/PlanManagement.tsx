
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Calendar, 
  Users, 
  Clock, 
  Bell, 
  Mail, 
  MessageSquare, 
  ChevronDown, 
  Plus, 
  Search,
  Filter,
  ArrowRight,
  Zap,
  CheckCircle2,
  Settings2,
  HelpCircle,
  FileText,
  Sparkles,
  RefreshCw,
  BarChart3,
  Edit3,
  X,
  AlertCircle
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

type PlanStatus = 'pending' | 'ongoing' | 'ended';

interface Plan {
  id: string;
  type: 'training' | 'exam';
  jobRole: string;
  frequency: string;
  scope: string;
  startTime: string;
  endTime: string;
  channels: ('WeCom' | 'Email')[];
  status: 'active' | 'paused';
  planStatus: PlanStatus;
  // Exam specific
  questionTypes?: string[];
  questionCount?: number;
  stats?: {
    total: number;
    completed: number;
    avgScore?: number;
    passRate?: number;
  }
}

const MOCK_PLANS: Plan[] = [
  {
    id: '1',
    type: 'training',
    jobRole: '挤出机主操',
    frequency: '每周 2 次',
    scope: '未掌握 L3 等级技能的员工',
    startTime: '2024-04-15',
    endTime: '2024-06-15',
    channels: ['WeCom'],
    status: 'active',
    planStatus: 'ongoing',
    stats: {
      total: 45,
      completed: 32
    }
  },
  {
    id: '2',
    type: 'exam',
    jobRole: '全员通用',
    frequency: '每月 1 次',
    scope: '全员',
    startTime: '2024-03-01',
    endTime: '2024-03-31',
    channels: ['WeCom', 'Email'],
    status: 'active',
    planStatus: 'ended',
    questionTypes: ['单选', '多选', '案例'],
    questionCount: 20,
    stats: {
      total: 120,
      completed: 118,
      avgScore: 88,
      passRate: 95
    }
  }
];

export default function PlanManagement() {
  const [plans, setPlans] = useState<Plan[]>(MOCK_PLANS);
  const [activeTab, setActiveTab] = useState<'training' | 'exam'>('training');
  const [aiInput, setAiInput] = useState('');
  const [aiStep, setAiStep] = useState<'idle' | 'clarifying' | 'previewing'>('idle');
  const [draftPlans, setDraftPlans] = useState<Plan[]>([]);
  const [selectedPlanForStats, setSelectedPlanForStats] = useState<Plan | null>(null);

  const handleAiGenerate = () => {
    if (!aiInput.trim()) return;
    
    if (aiInput.length < 10) {
      setAiStep('clarifying');
      return;
    }

    setAiStep('previewing');
    
    // Simulate AI Intent Decomposition: Generate both Training and Exam plans
    const timestamp = Date.now();
    const trainingPlan: Plan = {
      id: `t-${timestamp}`,
      type: 'training',
      jobRole: aiInput.includes('技术员') ? '技术员' : '待定岗位',
      frequency: '每周 2 次',
      scope: '相关岗位全员',
      startTime: '2024-05-01',
      endTime: '2024-05-31',
      channels: ['WeCom'],
      status: 'paused',
      planStatus: 'pending',
      stats: { total: 0, completed: 0 }
    };

    const examPlan: Plan = {
      id: `e-${timestamp}`,
      type: 'exam',
      jobRole: aiInput.includes('技术员') ? '技术员' : '待定岗位',
      frequency: '单次',
      scope: '完成培训的员工',
      startTime: '2024-06-01',
      endTime: '2024-06-05',
      channels: ['WeCom', 'Email'],
      status: 'paused',
      planStatus: 'pending',
      questionTypes: ['单选', '多选', '案例'],
      questionCount: 10,
      stats: { total: 0, completed: 0 }
    };

    setDraftPlans([trainingPlan, examPlan]);
  };

  const confirmDrafts = () => {
    if (draftPlans.length > 0) {
      setPlans([...draftPlans, ...plans]);
      setDraftPlans([]);
      setAiStep('idle');
      setAiInput('');
    }
  };

  const duplicatePlan = (plan: Plan) => {
    const newPlan = { ...plan, id: Date.now().toString(), status: 'paused' as const, planStatus: 'pending' as const, stats: { total: 0, completed: 0 } };
    setPlans([newPlan, ...plans]);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">培训及考试计划管理</h2>
          <p className="text-slate-500 mt-1">配置各岗位的学习频率、考核要求及通知渠道，实现人才培养的自动化闭环</p>
        </div>
        <div className="flex gap-3">
          <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-xl hover:bg-slate-50 transition-all font-bold text-sm">
            <Plus size={18} className="text-blue-600" />
            新增培训
          </button>
          <button className="flex items-center gap-2 bg-white border border-slate-200 text-slate-700 px-4 py-2 rounded-xl hover:bg-slate-50 transition-all font-bold text-sm">
            <Plus size={18} className="text-amber-600" />
            新增考试
          </button>
        </div>
      </div>

      {/* AI Quick Generator */}
      <div className="bg-white rounded-3xl border border-emerald-100 p-6 shadow-sm relative overflow-hidden">
        <div className="absolute top-0 right-0 p-4 opacity-10">
          <Sparkles size={80} className="text-emerald-600" />
        </div>
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-4">
            <div className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-600 flex items-center justify-center">
              <Zap size={18} />
            </div>
            <h3 className="font-bold text-slate-900">AI 极速计划生成</h3>
            <span className="px-2 py-0.5 bg-emerald-100 text-emerald-700 text-[10px] font-bold rounded">Beta</span>
          </div>

          <AnimatePresence mode="wait">
            {aiStep === 'idle' && (
              <motion.div 
                key="idle"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="flex gap-3"
              >
                <div className="flex-1 relative">
                  <input 
                    type="text" 
                    value={aiInput}
                    onChange={(e) => setAiInput(e.target.value)}
                    placeholder="输入培训目的及涉及岗位要求（例如：针对新入职技术员，生成为期一个月的安全生产培训计划）"
                    className="w-full pl-4 pr-12 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-emerald-500 transition-all"
                  />
                  <div className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-300">
                    <MessageSquare size={18} />
                  </div>
                </div>
                <button 
                  onClick={handleAiGenerate}
                  className="px-8 py-3 bg-emerald-600 text-white rounded-xl font-bold text-sm hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 flex items-center gap-2"
                >
                  <Sparkles size={18} />
                  立即生成
                </button>
              </motion.div>
            )}

            {aiStep === 'clarifying' && (
              <motion.div 
                key="clarifying"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-4 bg-amber-50 border border-amber-100 rounded-2xl flex items-center justify-between"
              >
                <div className="flex items-center gap-3">
                  <AlertCircle className="text-amber-500" size={20} />
                  <p className="text-sm text-amber-800 font-medium">要素缺失：请补充具体的岗位名称或培训时长，以便 AI 更精准地生成计划。</p>
                </div>
                <button 
                  onClick={() => setAiStep('idle')}
                  className="px-4 py-2 bg-white text-amber-700 rounded-lg text-xs font-bold border border-amber-200"
                >
                  返回修改
                </button>
              </motion.div>
            )}

            {aiStep === 'previewing' && draftPlans.length > 0 && (
              <motion.div 
                key="previewing"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-6 bg-emerald-50 border border-emerald-100 rounded-2xl space-y-6"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shadow-lg shadow-emerald-200">
                      <Zap size={20} />
                    </div>
                    <div>
                      <h4 className="font-bold text-emerald-900">AI 意图拆解完成</h4>
                      <p className="text-[10px] text-emerald-600 font-medium uppercase tracking-wider">已自动生成 1 份培训计划 + 1 份考试计划</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button onClick={() => setAiStep('idle')} className="px-4 py-2 bg-white text-slate-600 rounded-lg text-xs font-bold border border-slate-200 hover:bg-slate-50 transition-all">
                      重新描述
                    </button>
                    <button onClick={confirmDrafts} className="px-6 py-2 bg-emerald-600 text-white rounded-lg text-xs font-bold shadow-md hover:bg-emerald-700 transition-all active:scale-95">
                      确认并发布计划
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  {draftPlans.map((plan, idx) => (
                    <div key={plan.id} className="bg-white p-4 rounded-xl border border-emerald-100 shadow-sm relative overflow-hidden">
                      <div className={cn(
                        "absolute top-0 right-0 px-3 py-1 text-[9px] font-bold rounded-bl-lg",
                        plan.type === 'training' ? "bg-blue-50 text-blue-600" : "bg-amber-50 text-amber-600"
                      )}>
                        {plan.type === 'training' ? '培训草案' : '考试草案'}
                      </div>
                      <div className="flex items-center gap-3 mb-3">
                        <div className={cn(
                          "w-8 h-8 rounded-lg flex items-center justify-center",
                          plan.type === 'training' ? "bg-blue-50 text-blue-600" : "bg-amber-50 text-amber-600"
                        )}>
                          {plan.type === 'training' ? <FileText size={16} /> : <HelpCircle size={16} />}
                        </div>
                        <span className="font-bold text-slate-900 text-sm">{plan.jobRole} 计划</span>
                      </div>
                      <div className="grid grid-cols-2 gap-y-2 text-[11px]">
                        <div className="text-slate-400">频率: <span className="text-slate-700 font-medium">{plan.frequency}</span></div>
                        <div className="text-slate-400">周期: <span className="text-slate-700 font-medium">{plan.startTime} ~ {plan.endTime}</span></div>
                        <div className="text-slate-400 col-span-2">范围: <span className="text-slate-700 font-medium">{plan.scope}</span></div>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      <div className="flex items-center justify-between">
        {/* Tabs */}
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-2xl w-fit">
          <button 
            onClick={() => setActiveTab('training')}
            className={cn(
              "flex items-center gap-2 px-6 py-2 rounded-xl text-sm font-bold transition-all",
              activeTab === 'training' ? "bg-white text-emerald-700 shadow-sm" : "text-slate-500 hover:text-slate-700"
            )}
          >
            <FileText size={16} />
            培训计划
          </button>
          <button 
            onClick={() => setActiveTab('exam')}
            className={cn(
              "flex items-center gap-2 px-6 py-2 rounded-xl text-sm font-bold transition-all",
              activeTab === 'exam' ? "bg-white text-emerald-700 shadow-sm" : "text-slate-500 hover:text-slate-700"
            )}
          >
            <HelpCircle size={16} />
            考试计划
          </button>
        </div>
      </div>

      {/* Plan List */}
      <div className="grid grid-cols-1 gap-4">
        {plans.filter(p => p.type === activeTab).map((plan) => (
          <div key={plan.id} className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden group hover:border-emerald-200 transition-all">
            <div className="p-6 flex items-start gap-6">
              <div className={cn(
                "w-14 h-14 rounded-2xl flex items-center justify-center shrink-0",
                plan.type === 'training' ? "bg-blue-50 text-blue-600" : "bg-amber-50 text-amber-600"
              )}>
                {plan.type === 'training' ? <FileText size={28} /> : <HelpCircle size={28} />}
              </div>
              
              <div className="flex-1 grid grid-cols-4 gap-8">
                <div className="col-span-1">
                  <div className="flex items-center gap-2 mb-1">
                    <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">针对岗位</p>
                    <span className={cn(
                      "px-1.5 py-0.5 rounded text-[9px] font-bold",
                      plan.planStatus === 'ongoing' ? "bg-emerald-100 text-emerald-700" :
                      plan.planStatus === 'pending' ? "bg-blue-100 text-blue-700" : "bg-slate-100 text-slate-500"
                    )}>
                      {plan.planStatus === 'ongoing' ? '进行中' : plan.planStatus === 'pending' ? '待开始' : '已截止'}
                    </span>
                  </div>
                  <h4 className="font-bold text-slate-900">{plan.jobRole}</h4>
                  <div className="mt-2 flex items-center gap-1.5 text-xs text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full w-fit">
                    <Zap size={10} />
                    智能跳过已掌握
                  </div>
                </div>

                <div className="col-span-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">完成进度</p>
                  <div className="flex items-end gap-2 mb-1">
                    <span className="text-lg font-bold text-slate-900">{plan.stats?.completed}</span>
                    <span className="text-xs text-slate-400 mb-1">/ {plan.stats?.total} 人</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-emerald-500 rounded-full" 
                      style={{ width: `${(plan.stats?.completed || 0) / (plan.stats?.total || 1) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="col-span-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">执行周期</p>
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-700">
                    <Calendar size={14} className="text-slate-400" />
                    {plan.startTime}
                  </div>
                  <div className="flex items-center gap-2 text-sm font-medium text-slate-700 mt-1">
                    <ArrowRight size={14} className="text-slate-300" />
                    {plan.endTime}
                  </div>
                </div>

                <div className="col-span-1">
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">结果反馈</p>
                  {plan.type === 'exam' && plan.planStatus === 'ended' ? (
                    <div className="flex items-center gap-4">
                      <div>
                        <p className="text-xs font-bold text-slate-900">{plan.stats?.avgScore}分</p>
                        <p className="text-[9px] text-slate-400">平均分</p>
                      </div>
                      <div className="w-px h-6 bg-slate-100" />
                      <div>
                        <p className="text-xs font-bold text-emerald-600">{plan.stats?.passRate}%</p>
                        <p className="text-[9px] text-slate-400">通过率</p>
                      </div>
                    </div>
                  ) : (
                    <p className="text-xs text-slate-500 italic">进行中，暂无最终结果</p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-2 shrink-0">
                <button 
                  onClick={() => setSelectedPlanForStats(plan)}
                  className="flex items-center gap-2 px-3 py-1.5 bg-slate-50 text-slate-600 rounded-lg text-xs font-bold hover:bg-emerald-50 hover:text-emerald-700 transition-all"
                >
                  <BarChart3 size={14} />
                  跟进详情
                </button>
                <div className="flex gap-1">
                  <button className="p-1.5 text-slate-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-all" title="编辑">
                    <Edit3 size={16} />
                  </button>
                  <button 
                    onClick={() => duplicatePlan(plan)}
                    className="p-1.5 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all" 
                    title="重复利用"
                  >
                    <RefreshCw size={16} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Stats Modal */}
      <AnimatePresence>
        {selectedPlanForStats && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPlanForStats(null)}
              className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl shadow-2xl overflow-hidden"
            >
              <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                    <BarChart3 size={20} />
                  </div>
                  <div>
                    <h3 className="font-bold text-slate-900">培训/考试跟进详情</h3>
                    <p className="text-[10px] text-slate-500">{selectedPlanForStats.jobRole} • {selectedPlanForStats.startTime} ~ {selectedPlanForStats.endTime}</p>
                  </div>
                </div>
                <button onClick={() => setSelectedPlanForStats(null)} className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg">
                  <X size={20} />
                </button>
              </div>
              <div className="p-8">
                <div className="grid grid-cols-3 gap-6 mb-8">
                  <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
                    <p className="text-[10px] text-slate-400 font-bold uppercase mb-1">总参与人数</p>
                    <p className="text-2xl font-bold text-slate-900">{selectedPlanForStats.stats?.total} 人</p>
                  </div>
                  <div className="p-4 bg-emerald-50 rounded-2xl border border-emerald-100">
                    <p className="text-[10px] text-emerald-600 font-bold uppercase mb-1">已完成人数</p>
                    <p className="text-2xl font-bold text-emerald-700">{selectedPlanForStats.stats?.completed} 人</p>
                  </div>
                  <div className="p-4 bg-amber-50 rounded-2xl border border-amber-100">
                    <p className="text-[10px] text-amber-600 font-bold uppercase mb-1">未完成人数</p>
                    <p className="text-2xl font-bold text-amber-700">{(selectedPlanForStats.stats?.total || 0) - (selectedPlanForStats.stats?.completed || 0)} 人</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <h4 className="text-sm font-bold text-slate-900">人员明细</h4>
                  <div className="max-h-60 overflow-y-auto space-y-2 pr-2">
                    {[
                      { name: '张三', status: 'completed', time: '2024-04-10', score: 95 },
                      { name: '李四', status: 'completed', time: '2024-04-11', score: 88 },
                      { name: '王五', status: 'pending', time: '-', score: '-' },
                      { name: '赵六', status: 'pending', time: '-', score: '-' },
                    ].map((user, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-white border border-slate-100 rounded-xl hover:border-emerald-100 transition-all">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500">
                            {user.name[0]}
                          </div>
                          <span className="text-sm font-medium text-slate-700">{user.name}</span>
                        </div>
                        <div className="flex items-center gap-6">
                          <span className={cn(
                            "text-[10px] font-bold px-2 py-0.5 rounded",
                            user.status === 'completed' ? "bg-emerald-50 text-emerald-600" : "bg-amber-50 text-amber-600"
                          )}>
                            {user.status === 'completed' ? '已完成' : '未完成'}
                          </span>
                          <span className="text-xs text-slate-400 w-20 text-right">{user.time}</span>
                          <span className="text-xs font-bold text-slate-900 w-12 text-right">{user.score}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* AI Optimization Suggestion */}
      <div className="bg-emerald-900 rounded-3xl p-8 text-white flex items-center justify-between shadow-xl shadow-emerald-200 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
        <div className="flex items-center gap-6 relative z-10">
          <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-md">
            <Zap size={32} className="text-emerald-400" />
          </div>
          <div>
            <h3 className="text-xl font-bold mb-1">AI 策略优化建议</h3>
            <p className="text-emerald-100/60 text-sm">基于最近 30 天的考试通过率，AI 建议将“生产安全”考试频率调整为每周一次</p>
          </div>
        </div>
        <button className="bg-white text-emerald-900 px-8 py-3 rounded-xl font-bold hover:bg-emerald-50 transition-all shadow-lg shadow-black/10 relative z-10 active:scale-95">
          一键应用优化
        </button>
      </div>
    </div>
  );
}
