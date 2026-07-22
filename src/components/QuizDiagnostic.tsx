import React, { useState } from 'react';
import {
  User,
  Baby,
  Users,
  EyeOff,
  Hand,
  Layout,
  Zap,
  Clock,
  Timer,
  Sparkles,
  Smile,
  GraduationCap,
  Briefcase,
  BookOpen,
  ArrowRight,
  CheckCircle2,
  RefreshCw,
  Award
} from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/funnelData';
import { QuizAnswers } from '../types';

interface QuizDiagnosticProps {
  onCompleteQuiz: (answers: QuizAnswers) => void;
  onJumpToNextSection: () => void;
}

export const QuizDiagnostic: React.FC<QuizDiagnosticProps> = ({ onCompleteQuiz, onJumpToNextSection }) => {
  const [currentStep, setCurrentStep] = useState<number>(0);
  const [answers, setAnswers] = useState<QuizAnswers>({});
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisProgress, setAnalysisProgress] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const getOptionIcon = (iconName?: string) => {
    switch (iconName) {
      case 'User': return <User className="w-5 h-5 text-sky-600" />;
      case 'Baby': return <Baby className="w-5 h-5 text-sky-600" />;
      case 'Users': return <Users className="w-5 h-5 text-sky-600" />;
      case 'EyeOff': return <EyeOff className="w-5 h-5 text-sky-600" />;
      case 'Hand': return <Hand className="w-5 h-5 text-sky-600" />;
      case 'Layout': return <Layout className="w-5 h-5 text-sky-600" />;
      case 'Zap': return <Zap className="w-5 h-5 text-sky-600" />;
      case 'Clock': return <Clock className="w-5 h-5 text-sky-600" />;
      case 'Timer': return <Timer className="w-5 h-5 text-sky-600" />;
      case 'Sparkles': return <Sparkles className="w-5 h-5 text-sky-600" />;
      case 'Smile': return <Smile className="w-5 h-5 text-sky-600" />;
      case 'GraduationCap': return <GraduationCap className="w-5 h-5 text-sky-600" />;
      case 'Briefcase': return <Briefcase className="w-5 h-5 text-sky-600" />;
      case 'BookOpen': return <BookOpen className="w-5 h-5 text-sky-600" />;
      default: return <Sparkles className="w-5 h-5 text-sky-600" />;
    }
  };

  const handleSelectOption = (questionId: number, optionId: string) => {
    const updatedAnswers = { ...answers };
    if (questionId === 1) updatedAnswers.targetAudience = optionId;
    if (questionId === 2) updatedAnswers.challenge = optionId;
    if (questionId === 3) updatedAnswers.timeAvailable = optionId;
    if (questionId === 4) updatedAnswers.goal = optionId;

    setAnswers(updatedAnswers);

    if (currentStep < QUIZ_QUESTIONS.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      // Start Diagnostic Analysis Effect
      setIsAnalyzing(true);
      let progress = 0;
      const interval = setInterval(() => {
        progress += 20;
        setAnalysisProgress(progress);
        if (progress >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsAnalyzing(false);
            setIsCompleted(true);
            onCompleteQuiz(updatedAnswers);
          }, 400);
        }
      }, 250);
    }
  };

  const currentQ = QUIZ_QUESTIONS[currentStep];
  const progressPercentage = Math.round(((currentStep + 1) / QUIZ_QUESTIONS.length) * 100);

  return (
    <section id="quiz-funnel" className="py-12 lg:py-16 bg-white border-y border-sky-100">
      <div className="max-w-3xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-8">
          <span className="text-xs font-bold text-sky-600 tracking-wider uppercase bg-sky-50 px-3 py-1 rounded-full border border-sky-100">
            Diagnóstico Rápido e Personalizado
          </span>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 mt-2">
            Descubra o potencial da sua escrita em 4 perguntas simples
          </h2>
        </div>

        {/* Quiz Box */}
        <div className="bg-slate-50/70 border border-sky-100 rounded-3xl p-6 sm:p-8 shadow-lg shadow-sky-900/5">
          {!isAnalyzing && !isCompleted && (
            <div>
              {/* Progress Bar */}
              <div className="mb-6">
                <div className="flex justify-between items-center text-xs font-semibold text-slate-500 mb-2">
                  <span>Pergunta {currentStep + 1} de {QUIZ_QUESTIONS.length}</span>
                  <span className="text-sky-600 font-bold">{progressPercentage}% Concluído</span>
                </div>
                <div className="w-full bg-slate-200 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-sky-500 to-sky-600 h-full transition-all duration-300 ease-out"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
              </div>

              {/* Question Title */}
              <div className="mb-6">
                <h3 className="text-lg sm:text-xl font-bold text-slate-900 mb-1">
                  {currentQ.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500">
                  {currentQ.subtitle}
                </p>
              </div>

              {/* Question Options */}
              <div className="space-y-3">
                {currentQ.options.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => handleSelectOption(currentQ.id, option.id)}
                    className="w-full text-left p-4 rounded-2xl bg-white border border-slate-200/80 hover:border-sky-400 hover:bg-sky-50/50 hover:shadow-md transition-all flex items-start gap-3.5 group cursor-pointer"
                  >
                    <div className="w-10 h-10 rounded-xl bg-sky-50 border border-sky-100 flex items-center justify-center shrink-0 group-hover:bg-sky-500 group-hover:text-white transition-colors">
                      {getOptionIcon(option.iconName)}
                    </div>
                    <div className="flex-1">
                      <p className="text-sm font-bold text-slate-800 group-hover:text-sky-900 transition-colors">
                        {option.label}
                      </p>
                      {option.sublabel && (
                        <p className="text-xs text-slate-500 mt-0.5">
                          {option.sublabel}
                        </p>
                      )}
                    </div>
                    <div className="w-5 h-5 rounded-full border-2 border-slate-300 group-hover:border-sky-500 group-hover:bg-sky-500 flex items-center justify-center shrink-0 self-center transition-colors">
                      <div className="w-1.5 h-1.5 rounded-full bg-white opacity-0 group-hover:opacity-100 transition-opacity" />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Analyzing Loading Screen */}
          {isAnalyzing && (
            <div className="py-12 text-center">
              <div className="inline-flex p-4 bg-sky-50 rounded-full text-sky-600 mb-4 animate-spin">
                <RefreshCw className="w-8 h-8" />
              </div>
              <h3 className="text-xl font-extrabold text-slate-900 mb-2">
                Analisando suas respostas...
              </h3>
              <p className="text-sm text-slate-500 mb-6">
                Montando o plano ideal de reeducação motora para o seu perfil.
              </p>
              <div className="max-w-xs mx-auto bg-slate-200 h-3 rounded-full overflow-hidden mb-2">
                <div
                  className="bg-sky-500 h-full transition-all duration-200"
                  style={{ width: `${analysisProgress}%` }}
                />
              </div>
              <p className="text-xs font-bold text-sky-700">{analysisProgress}%</p>
            </div>
          )}

          {/* Diagnostic Result Screen */}
          {isCompleted && (
            <div className="py-4 text-center">
              <div className="w-16 h-16 bg-emerald-100 text-emerald-600 rounded-2xl mx-auto flex items-center justify-center mb-4">
                <CheckCircle2 className="w-10 h-10" />
              </div>
              <span className="bg-emerald-50 text-emerald-700 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200">
                Compatibilidade Detectada: 98.4%
              </span>
              <h3 className="text-2xl font-black text-slate-900 mt-3 mb-2">
                Você tem o perfil perfeito para o Método Caligrafia Perfeita!
              </h3>
              <p className="text-sm text-slate-600 max-w-lg mx-auto mb-6">
                Com base no seu perfil, uma prática guiada de apenas <strong>10 minutos por dia</strong> será suficiente para reeducar sua musculatura motora e conquistar uma escrita limpa, alinhada e elegante.
              </p>

              <div className="bg-white p-4 rounded-2xl border border-sky-100 text-left mb-6 space-y-2 text-xs sm:text-sm text-slate-700">
                <div className="flex items-center gap-2">
                  <Award className="w-4 h-4 text-sky-600 shrink-0" />
                  <span><strong>Plano Recomendado:</strong> Apostilas com Exercícios de Pressão e Ângulo</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-sky-600 shrink-0" />
                  <span><strong>Tempo Estimado de Evolução:</strong> Visível em 7 a 14 dias de prática</span>
                </div>
              </div>

              <button
                onClick={onJumpToNextSection}
                className="w-full bg-emerald-500 hover:bg-emerald-600 active:scale-98 text-white font-extrabold text-base py-4 rounded-2xl shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <span>VER COMO O MÉTODO FUNCIONA</span>
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
