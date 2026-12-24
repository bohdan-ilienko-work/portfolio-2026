import styles from './bento-activity.module.css';

export type BentoActivityKind = 'languages' | 'contact' | 'focus';

export function BentoActivity({kind}: {kind: BentoActivityKind}) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={styles.art}
      viewBox={kind === 'focus' ? '0 0 300 210' : '0 0 240 120'}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {kind === 'languages' && (
        <>
          <path d="M18 97h46m103-71h48m-21 73h27M44 28h20" opacity=".4" />
          <path className={styles.panel} d="M83 14h79a10 10 0 0 1 10 10v27a10 10 0 0 1-10 10h-58l-13 9v-9h-8a10 10 0 0 1-10-10V24a10 10 0 0 1 10-10Z" />
          <path d="M90 31h30m-30 11h49" opacity=".72" />
          <path className={styles.panel} d="M135 65h74a10 10 0 0 1 10 10v20a10 10 0 0 1-10 10h-8v8l-12-8h-54a10 10 0 0 1-10-10V75a10 10 0 0 1 10-10Z" />
          <path d="M142 82h33m-33 10h60" opacity=".72" />
          <path d="M174 43h19a9 9 0 0 1 9 9v10m-91 25H91a9 9 0 0 1-9-9v-5" opacity=".5" />
          <path className={styles.trace} pathLength="1" d="M174 43h19a9 9 0 0 1 9 9v10m-4-4 4 4 4-4" />
          <circle className={styles.status} cx="154" cy="31" r="3" />
          <circle className={`${styles.status} ${styles.delayed}`} cx="201" cy="82" r="3" />
        </>
      )}
      {kind === 'contact' && (
        <>
          <path d="M12 89h54l17-16h23m55-15h20l17-18h30M20 103h69" opacity=".66" />
          <rect x="106" y="46" width="55" height="38" rx="8" fill="currentColor" fillOpacity=".12" />
          <path d="m109 50 24 17 25-17" />
          <path className={styles.trace} pathLength="1" d="M163 58h18l17-18h30" />
          <path d="m188 81 44-15-16 37-8-16-20-6Zm20 6 24-21" />
          <circle className={styles.status} cx="66" cy="89" r="4" />
          <circle className={`${styles.status} ${styles.delayed}`} cx="198" cy="40" r="4" />
        </>
      )}
      {kind === 'focus' && (
        <>
          <path d="M4 80h28m238 70h27m-241 13h20m191-139h19" opacity=".4" />
          <rect className={styles.panel} x="24" y="36" width="258" height="134" rx="10" />
          <path d="M24 60h258M40 48h3m8 0h3m8 0h3m-6 44h60m-60 12h40m-40 12h50m-50 13h22" opacity=".67" />
          <path d="M147 61v109m-24 0v18m59-18v18m-79 0h99" opacity=".5" />
          <path d="m55 79-6 5 6 5m29-10 6 5-6 5m-8-11-8 12" />
          <path d="M194 89h66m-66 26h54m-54 26h62" opacity=".65" />
          <path className={styles.trace} pathLength="1" d="M194 89h66m-66 26h54m-54 26h62" />
          <path d="m171 88 4 4 7-8m-11 30 4 4 7-8m-11 30 4 4 7-8" />
          <path className={styles.scan} d="M34 70h238" />
          <circle className={styles.status} cx="260" cy="89" r="3" />
          <circle className={`${styles.status} ${styles.delayed}`} cx="248" cy="115" r="3" />
          <circle className={`${styles.status} ${styles.late}`} cx="256" cy="141" r="3" />
        </>
      )}
    </svg>
  );
}
