import type {CSSProperties} from 'react';

import styles from './card-activity.module.css';

type CardActivityKind = 'project' | 'achievement';

type WorkActivityKind = 'artadian' | 'silinexx' | 'wnet';

export function WorkActivity({kind}: {kind: WorkActivityKind}) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={styles.workArt}
      viewBox="0 0 200 44"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {kind === 'artadian' && (
        <>
          <path d="M49 22h22m18 0h5m18 0h5m18 0h27M63 16l6 6-6 6m88-12 6 6-6 6" strokeOpacity=".56" />
          <rect className={styles.workPanel} x="7" y="8" width="42" height="28" rx="6" />
          <path d="M7 22h42m-34-7h3m-3 14h3m6-14h17m-17 14h12" strokeOpacity=".67" />
          {[80, 103, 126].map((x, index) => (
            <g key={x} className={styles.queueStage} style={{'--stage-delay': `${index * 520 - 1100}ms`} as CSSProperties}>
              <rect x={x - 9} y="14" width="18" height="16" rx="4" />
              <path d={`M${x - 3} 20h6m-6 4h4`} />
            </g>
          ))}
          <circle className={styles.workNode} cx="176" cy="22" r="13" />
          <path d="m171 22 4 4 7-8" />
        </>
      )}
      {kind === 'silinexx' && (
        <>
          <rect className={styles.workPanel} x="9" y="7" width="48" height="30" rx="6" />
          <path d="M9 16h48m-40-5h1m5 0h1m5 0h1m-13 12h15m-15 6h30" strokeOpacity=".56" />
          <path d="M57 22h23m40 0h25m-81-4 4 4-4 4m68-8 4 4-4 4" strokeOpacity=".58" />
          <path className={styles.workNode} d="M100 4c7 5 13 6 20 8v5c0 10-8 17-20 23-12-6-20-13-20-23v-5c7-2 13-3 20-8Z" />
          <path className={styles.validationTick} pathLength="1" d="m93 22 5 5 9-10" />
          <ellipse className={styles.workPanel} cx="166" cy="12" rx="21" ry="6" />
          <path d="M145 12v20c0 8 42 8 42 0V12m-42 10c0 8 42 8 42 0" />
          <path className={styles.validationScan} d="M14 19h38" strokeWidth="2.2" />
        </>
      )}
      {kind === 'wnet' && (
        <>
          <rect className={styles.workPanel} x="8" y="9" width="43" height="26" rx="6" />
          <path d="m24 17-5 5 5 5m10-10 5 5-5 5m17-5h22m16 0h17m-1 0V11h23m-23 11v11h23" strokeOpacity=".63" />
          <circle className={styles.workNode} cx="81" cy="22" r="8" />
          <circle className={styles.workNode} cx="129" cy="11" r="3" />
          <circle className={styles.workNode} cx="129" cy="33" r="3" />
          <path d="M145 33a19 19 0 1 1 36 0m-33-14 3 2m12-11v4m15 5-3 2m-15 14h6" strokeOpacity=".67" />
          <path className={styles.gaugeNeedle} d="m163 28 8-10" strokeWidth="2.5" />
          <circle className={styles.workNode} cx="163" cy="28" r="2.7" />
        </>
      )}
    </svg>
  );
}

export function EducationActivity({kind}: {kind: 'diploma' | 'course'}) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={styles.educationArt}
      viewBox="0 0 180 56"
      preserveAspectRatio="xMaxYMid meet"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {kind === 'diploma' ? (
        <>
          <path d="M15 19h27m-20 8h18m-14 8h15m75-17h21m5 0h14m-41 22h12m24-1h12" strokeOpacity=".38" />
          <path className={styles.educationPanel} d="M52 11h49l12 12v23H52Zm49 0v12h12" />
          <path d="M62 23h21m-21 7h32m-32 7h18" strokeOpacity=".65" />
          <path d="m130 37-3 15 8-5 7 5-2-15" />
          <circle className={styles.educationAccent} cx="135" cy="28" r="13" />
          <circle className={styles.sealHalo} cx="135" cy="28" r="17" />
          <path d="m130 28 4 4 6-7" />
        </>
      ) : (
        <>
          <rect className={styles.educationPanel} x="17" y="11" width="44" height="34" rx="7" />
          <path className={styles.educationAccent} d="m34 20 12 8-12 8Z" />
          <path d="M70 18h53m-53 20h70M70 28h73" strokeOpacity=".4" />
          <path className={styles.lessonProgress} pathLength="1" d="M70 28h73" strokeWidth="2.7" />
          <circle className={styles.educationAccent} cx="157" cy="28" r="12" />
          <path d="m152 28 4 4 6-7" />
        </>
      )}
    </svg>
  );
}

export function CardActivity({kind}: {kind: CardActivityKind}) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={`${styles.art} ${styles[kind]}`}
      viewBox="0 0 144 64"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {kind === 'project' && (
        <>
          <rect x="16" y="38" width="19" height="12" rx="3" />
          <path d="M35 44h34m28-17h11v-9h19" strokeOpacity=".5" />
          <rect x="69" y="21" width="28" height="12" rx="3" />
          <path className={styles.trace} pathLength="1" d="M41 44h15v-17h13m28 0h11v-9h19m-5-5 5 5-5 5" />
        </>
      )}
      {kind === 'achievement' && (
        <>
          <path d="M16 20v33h112M16 31h112M16 42h112" strokeOpacity=".45" />
          <path d="M25 47h18l12-12 17 4 15-12 16 4 15-14" />
          <circle cx="118" cy="17" r="3" />
          <circle className={styles.pulse} cx="118" cy="17" r="7" />
        </>
      )}
    </svg>
  );
}
