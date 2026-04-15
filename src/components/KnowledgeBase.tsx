
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  FileText, 
  Volume2, 
  MessageSquare, 
  Presentation,
  X,
  ChevronRight,
  Check,
  LayoutGrid,
  FileBarChart,
  BrainCircuit,
  HelpCircle,
  Layers
} from 'lucide-react';
import { cn } from '@/src/lib/utils';
import { KnowledgeCard } from '../types';
import GenerationResult from './GenerationResult';

const MOCK_KNOWLEDGE: KnowledgeCard[] = [
  { id: '1', title: '生产管理制度 V2.0', description: '涵盖车间安全、设备维护及交接班标准流程。', points: 24, department: '生产部', tags: ['核心制度', '安全'] },
  { id: '2', title: '营销合规手册', description: '销售过程中的法律红线与合规话术指南。', points: 18, department: '营销部', tags: ['合规', '销售'] },
  { id: '3', title: '设备开机标准化作业', description: '针对 ZT-500 型号挤出机的标准开机自检项。', points: 12, department: '技术部', tags: ['技术', '实操'] },
  { id: '4', title: '新员工入职导引', description: '企业文化、福利待遇及办公系统使用说明。', points: 30, department: '人力资源', tags: ['通用', '文化'] },
  { id: '5', title: '质量控制红线', description: '产品出厂前的关键质量检测指标与判定标准。', points: 15, department: '质检部', tags: ['质量', '标准'] },
  { id: '6', title: '应急预案手册', description: '火灾、停电、设备故障等突发状况的响应流程。', points: 20, department: '安环部', tags: ['应急', '安全'] },
];

const STUDIO_FORMATS = [
  { id: 'audio', label: '音频概览', icon: Volume2, color: 'bg-rose-50 text-rose-600', desc: '提炼核心要点，合成语音播报' },
  { id: 'video', label: '视频预览', icon: MessageSquare, color: 'bg-emerald-50 text-emerald-600', desc: '模拟师徒对话，沉浸式场景学习' },
  { id: 'word', label: '学习报告', icon: FileBarChart, color: 'bg-blue-50 text-blue-600', desc: '结构化文档提炼，支持导出 Word' },
  { id: 'ppt', label: '幻灯片', icon: Presentation, color: 'bg-amber-50 text-amber-600', desc: '自动生成演示文稿，视觉化呈现' },
  { id: 'quiz', label: '测验', icon: HelpCircle, color: 'bg-indigo-50 text-indigo-600', desc: '基于知识点生成考核题目' },
  { id: 'flashcard', label: '闪卡', icon: LayoutGrid, color: 'bg-orange-50 text-orange-600', desc: '碎片化记忆卡片' },
  { id: 'infographic', label: '信息图', icon: Layers, color: 'bg-purple-50 text-purple-600', desc: '长图化知识总结' },
  { id: 'mindmap', label: '思维导图', icon: BrainCircuit, color: 'bg-cyan-50 text-cyan-600', desc: '逻辑架构可视化' },
];

type Step = 'selecting_knowledge' | 'configuring_formats' | 'generating' | 'viewing_results';

