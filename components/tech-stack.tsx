import Image from 'next/image';
import {useTranslations} from 'next-intl';
import type {IconType} from 'react-icons';
import {
  LuActivity,
  LuAudioLines,
  LuBraces,
  LuCable,
  LuChartNoAxesCombined,
  LuCloud,
  LuCodeXml,
  LuCoins,
  LuDatabase,
  LuFileStack,
  LuHexagon,
  LuImage,
  LuLayers3,
  LuListChecks,
  LuListOrdered,
  LuPackage,
  LuPanelsTopLeft,
  LuPlug,
  LuScanSearch,
  LuSearch,
  LuSparkles,
  LuWaypoints,
  LuWrench,
  LuWorkflow
} from 'react-icons/lu';
import {
  SiAmazonwebservices,
  SiClaude,
  SiDigitalocean,
  SiExpo,
  SiFastapi,
  SiGooglegemini,
  SiLangchain,
  SiMqtt,
  SiOpenai,
  SiPython,
  SiReactquery
} from 'react-icons/si';

import {techStack} from '@/data';
import {cn} from '@/lib/utils';

import {StackActivity, type StackActivityKind} from './tech-stack-activity';
import styles from './tech-stack.module.css';

const listedSkills = Object.values(techStack).flat();
type ListedSkillName = (typeof listedSkills)[number]['name'];

const skillIcons = Object.fromEntries(listedSkills.map(({name, icon}) => [name, icon])) as Record<ListedSkillName, string>;
const whiteSkillIcons = ['/tech-icons/express.svg', '/tech-icons/apachekafka.svg', '/tech-icons/socketdotio.svg'];

const iconTones = {
  emerald: 'text-emerald-700 dark:text-emerald-300',
  terracotta: 'text-[#a64a2d] dark:text-[#f39b76]',
  indigo: 'text-indigo-700 dark:text-indigo-300',
  violet: 'text-violet-700 dark:text-violet-300',
  teal: 'text-teal-700 dark:text-teal-300',
  cyan: 'text-cyan-800 dark:text-cyan-300',
  sky: 'text-sky-700 dark:text-sky-300',
  rose: 'text-rose-700 dark:text-rose-300',
  amber: 'text-amber-700 dark:text-amber-300'
} as const;

type IconTone = keyof typeof iconTones;
type StackItem = {name: string; icon: string | IconType; tone?: IconTone; badge?: boolean};

type StackGroup = {
  key: StackActivityKind;
  icon: IconType;
  tone?: IconTone;
  items: readonly (StackItem | ListedSkillName)[];
};

const aiGroups: readonly StackGroup[] = [
  {
    key: 'models',
    icon: LuSparkles,
    tone: 'indigo',
    items: [
      {name: 'OpenAI Responses API', icon: SiOpenai, tone: 'emerald'},
      {name: 'Anthropic Claude API', icon: SiClaude, tone: 'terracotta'},
      {name: 'Google Gemini API', icon: SiGooglegemini, tone: 'indigo'},
      {name: 'GPT Image', icon: LuImage, tone: 'violet', badge: true},
      {name: 'OpenAI Speech-to-Text', icon: LuAudioLines, tone: 'cyan', badge: true}
    ]
  },
  {
    key: 'agents',
    icon: LuWorkflow,
    tone: 'teal',
    items: [
      {name: 'LangGraph', icon: LuWaypoints, tone: 'cyan', badge: true},
      {name: 'LangChain', icon: SiLangchain, tone: 'teal'},
      {name: 'OpenAI Agents SDK', icon: SiOpenai, tone: 'emerald'},
      {name: 'MCP servers & clients', icon: LuPlug, tone: 'violet', badge: true},
      {name: 'MCP SDK', icon: LuPackage, tone: 'violet', badge: true},
      {name: 'Streamable HTTP', icon: LuCable, tone: 'sky', badge: true},
      {name: 'Tool calling', icon: LuWrench, tone: 'amber', badge: true},
      {name: 'Structured outputs', icon: LuBraces, tone: 'indigo', badge: true}
    ]
  },
  {
    key: 'retrieval',
    icon: LuScanSearch,
    tone: 'sky',
    items: [
      {name: 'OpenAI Embeddings', icon: LuLayers3, tone: 'emerald', badge: true},
      {name: 'Qdrant', icon: LuHexagon, tone: 'rose', badge: true},
      {name: 'Document chunking', icon: LuFileStack, tone: 'indigo', badge: true},
      {name: 'Semantic search', icon: LuSearch, tone: 'sky', badge: true}
    ]
  },
  {
    key: 'evaluation',
    icon: LuActivity,
    tone: 'amber',
    items: [
      {name: 'LangSmith', icon: LuChartNoAxesCombined, tone: 'teal', badge: true},
      {name: 'LLM regression evals', icon: LuListChecks, tone: 'sky', badge: true},
      {name: 'Token & cost tracking', icon: LuCoins, tone: 'amber', badge: true}
    ]
  }
];

