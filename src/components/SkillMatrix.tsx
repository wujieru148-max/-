
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Sparkles, 
  ChevronDown, 
  Lock, 
  RefreshCw, 
  Upload,
  Users,
  Target,
  ArrowRight,
  Check,
  AlertCircle,
  LayoutGrid,
  UserCircle,
  Search,
  Filter
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { SkillNode } from '../types';

const MOCK_MATRIX: (SkillNode & { employeeCount: number[] })[] = [
  { 
    category: '设备开机作业', 
    levels: {
      l1: '【识别】开机按钮与急停位置，确保环境安全',
      l2: '在指导下【完成】空载试机，记录初始参数',
      l3: '【独立执行】标准化开机自检，确保零误差',
      l4: '【诊断】并修复常见开机报错，维持生产节拍',
      l5: '【制定】开机效率优化 SOP，提升全员效率'
    },
    isAiEnhanced: true,
    employeeCount: [45, 32, 18, 5, 2]
  },
  { 
    category: '换鼓作业流程', 
    levels: {
      l1: '【了解】收线鼓规格标识，准确搬运物料',
      l2: '【辅助】主操进行吊装定位，配合完成挂线',
      l3: '【独立完成】张力调节与排线，确保收线整齐',
      l4: '【处理】换鼓过程中的断线故障，减少停机损耗',
      l5: '【带教】新员工完成快速换鼓，传授实操技巧'
    },
    employeeCount: [50, 28, 15, 8, 3]
  },
  { 
    category: '工艺参数调优', 
    levels: {
      l1: '【读取】温控表实时数值，记录生产日志',
      l2: '根据工艺单【调整】设定温度，观察波动情况',
      l3: '【独立优化】挤出速度与压力比，提升产品质量',
      l4: '针对异常线径进行【闭环纠偏】，解决复杂波动',
      l5: '【主导】新型材料的工艺定标，建立技术壁垒'
    },
    isAiEnhanced: true,
    employeeCount: [38, 22, 10, 4, 1]
  }
];

const MOCK_EMPLOYEES = [
  { id: 'e1', name: '张伟', avatar: 'ZW', skills: { '设备开机作业': 4, '换鼓作业流程': 3, '工艺参数调优': 2 } },
  { id: 'e2', name: '李娜', avatar: 'LN', skills: { '设备开机作业': 3, '换鼓作业流程': 5, '工艺参数调优': 3 } },
  { id: 'e3', name: '王强', avatar: 'WQ', skills: { '设备开机作业': 5, '换鼓作业流程': 4, '工艺参数调优': 4 } },
  { id: 'e4', name: '赵敏', avatar: 'ZM', skills: { '设备开机作业': 2, '换鼓作业流程': 2, '工艺参数调优': 1 } },
  { id: 'e5', name: '孙立', avatar: 'SL', skills: { '设备开机作业': 3, '换鼓作业流程': 3, '工艺参数调优': 3 } },
];