export default function KnowledgeBase() {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [selectedFormats, setSelectedFormats] = useState<string[]>([]);
  const [step, setStep] = useState<Step>('selecting_knowledge');
  const [genProgress, setGenProgress] = useState(0);
  const [genStep, setGenStep] = useState('');

  const toggleSelect = (id: string) => {
    if (step !== 'selecting_knowledge') return;
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const toggleFormat = (id: string) => {
    setSelectedFormats(prev => 
      prev.includes(id) ? prev.filter(i => i !== id) : [...prev, id]
    );
  };

  const startAiGeneration = () => {
    setStep('generating');
    setGenProgress(0);
    
    const steps = ['语义解析中...', '逻辑重组中...', '多模态转换中...', '生成成功！'];
    let currentStep = 0;
    
    const interval = setInterval(() => {
      setGenProgress(prev => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => setStep('viewing_results'), 800);
          return 100;
        }
        
        const next = prev + 5;
        if (next > 25 && currentStep === 0) { currentStep = 1; setGenStep(steps[1]); }
        if (next > 60 && currentStep === 1) { currentStep = 2; setGenStep(steps[2]); }
        if (next > 90 && currentStep === 2) { currentStep = 3; setGenStep(steps[3]); }
        
        return next;
      });
    }, 150);
    
    setGenStep(steps[0]);
  };

  if (step === 'viewing_results') {
    return <GenerationResult formats={selectedFormats} onBack={() => setStep('selecting_knowledge')} />;
  }

  return (
    <div className="space-y-6 relative h-full">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">知识库管理中心</h2>
          <p className="text-slate-500 mt-1">汇聚企业原子知识，一键生成多模态培训资产</p>
        </div>
        <button className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-2 rounded-xl hover:bg-emerald-700 transition-colors shadow-lg shadow-emerald-100">
          <Plus size={20} />
          上传新知识
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 pb-24">
        {MOCK_KNOWLEDGE.map((item) => (
          <motion.div
            key={item.id}
            whileHover={{ y: -4 }}
            onClick={() => toggleSelect(item.id)}
            className={cn(
              "p-6 rounded-2xl bg-white border-2 transition-all cursor-pointer relative overflow-hidden group",
              selectedIds.includes(item.id) 
                ? "border-emerald-500 shadow-xl shadow-emerald-50/50" 
                : "border-transparent shadow-sm hover:shadow-md"
            )}
          >
            {selectedIds.includes(item.id) && (
              <div className="absolute top-4 right-4 text-emerald-600">
                <CheckCircle2 size={24} fill="currentColor" className="text-emerald-50" />
              </div>
            )}
            
            <div className="flex flex-col h-full">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-2 py-0.5 bg-emerald-50 text-emerald-700 text-xs font-medium rounded-md">
                  {item.department}
                </span>
                <span className="text-slate-400 text-xs">•</span>
                <span className="text-slate-500 text-xs">{item.points} 个知识点</span>
              </div>
              
              <h3 className="font-bold text-lg text-slate-900 mb-2">{item.title}</h3>
              <p className="text-slate-500 text-sm line-clamp-2 mb-4 flex-1">
                {item.description}
              </p>
              
              <div className="flex flex-wrap gap-2">
                {item.tags.map(tag => (
                  <span key={tag} className="text-[10px] uppercase tracking-wider font-bold text-slate-400">
                    #{tag}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Floating Action Bar */}
      <AnimatePresence>
        {selectedIds.length > 0 && step === 'selecting_knowledge' && (
          <motion.div
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-white/80 backdrop-blur-xl border border-emerald-100 shadow-2xl rounded-2xl px-8 py-4 flex items-center gap-8 z-50"
          >
            <div className="flex items-center gap-3 border-r border-slate-200 pr-8">
              <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-700 font-bold">
                {selectedIds.length}
              </div>
              <span className="text-sm font-medium text-slate-600">项知识已选中</span>
            </div>
            
            <div className="flex items-center gap-4">
              <button 
                onClick={() => setStep('configuring_formats')}
                className="flex items-center gap-2 bg-emerald-600 text-white px-6 py-2.5 rounded-xl hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 active:scale-95"
              >
                <Sparkles size={18} />
                生成培训资料
              </button>
              <button 
                onClick={() => setSelectedIds([])}
                className="p-2 text-slate-400 hover:text-slate-600 transition-colors"
              >
                <X size={20} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Format Selection Modal (Studio Style) */}
      <AnimatePresence>
        {step === 'configuring_formats' && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-[32px] p-10 max-w-4xl w-full shadow-2xl"
            >
              <div className="flex justify-between items-start mb-10">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900 flex items-center gap-3">
                    <div className="p-2 bg-emerald-100 text-emerald-600 rounded-lg">
                      <LayoutGrid size={24} />
                    </div>
                    工作室 - 选择生成格式
                  </h3>
                  <p className="text-slate-500 mt-2">请勾选您需要生成的培训资料类型，支持多选并行生成</p>
                </div>
                <button 
                  onClick={() => setStep('selecting_knowledge')}
                  className="p-2 hover:bg-slate-100 rounded-full transition-colors"
                >
                  <X size={24} className="text-slate-400" />
                </button>
              </div>

              <div className="grid grid-cols-4 gap-6 mb-12">
                {STUDIO_FORMATS.map((format) => (
                  <button
                    key={format.id}
                    onClick={() => toggleFormat(format.id)}
                    className={cn(
                      "p-6 rounded-3xl border-2 transition-all text-left flex flex-col gap-4 group relative",
                      selectedFormats.includes(format.id)
                        ? "border-emerald-500 bg-emerald-50/30 shadow-lg shadow-emerald-50"
                        : "border-slate-100 hover:border-emerald-200 bg-white"
                    )}
                  >
                    {selectedFormats.includes(format.id) && (
                      <div className="absolute top-4 right-4 w-6 h-6 bg-emerald-600 rounded-full flex items-center justify-center text-white">
                        <Check size={14} strokeWidth={3} />
                      </div>
                    )}
                    <div className={cn(
                      "w-12 h-12 rounded-2xl flex items-center justify-center transition-transform group-hover:scale-110",
                      format.color
                    )}>
                      <format.icon size={28} />
                    </div>
                    <div>
                      <p className="font-bold text-slate-900">{format.label}</p>
                      <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">{format.desc}</p>
                    </div>
                  </button>
                ))}
              </div>

              <div className="flex items-center justify-between pt-8 border-t border-slate-100">
                <div className="text-sm text-slate-400">
                  已选择 <span className="text-emerald-600 font-bold">{selectedFormats.length}</span> 种格式
                </div>
                <div className="flex gap-4">
                  <button 
                    onClick={() => setStep('selecting_knowledge')}
                    className="px-8 py-3 rounded-xl font-bold text-slate-500 hover:bg-slate-50 transition-colors"
                  >
                    取消
                  </button>
                  <button 
                    disabled={selectedFormats.length === 0}
                    onClick={startAiGeneration}
                    className="flex items-center gap-2 bg-emerald-600 text-white px-10 py-3 rounded-xl font-bold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-200 disabled:opacity-50 disabled:shadow-none active:scale-95"
                  >
                    开始并行提炼
                    <ChevronRight size={18} />
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* AI Generation Progress Modal */}
      <AnimatePresence>
        {step === 'generating' && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-sm z-[110] flex items-center justify-center p-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="bg-white rounded-3xl p-8 max-w-md w-full shadow-2xl text-center"
            >
              <div className="w-20 h-20 bg-emerald-50 rounded-full flex items-center justify-center mx-auto mb-6 relative">
                <Sparkles size={40} className="text-emerald-600 animate-pulse" />
                <svg className="absolute inset-0 w-full h-full -rotate-90">
                  <circle cx="40" cy="40" r="38" fill="none" stroke="currentColor" strokeWidth="4" className="text-emerald-100" />
                  <circle cx="40" cy="40" r="38" fill="none" stroke="currentColor" strokeWidth="4" strokeDasharray={2 * Math.PI * 38} strokeDashoffset={2 * Math.PI * 38 * (1 - genProgress / 100)} className="text-emerald-600 transition-all duration-300" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">AI 智培引擎正在工作</h3>
              <p className="text-slate-500 text-sm mb-8">{genStep}</p>
              <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-8">
                <motion.div className="h-full bg-emerald-600" initial={{ width: 0 }} animate={{ width: `${genProgress}%` }} />
              </div>
              <div className="grid grid-cols-4 gap-4">
                {selectedFormats.map((fid, idx) => {
                  const format = STUDIO_FORMATS.find(f => f.id === fid);
                  return (
                    <div key={fid} className="flex flex-col items-center gap-2">
                      <div className={cn(
                        "w-10 h-10 rounded-lg flex items-center justify-center transition-colors",
                        genProgress > (idx + 1) * (100 / selectedFormats.length) ? "bg-emerald-100 text-emerald-600" : "bg-slate-50 text-slate-300"
                      )}>
                        {format && <format.icon size={20} />}
                      </div>
                      <span className="text-[10px] font-bold text-slate-400">{format?.label}</span>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
