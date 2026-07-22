import { QuizQuestion, Testimonial, FAQItem, PlanFeature } from '../types';

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    title: 'Para quem você deseja aprimorar a escrita?',
    subtitle: 'Nosso método adapta as técnicas conforme a faixa etária do praticante.',
    options: [
      { id: 'adult', label: 'Para mim mesmo(a)', sublabel: 'Desejo melhorar minha escrita pessoal, de estudo ou trabalho', iconName: 'User' },
      { id: 'child', label: 'Para meu filho ou filha', sublabel: 'Quero ajudar na alfabetização e desenvolvimento escolar', iconName: 'Baby' },
      { id: 'both', label: 'Para toda a família', sublabel: 'Queremos praticar juntos em casa', iconName: 'Users' },
    ],
  },
  {
    id: 2,
    title: 'Qual é a sua principal insatisfação com a letra atual?',
    subtitle: 'Selecione o ponto mais incômodo no dia a dia.',
    options: [
      { id: 'illegible', label: 'Letra ilegível e difícil de entender', sublabel: 'Outras pessoas (ou até eu) sofrem para ler o que escrevo', iconName: 'EyeOff' },
      { id: 'pain', label: 'Mão cansa rápido ou letra muito irregular', sublabel: 'Falta firmeza, pressão excessiva na caneta ou desalinhamento', iconName: 'Hand' },
      { id: 'disorganized', label: 'Letra torta e desorganizada', sublabel: 'Não consigo manter o tamanho padrão nem seguir as linhas', iconName: 'Layout' },
      { id: 'slow', label: 'Escrita muito lenta quando tento caprichar', sublabel: 'Quando acelero a escrita, a letra vira um rabisco', iconName: 'Zap' },
    ],
  },
  {
    id: 3,
    title: 'Quanto tempo você pode dedicar à prática diária?',
    subtitle: 'O segredo da escrita perfeita é a frequência, não a quantidade de horas.',
    options: [
      { id: '5-10min', label: '5 a 10 minutos por dia', sublabel: 'Prática rápida e muito eficiente ideal para rotinas corridas', iconName: 'Clock' },
      { id: '15-30min', label: '15 a 30 minutos por dia', sublabel: 'Dedicação moderada para resultados acelerados', iconName: 'Timer' },
      { id: '30min+', label: 'Mais de 30 minutos por dia', sublabel: 'Imersão completa e aperfeiçoamento constante', iconName: 'Sparkles' },
    ],
  },
  {
    id: 4,
    title: 'Qual o seu objetivo principal ao ter uma letra bonita e organizada?',
    subtitle: 'A escrita bonita transmite profissionalismo, calma e inteligência.',
    options: [
      { id: 'confidence', label: 'Sentir orgulho ao assinar e escrever papéis', sublabel: 'Ter mais confiança em cadernos, reuniões e cartões', iconName: 'Smile' },
      { id: 'studies', label: 'Aprovações em Provas, Enem e Concursos', sublabel: 'Garantir nota máxima pela clareza e legibilidade da redação', iconName: 'GraduationCap' },
      { id: 'work', label: 'Postura profissional e notas de trabalho', sublabel: 'Transmitir autoridade e organização no ambiente corporativo', iconName: 'Briefcase' },
      { id: 'kids_school', label: 'Evolução escolar do meu filho(a)', sublabel: 'Evitar notas baixas por letra feia e desenvolver motricidade', iconName: 'BookOpen' },
    ],
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    name: 'Carolina Mendes',
    city: 'São Paulo - SP',
    role: 'Adulto',
    avatarUrl: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    comment: 'Sempre morri de vergonha da minha letra em reuniões de trabalho. Achava que era "dom" e que eu tinha nascido assim. Em 2 semanas fazendo os exercícios de 10 minutos por dia, meu traço mudou completamente! Hoje assino documentos com orgulho.',
    rating: 5,
    timeAgo: 'Há 2 dias',
  },
  {
    id: '2',
    name: 'Roberto Alencar',
    city: 'Belo Horizonte - MG',
    role: 'Pai/Mãe',
    avatarUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    comment: 'Comprei para o meu filho de 9 anos que sofria com bronca das professoras na escola. O material é supersimples e divertido de imprimir e treinar. Em menos de um mês as notas de apresentação dele melhoraram e ele pega a caneta com muito mais firmeza.',
    rating: 5,
    timeAgo: 'Há 5 dias',
  },
  {
    id: '3',
    name: 'Mariana Duarte',
    city: 'Curitiba - PR',
    role: 'Estudante',
    avatarUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    comment: 'Estudo para concursos e minha letra era uma enganchada horrível. O corretor da prova anterior tirou ponto por ilegibilidade. Esse método ensina o movimento do pulso correto. A diferença é surreal! Super recomendo.',
    rating: 5,
    timeAgo: 'Há 1 semana',
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: 'O método funciona para adultos?',
    answer: 'Com certeza! A plasticidade cerebral e motora dos adultos permite recondicionar o traço da escrita rapidamente. Através de exercícios anatômicos focados na inclinação, pressão e ritmo do pulso, você conseguirá reeducar sua escrita mesmo após anos com letra ilegível.',
  },
  {
    question: 'Funciona para crianças?',
    answer: 'Sim! É perfeito para crianças em fase de alfabetização ou aperfeiçoamento escolar (a partir de 5-6 anos). As apostilas contam com guia visual gradativo que transforma a prática em uma atividade relaxante e divertida.',
  },
  {
    question: 'Como e quando recebo o material?',
    answer: 'O envio é 100% imediato e automático! Logo após a confirmação do pagamento, você recebe em seu e-mail e via WhatsApp os links para baixar o material digital completo em PDF de altíssima definição.',
  },
  {
    question: 'O produto é digital? Posso imprimir?',
    answer: 'Sim, o material é 100% digital em formato PDF HD. Você pode imprimir quantas vezes quiser na sua impressora caseira ou gráfica, permitindo repetições ilimitadas de qualquer folha de exercício.',
  },
  {
    question: 'Preciso ter alguma habilidade prévia ou "letra bonita"?',
    answer: 'Absolutamente não! O grande diferencial do método é entender que escrever bonito NÃO é um dom genético. É uma habilidade motora fina guiada por ângulos e repetições corretas. O método começa do absoluto zero.',
  },
  {
    question: 'Por quanto tempo terei acesso ao material?',
    answer: 'Seu acesso é vitalício! Você faz o download do arquivo PDF e ele fica salvo no seu computador, celular ou tablet para sempre.',
  },
];