const fullStackGroups: readonly StackGroup[] = [
  {
    key: 'backend',
    icon: LuCodeXml,
    items: [
      ...techStack.stack1,
      {name: 'Python', icon: SiPython},
      {name: 'FastAPI', icon: SiFastapi},
      {name: 'REST / OpenAPI', icon: '/tech-icons/swagger.svg'},
      'GraphQL'
    ]
  },
  {
    key: 'webMobile',
    icon: LuPanelsTopLeft,
    items: [
      ...techStack.stack2,
      {name: 'Expo', icon: SiExpo},
      {name: 'TanStack Query', icon: SiReactquery}
    ]
  },
  {
    key: 'data',
    icon: LuDatabase,
    items: [
      'PostgreSQL',
      'MongoDB',
      'Redis',
      'RabbitMQ',
      'Kafka',
      {name: 'BullMQ', icon: LuListOrdered},
      'WebSockets',
      {name: 'MQTT', icon: SiMqtt}
    ]
  },
  {
    key: 'delivery',
    icon: LuCloud,
    items: [
      'Docker',
      'Kubernetes',
      'GitHub Actions',
      {name: 'AWS', icon: SiAmazonwebservices},
      {name: 'DigitalOcean', icon: SiDigitalocean}
    ]
  }
];

export function TechStack() {
  const t = useTranslations('grid');

  return (
    <section aria-labelledby="tech-stack">
      <h2 id="tech-stack" className="scroll-mt-24 text-xl font-bold text-[--text-primary] sm:text-2xl lg:text-3xl">
        {t('items.stack.title')}
      </h2>

      <div className="mt-5 space-y-6 sm:mt-6 sm:space-y-7">
        {[
          {key: 'ai', groups: aiGroups},
          {key: 'fullStack', groups: fullStackGroups}
        ].map(({key, groups}) => (
          <section key={key} aria-labelledby={`tech-stack-${key}`}>
            <h3 id={`tech-stack-${key}`} className={cn(
              'mb-2.5 text-sm font-semibold sm:mb-3 sm:text-base',
              key === 'ai' ? 'text-violet-700 dark:text-purple' : 'text-[--text-primary]'
            )}>
              {t(`stackSections.${key}`)}
            </h3>

            <div className={cn('grid gap-2.5 sm:grid-cols-2 sm:gap-3', key === 'fullStack' && 'xl:grid-cols-4')}>
              {groups.map(({key: groupKey, icon: GroupIcon, tone: groupTone, items}) => (
                <div key={groupKey} data-stack-group={groupKey} className={cn(styles.card, key === 'ai' && styles.aiCard)}>
                  <div className={cn(
                    styles.surface,
                    'rounded-xl border bg-gradient-to-br from-[--skill-from] to-[--skill-to] p-3 sm:p-3.5',
                    key === 'ai' ? 'border-violet-500/25' : 'border-[--border-medium]'
                  )}>
                    <StackActivity kind={groupKey} />

                    <h4 className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-[--text-primary]">
                      <GroupIcon aria-hidden="true" className={cn(
                        'size-4 shrink-0',
                        groupTone ? iconTones[groupTone] : 'text-[--text-secondary]'
                      )} />
                      {t(`stackGroups.${groupKey}`)}
                    </h4>

                    <ul className="flex flex-wrap gap-1.5">
                      {items.map((item) => {
                        const {name, icon: Icon, tone, badge}: StackItem = typeof item === 'string'
                          ? {name: item, icon: skillIcons[item]}
                          : item;

                        return (
                          <li key={name} className="flex max-w-full items-center gap-1.5 rounded-lg border border-[--border-medium] bg-[--surface-card] px-2.5 py-1 text-[13px] font-medium leading-5 text-[--text-primary]">
                            {typeof Icon === 'string' ? (
                              <Image
                                src={Icon}
                                alt=""
                                width={16}
                                height={16}
                                className={cn('size-4 shrink-0', whiteSkillIcons.includes(Icon) && 'invert dark:invert-0')}
                                unoptimized
                              />
                            ) : (
                              <span aria-hidden="true" className={cn(
                                'inline-flex size-4 shrink-0 items-center justify-center',
                                tone ? iconTones[tone] : 'text-[--text-secondary]',
                                badge && 'relative rounded before:absolute before:inset-0 before:rounded-[inherit] before:bg-current before:opacity-[.14]'
                              )}>
                                <Icon className={badge ? 'relative size-3.5' : 'size-4'} />
                              </span>
                            )}
                            <span className="min-w-0 [overflow-wrap:anywhere]">{name}</span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
