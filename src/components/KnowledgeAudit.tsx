
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AlertTriangle, 
  FilePlus, 
  Zap, 
  MessageSquare, 
  Check, 
  X, 
  ArrowRight, 
  Sparkles,
  RefreshCw,
  Search,
  Filter,
  MoreVertical,
  ShieldAlert,
  Lightbulb
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface AuditItem {
  id: string;
  type: 'conflict' | 'new_material' | 'event' | 'qa_wisdom';
  title: string;
  description: string;
  source: string;
  time: string;
  severity: 'high' | 'medium' | 'low';
  data?: any;
}

const MOCK_AUDIT_ITEMS: AuditItem[] = [
  {
    id: '1',
    type: 'conflict',
    title: '知识冲突提醒',
    description: '《生产安全手册 V2.0》与《车间应急预案》中关于“停电应急响应时间”的描述不一致（5min vs 3min）。',
    source: '文档比对引擎',
    time: '10分钟前',
    severity: 'high'
  },
  {
    id: '2',
    type: 'new_material',
    title: '新增材料识别',
    description: '检测到技术部上传了《ZT-600 型号挤出机操作说明》，是否基于此生成新的培训与考试？',
    source: '文件监控系统',
    time: '1小时前',
    severity: 'medium',
    data: { formats: ['Word', 'PPT', '测验'] }
  },
  {
    id: '3',
    type: 'event',
    title: '业务异常触发',
    description: '业务系统监测到“二车间挤出机”近期频繁出现“温控模块过热”报警，建议生成专项补强培训。',
    source: '生产监控系统',
    time: '2小时前',
    severity: 'high'
  },
  {
    id: '4',
    type: 'qa_wisdom',
    title: '问答智慧沉淀',
    description: '企微机器人收集到员工“张益达”关于“收线张力调节”的回答被评为优质答案，建议沉淀为新知识。',
    source: '企微模拟问答',
    time: '3小时前',
    severity: 'low',
    data: { author: '张益达', content: '在处理高压线缆时，张力应保持在 0.8-1.2 之间...' }
  }
];

