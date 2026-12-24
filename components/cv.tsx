import Image from 'next/image';
import {useTranslations} from 'next-intl';
import {FaDownload, FaEye} from 'react-icons/fa6';

import {links} from '@/config';
import cvPreview from '@/public/cv-preview.webp';

const actionClassName = 'inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-[--border-medium] bg-[--overlay-subtle] px-4 py-2 text-xs font-semibold text-[--text-primary] transition hover:border-purple/70 md:w-auto';

export const Cv = () => {
  const t = useTranslations('cv');

  return (
    <section id="cv" className="portfolio-section">
      <h2 className="heading">
        {t('headingPrefix')} <span className="text-purple">{t('headingHighlight')}</span>
      </h2>

      <p className="mx-auto mt-4 max-w-3xl text-center" style={{color: 'var(--text-secondary)'}}>
        {t('description')}
      </p>

      <div
        className="mt-6 w-full overflow-hidden rounded-3xl border md:mt-10"
        style={{
          borderColor: 'var(--border-medium)',
          background: 'linear-gradient(to bottom, var(--overlay-subtle), transparent)',
          boxShadow: 'var(--shadow-heavy)'
        }}
      >
        <div
          className="relative border-b px-5 py-4"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--cv-header-bg)'
          }}
        >
          <div className="pointer-events-none absolute inset-0 opacity-60">
            <div
              className="absolute inset-0 bg-[size:44px_44px]"
              style={{
                backgroundImage: `linear-gradient(to right, var(--cv-grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--cv-grid-line) 1px, transparent 1px)`
              }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 via-cyan-500/10 to-transparent" />
          </div>

          <div className="relative flex flex-col gap-3 md:flex-row md:items-center md:justify-between md:gap-4">
            <div>
              <div className="text-sm font-semibold md:text-base" style={{color: 'var(--text-primary)'}}>
                {t('resumePreview')}
              </div>
              <div className="mt-0.5 text-xs" style={{color: 'var(--text-muted)'}}>
                {t('resumePreviewHint')}
              </div>
            </div>

            <div className="grid w-full grid-cols-1 gap-2 sm:grid-cols-2 md:w-auto md:flex md:items-center">
              <a href={links.ownerCvFile} target="_blank" rel="noreferrer noopener" className={actionClassName}>
                <FaEye className="opacity-90" />
                {t('open')}
              </a>

              <a href={links.ownerCvGoogle} target="_blank" rel="noreferrer noopener" className={actionClassName}>
                <FaDownload className="opacity-90" />
                {t('download')}
              </a>
            </div>
          </div>
        </div>

        <div className="bg-[--cv-preview-bg] p-2 md:p-3">
          <Image
            src={cvPreview}
            alt={t('resumePreview')}
            sizes="(max-width: 639px) calc(100vw - 60px), 576px"
            className="mx-auto h-auto w-full max-w-xl rounded-lg border border-[--border-medium]"
          />
        </div>
      </div>
    </section>
  );
};