export default function SkillMatrix() {
  const [selectedJob, setSelectedJob] = useState('挤出机主操');
  const [viewMode, setViewMode] = useState<'matrix' | 'employee'>('matrix');
  const [isAiModeling, setIsAiModeling] = useState(false);

  const startAiModeling = () => {
    setIsAiModeling(true);
    setTimeout(() => setIsAiModeling(false), 3000);
  };

  // Helper to highlight action verbs in brackets 【】
  const renderLevelText = (text: string) => {
    const parts = text.split(/(【.*?】)/);
    return parts.map((part, i) => 
      part.startsWith('【') && part.endsWith('】') 
        ? <strong key={i} className="text-emerald-700 font-extrabold bg-emerald-100/50 px-1 rounded">{part.slice(1, -1)}</strong>
        : part
    );
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">岗位技能矩阵</h2>
          <p className="text-slate-500 mt-1">基于行为锚定 (BARS) 的能力阶梯，AI 实时对标行业基准</p>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={startAiModeling}
            className="flex items-center gap-2 bg-white border border-emerald-200 text-emerald-700 px-4 py-2 rounded-xl hover:bg-emerald-50 transition-all shadow-sm font-medium text-sm"
          >
            <Sparkles size={18} />
            AI 自动建模
          </button>
          <button className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100 font-medium text-sm">
            <Lock size={18} />
            确认并锁定
          </button>
        </div>
      </div>

      {/* View Toggle & Selectors */}
      <div className="flex items-center justify-between bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
          <button 
            onClick={() => setViewMode('matrix')}
            className={cn(
              "px-6 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2",
              viewMode === 'matrix' ? "bg-white text-emerald-700 shadow-sm" : "text-slate-500 hover:text-slate-700"
            )}
          >
            <LayoutGrid size={16} />
            矩阵标准定义
          </button>
          <button 
            onClick={() => setViewMode('employee')}
            className={cn(
              "px-6 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2",
              viewMode === 'employee' ? "bg-white text-emerald-700 shadow-sm" : "text-slate-500 hover:text-slate-700"
            )}
          >
            <UserCircle size={16} />
            人员能力矩阵
          </button>
        </div>

        <div className="flex items-center gap-4 px-4">
          <div className="flex flex-col gap-0.5">
            <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">所属部门</label>
            <div className="flex items-center gap-2 text-sm font-bold text-slate-700 cursor-pointer">
              生产二车间
              <ChevronDown size={14} className="text-slate-400" />
            </div>
          </div>
          <div className="w-px h-8 bg-slate-100" />
          <div className="flex flex-col gap-0.5">
            <label className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">分析岗位</label>
            <div className="flex items-center gap-2 text-sm font-bold text-emerald-600 cursor-pointer">
              {selectedJob}
              <ChevronDown size={14} className="text-emerald-400" />
            </div>
          </div>
        </div>
      </div>

      {viewMode === 'matrix' ? (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden">
          <div className="grid grid-cols-6 border-b border-slate-100 bg-slate-50/50">
            <div className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider border-r border-slate-100">核心技能分类</div>
            {['L1 - 感知', 'L2 - 辅助', 'L3 - 独立', 'L4 - 处置', 'L5 - 带教'].map((level, i) => (
              <div key={i} className="p-4 text-xs font-bold text-slate-400 uppercase tracking-wider border-r border-slate-100 last:border-r-0 flex flex-col gap-1">
                <span>{level}</span>
              </div>
            ))}
          </div>

          <div className="divide-y divide-slate-100">
            {MOCK_MATRIX.map((row, idx) => (
              <div key={idx} className="grid grid-cols-6 group">
                <div className="p-6 bg-slate-50/30 border-r border-slate-100 flex flex-col justify-center">
                  <p className="font-bold text-slate-900">{row.category}</p>
                  <div className="mt-3 flex flex-wrap gap-1">
                    <span className="px-1.5 py-0.5 bg-slate-200 text-slate-500 text-[9px] font-bold rounded">安全类</span>
                    {row.isAiEnhanced && (
                      <span className="flex items-center gap-1 text-[9px] font-bold text-emerald-600 bg-emerald-50 px-1.5 py-0.5 rounded">
                        <Sparkles size={10} />
                        AI 补强
                      </span>
                    )}
                  </div>
                </div>
                
                {[row.levels.l1, row.levels.l2, row.levels.l3, row.levels.l4, row.levels.l5].map((text, lIdx) => (
                  <div 
                    key={lIdx} 
                    className={cn(
                      "p-5 border-r border-slate-100 last:border-r-0 text-xs text-slate-600 leading-relaxed transition-all relative group/cell",
                      lIdx === 0 && "bg-emerald-50/10",
                      lIdx === 1 && "bg-emerald-50/20",
                      lIdx === 2 && "bg-emerald-50/40",
                      lIdx === 3 && "bg-emerald-50/60",
                      lIdx === 4 && "bg-emerald-50/80",
                      "hover:ring-2 hover:ring-emerald-500 hover:z-10 hover:shadow-lg"
                    )}
                  >
                    <div className="relative z-10">
                      {renderLevelText(text)}
                    </div>

                    <div className="absolute bottom-2 right-2 flex items-center gap-1 px-1.5 py-0.5 bg-white/80 backdrop-blur-sm rounded-md border border-slate-100 shadow-sm opacity-60 group-hover/cell:opacity-100 transition-opacity">
                      <Users size={10} className="text-slate-400" />
                      <span className="text-[10px] font-bold text-slate-600">{row.employeeCount[lIdx]}</span>
                    </div>

                    {row.isAiEnhanced && lIdx === 2 && (
                      <div className="absolute top-2 right-2 text-amber-500 cursor-help group-hover/cell:scale-110 transition-transform">
                        <AlertCircle size={14} />
                      </div>
                    )}
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
          <div className="p-4 border-b border-slate-100 bg-slate-50/30 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="text" 
                  placeholder="搜索员工姓名..." 
                  className="pl-9 pr-4 py-1.5 bg-white border border-slate-200 rounded-lg text-xs outline-none focus:ring-2 focus:ring-emerald-500 w-64"
                />
              </div>
              <button className="flex items-center gap-1.5 text-xs font-bold text-slate-500 hover:text-slate-700">
                <Filter size={14} />
                筛选条件
              </button>
            </div>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-4">
                {[1, 2, 3, 4, 5].map(l => (
                  <div key={l} className="flex items-center gap-1.5">
                    <div className={cn(
                      "w-2 h-2 rounded-full",
                      l === 1 && "bg-emerald-100",
                      l === 2 && "bg-emerald-200",
                      l === 3 && "bg-emerald-400",
                      l === 4 && "bg-emerald-600",
                      l === 5 && "bg-emerald-800"
                    )} />
                    <span className="text-[10px] font-bold text-slate-400">L{l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="p-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider sticky left-0 bg-slate-50 z-20 w-48">员工姓名</th>
                  {MOCK_MATRIX.map(m => (
                    <th key={m.category} className="p-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-center min-w-[150px]">
                      {m.category}
                    </th>
                  ))}
                  <th className="p-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider text-center">综合评定</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {MOCK_EMPLOYEES.map((emp) => (
                  <tr key={emp.id} className="hover:bg-slate-50/50 transition-colors group">
                    <td className="p-4 sticky left-0 bg-white group-hover:bg-slate-50 z-10 border-r border-slate-50 shadow-[4px_0_8px_-4px_rgba(0,0,0,0.05)]">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center text-[10px] font-bold">
                          {emp.avatar}
                        </div>
                        <span className="text-sm font-bold text-slate-900">{emp.name}</span>
                      </div>
                    </td>
                    {MOCK_MATRIX.map(m => {
                      const level = emp.skills[m.category as keyof typeof emp.skills] || 0;
                      return (
                        <td key={m.category} className="p-4 text-center">
                          <div className={cn(
                            "inline-flex items-center justify-center w-10 h-10 rounded-xl font-bold text-xs transition-all border",
                            level === 1 && "bg-emerald-50 border-emerald-100 text-emerald-600",
                            level === 2 && "bg-emerald-100 border-emerald-200 text-emerald-700",
                            level === 3 && "bg-emerald-400 border-emerald-500 text-white shadow-sm",
                            level === 4 && "bg-emerald-600 border-emerald-700 text-white shadow-md",
                            level === 5 && "bg-emerald-800 border-emerald-900 text-white shadow-lg",
                            level === 0 && "bg-slate-50 border-slate-100 text-slate-300"
                          )}>
                            L{level}
                          </div>
                        </td>
                      );
                    })}
                    <td className="p-4 text-center">
                      <div className="flex flex-col items-center gap-1">
                        <span className="text-xs font-bold text-emerald-700">
                          {(Object.values(emp.skills).reduce((a, b) => a + b, 0) / 3).toFixed(1)}
                        </span>
                        <div className="w-12 h-1 bg-slate-100 rounded-full overflow-hidden">
                          <div 
                            className="h-full bg-emerald-500" 
                            style={{ width: `${(Object.values(emp.skills).reduce((a, b) => a + b, 0) / 15) * 100}%` }}
                          />
                        </div>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* AI Modeling Overlay */}
      <AnimatePresence>
        {isAiModeling && (
          <div className="fixed inset-0 bg-slate-900/20 backdrop-blur-[2px] z-[100] flex items-center justify-center">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 shadow-2xl border border-emerald-100 max-w-sm w-full text-center"
            >
              <div className="w-20 h-20 bg-emerald-50 rounded-2xl flex items-center justify-center text-emerald-600 mx-auto mb-6">
                <RefreshCw size={40} className="animate-spin" />
              </div>
              <h4 className="font-bold text-xl text-slate-900 mb-2">AI 智培建模中</h4>
              <p className="text-sm text-slate-500 mb-8">正在检索行业标准并解析岗位说明书...</p>
              
              <div className="space-y-3 text-left">
                {[
                  { text: '深度检索行业基准库...', delay: 0 },
                  { text: '解析岗位行为锚定点...', delay: 0.8 },
                  { text: '生成 L1-L5 差异化描述...', delay: 1.6 }
                ].map((item, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: item.delay }}
                    className="flex items-center gap-3 text-xs text-slate-400"
                  >
                    <div className="w-4 h-4 rounded-full bg-emerald-100 flex items-center justify-center">
                      <Check size={10} className="text-emerald-600" />
                    </div>
                    {item.text}
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* AI Critique / Adjustment Area */}
      <div className="grid grid-cols-1 gap-6">
        <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-sm flex flex-col justify-center">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-amber-50 text-amber-600 rounded-xl flex items-center justify-center">
              <AlertCircle size={20} />
            </div>
            <h4 className="font-bold text-slate-900">AI 预警与建议</h4>
          </div>
          <div className="space-y-4">
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-xs text-slate-500 leading-relaxed">
                识别到有新的岗位资料 <span className="font-bold text-slate-700">《ZT-600 型号操作补遗》</span>，建议技能矩阵 <span className="font-bold text-emerald-600">“设备开机作业”</span> 增加 <span className="font-bold text-emerald-600">“L4 - 异常压力闭环处置”</span> 内容。
              </p>
              <button className="mt-3 text-emerald-600 text-xs font-bold flex items-center gap-1 hover:underline">
                立即应用建议 <ArrowRight size={12} />
              </button>
            </div>
            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100">
              <p className="text-xs text-slate-500 leading-relaxed">
                “工艺参数调优”的 L2 到 L3 跨度过大，缺少“在模拟环境下操作”的过渡定义，可能导致培训通过率下降。
              </p>
              <button className="mt-3 text-emerald-600 text-xs font-bold flex items-center gap-1 hover:underline">
                立即修正跨度 <ArrowRight size={12} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