export default function KnowledgeAudit() {
  const [items, setItems] = useState<AuditItem[]>(MOCK_AUDIT_ITEMS);

  const handleAction = (id: string, action: 'confirm' | 'ignore') => {
    setItems(prev => prev.filter(item => item.id !== id));
  };

  const getSeverityStyles = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-rose-50 text-rose-600 border-rose-100';
      case 'medium': return 'bg-amber-50 text-amber-600 border-amber-100';
      case 'low': return 'bg-blue-50 text-blue-600 border-blue-100';
      default: return 'bg-slate-50 text-slate-500 border-slate-100';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'conflict': return <ShieldAlert size={20} />;
      case 'new_material': return <FilePlus size={20} />;
      case 'event': return <Zap size={20} />;
      case 'qa_wisdom': return <Lightbulb size={20} />;
      default: return <AlertTriangle size={20} />;
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">知识审计中心</h2>
          <p className="text-slate-500 mt-1">主动识别知识冲突、新增材料与业务异常，实现知识库的动态进化</p>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 rounded-xl text-sm text-slate-600">
            <RefreshCw size={16} className="text-emerald-600" />
            <span>自动审计已开启</span>
          </div>
          <button className="bg-emerald-600 text-white px-4 py-2 rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 font-medium text-sm">
            立即全量审计
          </button>
        </div>
      </div>

      {/* Stats Row */}
      <div className="grid grid-cols-4 gap-6">
        {[
          { label: '待处理审计项', value: items.length, icon: AlertTriangle, color: 'text-amber-600', bg: 'bg-amber-50' },
          { label: '知识冲突', value: items.filter(i => i.type === 'conflict').length, icon: ShieldAlert, color: 'text-rose-600', bg: 'bg-rose-50' },
          { label: '待沉淀智慧', value: items.filter(i => i.type === 'qa_wisdom').length, icon: Lightbulb, color: 'text-blue-600', bg: 'bg-blue-50' },
          { label: '本月已优化', value: '24', icon: Check, color: 'text-emerald-600', bg: 'bg-emerald-50' },
        ].map((stat, i) => (
          <div key={i} className="bg-white p-4 rounded-2xl border border-slate-200 flex items-center gap-4">
            <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center", stat.bg, stat.color)}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-xs text-slate-400 font-bold uppercase tracking-wider">{stat.label}</p>
              <p className="text-xl font-bold text-slate-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Filter Bar */}
      <div className="flex items-center justify-between bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-6">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              type="text" 
              placeholder="搜索审计项..." 
              className="pl-10 pr-4 py-2 bg-slate-50 border-none rounded-lg text-sm w-64 focus:ring-2 focus:ring-emerald-500 outline-none"
            />
          </div>
          <div className="flex items-center gap-2">
            <Filter size={16} className="text-slate-400" />
            <span className="text-sm text-slate-500">全部类型</span>
            <ChevronDown size={14} className="text-slate-400" />
          </div>
        </div>
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <span>排序: 按时间</span>
          <ChevronDown size={12} />
        </div>
      </div>

      {/* Audit List */}
      <div className="space-y-4">
        <AnimatePresence mode="popLayout">
          {items.map((item) => (
            <motion.div
              key={item.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex group"
            >
              <div className={cn(
                "w-2 shrink-0",
                item.severity === 'high' ? "bg-rose-500" : item.severity === 'medium' ? "bg-amber-500" : "bg-blue-500"
              )} />
              
              <div className="flex-1 p-6 flex items-start gap-6">
                <div className={cn(
                  "w-12 h-12 rounded-2xl flex items-center justify-center shrink-0",
                  getSeverityStyles(item.severity)
                )}>
                  {getTypeIcon(item.type)}
                </div>
                
                <div className="flex-1 space-y-2">
                  <div className="flex items-center gap-3">
                    <h3 className="font-bold text-slate-900">{item.title}</h3>
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider border",
                      getSeverityStyles(item.severity)
                    )}>
                      {item.severity === 'high' ? '紧急' : item.severity === 'medium' ? '中等' : '建议'}
                    </span>
                  </div>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                  
                  {item.type === 'qa_wisdom' && item.data && (
                    <div className="bg-slate-50 p-3 rounded-xl border border-slate-100 mt-3">
                      <p className="text-xs text-slate-400 mb-1">优质答案预览 (作者: {item.data.author})</p>
                      <p className="text-xs text-slate-600 italic">“{item.data.content}”</p>
                    </div>
                  )}

                  <div className="flex items-center gap-4 pt-2">
                    <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                      <Search size={10} />
                      来源: {item.source}
                    </div>
                    <div className="flex items-center gap-1 text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                      <Clock size={10} />
                      检测时间: {item.time}
                    </div>
                  </div>
                </div>

                <div className="flex flex-col gap-2 shrink-0">
                  <button 
                    onClick={() => handleAction(item.id, 'confirm')}
                    className="flex items-center justify-center gap-2 bg-emerald-600 text-white px-6 py-2 rounded-xl text-sm font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 active:scale-95"
                  >
                    <Check size={16} />
                    {item.type === 'conflict' ? '立即修正' : item.type === 'qa_wisdom' ? '确认沉淀并更新矩阵' : '确认生成'}
                  </button>
                  <button 
                    onClick={() => handleAction(item.id, 'ignore')}
                    className="flex items-center justify-center gap-2 bg-white border border-slate-200 text-slate-500 px-6 py-2 rounded-xl text-sm font-bold hover:bg-slate-50 transition-all active:scale-95"
                  >
                    <X size={16} />
                    忽略
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {items.length === 0 && (
          <div className="py-20 text-center bg-white rounded-3xl border border-dashed border-slate-200">
            <div className="w-16 h-16 bg-emerald-50 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-4">
              <Check size={32} />
            </div>
            <h3 className="text-lg font-bold text-slate-900">审计完成</h3>
            <p className="text-slate-400 text-sm mt-1">当前暂无待处理的审计项，知识库处于健康状态</p>
          </div>
        )}
      </div>

      {/* AI Proactive Suggestion Banner */}
      <div className="bg-slate-900 rounded-3xl p-8 text-white relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
        <div className="flex items-center gap-8 relative z-10">
          <div className="w-20 h-20 bg-emerald-500/20 rounded-2xl flex items-center justify-center backdrop-blur-xl border border-white/10">
            <Sparkles size={40} className="text-emerald-400" />
          </div>
          <div className="flex-1">
            <h3 className="text-2xl font-bold mb-2">AI 动态进化引擎</h3>
            <p className="text-slate-400 text-sm max-w-2xl">
              审计中心不仅是监控器，更是知识库的“免疫系统”。它通过实时分析生产数据、员工问答与文档更新，主动为您推送优化建议，确保培训内容永远处于最新、最准确的状态。
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 bg-emerald-400/10 px-3 py-1 rounded-full w-fit">
              <Zap size={12} />
              实时监听中
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Clock({ size, className }: { size: number, className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  );
}

function ChevronDown({ size, className }: { size: number, className?: string }) {
  return (
    <svg 
      xmlns="http://www.w3.org/2000/svg" 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="none" 
      stroke="currentColor" 
      strokeWidth="2" 
      strokeLinecap="round" 
      strokeLinejoin="round" 
      className={className}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
