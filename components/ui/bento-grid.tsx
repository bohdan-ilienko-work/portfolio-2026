'use client';

import Image from 'next/image';
import {useEffect, useState} from 'react';
import {IoCopyOutline} from 'react-icons/io5';
import dynamic from 'next/dynamic';
import {useLocale, useTranslations} from 'next-intl';

import {links} from '@/config';
import {cn} from '@/lib/utils';

import {BackgroundGradientAnimation} from './background-gradient-animation';
import {MagicButton} from './magic-button';
import {InView} from './in-view';

const BentoGridLottie = dynamic(() => import('./bento-grid-lottie'), {
  ssr: false
});

const GridGlobe = dynamic(() => import('../grid-globe').then((module) => module.GridGlobe), {
  ssr: false
});

export const BentoGrid = ({
  className,
  children
}: {
  className?: string;
  children?: React.ReactNode;
}) => {
  return (
    <div
      className={cn(
        'mx-auto grid max-w-7xl grid-cols-1 gap-5 md:grid-cols-5 md:gap-8',
        className
      )}
    >
      {children}
    </div>
  );
};

export const BentoGridItem = ({
  id,
  className,
  titleKey,
  descriptionKey,
  img,
  imgClassName,
  titleClassName,
  spareImg,
  children
}: {
  id?: number;
  className?: string;
  titleKey?: string;
  descriptionKey?: string;
  img?: string;
  imgClassName?: string;
  titleClassName?: string;
  spareImg?: string;
  children?: React.ReactNode;
}) => {
  const [copied, setCopied] = useState(false);
  const [copyTrigger, setCopyTrigger] = useState(0);
  const t = useTranslations('grid');
  const locale = useLocale();

  const getPluralForm = (value: number, forms: [string, string, string]) => {
    const absValue = Math.abs(value) % 100;
    const lastDigit = absValue % 10;

    if (absValue > 10 && absValue < 20) return forms[2];
    if (lastDigit > 1 && lastDigit < 5) return forms[1];
    if (lastDigit === 1) return forms[0];
    return forms[2];
  };

  const formatExperience = (monthsTotal: number) => {
    const years = Math.floor(monthsTotal / 12);
    const months = monthsTotal % 12;

    const parts: string[] = [];
    const isUkrainian = locale.startsWith('uk');
    const isRussian = locale.startsWith('ru');

    if (years > 0) {
      if (isUkrainian) {
        parts.push(`${years} ${getPluralForm(years, ['рік', 'роки', 'років'])}`);
      } else if (isRussian) {
        parts.push(`${years} ${getPluralForm(years, ['год', 'года', 'лет'])}`);
      } else {
        parts.push(`${years} ${years === 1 ? 'year' : 'years'}`);
      }
    }

    if (months > 0) {
      if (isUkrainian) {
        parts.push(`${months} ${getPluralForm(months, ['місяць', 'місяці', 'місяців'])}`);
      } else if (isRussian) {
        parts.push(`${months} ${getPluralForm(months, ['месяц', 'месяца', 'месяцев'])}`);
      } else {
        parts.push(`${months} ${months === 1 ? 'month' : 'months'}`);
      }
    }

    if (parts.length === 0) {
      return isUkrainian ? '0 місяців' : isRussian ? '0 месяцев' : '0 months';
    }

    return parts.join(' ');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(links.ownerEmail);
    setCopied(true);
    setCopyTrigger((current) => current + 1);
  };

  useEffect(() => {
    if (!copied) return;

    const copyTimeout = setTimeout(() => {
      setCopied(false);
    }, 3500);

    return () => clearTimeout(copyTimeout);
  }, [copied]);

  return (
    <div
      className={cn(
        'group/bento relative row-span-1 flex flex-col justify-between space-y-4 overflow-hidden rounded-3xl border transition duration-200 hover:shadow-xl',
        className
      )}
      style={{
        borderColor: 'var(--border-medium)',
        background: 'var(--surface-card)',
        backgroundImage: 'var(--surface-card-gradient)',
        boxShadow: 'var(--shadow-card)'
      }}
    >
      <div className={cn('h-full', id === 6 && 'flex justify-center')}>
        <div className="absolute h-full w-full">
          {img && (
            <Image
              width={689}
              height={541}
              src={img}
              alt=""
              sizes={id === 1
                ? '(min-width: 1360px) 768px, (min-width: 768px) 60vw, calc(100vw - 40px)'
                : '(min-width: 1360px) 512px, (min-width: 768px) 40vw, calc(100vw - 40px)'}
              className={cn(
                'object-cover object-center',
                id === 5 &&
                  'brightness-[0.5] saturate-[0.75] contrast-[0.94] transition duration-300',
                imgClassName
              )}
            />
          )}
        </div>

        {id === 5 && (
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background:
                'linear-gradient(to right, var(--bento-overlay), var(--bento-overlay-mid), var(--bento-overlay-end))'
            }}
          />
        )}

        <div className={cn('absolute right-0 -mb-5', id === 5 && 'w-full opacity-80')}>
          {spareImg && (
            <Image
              width={208}
              height={96}
              src={spareImg}
              alt=""
              sizes="(min-width: 1360px) 768px, (min-width: 768px) 60vw, calc(100vw - 40px)"
              className={cn(
                'h-full w-full object-cover object-center',
                id === 4 && 'invert opacity-60 dark:invert-0 dark:opacity-100'
              )}
            />
          )}
        </div>

        {id === 6 && <BackgroundGradientAnimation />}

        <div
          className={cn(
            'relative flex min-h-40 flex-col p-5 px-5 transition duration-200 group-hover/bento:translate-x-2 md:h-full lg:p-10',
            titleClassName
          )}
        >
          {descriptionKey && (
            <div
              className={cn(
                'relative z-20 font-sans text-sm font-extralight md:text-xs lg:text-base',
                id === 1 || id === 6
                  ? 'text-[#c1c2d3]'
                  : id === 5
                  ? 'text-[--text-secondary] dark:text-[#c1c2d3]'
                  : 'text-[--text-secondary]'
              )}
            >
              {t(descriptionKey)}
            </div>
          )}

          {titleKey && (
            <div
              className={cn(
                'relative z-20 max-w-96 font-sans text-lg font-bold lg:text-3xl',
                id === 1 || id === 6
                  ? 'text-white'
                  : id === 5
                  ? 'text-[--text-primary] dark:text-white'
                  : 'text-[--text-primary]'
              )}
            >
              {t(titleKey, {experience: formatExperience(links.totalExperienceMonths)})}
            </div>
          )}

          {id === 2 && (
            <InView className="h-full w-full">
              <GridGlobe />
            </InView>
          )}

          {children}

          {id === 6 && (
            <div className="group relative mt-5">
              {copyTrigger > 0 && <BentoGridLottie trigger={copyTrigger} />}

              <MagicButton
                title={copied ? t('emailCopied') : t('copyMyEmail')}
                icon={<IoCopyOutline />}
                otherClasses="!bg-[--magic-btn-bg]"
                handleClick={handleCopy}
                asChild
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
