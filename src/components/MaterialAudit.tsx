
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Check, 
  X, 
  Edit3, 
  Eye, 
  FileText, 
  Presentation, 
  Music, 
  Video, 
  HelpCircle,
  Layers,
  Save,
  ChevronRight,
  AlertCircle,
  ArrowRight,
  Search,
  Filter,
  Sparkles,
  Upload,
  RefreshCw,
  ChevronDown,
  MoreVertical,
  Clock,
  User,
  BookOpen,
  MessageSquare
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

type AuditStatus = 'pending' | 'approved' | 'rejected' | 'conflict';

interface AuditItem {
  id: string;
  materialNo: string; // 材料编号
  name: string;
  format: 'Word' | 'PPT' | 'Audio' | 'Simulation'; // 格式
  genTime: string;
  generator: string;
  summary: string;
  jobRole: string;
  skillNode: string;
  status: AuditStatus;
  content: string; // 单份材料内容
}

const MOCK_MATERIALS: AuditItem[] = [
  {
    id: 'm1',
    materialNo: 'MAT-2024-001',
    name: 'ZT-600 型号挤出机操作规范讲义',
    format: 'Word',
    genTime: '2024-04-14 10:30',
    generator: 'AI 助手',
    summary: '本文档详细介绍了 ZT-600 型号挤出机的开机准备、参数设置及安全注意事项...',
    jobRole: '挤出机主操',
    skillNode: '设备开机作业 (L3)',
    status: 'pending',
    content: '# ZT-600 操作规范\n\n## 1. 开机准备\n- 检查电源连接是否稳固\n- 确认温控系统无报警\n- 检查物料斗存量是否充足\n\n## 2. 参数设置\n- 挤出速度设定为 45rpm\n- 牵引张力设定为 1.2kg\n- 模头温度设定为 185℃'
  },
  {
    id: 'm2',
    materialNo: 'MAT-2024-002',
    name: 'ZT-600 开机流程演示文稿',
    format: 'PPT',
    genTime: '2024-04-14 10:35',
    generator: 'AI 助手',
    summary: '配套操作规范的视觉演示文稿，包含核心步骤拆解。',
    jobRole: '挤出机主操',
    skillNode: '设备开机作业 (L3)',
    status: 'pending',
    content: 'Slide 1: ZT-600 操作规范概览\nSlide 2: 安全第一 - 必须佩戴防护手套\nSlide 3: 核心步骤 - 检查、预热、启动\nSlide 4: 常见故障处理'
  },
  {
    id: 'm3',
    materialNo: 'MAT-2024-003',
    name: '挤出机安全作业音频播报',
    format: 'Audio',
    genTime: '2024-04-14 10:40',
    generator: 'AI 助手',
    summary: '语音化的安全作业提醒，适合车间背景播放。',
    jobRole: '挤出机主操',
    skillNode: '设备开机作业 (L3)',
    status: 'pending',
    content: '播报文稿：欢迎参加 ZT-600 挤出机操作培训。今天我们将重点讲解开机前的三项核心检查：电源、温控和物料。请注意，任何参数调整都必须记录在案...'
  },
  {
    id: 'm4',
    materialNo: 'MAT-2024-004',
    name: '异常工况处理模拟对话',
    format: 'Simulation',
    genTime: '2024-04-14 11:00',
    generator: 'AI 助手',
    summary: '模拟班长与操作工针对温控异常的对话处理流程。',
    jobRole: '挤出机主操',
    skillNode: '工艺参数调优',
    status: 'pending',
    content: '班长：小王，观察到 3 号区温度波动超过 5 度，你现在的处理逻辑是什么？\n操作工：报告班长，我已记录波动范围，目前正在检查冷却水循环是否正常，如果 2 分钟内不恢复，我将申请降低挤出速度。'
  }
];

interface Question {
  id: string;
  text: string;
  options?: string[];
  answer: string;
  type: 'single' | 'multiple' | 'sorting' | 'simulation';
  jobRole: string;
  skillNode: string;
  status: AuditStatus;
}

