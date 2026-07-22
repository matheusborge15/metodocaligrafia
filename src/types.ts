export interface QuizOption {
  id: string;
  label: string;
  sublabel?: string;
  iconName?: string;
}

export interface QuizQuestion {
  id: number;
  title: string;
  subtitle: string;
  options: QuizOption[];
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  role: 'Adulto' | 'Pai/Mãe' | 'Estudante' | 'Profissional';
  avatarUrl: string;
  comment: string;
  rating: number;
  timeAgo: string;
  beforeHandwriting?: string;
  afterHandwriting?: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface PlanFeature {
  text: string;
  includedInBasic: boolean;
  includedInPremium: boolean;
  highlight?: boolean;
}

export interface QuizAnswers {
  targetAudience?: string; // 'adult' | 'child' | 'both'
  challenge?: string; // 'illegible' | 'pain' | 'disorganized' | 'slow'
  timeAvailable?: string; // '5-10min' | '15-30min' | '30min+'
  goal?: string; // 'confidence' | 'studies' | 'work' | 'hobby'
}
