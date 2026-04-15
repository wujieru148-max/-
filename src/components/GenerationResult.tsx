
import React, { useState } from 'react';
import { motion } from 'motion/react';
import { 
  FileText, 
  Presentation, 
  Volume2, 
  MessageSquare, 
  Download, 
  Play, 
  Pause, 
  User, 
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Check
} from 'lucide-react';
import { cn } from '@/src/lib/utils';

interface GenerationResultProps {
  formats: string[];
  onBack: () => void;
}

export default function GenerationResult({ formats, onBack }: GenerationResultProps) {
  const [activeFormat, setActiveFormat] = useState(formats[0]);
  const [isPlaying, setIsPlaying] = useState(false);
  const [selectedVoice, setSelectedVoice] = useState('温柔女声');
  const [currentPptPage, setCurrentPptPage] = useState(1);

  const pptPages = [
    { title: '生产管理制度 V2.0', content: '核心安全准则与操作规范提炼', icon: Sparkles },
    { title: '第一阶段：系统概况', content: '熟悉系统的基本信息、业务定位及整体技术架构。', icon: FileText },
    { title: '核心功能模块', content: '掌握系统的六大核心能力，包括流程编排执行、任务调度等。', icon: Check },
  ];

  return (
    <div className="flex h-full bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-2xl">
      {/* Left Sidebar - Result Navigation (Similar to Image's Work List) */}
      <div className="w-64 border-r border-slate-100 bg-slate-50/50 flex flex-col">
        <div className="p-6 border-b border-slate-100 flex items-center justify-between">
          <h3 className="font-bold text-slate-900">生成结果</h3>
          <button onClick={onBack} className="text-xs text-emerald-600 font-bold hover:underline">返回</button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {formats.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFormat(f)}
              className={cn(
                "w-full flex items-center gap-3 p-3 rounded-xl transition-all",
                activeFormat === f ? "bg-white shadow-sm text-emerald-700 border border-emerald-100" : "text-slate-500 hover:bg-white/50"
              )}
            >
              <div className={cn(
                "w-8 h-8 rounded-lg flex items-center justify-center",
                activeFormat === f ? "bg-emerald-100 text-emerald-600" : "bg-slate-100 text-slate-400"
              )}>
                {f === 'word' && <FileText size={16} />}
                {f === 'ppt' && <Presentation size={16} />}
                {f === 'audio' && <Volume2 size={16} />}
                {f === 'video' && <MessageSquare size={16} />}
              </div>
              <div className="text-left">
                <p className="text-sm font-bold">{f === 'word' ? '学习报告' : f === 'ppt' ? '幻灯片' : f === 'audio' ? '音频概览' : '模拟对话'}</p>
                <p className="text-[10px] opacity-60">已完成</p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col bg-white">
        <header className="h-16 border-b border-slate-100 flex items-center justify-between px-8">
          <h4 className="font-bold text-slate-800">
            {activeFormat === 'word' && '学习报告预览'}
            {activeFormat === 'ppt' && '幻灯片在线预览'}
            {activeFormat === 'audio' && '音频合成中心'}
            {activeFormat === 'video' && 'AI 模拟对话剧本'}
          </h4>
          <button className="flex items-center gap-2 bg-emerald-600 text-white px-4 py-1.5 rounded-lg text-sm font-bold hover:bg-emerald-700 transition-colors">
            <Download size={14} />
            下载为 {activeFormat === 'word' ? '.docx' : activeFormat === 'ppt' ? '.pptx' : activeFormat === 'audio' ? '.mp3' : '.pdf'}
          </button>
        </header>

        <div className="flex-1 overflow-y-auto p-8 bg-slate-50/30">
          {/* Word View */}
          {activeFormat === 'word' && (
            <div className="max-w-3xl mx-auto bg-white p-12 shadow-sm border border-slate-100 rounded-xl prose prose-slate">
              <h1 className="text-3xl font-bold text-slate-900 mb-8">智培生产管理学习计划</h1>
              <div className="space-y-6 text-slate-700 leading-relaxed">
                <section>
                  <h2 className="text-xl font-bold text-emerald-700 border-l-4 border-emerald-500 pl-4 mb-4">第一阶段：系统概况与架构基础</h2>
                  <p><strong>目标：</strong> 熟悉系统的基本信息、业务定位及整体技术架构。</p>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>基础信息：了解系统编号 (CA105)、辅助办公等级、B/S & C/S 混合架构。</li>
                    <li>核心功能：掌握系统的六大核心能力，包括流程编排执行、任务调度等。</li>
                  </ul>
                </section>
                <section>
                  <h2 className="text-xl font-bold text-emerald-700 border-l-4 border-emerald-500 pl-4 mb-4">第二阶段：核心功能模块详解</h2>
                  <p>深入理解微服务模块的逻辑。包括认证与网关、执行与调度、数据与存储等核心组件的运作原理。</p>
                </section>
              </div>
            </div>
          )}

          {/* PPT View */}
          {activeFormat === 'ppt' && (
            <div className="flex flex-col items-center gap-8">
              <div className="w-full max-w-4xl aspect-video bg-white rounded-2xl shadow-2xl border border-slate-200 flex flex-col overflow-hidden relative">
                <div className="flex-1 flex flex-col items-center justify-center p-16 text-center">
                  <motion.div 
                    key={currentPptPage}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="space-y-6"
                  >
                    <div className="w-16 h-16 bg-emerald-100 rounded-2xl flex items-center justify-center text-emerald-600 mx-auto mb-4">
                      {React.createElement(pptPages[currentPptPage - 1].icon, { size: 32 })}
                    </div>
                    <h2 className="text-4xl font-bold text-slate-900">{pptPages[currentPptPage - 1].title}</h2>
                    <p className="text-xl text-slate-500 max-w-2xl mx-auto">{pptPages[currentPptPage - 1].content}</p>
                  </motion.div>
                </div>
                <div className="h-16 bg-slate-900 text-white flex items-center justify-between px-8">
                  <span className="text-sm font-mono opacity-60">Slide {currentPptPage} / {pptPages.length}</span>
                  <div className="flex items-center gap-4">
                    <button 
                      disabled={currentPptPage === 1}
                      onClick={() => setCurrentPptPage(p => p - 1)}
                      className="p-2 hover:bg-white/10 rounded-full disabled:opacity-30"
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <button 
                      disabled={currentPptPage === pptPages.length}
                      onClick={() => setCurrentPptPage(p => p + 1)}
                      className="p-2 hover:bg-white/10 rounded-full disabled:opacity-30"
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Audio View */}
          {activeFormat === 'audio' && (
            <div className="max-w-2xl mx-auto space-y-6">
              <div className="bg-white p-8 rounded-3xl shadow-sm border border-slate-100">
                <div className="flex items-center gap-6 mb-8">
                  <div className="w-20 h-20 bg-emerald-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
                    <Volume2 size={40} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-slate-900">生产管理制度音频概览</h3>
                    <p className="text-sm text-slate-400">时长: 03:45 | 大小: 4.2MB</p>
                  </div>
                </div>

                <div className="space-y-4 mb-8">
                  <label className="text-xs font-bold text-slate-400 uppercase tracking-wider">选择合成音色</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['温柔女声', '沉稳男声', '活力少年'].map(voice => (
                      <button
                        key={voice}
                        onClick={() => setSelectedVoice(voice)}
                        className={cn(
                          "px-4 py-2 rounded-xl text-sm font-medium border transition-all",
                          selectedVoice === voice ? "bg-emerald-50 border-emerald-200 text-emerald-700" : "bg-white border-slate-200 text-slate-600 hover:border-emerald-200"
                        )}
                      >
                        {voice}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="bg-slate-50 rounded-2xl p-6">
                  <div className="flex items-center gap-4 mb-4">
                    <button 
                      onClick={() => setIsPlaying(!isPlaying)}
                      className="w-12 h-12 bg-emerald-600 rounded-full flex items-center justify-center text-white hover:bg-emerald-700 transition-colors"
                    >
                      {isPlaying ? <Pause size={24} /> : <Play size={24} className="ml-1" />}
                    </button>
                    <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden relative">
                      <motion.div 
                        className="absolute inset-0 bg-emerald-500"
                        animate={{ width: isPlaying ? '100%' : '30%' }}
                        transition={{ duration: isPlaying ? 225 : 0.5 }}
                      />
                    </div>
                    <span className="text-xs font-mono text-slate-400">01:12 / 03:45</span>
                  </div>
                </div>
              </div>
              
              <div className="bg-white p-6 rounded-2xl border border-slate-100">
                <h4 className="text-sm font-bold text-slate-900 mb-3">播报文本预览</h4>
                <p className="text-sm text-slate-500 leading-relaxed">
                  “欢迎学习生产管理制度 V2.0。本章节我们将重点讨论车间安全红线。首先，所有进入生产区域的人员必须佩戴完整的防护装备...”
                </p>
              </div>
            </div>
          )}

          {/* Video / Dialogue View */}
          {activeFormat === 'video' && (
            <div className="max-w-2xl mx-auto space-y-4">
              {[
                { role: '导师', content: '小王，你知道为什么我们要把挤出机的温控精度控制在 ±1℃ 以内吗？', side: 'left' },
                { role: '学徒', content: '是因为温度波动会影响线缆外皮的均匀度，从而导致电气性能不稳定吗？', side: 'right' },
                { role: '导师', content: '完全正确！特别是对于高压海缆，微小的物理缺陷在长期运行中都可能演变成击穿故障。', side: 'left' },
                { role: '学徒', content: '明白了，那我们在交接班时，除了看实时数值，还需要检查历史曲线吗？', side: 'right' },
                { role: '导师', content: '那是必须的。历史曲线能反映出加热元件是否存在老化趋势。', side: 'left' },
              ].map((chat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: chat.side === 'left' ? -20 : 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.3 }}
                  className={cn(
                    "flex items-start gap-3",
                    chat.side === 'right' && "flex-row-reverse"
                  )}
                >
                  <div className={cn(
                    "w-10 h-10 rounded-full flex items-center justify-center text-white font-bold shrink-0 shadow-sm",
                    chat.side === 'left' ? "bg-emerald-600" : "bg-slate-700"
                  )}>
                    {chat.role[0]}
                  </div>
                  <div className={cn(
                    "p-4 rounded-2xl max-w-[80%] shadow-sm text-sm leading-relaxed",
                    chat.side === 'left' ? "bg-white text-slate-800 rounded-tl-none border border-slate-100" : "bg-emerald-600 text-white rounded-tr-none"
                  )}>
                    <p className="font-bold mb-1 opacity-60 text-[10px] uppercase tracking-wider">{chat.role}</p>
                    {chat.content}
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