const MOCK_QUIZ: Question[] = [
  {
    id: 'q1',
    text: '在挤出机运行过程中，如果发现温控表数值异常波动，第一步操作应该是？',
    options: ['立即切断总电源', '观察波动范围并记录', '按下急停按钮', '调整挤出速度'],
    answer: '观察波动范围并记录',
    type: 'single',
    jobRole: '挤出机主操',
    skillNode: '工艺参数调优',
    status: 'pending'
  },
  {
    id: 'q2',
    text: '请排列换鼓作业的正确顺序：',
    options: ['吊装定位', '张力调节', '挂线', '空载试运行'],
    answer: '吊装定位 -> 挂线 -> 张力调节 -> 空载试运行',
    type: 'sorting',
    jobRole: '挤出机主操',
    skillNode: '换鼓作业流程',
    status: 'pending'
  },
  {
    id: 'q3',
    text: '模拟演练：当检测到线径超出公差范围时，你将如何通过控制面板进行闭环纠偏？',
    answer: '首先确认牵引速度，然后微调挤出压力，观察 30 秒后线径变化...',
    type: 'simulation',
    jobRole: '挤出机主操',
    skillNode: '工艺参数调优',
    status: 'pending'
  }
];

export default function MaterialAudit() {
  const [activeTab, setActiveTab] = useState<'materials' | 'quiz'>('materials');
  const [statusFilter, setStatusFilter] = useState<AuditStatus>('pending');
  const [selectedMaterial, setSelectedMaterial] = useState<AuditItem | null>(null);
  const [activePreviewFormat, setActivePreviewFormat] = useState<string | null>(null);
  const [quizItems, setQuizItems] = useState<Question[]>(MOCK_QUIZ);
  const [editingQuizId, setEditingQuizId] = useState<string | null>(null);
  const [rejectReason, setRejectReason] = useState('');
  const [isRegenerating, setIsRegenerating] = useState(false);

  const handleRegenerate = () => {
    setIsRegenerating(true);
    setTimeout(() => {
      setIsRegenerating(false);
      setRejectReason('');
      // In real app, update the item status back to pending or update content
    }, 2000);
  };

  const filteredMaterials = MOCK_MATERIALS.filter(m => m.status === statusFilter);
  const filteredQuiz = quizItems.filter(q => q.status === statusFilter);

  return (
    <div className="h-full flex flex-col gap-6">
      <div className="flex justify-between items-end">
        <div>
          <h2 className="text-2xl font-bold text-slate-900">资料与题库审核</h2>
          <p className="text-slate-500 mt-1">确保 AI 生成内容的准确性与合规性，实现知识到能力的精准转化</p>
        </div>
      </div>

      {/* Tabs & Filters */}
      <div className="flex items-center justify-between bg-white p-2 rounded-2xl border border-slate-200 shadow-sm">
        <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-xl">
          <button 
            onClick={() => setActiveTab('materials')}
            className={cn(
              "px-6 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2",
              activeTab === 'materials' ? "bg-white text-emerald-700 shadow-sm" : "text-slate-500 hover:text-slate-700"
            )}
          >
            <FileText size={16} />
            培训资料
          </button>
          <button 
            onClick={() => setActiveTab('quiz')}
            className={cn(
              "px-6 py-2 rounded-lg text-sm font-bold transition-all flex items-center gap-2",
              activeTab === 'quiz' ? "bg-white text-emerald-700 shadow-sm" : "text-slate-500 hover:text-slate-700"
            )}
          >
            <HelpCircle size={16} />
            题库审核
          </button>
        </div>

        <div className="flex items-center gap-2">
          {[
            { id: 'pending', label: '待审核', color: 'bg-amber-500' },
            { id: 'approved', label: '已通过', color: 'bg-emerald-500' },
            { id: 'rejected', label: '未通过', color: 'bg-rose-500' },
            { id: 'conflict', label: '待确认 (冲突)', color: 'bg-blue-500' },
          ].map(status => (
            <button
              key={status.id}
              onClick={() => setStatusFilter(status.id as AuditStatus)}
              className={cn(
                "px-4 py-2 rounded-xl text-xs font-bold transition-all border flex items-center gap-2",
                statusFilter === status.id 
                  ? "bg-white border-slate-300 text-slate-900 shadow-sm" 
                  : "bg-transparent border-transparent text-slate-400 hover:text-slate-600"
              )}
            >
              <div className={cn("w-2 h-2 rounded-full", status.color)} />
              {status.label}
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'materials' ? (
        <div className="flex-1 flex gap-6 overflow-hidden">
          {/* Material List Table */}
          <div className="flex-1 bg-white rounded-3xl border border-slate-200 shadow-sm overflow-hidden flex flex-col">
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-slate-50/50 border-b border-slate-100">
                    <th className="p-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">材料编号</th>
                    <th className="p-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">材料名称</th>
                    <th className="p-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">格式</th>
                    <th className="p-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">生成时间</th>
                    <th className="p-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">生成人</th>
                    <th className="p-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">所属岗位</th>
                    <th className="p-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">技能项</th>
                    <th className="p-4 text-[10px] font-bold text-slate-400 uppercase tracking-wider">操作</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                  {filteredMaterials.map((item) => (
                    <tr key={item.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="p-4">
                        <span className="text-xs font-mono text-slate-500">{item.materialNo}</span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className={cn(
                            "w-8 h-8 rounded-lg flex items-center justify-center shrink-0",
                            item.format === 'Word' ? "bg-blue-50 text-blue-600" :
                            item.format === 'PPT' ? "bg-amber-50 text-amber-600" :
                            item.format === 'Audio' ? "bg-purple-50 text-purple-600" : "bg-rose-50 text-rose-600"
                          )}>
                            {item.format === 'Word' && <FileText size={16} />}
                            {item.format === 'PPT' && <Presentation size={16} />}
                            {item.format === 'Audio' && <Music size={16} />}
                            {item.format === 'Simulation' && <MessageSquare size={16} />}
                          </div>
                          <span className="text-sm font-bold text-slate-900">{item.name}</span>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="px-2 py-0.5 bg-slate-100 text-slate-500 text-[10px] font-bold rounded uppercase">{item.format}</span>
                      </td>
                      <td className="p-4">
                        <span className="text-xs text-slate-600 font-medium">{item.genTime}</span>
                      </td>
                      <td className="p-4">
                        <span className="text-xs text-slate-600">{item.generator}</span>
                      </td>
                      <td className="p-4">
                        <span className="text-xs text-slate-900 font-bold">{item.jobRole}</span>
                      </td>
                      <td className="p-4">
                        <span className="text-[10px] text-emerald-600 font-bold">{item.skillNode}</span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-2">
                          <button 
                            onClick={() => setSelectedMaterial(item)}
                            className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all"
                            title="查看详情"
                          >
                            <Eye size={18} />
                          </button>
                          <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all" title="审核通过">
                            <Check size={18} />
                          </button>
                          <button className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all" title="审核不通过">
                            <X size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filteredMaterials.length === 0 && (
                <div className="py-20 text-center">
                  <p className="text-sm text-slate-400">暂无符合条件的培训资料</p>
                </div>
              )}
            </div>
          </div>

          {/* Material Detail Sidebar (if selected) */}
          <AnimatePresence>
            {selectedMaterial && (
              <motion.div 
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                className="fixed inset-y-0 right-0 w-[500px] bg-white shadow-2xl z-50 border-l border-slate-200 flex flex-col"
              >
                <div className="p-6 border-b border-slate-100 flex items-center justify-between bg-slate-50/50">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-600 flex items-center justify-center">
                      <BookOpen size={20} />
                    </div>
                    <h3 className="font-bold text-slate-900">资料详情审核</h3>
                  </div>
                  <button onClick={() => setSelectedMaterial(null)} className="p-2 text-slate-400 hover:bg-slate-100 rounded-lg">
                    <X size={20} />
                  </button>
                </div>

                <div className="flex-1 overflow-y-auto p-8 space-y-8">
                  <section>
                    <div className="flex items-center justify-between mb-4">
                      <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">生成文件内容审核</h4>
                      <span className="px-2 py-1 bg-emerald-50 text-emerald-700 text-[10px] font-bold rounded uppercase border border-emerald-100">
                        {selectedMaterial.format} 格式
                      </span>
                    </div>
                    <div className="p-6 bg-slate-50 rounded-2xl border border-slate-100 min-h-[300px] relative">
                      <div className="absolute top-4 right-4 text-slate-300">
                        {selectedMaterial.format === 'Word' && <FileText size={24} />}
                        {selectedMaterial.format === 'PPT' && <Presentation size={24} />}
                        {selectedMaterial.format === 'Audio' && <Music size={24} />}
                        {selectedMaterial.format === 'Simulation' && <MessageSquare size={24} />}
                      </div>
                      <pre className="text-sm text-slate-700 whitespace-pre-wrap font-sans leading-relaxed">
                        {selectedMaterial.content}
                      </pre>
                    </div>
                  </section>

                  <section>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">内容摘要</h4>
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-100 text-sm text-slate-600 leading-relaxed">
                      {selectedMaterial.summary}
                    </div>
                  </section>

                  <section>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">审核操作</h4>
                    <div className="space-y-4">
                      <div className="flex gap-3">
                        <button className="flex-1 py-3 bg-emerald-600 text-white rounded-xl font-bold text-sm shadow-lg shadow-emerald-100 hover:bg-emerald-700 transition-all">
                          审核通过
                        </button>
                        <button className="flex-1 py-3 bg-white border border-rose-200 text-rose-600 rounded-xl font-bold text-sm hover:bg-rose-50 transition-all">
                          审核不通过
                        </button>
                      </div>
                      
                      <div className="p-6 bg-rose-50/50 rounded-2xl border border-rose-100 space-y-4">
                        <p className="text-xs font-bold text-rose-900">驳回并重新生成建议</p>
                        <textarea 
                          placeholder="请输入修改说明或补充文档内容..."
                          value={rejectReason}
                          onChange={(e) => setRejectReason(e.target.value)}
                          className="w-full h-32 p-4 bg-white border border-rose-100 rounded-xl text-sm outline-none focus:ring-2 focus:ring-rose-500 transition-all"
                        />
                        <div className="flex items-center justify-between">
                          <button className="flex items-center gap-2 text-xs text-rose-600 font-bold hover:underline">
                            <Upload size={14} />
                            上传补充文档
                          </button>
                          <button 
                            onClick={handleRegenerate}
                            disabled={isRegenerating}
                            className="flex items-center gap-2 px-6 py-2 bg-rose-600 text-white rounded-lg text-xs font-bold hover:bg-rose-700 transition-all disabled:opacity-50"
                          >
                            {isRegenerating ? <RefreshCw size={14} className="animate-spin" /> : <Sparkles size={14} />}
                            AI 重新生成
                          </button>
                        </div>
                      </div>
                    </div>
                  </section>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ) : (
        <div className="flex-1 flex flex-col gap-6 overflow-hidden">
          {/* Quiz Filters */}
          <div className="flex items-center gap-4 bg-white p-4 rounded-2xl border border-slate-200 shadow-sm">
            <div className="flex items-center gap-2 flex-1">
              <Search size={18} className="text-slate-400" />
              <input 
                type="text" 
                placeholder="搜索题目内容..." 
                className="w-full bg-transparent border-none outline-none text-sm"
              />
            </div>
            <div className="w-px h-8 bg-slate-100" />
            <div className="flex items-center gap-2 cursor-pointer hover:text-emerald-600 transition-colors">
              <span className="text-sm font-medium text-slate-600">全部岗位</span>
              <ChevronDown size={16} className="text-slate-400" />
            </div>
            <div className="w-px h-8 bg-slate-100" />
            <div className="flex items-center gap-2 cursor-pointer hover:text-emerald-600 transition-colors">
              <span className="text-sm font-medium text-slate-600">全部技能点</span>
              <ChevronDown size={16} className="text-slate-400" />
            </div>
          </div>

          {/* Quiz List */}
          <div className="flex-1 overflow-y-auto space-y-4 pr-2">
            {filteredQuiz.map((q, idx) => (
              <div key={q.id} className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:border-emerald-200 transition-all group">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <span className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-500">
                      {idx + 1}
                    </span>
                    <span className={cn(
                      "px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider",
                      q.type === 'single' ? "bg-blue-50 text-blue-600" : 
                      q.type === 'multiple' ? "bg-purple-50 text-purple-600" :
                      q.type === 'sorting' ? "bg-amber-50 text-amber-600" : "bg-rose-50 text-rose-600"
                    )}>
                      {q.type === 'single' ? '单选题' : q.type === 'multiple' ? '多选题' : q.type === 'sorting' ? '排序题' : '模拟演练'}
                    </span>
                    <div className="flex items-center gap-2 text-[10px] text-slate-400 font-bold">
                      <span>{q.jobRole}</span>
                      <span>•</span>
                      <span className="text-emerald-600">{q.skillNode}</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <button className="p-2 text-slate-400 hover:text-emerald-600 hover:bg-emerald-50 rounded-lg transition-all">
                      <Check size={18} />
                    </button>
                    <button className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all">
                      <X size={18} />
                    </button>
                  </div>
                </div>

                <p className="text-sm font-bold text-slate-800 mb-4">{q.text}</p>

                {q.options && (
                  <div className="grid grid-cols-2 gap-3 mb-4">
                    {q.options.map((opt, i) => (
                      <div key={i} className="p-3 rounded-xl bg-slate-50 text-xs text-slate-600 border border-slate-100">
                        <span className="font-bold mr-2">{String.fromCharCode(65 + i)}.</span>
                        {opt}
                      </div>
                    ))}
                  </div>
                )}

                <div className="pt-4 border-t border-slate-50 flex items-center justify-between">
                  <div className="flex items-center gap-3 flex-1">
                    <span className="text-xs font-bold text-emerald-600 shrink-0">正确答案:</span>
                    {editingQuizId === q.id ? (
                      <input 
                        type="text" 
                        value={q.answer}
                        onChange={(e) => {
                          const newAnswer = e.target.value;
                          setQuizItems(prev => prev.map(item => item.id === q.id ? { ...item, answer: newAnswer } : item));
                        }}
                        className="flex-1 text-xs px-3 py-1.5 bg-white border border-emerald-200 rounded-lg outline-none focus:ring-2 focus:ring-emerald-500"
                        autoFocus
                      />
                    ) : (
                      <span className="text-xs text-slate-700 bg-emerald-50 px-3 py-1.5 rounded-lg font-medium border border-emerald-100">
                        {q.answer}
                      </span>
                    )}
                  </div>
                  <button 
                    onClick={() => setEditingQuizId(editingQuizId === q.id ? null : q.id)}
                    className="ml-4 flex items-center gap-1.5 text-emerald-600 text-xs font-bold hover:underline"
                  >
                    {editingQuizId === q.id ? <Save size={14} /> : <Edit3 size={14} />}
                    {editingQuizId === q.id ? '保存修改' : '修改答案'}
                  </button>
                </div>
              </div>
            ))}
            {filteredQuiz.length === 0 && (
              <div className="py-20 text-center bg-white rounded-3xl border border-dashed border-slate-200">
                <p className="text-sm text-slate-400">暂无符合条件的题库题目</p>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
