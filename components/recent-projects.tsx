'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useTranslations } from 'next-intl';
import { useEffect, useRef, useState } from 'react';
import { FaGithub, FaLocationArrow } from 'react-icons/fa6';

import { CardActivity } from '@/components/card-activity';
import { links } from '@/config';
import { projects } from '@/data';
import { deriveTechName } from '@/lib/chat/card-registry';
import { cn } from '@/lib/utils';

import styles from './card-activity.module.css';
import { PinContainer } from './ui/3d-pin';
import pinStyles from './ui/3d-pin.module.css';

type PopupState = null | {
  projectId: number;
  projectTitle: string;
  options: Array<{ label: string; href: string }>;
};

const whiteIcons = ['/tech-icons/express.svg', '/tech-icons/jsonwebtokens.svg', '/tech-icons/codex.svg'];

export const RecentProjects = () => {
  const [activeSourcePopup, setActiveSourcePopup] = useState<PopupState>(null);
  const popupRef = useRef<HTMLDivElement | null>(null);
  const t = useTranslations('projects');
  const visitLabel = t('visit');

  useEffect(() => {
    const onPointerDown = (event: MouseEvent) => {
      if (!activeSourcePopup) return;

      const target = event.target as HTMLElement | null;
      if (!target) return;

      const isPopupClick = popupRef.current?.contains(target);
      const isTriggerClick = Boolean(target.closest('[data-source-trigger]'));
      if (!isPopupClick && !isTriggerClick) {
        setActiveSourcePopup(null);
      }
    };

    document.addEventListener('mousedown', onPointerDown);
    return () => document.removeEventListener('mousedown', onPointerDown);
  }, [activeSourcePopup]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveSourcePopup(null);
      }
    };

    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="projects" className="portfolio-section">
      <div className="flex flex-col items-center gap-3 md:gap-4">
        <h2 className="heading">
          {t('headingPrefix')} <span className="text-purple">{t('headingHighlight')}</span>
        </h2>
        <Link
          href={links.ownerGithub}
          target="_blank"
          rel="noreferrer noopener"
          className="inline-flex min-h-9 items-center gap-2 rounded-full border border-purple/60 bg-[--surface-card] px-3.5 py-1.5 text-sm font-semibold text-[--text-primary] transition-colors hover:border-purple hover:bg-[--surface-2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple"
        >
          <FaGithub aria-hidden="true" className="size-4" />
          GitHub
          <FaLocationArrow aria-hidden="true" className="size-2.5" />
        </Link>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-24 gap-y-6 sm:p-4 md:mt-10 md:gap-y-24">
        {projects.map(
          (project) => {
            const {
              id,
              desKey,
              iconLists,
              img,
              link,
              sourceCode,
              sourceOptions,
              titleKey,
              visitLinks
            } = project;
            const centerCover = 'centerCover' in project && project.centerCover;
            const title = t(titleKey);
            const description = t(desKey);
            const roadmap = 'roadmapKey' in project ? t(project.roadmapKey) : undefined;
            const mappedVisitLinks = visitLinks.map((visitLink) => ({
              label: t(visitLink.labelKey),
              href: visitLink.href
            }));
            const sourceHrefs: string[] = [sourceCode, ...sourceOptions.map(({ href }) => href)];
            const directVisitLinks = (mappedVisitLinks.length ? mappedVisitLinks : [{ label: visitLabel, href: link }])
              .filter(({ href }) => !sourceHrefs.includes(href));

            const mappedSourceOptions = sourceOptions.map((sourceOption) => ({
              label: t(sourceOption.labelKey),
              href: sourceOption.href
            }));

            return (
              <div
                key={id}
                className={cn(
                  'flex w-full items-center justify-center sm:min-h-[35rem] sm:w-[570px]',
                  roadmap && 'sm:min-h-[41rem]'
                )}
              >
                <PinContainer
                  title={visitLabel}
                  href={link}
                  ctaLinks={[...mappedVisitLinks]}
                  className={styles.host}
                  containerClassName={cn('w-full sm:w-[604px] sm:shrink-0', styles.trigger)}
                >
                  <CardActivity kind="project" />
                  <div className="relative mb-4 flex aspect-[16/10] w-full items-center justify-center overflow-hidden sm:mb-8">
                    <div
                      className="relative h-full w-full overflow-hidden lg:rounded-3xl"
                      style={{ backgroundColor: 'var(--project-bg)' }}
                    >
                      <Image
                        height={330}
                        width={552}
                        src="/bg.png"
                        alt=""
                        sizes="(min-width: 640px) 570px, 80vw"
                        className="h-full w-full object-cover object-center"
                      />
                    </div>

                    <Image
                      height={300}
                      width={464}
                      src={img}
                      alt={title}
                      sizes={centerCover ? '(min-width: 640px) 536px, 75vw' : '(min-width: 640px) 490px, 69vw'}
                      className={cn('absolute z-10 h-auto', centerCover ? 'w-[94%] rounded-lg' : 'bottom-0 w-[86%]')}
                    />
                  </div>

                  <h3
                    className="line-clamp-1 text-base font-bold md:text-xl lg:text-2xl"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {title}
                  </h3>

                  <p
                    className={cn('text-sm font-light lg:text-xl lg:font-normal', !roadmap && 'line-clamp-2')}
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {description}
                  </p>

                  {roadmap && <p className="mt-2 text-sm font-medium text-[--text-primary] sm:text-base">{roadmap}</p>}

                  <div className="mt-4 flex flex-wrap items-end gap-x-4 gap-y-3 sm:mb-3">
                    <ul className="flex flex-[1_1_100%] flex-wrap gap-1.5 sm:flex-[1_1_22rem]">
                      {iconLists.map((icon) => (
                        <li key={icon} className="flex items-center gap-1.5 rounded-lg border border-[--border-medium] bg-[--surface-card] px-2 py-1 text-xs font-medium text-[--text-primary] sm:text-[13px]">
                          <Image
                            width={16}
                            height={16}
                            src={icon}
                            alt=""
                            unoptimized
                            className={cn('size-4 shrink-0', whiteIcons.includes(icon) && 'invert dark:invert-0')}
                          />
                          {deriveTechName(icon)}
                        </li>
                      ))}
                    </ul>

                    {directVisitLinks.map(({ label, href }) => (
                      <Link
                        key={href}
                        href={href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className={cn(
                          'min-h-10 items-center rounded-full border border-purple/60 bg-[--surface-card] px-3 text-sm font-medium text-[--text-primary] transition-colors hover:border-purple hover:bg-[--surface-2] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-purple',
                          pinStyles.directVisit
                        )}
                      >
                        {label}
                      </Link>
                    ))}

                    <div className="relative ml-auto flex shrink-0 items-center justify-center">
                      {mappedSourceOptions.length > 0 ? (
                        <div className="relative">
                          <button
                            type="button"
                            data-source-trigger
                            onClick={() =>
                              setActiveSourcePopup((prev) =>
                                prev?.projectId === id
                                  ? null
                                  : {
                                    projectId: id,
                                    projectTitle: title,
                                    options: [...mappedSourceOptions]
                                  }
                              )
                            }
                            className="flex text-sm text-purple transition-opacity hover:opacity-80 md:text-xs lg:text-xl"
                          >
                            <span>{t('sourceCode')}</span>
                            <FaLocationArrow
                              className="ms-3 mt-[2px] h-3 w-3 md:h-2.5 md:w-2.5 lg:h-4 lg:w-4"
                              color="#cbacf9"
                            />
                          </button>

                          {activeSourcePopup?.projectId === id && (
                            <div
                              ref={popupRef}
                              className="absolute bottom-full right-0 z-[220] mb-3 w-[min(18rem,calc(100vw-4.5rem))] rounded-2xl border p-4 backdrop-blur-sm sm:w-72"
                              style={{
                                borderColor: 'var(--border-medium)',
                                background: 'linear-gradient(to bottom, var(--popup-from), var(--popup-to))',
                                boxShadow: 'var(--shadow-popup)'
                              }}
                            >
                              <div
                                className="absolute -bottom-2 right-7 h-4 w-4 rotate-45 border-b border-r"
                                style={{
                                  borderColor: 'var(--border-medium)',
                                  backgroundColor: 'var(--popup-arrow)'
                                }}
                              />
                              <p
                                className="mb-2 text-[10px] uppercase tracking-[0.18em]"
                                style={{ color: 'var(--text-faint)' }}
                              >
                                {t('sourceSelection')}
                              </p>
                              <p
                                className="mb-3 truncate text-sm font-semibold"
                                style={{ color: 'var(--text-primary)' }}
                              >
                                {activeSourcePopup.projectTitle}
                              </p>

                              <div className="space-y-2">
                                {activeSourcePopup.options.map((option) => (
                                  <Link
                                    key={option.label}
                                    href={option.href}
                                    target="_blank"
                                    rel="noreferrer noopener"
                                    onClick={() => setActiveSourcePopup(null)}
                                    className="flex items-center justify-between rounded-xl border px-3 py-2.5 text-xs transition hover:border-purple/70 hover:text-purple"
                                    style={{
                                      borderColor: 'var(--border-medium)',
                                      backgroundColor: 'var(--popup-item)',
                                      color: 'var(--text-primary)'
                                    }}
                                  >
                                    <span>{option.label}</span>
                                    <FaLocationArrow className="h-3 w-3" />
                                  </Link>
                                ))}
                              </div>
                            </div>
                          )}
                        </div>
                      ) : (
                        <Link
                          href={sourceCode}
                          target="_blank"
                          rel="noreferrer noopener"
                          className="flex items-center text-sm text-purple md:text-xs lg:text-xl"
                        >
                          <span>{t('sourceCode')}</span>
                          <FaLocationArrow
                            className="ms-3 mt-[2px] h-3 w-3 md:h-2.5 md:w-2.5 lg:h-4 lg:w-4"
                            color="#cbacf9"
                          />
                        </Link>
                      )}
                    </div>
                  </div>
                </PinContainer>
              </div>
            );
          }
        )}
      </div>
    </section>
  );
};
