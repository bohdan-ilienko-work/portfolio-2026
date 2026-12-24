import { Document } from '@langchain/core/documents';

import { projects } from '@/data';
import cvData from '@/data/rag/bohdan-cv.json';
import { PROJECT_IDS, type ChatRequest, type ProjectId } from '@/lib/chat/protocol';
import projectsMessages from '@/messages/en/projects.json';

const projectTopics = {
  crownmere: { key: 'crownmere', aliases: ['crown', 'кроунмер', 'кроунмір', 'кроунмера'] },
  'book-portfolio': { key: 'bookPortfolio', aliases: ['книжное портфолио', 'книжкове портфоліо'] },
  'rix-logger': { key: 'rixLogger', aliases: ['rix', 'рикс', 'рікс', 'рикс логгер', 'рікс логер'] },
  'pharmacy-api': { key: 'pharmacyApi', aliases: ['apteka', 'аптека', 'аптечное api', 'аптечне api'] },
  ticketing: { key: 'ticketing', aliases: ['gittix', 'тикетинг', 'тікетинг'] }
} as const satisfies Record<ProjectId, { key: keyof typeof projectsMessages.projects.items; aliases: readonly string[] }>;

export const portfolioProjects = PROJECT_IDS.map((id) => {
  const { key } = projectTopics[id];
  const item = projectsMessages.projects.items[key];
  const details = cvData.projects.find((project) => project.name === item.title);
  const project = projects.find(({ titleKey }) => titleKey === `items.${key}.title`);
  const facts = [
    `Current project: ${item.description}`,
    details?.period ? `Period: ${details.period}.` : '',
    details?.summary,
    details?.technologies?.length ? `Technologies: ${details.technologies.join(', ')}.` : '',
    'roadmap' in item ? `Roadmap only: ${item.roadmap} These modes are not available in the current single-player build. No release date is announced.` : ''
  ].filter(Boolean).join('\n');

  return { id, title: item.title, facts, repository: project?.sourceCode };
});

export const projectDocuments = portfolioProjects.map(({ id, title, facts, repository }) => {
  const label = `Site › Projects › ${title}`;

  return new Document({
    pageContent: `${label}\n${facts}${repository ? `\nSource repository: ${repository}` : ''}`,
    metadata: { source: `site:projects:${id}`, label, projectId: id, chunk: 0 }
  });
});

const normalize = (text: string) => text.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

const projectNames = portfolioProjects.map(({ id, title }) => ({
  id,
  names: [id, title, ...projectTopics[id].aliases].map(normalize)
}));

const mentionedProjects = (text: string): ProjectId[] => {
  const words = ` ${normalize(text)} `;

  return projectNames.filter(({ names }) => names.some((name) => words.includes(` ${name} `))).map(({ id }) => id);
};

const PROJECT_LIST_PATTERNS = [
  /^(?:projects|portfolio projects|проекты|проєкти)$/u,
  /(?:^| )(?:all (?:of his )?projects|what projects|which projects|most notable projects)(?: |$)/u,
  /(?:^| )(?:все проекты|какие (?:самые заметные )?проекты|что за проекты)(?: |$)/u,
  /(?:^| )(?:усі проєкти|всі проєкти|які (?:найпомітніші )?проєкти)(?: |$)/u,
  /(?:^| )(?:alle projekte|welche projekte|todos los proyectos|los proyectos más destacados)(?: |$)/u,
  /(?:^| )(?:wszystkie projekty|wyróżniające się projekty|всички проекти|най значимите проекти)(?: |$)/u
];
const PROJECT_FOLLOW_UP = /^(?:(?:а|і|и|and|what about|а как|а що|а як) |(?:мультиплеер|мультиплеєр|кооп|multiplayer|co op|online)(?: |$))/u;

export const matchProjectIds = ({ question, scenario, history }: Pick<ChatRequest, 'question' | 'scenario' | 'history'>): ProjectId[] => {
  const explicit = mentionedProjects(question);
  if (explicit.length) return explicit;

  const normalized = normalize(question);
  if (PROJECT_LIST_PATTERNS.some((pattern) => pattern.test(normalized)) || (scenario?.categoryId === 'projects' && scenario.topicId === 'projects')) {
    return [...PROJECT_IDS];
  }

  if (scenario?.categoryId === 'projects') {
    const topic = PROJECT_IDS.find((id) => scenario.topicId === id || scenario.topicId === projectTopics[id].key);
    if (topic) return [topic];
  }

  if (question.length > 80 || !PROJECT_FOLLOW_UP.test(normalized)) return [];

  const previous = history.findLast((entry) => entry.role === 'user');
  const prior = previous ? mentionedProjects(previous.content) : [];
  return prior.length === 1 ? prior : [];
};
