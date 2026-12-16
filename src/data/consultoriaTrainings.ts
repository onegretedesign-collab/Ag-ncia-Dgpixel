export type TrainingTrackId = 'gestores' | 'lideres' | 'colaboradores';

export interface TrainingTopicGroup {
  title: string;
  topics: string[];
}

export interface TrainingTrack {
  id: TrainingTrackId;
  orderLabel: string;
  audience: string;
  shortLabel: string;
  summary: string;
  peopleHeading: string;
  peopleGroups: TrainingTopicGroup[];
  techHeading: string;
  techTopics: string[];
  recommendedInterest: string;
  prefillGoal: string;
}

export interface TrainingConsideration {
  number: string;
  title: string;
  description: string;
}

export const PROFESSOR_FULL_NAME = 'José Florêncio da Silva Neto';
export const PROFESSOR_TITLE = 'Treinador e Estrategista';

export const TRAINING_TRACKS: TrainingTrack[] = [
  {
    id: 'gestores',
    orderLabel: '01',
    audience: 'Para Gestores e Coordenadores',
    shortLabel: 'Gestores e Coordenadores',
    summary:
      'Formação executiva voltada à liderança estratégica, comunicação de alto nível, prosperidade financeira, negociação, vendas e domínio de ferramentas tecnológicas para tomada de decisão.',
    peopleHeading: 'Desenvolvimento de Pessoas e Liderança',
    peopleGroups: [
      {
        title: 'Comunicação, Relacionamento & Negociação',
        topics: [
          'A fórmula da comunicação',
          'O que dizer e como dizer',
          'Processando a informação — Construindo relacionamentos',
          'Como negociar',
          'A arte de lidar com pessoas "difíceis" — Formando uma network e o discurso de elevador',
        ],
      },
      {
        title: 'Gestão do Tempo, Dinheiro & Planejamento',
        topics: [
          'Organize-se',
          'Orientado para o sucesso',
          'Organizando sua relação com o tempo',
          'Organizando sua relação com o dinheiro',
          'Gerando prosperidade',
          'O pré-planejamento',
          'Planejamento',
          'Aperfeiçoamento',
        ],
      },
      {
        title: 'Liderança, Ética & Alta Performance',
        topics: [
          'Autoridade pessoal',
          'Atribuições do líder',
          'A dinâmica da liderança',
          'Administrando conflitos',
          'A ética da liderança',
          'Resiliência',
          'Redimensionando o futuro',
          'Confirmando os hábitos de vencedor',
        ],
      },
      {
        title: 'Vendas, Atendimento & Comportamento',
        topics: [
          'Técnicas de vendas',
          'Matemática das vendas',
          'Atendimento ao cliente',
          'Perfis comportamentais',
        ],
      },
    ],
    techHeading: 'Recursos Tecnológicos',
    techTopics: [
      'Formatação de documentos — Padrão ABNT',
      'Trabalhando com ilustrações no Word',
      'Apresentações de Alto Impacto',
      'Gestão compartilhada com ferramentas do Google',
      'Criando rotinas e checklists',
      'Utilizando recursos multimídias para reuniões e aulas',
      'Uso de Inteligência Artificial para alta performance',
    ],
    recommendedInterest: 'Mentoria Presencial',
    prefillGoal:
      'Tenho interesse na trilha Para Gestores e Coordenadores (liderança, finanças, vendas e tecnologia).',
  },
  {
    id: 'lideres',
    orderLabel: '02',
    audience: 'Para Líderes e Professores',
    shortLabel: 'Líderes e Professores',
    summary:
      'Capacitação prática para multiplicadores, lideranças e educadores que buscam mentalidade empreendedora, metodologia engajadora, domínio comercial e recursos digitais inovadores.',
    peopleHeading: 'Desenvolvimento de Pessoas',
    peopleGroups: [
      {
        title: 'Mentalidade, Metas & Propósito',
        topics: [
          'Compromisso com o sucesso',
          'Hábitos de vencedor',
          'Transformando sonhos em metas',
          'Perfil de empreendedor — Resgatando a criatividade',
          'Vencer com ética',
          'Intuição: aprenda a usar',
          'O poder do entusiasmo',
        ],
      },
      {
        title: 'Vendas, Atendimento & Perfis',
        topics: [
          'Técnicas de vendas',
          'Matemática das vendas',
          'Atendimento ao cliente',
          'Perfis comportamentais',
        ],
      },
    ],
    techHeading: 'Recursos Tecnológicos',
    techTopics: [
      'Formatação de documentos — Padrão ABNT',
      'Formatação de Atividades e Avaliações',
      'Trabalhando com ilustrações no Word',
      'Apresentações de Alto Impacto',
      'Trabalhando a lógica e a criatividade com o PowerPoint (Jogos no PPT)',
      'Criação de jogos no Construct 2 (Ferramenta Gratuita)',
      'Gestão compartilhada com ferramentas do Google',
      'Criando rotinas e checklists',
      'Operações aritméticas no Excel',
      'Trabalhando porcentagem no Excel',
      'Ensinando Matemática com Excel',
      'Utilizando recursos multimídias para reuniões e aulas',
      'Uso de Inteligência Artificial para alta performance',
    ],
    recommendedInterest: 'Treinamentos & Palestras Sob Medida',
    prefillGoal:
      'Tenho interesse na trilha Para Líderes e Professores (desenvolvimento humano, Excel, jogos educativos e IA).',
  },
  {
    id: 'colaboradores',
    orderLabel: '03',
    audience: 'Para Colaboradores e Alunos',
    shortLabel: 'Colaboradores e Alunos',
    summary:
      'Programa completo de fortalecimento pessoal, marketing pessoal, autodisciplina, equilíbrio e domínio de ferramentas essenciais do mercado — do Excel à Inteligência Artificial.',
    peopleHeading: 'Desenvolvimento de Pessoas',
    peopleGroups: [
      {
        title: 'Imagem, Confiança & Marketing Pessoal',
        topics: [
          'Inventário da imagem',
          'Criando uma impressão positiva',
          'Autoestima e autoconfiança',
          'Assertividade e convicção',
          'Como controlar as preocupações',
          'Superação',
          'Construindo sua reputação — Marketing pessoal',
        ],
      },
      {
        title: 'Disciplina, Foco & Equilíbrio',
        topics: [
          'Determinação',
          'Persistência',
          'Proatividade',
          'Eficácia — O esforço correto e Autodisciplina — Mantendo o foco',
          'O Fator DPP em ação',
          'Aprendendo a virar o jogo — Buscando o equilíbrio',
        ],
      },
    ],
    techHeading: 'Recursos Tecnológicos',
    techTopics: [
      'Formatação de documentos — Padrão ABNT',
      'Trabalhando com ilustrações no Word',
      'Apresentações de Alto Impacto',
      'Trabalhando a lógica e a criatividade com o PowerPoint (Jogos no PPT)',
      'Criação de jogos no Construct 2 (Ferramenta Gratuita)',
      'Gestão compartilhada com ferramentas do Google',
      'Criando rotinas e checklists',
      'Operações aritméticas no Excel',
      'Trabalhando porcentagem no Excel',
      'Uso de Inteligência Artificial para alta performance',
    ],
    recommendedInterest: 'Cursos',
    prefillGoal:
      'Tenho interesse na trilha Para Colaboradores e Alunos (desenvolvimento pessoal, produtividade, Excel e IA).',
  },
];

export const TRAINING_CONSIDERATIONS: TrainingConsideration[] = [
  {
    number: '01',
    title: 'Treinamentos & Palestras Personalizados',
    description:
      'De acordo com a demanda de cada empresa ou instituição parceira, os conteúdos, cargas horárias e palestras podem ser personalizados sob medida para a realidade da sua equipe.',
  },
  {
    number: '02',
    title: 'Atividades & Dinâmicas Práticas',
    description:
      'As formações contam com atividades aplicadas e dinâmicas estruturadas para o desenvolvimento de pessoas, garantindo engajamento real e aplicação imediata no dia a dia.',
  },
  {
    number: '03',
    title: 'Turmas Sazonais & Cursos Abertos',
    description:
      'Ao longo do ano também são ofertados cursos gratuitos e turmas sazonais abertas, com aviso antecipado divulgado aos parceiros e aos inscritos na Lista VIP.',
  },
];

export function countTrackPeopleTopics(track: TrainingTrack): number {
  return track.peopleGroups.reduce((total, group) => total + group.topics.length, 0);
}