export const PLAN_FEATURES: PlanFeature[] = [
  { text: 'Apostila Principal de Caligrafia e Alinhamento', includedInBasic: true, includedInPremium: true },
  { text: 'Exercícios Progressivos de Coordenação Motora Fina', includedInBasic: true, includedInPremium: true },
  { text: 'Guia de Escrita Cursiva e Letra de Formato Bastão', includedInBasic: true, includedInPremium: true },
  { text: 'Técnicas Anatomicamente Testadas para Leveza do Traço', includedInBasic: true, includedInPremium: true },
  { text: 'Acesso Vitalício em PDF com Downloads Ilimitados', includedInBasic: true, includedInPremium: true },
  { text: 'Apostila Bônus: Caligrafia Artística & Lettre de Luxe', includedInBasic: false, includedInPremium: true, highlight: true },
  { text: 'Módulo Exclusivo Infantil: Alfabetização & Desenhos Guiados', includedInBasic: false, includedInPremium: true, highlight: true },
  { text: 'Caderno de Exercícios Rápido de Agilidade para Concursos/Provas', includedInBasic: false, includedInPremium: true, highlight: true },
  { text: 'Grupo VIP de Alunos & Suporte para Dúvidas', includedInBasic: false, includedInPremium: true, highlight: true },
  { text: 'Todas as Atualizações Futuras Gratuitas sem Custos Extras', includedInBasic: false, includedInPremium: true, highlight: true },
];
