/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  BookOpen, 
  FileText, 
  Grid3X3, 
  BarChart3, 
  Settings, 
  Bell, 
  ClipboardCheck,
  CalendarDays,
  User,
  Search,
  ChevronRight,
  LogOut
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '@/src/lib/utils';
import { ModuleType } from './types';

// Import sub-modules (we will create these next)
import KnowledgeBase from './components/KnowledgeBase';
import MaterialAudit from './components/MaterialAudit';
import PlanManagement from './components/PlanManagement';
import SkillMatrix from './components/SkillMatrix';
import KnowledgeAudit from './components/KnowledgeAudit';
import Dashboard from './components/Dashboard';

export default function App() {
  const [activeModule, setActiveModule] = useState<ModuleType>('knowledge');

  const navItems = [
    { id: 'knowledge', label: '知识库管理', icon: BookOpen },
    { id: 'audit', label: '知识审计', icon: Bell },
    { id: 'material_audit', label: '资料与题库审核', icon: ClipboardCheck },
    { id: 'plan_management', label: '培训与考试计划', icon: CalendarDays },
    { id: 'matrix', label: '岗位技能矩阵', icon: Grid3X3 },
    { id: 'dashboard', label: '技能分析看板', icon: BarChart3 },
  ];

  return (
    <div className="flex h-screen bg-slate-50 text-slate-900 font-sans">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 flex flex-col">
        <div className="p-6 flex items-center gap-3">
          <div className="w-10 h-10 bg-emerald-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-emerald-200">
            <BarChart3 size={24} />
          </div>
          <h1 className="font-bold text-xl tracking-tight text-emerald-900">智培管理</h1>
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveModule(item.id as ModuleType)}
              className={cn(
                "w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group",
                activeModule === item.id 
                  ? "bg-emerald-50 text-emerald-700 font-medium shadow-sm border border-emerald-100" 
                  : "text-slate-500 hover:bg-slate-50 hover:text-slate-900"
              )}
            >
              <item.icon size={20} className={cn(
                "transition-colors",
                activeModule === item.id ? "text-emerald-600" : "text-slate-400 group-hover:text-slate-600"
              )} />
              {item.label}
              {activeModule === item.id && (
                <motion.div 
                  layoutId="active-pill"
                  className="ml-auto w-1.5 h-1.5 rounded-full bg-emerald-600"
                />
              )}
            </button>
          ))}
        </nav>

        <div className="p-4 border-t border-slate-100">
          <div className="flex items-center gap-3 p-3 rounded-xl hover:bg-slate-50 cursor-pointer transition-colors">
            <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-700 font-bold">
              W
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium truncate">wujieru148</p>
              <p className="text-xs text-slate-500 truncate">管理员</p>
            </div>
            <LogOut size={16} className="text-slate-400" />
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 bg-white border-b border-slate-200 flex items-center justify-between px-8">
          <div className="flex items-center gap-2 text-sm text-slate-500">
            <span>智培管理平台</span>
            <ChevronRight size={14} />
            <span className="text-slate-900 font-medium">
              {navItems.find(i => i.id === activeModule)?.label}
            </span>
          </div>

          <div className="flex items-center gap-6">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                type="text" 
                placeholder="搜索全局资源..." 
                className="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full text-sm w-64 focus:ring-2 focus:ring-emerald-500 transition-all outline-none"
              />
            </div>
            <button className="relative p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors">
              <Bell size={20} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-white"></span>
            </button>
            <button className="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-colors">
              <Settings size={20} />
            </button>
          </div>
        </header>

        {/* Module Content */}
        <div className="flex-1 overflow-y-auto p-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeModule}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="h-full"
            >
              {activeModule === 'knowledge' && <KnowledgeBase />}
              {activeModule === 'audit' && <KnowledgeAudit />}
              {activeModule === 'material_audit' && <MaterialAudit />}
              {activeModule === 'plan_management' && <PlanManagement />}
              {activeModule === 'matrix' && <SkillMatrix />}
              {activeModule === 'dashboard' && <Dashboard />}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
