import type { PortfolioProject } from '../types/portfolio';

export const DEFAULT_AGENCY_WHATSAPP = '5564999999999';

export const PROJECT_CATEGORIES = [
  'Site Institucional',
  'Landing Page',
  'Alimentação & Delivery',
  'Aplicativo & Web App',
  'Saúde & Clínica',
  'Eventos & Lazer',
  'Serviços & Assistência',
  'Jurídico',
  'Energia & Indústria',
  'Pet & Comércio',
  'Cultura & Eventos',
] as const;

export const LEAD_SECTORS = [
  'Saúde / Clínica',
  'Alimentação / Delivery',
  'Comércio / Varejo',
  'Eventos / Lazer',
  'Prestação de Serviços',
  'Advocacia / Jurídico',
  'Energia / Indústria',
  'Pet Shop / Veterinária',
  'Outro',
] as const;

export const LEAD_PROJECT_TYPES = [
  'Site Institucional',
  'Landing Page de Alta Conversão',
  'Aplicativo / Web App',
  'Identidade Visual & UI/UX',
  'Outro',
] as const;

export const SEED_PROJECTS: PortfolioProject[] = [
  {
    id: 'proj-claudia-rodrigues',
    name: 'Cláudia Rodrigues',
    url: 'https://claudiarodrigues.ai.studio/',
    category: 'Site Institucional',
    order: 0,
  },
  {
    id: 'proj-rancho-hortensias',
    name: 'Rancho das Hortênsias',
    url: 'https://rianchodashortensias.ai.studio/',
    category: 'Eventos & Lazer',
    order: 1,
  },
  {
    id: 'proj-point-acai-quiri',
    name: 'Point do Açaí Quiri',
    url: 'https://pointdoacaiquiri.ai.studio/',
    category: 'Alimentação & Delivery',
    order: 2,
  },
  {
    id: 'proj-assistec-quirinopolis',
    name: 'Assistec Quirinópolis',
    url: 'https://assistecquirinopolis.ai.studio/',
    category: 'Serviços & Assistência',
    order: 3,
  },
  {
    id: 'proj-mega-energia-solar',
    name: 'Mega Energia Solar',
    url: 'https://megaenergiasolar.ai.studio/',
    category: 'Energia & Indústria',
    order: 4,
  },
  {
    id: 'proj-agencia-gratia-plena',
    name: 'Agência Gratia Plena',
    url: 'https://agenciagratiaplena.com.br/',
    category: 'Site Institucional',
    order: 5,
  },
  {
    id: 'proj-mocambique-estrela-guia',
    name: 'Moçambique Estrela Guia',
    url: 'https://mocambiqueestrelaguia.com.br/',
    category: 'Cultura & Eventos',
    order: 6,
  },
  {
    id: 'proj-oreades',
    name: 'Oreades',
    url: 'https://oreades.netlify.app/',
    category: 'Landing Page',
    order: 7,
  },
  {
    id: 'proj-milena-colin',
    name: 'Milena Colin',
    url: 'https://milenacolin.com.br/',
    category: 'Site Institucional',
    order: 8,
  },
  {
    id: 'proj-performance-360',
    name: 'Performance 360',
    url: 'https://performance360.ai.studio/',
    category: 'Aplicativo & Web App',
    order: 9,
  },
  {
    id: 'proj-dra-lara-cristina',
    name: 'Dra. Lara Cristina Advocacia',
    url: 'https://advdralaracristina.ai.studio/',
    category: 'Jurídico',
    order: 10,
  },
  {
    id: 'proj-imperio-animal',
    name: 'Império Animal',
    url: 'https://imperioanimal.ai.studio/',
    category: 'Pet & Comércio',
    order: 11,
  },
  {
    id: 'proj-fisioterapy',
    name: 'Fisioterapy',
    url: 'https://fisioterapy.ai.studio/',
    category: 'Saúde & Clínica',
    order: 12,
  },
  {
    id: 'proj-fisioterapy-protocolos',
    name: 'Fisioterapy Protocolos',
    url: 'https://fisioterapyprotocolos.ai.studio/',
    category: 'Aplicativo & Web App',
    order: 13,
  },
];
