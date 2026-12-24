'use client';

import { usePathname, useRouter } from 'next/navigation';
import { useTranslations } from 'next-intl';
import { useEffect, useId, useRef, useState, type KeyboardEvent } from 'react';
import { HiCheck, HiChevronDown } from 'react-icons/hi2';

import { focusRing } from '@/components/chat/ui';
import { defaultLocale, isLocale, locales, type Locale } from '@/i18n/routing';
import { cn } from '@/lib/utils';

const languages: Record<Locale, { label: string; flag: string }> = {
  en: { label: 'English', flag: '🇬🇧' },
  uk: { label: 'Українська', flag: '🇺🇦' },
  ru: { label: 'Русский', flag: '🇷🇺' },
  pl: { label: 'Polski', flag: '🇵🇱' },
  de: { label: 'Deutsch', flag: '🇩🇪' },
  es: { label: 'Español', flag: '🇪🇸' },
  bg: { label: 'Български', flag: '🇧🇬' }
};

export const LanguageSwitcher = ({ onOpen }: { onOpen?: () => void }) => {
  const router = useRouter();
  const pathname = usePathname();
  const t = useTranslations('common');
  const menuId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const optionRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [open, setOpen] = useState(false);

  const segments = pathname.split('/').filter(Boolean);
  const firstSegment = segments[0] ?? '';
  const activeLocale = isLocale(firstSegment) ? firstSegment : defaultLocale;
  const activeIndex = locales.indexOf(activeLocale);
  const activeLanguage = languages[activeLocale];

  useEffect(() => {
    if (!open) return;

    optionRefs.current[activeIndex]?.focus();

    const dismissOutside = (event: PointerEvent) => {
      if (event.target instanceof Node && !wrapperRef.current?.contains(event.target)) setOpen(false);
    };

    document.addEventListener('pointerdown', dismissOutside);
    return () => document.removeEventListener('pointerdown', dismissOutside);
  }, [open, activeIndex]);

  const openMenu = () => {
    setOpen(true);
    onOpen?.();
  };

  const closeMenu = () => {
    setOpen(false);
    triggerRef.current?.focus();
  };

  const switchLocale = (locale: Locale) => {
    closeMenu();
    if (locale === activeLocale) return;

    const {search, hash} = window.location;
    const nextSegments = isLocale(firstSegment)
      ? [locale, ...segments.slice(1)]
      : [locale, ...segments];
    const nextPathname = `/${nextSegments.join('/')}`;
    const nextUrl = `${nextPathname}${search}${hash}`;

    Reflect.set(
      document,
      'cookie',
      `NEXT_LOCALE=${locale}; Max-Age=31536000; Path=/; SameSite=Lax`
    );

    router.push(nextUrl);
  };

  const handleOptionKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const count = locales.length;
    let nextIndex: number;

    switch (event.key) {
      case 'Tab':
        if (event.shiftKey) {
          event.preventDefault();
          closeMenu();
        }
        return;
      case 'ArrowDown':
        nextIndex = (index + 1) % count;
        break;
      case 'ArrowUp':
        nextIndex = (index + count - 1) % count;
        break;
      case 'Home':
        nextIndex = 0;
        break;
      case 'End':
        nextIndex = count - 1;
        break;
      default:
        return;
    }

    event.preventDefault();
    optionRefs.current[nextIndex]?.focus();
  };

  return (
    <div
      ref={wrapperRef}
      className="relative min-w-0"
      onBlur={({ currentTarget, relatedTarget }) => {
        if (!currentTarget.contains(relatedTarget)) setOpen(false);
      }}
      onKeyDown={(event) => {
        if (!open || event.key !== 'Escape') return;
        event.preventDefault();
        event.stopPropagation();
        closeMenu();
      }}
    >
      <button
        ref={triggerRef}
        type="button"
        aria-label={`${t('languageSwitcherLabel')}, ${activeLanguage.label}`}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-controls={open ? menuId : undefined}
        onClick={() => open ? closeMenu() : openMenu()}
        onKeyDown={(event) => {
          if (event.key !== 'ArrowDown' && event.key !== 'ArrowUp') return;
          event.preventDefault();
          if (open) optionRefs.current[activeIndex]?.focus();
          else openMenu();
        }}
        className={cn(
          'flex h-10 w-full min-w-0 items-center gap-2 rounded-full border bg-[--surface-card] px-2.5 text-xs font-semibold text-[--text-primary] shadow-sm transition-colors hover:bg-[--surface-2] lg:w-[175px]',
          open ? 'border-violet-500/55' : 'border-[--border-medium]',
          focusRing
        )}
      >
        <span aria-hidden="true" className="grid size-6 shrink-0 place-items-center rounded-full bg-[--surface-2] text-sm leading-none">
          {activeLanguage.flag}
        </span>
        <span lang={activeLocale} className="min-w-0 flex-1 truncate text-left">{activeLanguage.label}</span>
        <HiChevronDown aria-hidden="true" className={cn('size-4 shrink-0 text-[--text-muted] motion-safe:transition-transform', open && 'rotate-180')} />
      </button>

      {open && (
        <ul
          id={menuId}
          role="menu"
          aria-label={t('languageSwitcherLabel')}
          className="absolute -left-2 top-[calc(100%+0.625rem)] z-20 max-h-[min(22rem,calc(100dvh-9.5rem))] w-[min(13.5rem,calc(100vw-5rem))] overflow-y-auto overscroll-contain rounded-2xl border border-[--border-medium] bg-[--surface-1] p-1.5 shadow-[var(--shadow-heavy)] motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-top-1 motion-safe:duration-150 lg:left-auto lg:right-0"
        >
          {locales.map((locale, index) => {
            const { label, flag } = languages[locale];
            const active = locale === activeLocale;

            return (
              <li key={locale} role="none">
                <button
                  ref={(element) => { optionRefs.current[index] = element; }}
                  type="button"
                  role="menuitemradio"
                  aria-checked={active}
                  tabIndex={-1}
                  onClick={() => switchLocale(locale)}
                  onKeyDown={(event) => handleOptionKeyDown(event, index)}
                  className={cn(
                    'grid w-full grid-cols-[1.5rem_minmax(0,1fr)_auto_1rem] items-center gap-2 rounded-xl border px-2.5 py-2 text-left text-sm font-medium text-[--text-primary] transition-colors',
                    active
                      ? 'border-violet-500/25 bg-purple/15 hover:bg-purple/25 focus-visible:bg-purple/25'
                      : 'border-transparent hover:bg-[--surface-2] focus-visible:bg-[--surface-2]',
                    focusRing,
                    'focus-visible:ring-inset'
                  )}
                >
                  <span aria-hidden="true" className="text-center text-base leading-none">{flag}</span>
                  <span lang={locale} className="truncate">{label}</span>
                  <span aria-hidden="true" className="font-mono text-[10px] uppercase tracking-wide text-[--text-muted]">{locale}</span>
                  {active && <HiCheck aria-hidden="true" className="size-4 text-[--chat-accent]" />}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
};
