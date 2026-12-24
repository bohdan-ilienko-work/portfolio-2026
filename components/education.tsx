import {useTranslations} from 'next-intl';
import Image from 'next/image';
import Link from 'next/link';
import {FaLocationArrow} from 'react-icons/fa6';

import {EducationActivity} from '@/components/card-activity';
import {educationItems} from '@/data';

import styles from './card-activity.module.css';

const educationActivityById = {1: 'diploma', 2: 'course'} as const;

export const Education = () => {
  const t = useTranslations('cv');

  return (
    <section id="education" className="portfolio-section">
      <h2 className="heading">
        {t('education.headingPrefix')} <span className="text-purple">{t('education.headingHighlight')}</span>
      </h2>

      <div className="mt-6 grid grid-cols-1 gap-6 md:mt-12 md:gap-8 lg:grid-cols-2">
        {educationItems.map((item) => (
          <article
            key={item.id}
            className={`group relative overflow-hidden rounded-3xl border p-4 ${styles.host} ${styles[educationActivityById[item.id]]}`}
            style={{
              borderColor: 'var(--border-medium)',
              background: 'linear-gradient(to bottom, var(--surface-2), var(--surface-3))',
              boxShadow: 'var(--shadow-heavy)'
            }}
          >
            <div className="relative overflow-hidden rounded-2xl border" style={{borderColor: 'var(--border-medium)'}}>
              <Image
                src={item.image}
                alt={t(item.titleKey)}
                width={960}
                height={600}
                sizes="(min-width: 1360px) 590px, (min-width: 1024px) 46vw, (min-width: 640px) calc(100vw - 114px), calc(100vw - 74px)"
                className="h-56 w-full object-cover object-center transition duration-300 group-hover:scale-[1.02] md:h-64"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{background: 'linear-gradient(to top, var(--overlay-from), transparent, transparent)'}}
              />
            </div>

            <div className="mt-5">
              <p className="text-xs uppercase tracking-[0.18em]" style={{color: 'var(--text-muted)'}}>
                {t(item.institutionKey)}
              </p>
              <h3 className="mt-2 text-xl font-bold md:text-2xl" style={{color: 'var(--text-primary)'}}>
                {t(item.titleKey)}
              </h3>
              <p className="mt-2 text-sm md:text-base" style={{color: 'var(--text-secondary)'}}>
                {t(item.degreeKey)}
              </p>
              <p className="mt-1 text-sm text-purple">{t(item.periodKey)}</p>
              <p className="mt-3 text-sm" style={{color: 'var(--text-muted)'}}>
                {t(item.descriptionKey)}
              </p>

              <div className="mt-5 flex items-center gap-2">
                <Link
                  href={item.link}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex shrink-0 items-center text-sm text-purple transition-opacity hover:opacity-80 md:text-base"
                >
                  {t(item.ctaLabelKey)}
                  <FaLocationArrow className="ms-3 h-3 w-3 md:h-4 md:w-4" />
                </Link>
                <div className={styles.educationArtSlot}>
                  <EducationActivity kind={educationActivityById[item.id]} />
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
