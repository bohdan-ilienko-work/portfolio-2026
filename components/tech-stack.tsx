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

const listedSkills = Object.values(techStack).flat();
type ListedSkillName = (typeof listedSkills)[number]['name'];

const skillIcons = Object.fromEntries(listedSkills.map(({name, icon}) => [name, icon])) as Record<ListedSkillName, string>;
const whiteSkillIcons = ['/tech-icons/express.svg', '/tech-icons/apachekafka.svg', '/tech-icons/socketdotio.svg'];

type StackItem = {name: string; icon: string | IconType};

type StackGroup = {
  key: string;
  icon: IconType;
  items: readonly (StackItem | ListedSkillName)[];
};

const aiGroups: readonly StackGroup[] = [
  {
    key: 'models',
    icon: LuSparkles,
    items: [
      {name: 'OpenAI Responses API', icon: SiOpenai},
      {name: 'Anthropic Claude API', icon: SiClaude},
      {name: 'Google Gemini API', icon: SiGooglegemini},
      {name: 'GPT Image', icon: LuImage},
      {name: 'OpenAI Speech-to-Text', icon: LuAudioLines}
    ]
  },
  {
    key: 'agents',
    icon: LuWorkflow,
    items: [
      {name: 'LangGraph', icon: LuWaypoints},
      {name: 'LangChain', icon: SiLangchain},
      {name: 'OpenAI Agents SDK', icon: SiOpenai},
      {name: 'MCP servers & clients', icon: LuPlug},
      {name: 'MCP SDK', icon: LuPackage},
      {name: 'Streamable HTTP', icon: LuCable},
      {name: 'Tool calling', icon: LuWrench},
      {name: 'Structured outputs', icon: LuBraces}
    ]
  },
  {
    key: 'retrieval',
    icon: LuScanSearch,
    items: [
      {name: 'OpenAI Embeddings', icon: LuLayers3},
      {name: 'Qdrant', icon: LuHexagon},
      {name: 'Document chunking', icon: LuFileStack},
      {name: 'Semantic search', icon: LuSearch}
    ]
  },
  {
    key: 'evaluation',
    icon: LuActivity,
    items: [
      {name: 'LangSmith', icon: LuChartNoAxesCombined},
      {name: 'LLM regression evals', icon: LuListChecks},
      {name: 'Token & cost tracking', icon: LuCoins}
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
              {groups.map(({key: groupKey, icon: GroupIcon, items}) => (
                <div key={groupKey} className={cn(
                  'min-w-0 rounded-xl border bg-gradient-to-br from-[--skill-from] to-[--skill-to] p-3 sm:p-3.5',
                  key === 'ai' ? 'border-violet-500/25' : 'border-[--border-medium]'
                )}>
                  <h4 className="mb-2.5 flex items-center gap-2 text-sm font-semibold text-[--text-primary]">
                    <GroupIcon aria-hidden="true" className={cn(
                      'size-4 shrink-0',
                      key === 'ai' ? 'text-violet-700 dark:text-purple' : 'text-[--text-secondary]'
                    )} />
                    {t(`stackGroups.${groupKey}`)}
                  </h4>

                  <ul className="flex flex-wrap gap-1.5">
                    {items.map((item) => {
                      const {name, icon: Icon} = typeof item === 'string' ? {name: item, icon: skillIcons[item]} : item;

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
                            <Icon aria-hidden="true" className={cn(
                              'size-4 shrink-0',
                              key === 'ai' ? 'text-violet-700 dark:text-purple' : 'text-[--text-secondary]'
                            )} />
                          )}
                          <span className="min-w-0 [overflow-wrap:anywhere]">{name}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </section>
  );
}
