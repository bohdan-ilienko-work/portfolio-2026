import {useTranslations} from 'next-intl';
import Image from 'next/image';

import {Button} from '@/components/ui/moving-borders';
import {workExperience} from '@/data';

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
            className="flex-1"
            duration={Math.floor(Math.random() * 10000 + 10000)}
          >
            <div className="flex flex-col gap-2 p-3 py-6 md:p-5 lg:flex-row lg:items-center lg:p-10">
              <Image
                width={95}
                height={87}
                src={experience.thumbnail}
                alt={t(experience.titleKey)}
                sizes="(min-width: 1024px) 128px, (min-width: 768px) 80px, 64px"
                className="w-16 md:w-20 lg:w-32"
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
          </Button>
        ))}
      </div>
    </section>
  );
};
