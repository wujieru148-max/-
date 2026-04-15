
export type ModuleType = 'knowledge' | 'audit' | 'material_audit' | 'plan_management' | 'matrix' | 'dashboard';

export interface KnowledgeCard {
  id: string;
  title: string;
  description: string;
  points: number;
  department: string;
  tags: string[];
}

export interface TrainingMaterial {
  id: string;
  name: string;
  submitter: string;
  department: string;
  time: string;
  status: 'pending' | 'rejected' | 'to_be_trained' | 'training' | 'completed' | 'archived';
  aiFormats: ('word' | 'ppt' | 'audio' | 'dialog')[];
  duration: string;
}

export interface SkillNode {
  category: string;
  levels: {
    l1: string;
    l2: string;
    l3: string;
    l4: string;
    l5: string;
  };
  isAiEnhanced?: boolean;
}
