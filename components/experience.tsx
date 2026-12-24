import {useTranslations} from 'next-intl';
import Image from 'next/image';

import {WorkActivity} from '@/components/card-activity';
import {Button} from '@/components/ui/moving-borders';
import {workExperience} from '@/data';

import styles from './card-activity.module.css';

const workActivityById = {1: 'artadian', 2: 'silinexx', 3: 'wnet'} as const;

export const Experience = () => {
  const t = useTranslations('experience');

  return (
    <section id="experience" className="portfolio-section">
      <h2 className="heading">
        {t('headingPrefix')} <span className="text-purple">{t('headingHighlight')}</span>
      </h2>

      <div className="mt-6 grid w-full grid-cols-1 gap-6 md:mt-12 md:gap-10 lg:grid-cols-4">
        {workExperience.map((experience) => (
          <Button
            key={experience.id}
            borderRadius="1.75rem"
            className={`flex-1 ${styles.workSurface} ${styles[workActivityById[experience.id]]}`}
            duration={Math.floor(Math.random() * 10000 + 10000)}
          >
            <div className="flex flex-col gap-2 px-3 pb-10 pt-6 md:px-5 md:pb-12 md:pt-5 lg:flex-row lg:items-center lg:px-10 lg:pb-14 lg:pt-10">
              <Image
                width={95}
                height={87}
                src={experience.thumbnail}
                alt=""
                sizes="(min-width: 1024px) 128px, (min-width: 768px) 80px, 64px"
                className="h-auto w-16 shrink-0 md:w-20 lg:w-32"
              />

              <div className="lg:ms-5">
                <h3 className="text-start text-xl font-bold md:text-2xl" style={{color: 'var(--text-primary)'}}>
                  {t(experience.titleKey)}
                </h3>
                <p className="mt-3 text-start font-semibold" style={{color: 'var(--text-secondary)'}}>
                  {t(experience.descKey)}
                </p>
              </div>
            </div>
            <WorkActivity kind={workActivityById[experience.id]} />
          </Button>
        ))}
      </div>
    </section>
  );
};
