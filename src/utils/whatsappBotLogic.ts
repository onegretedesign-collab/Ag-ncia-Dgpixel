export type BotStep =
  | 'ask_name'
  | 'ask_type'
  | 'ask_niche'
  | 'ask_has_site'
  | 'ask_goal'
  | 'done';

export interface BotAnswers {
  name: string;
  projectType: string;
  niche: string;
  hasSite: string;
  goal: string;
}

export interface ChatMessage {
  id: string;
  sender: 'bot' | 'user';
  text: string;
}

export const BOT_WHATSAPP_NUMBER = '5564984530700';
export const BOT_TYPING_DELAY_MS = 600;

export const INITIAL_BOT_ANSWERS: BotAnswers = {
  name: '',
  projectType: '',
  niche: '',
  hasSite: '',
  goal: '',
};

export function getWelcomeMessage(): string {
  return 'Olá! 👋 Bem-vindo(a) à Agência DGPIXEL! Eu te ajudo a pedir seu orçamento rapidinho. Qual é o seu nome?';
}

export function getQuickRepliesForStep(step: BotStep): string[] {
  switch (step) {
    case 'ask_type':
      return ['Site completo', 'Landing page'];
    case 'ask_has_site':
      return ['Já tenho', 'Do zero'];
    case 'ask_goal':
      return ['Vender mais', 'Agendar clientes', 'Mostrar meu trabalho'];
    default:
      return [];
  }
}

export function getInputPlaceholderForStep(step: BotStep): string {
  switch (step) {
    case 'ask_name':
      return 'Digite seu nome...';
    case 'ask_type':
      return 'Ou digite o que precisa...';
    case 'ask_niche':
      return 'Ex.: salão, delivery, clínica, loja...';
    case 'ask_has_site':
      return 'Ou digite sua resposta...';
    case 'ask_goal':
      return 'Ou digite seu objetivo...';
    case 'done':
      return 'Conversa finalizada';
  }
}

export function formatProjectTypePhrase(raw: string): string {
  const cleaned = raw.trim();
  const normalized = cleaned.toLowerCase();
  if (normalized === 'site completo' || normalized === 'site') {
    return 'Site completo';
  }
  if (normalized === 'landing page' || normalized === 'landing') {
    return 'Landing page';
  }
  return cleaned ? cleaned.charAt(0).toUpperCase() + cleaned.slice(1) : '';
}

export function formatHasSitePhrase(raw: string): string {
  const cleaned = raw.trim();
  const normalized = cleaned.toLowerCase();
  if (
    normalized === 'já tenho' ||
    normalized === 'ja tenho' ||
    normalized.startsWith('já tenho') ||
    normalized.startsWith('ja tenho') ||
    normalized === 'sim'
  ) {
    return 'Já tenho um site';
  }
  if (
    normalized === 'do zero' ||
    normalized === 'seria do zero' ||
    normalized.includes('do zero') ||
    normalized === 'não' ||
    normalized === 'nao' ||
    normalized.startsWith('não tenho') ||
    normalized.startsWith('nao tenho')
  ) {
    return 'Seria do zero';
  }
  return cleaned ? cleaned.charAt(0).toUpperCase() + cleaned.slice(1) : '';
}

export function formatGoalPhrase(raw: string): string {
  const cleaned = raw.trim();
  if (!cleaned) return '';
  return cleaned.charAt(0).toUpperCase() + cleaned.slice(1);
}

export function buildBotWhatsAppMessage(answers: BotAnswers): string {
  const name = answers.name.trim();
  const projectType = formatProjectTypePhrase(answers.projectType);
  const niche = answers.niche.trim();
  const hasSite = formatHasSitePhrase(answers.hasSite);
  const goal = formatGoalPhrase(answers.goal);

  return [
    'Olá, *Agência DGPIXEL*! 👋',
    'Vim pelo site e gostaria de solicitar um orçamento.',
    '',
    `*Nome:* ${name}`,
    '',
    '*Detalhes do projeto:*',
    `• *Tipo de projeto:* ${projectType}`,
    `• *Negócio / Nicho:* ${niche}`,
    `• *Situação atual:* ${hasSite}`,
    `• *Objetivo principal:* ${goal}`,
    '',
    'Pode me passar um orçamento? 🚀',
  ].join('\n');
}

export function buildBotWhatsAppUrl(
  answers: BotAnswers,
  phoneDigits: string = BOT_WHATSAPP_NUMBER
): string {
  const cleanPhone = phoneDigits.replace(/\D/g, '') || BOT_WHATSAPP_NUMBER;
  const text = encodeURIComponent(buildBotWhatsAppMessage(answers));
  return `https://wa.me/${cleanPhone}?text=${text}`;
}

export interface BotStepTransition {
  nextStep: BotStep;
  nextAnswers: BotAnswers;
  botMessage: string;
}

export function advanceBotConversation(
  currentStep: BotStep,
  currentAnswers: BotAnswers,
  rawUserInput: string
): BotStepTransition | null {
  const value = rawUserInput.trim();
  if (!value || currentStep === 'done') {
    return null;
  }

  switch (currentStep) {
    case 'ask_name': {
      const nextAnswers: BotAnswers = { ...currentAnswers, name: value };
      return {
        nextStep: 'ask_type',
        nextAnswers,
        botMessage: `Prazer, ${value}! 😊 Você precisa de um SITE completo ou de uma LANDING PAGE (página única focada em vender/agendar)?`,
      };
    }
    case 'ask_type': {
      const nextAnswers: BotAnswers = { ...currentAnswers, projectType: value };
      return {
        nextStep: 'ask_niche',
        nextAnswers,
        botMessage:
          'Perfeito! E qual é o seu negócio / nicho? (ex.: salão, delivery, clínica, loja...)',
      };
    }
    case 'ask_niche': {
      const nextAnswers: BotAnswers = { ...currentAnswers, niche: value };
      return {
        nextStep: 'ask_has_site',
        nextAnswers,
        botMessage: 'Você já tem um site hoje ou seria do zero?',
      };
    }
    case 'ask_has_site': {
      const nextAnswers: BotAnswers = { ...currentAnswers, hasSite: value };
      return {
        nextStep: 'ask_goal',
        nextAnswers,
        botMessage:
          'E qual é o objetivo principal: vender mais, agendar clientes ou mostrar seu trabalho?',
      };
    }
    case 'ask_goal': {
      const nextAnswers: BotAnswers = { ...currentAnswers, goal: value };
      return {
        nextStep: 'done',
        nextAnswers,
        botMessage: `Show, ${nextAnswers.name}! Já juntei tudo. Clique no botão abaixo para falar direto comigo no WhatsApp e receber seu orçamento. 🚀`,
      };
    }
  }
}
