import type {CSSProperties} from 'react';

import styles from './tech-stack.module.css';

export type StackActivityKind = 'models' | 'agents' | 'retrieval' | 'evaluation' | 'backend' | 'webMobile' | 'data' | 'delivery';

function Packet({x, y, dx, dy = 0, delay = 0}: {x: number; y: number; dx: number; dy?: number; delay?: number}) {
  return (
    <g
      className={styles.packet}
      stroke="none"
      style={{'--packet-x': `${dx}px`, '--packet-y': `${dy}px`, '--packet-delay': `${delay}ms`} as CSSProperties}
    >
      <circle cx={x} cy={y} r="5" fill="currentColor" fillOpacity=".23" />
      <circle cx={x} cy={y} r="2.3" fill="currentColor" />
    </g>
  );
}

function Pulse({x, y, delay = 0}: {x: number; y: number; delay?: number}) {
  return (
    <g
      className={styles.pulse}
      style={{'--packet-delay': `${delay}ms`} as CSSProperties}
    >
      <circle cx={x} cy={y} r="5" stroke="currentColor" strokeOpacity=".65" fill="currentColor" fillOpacity=".18" />
      <circle cx={x} cy={y} r="2" fill="currentColor" stroke="none" />
    </g>
  );
}

function Trace({path, delay = 0}: {path: string; delay?: number}) {
  return (
    <path
      className={styles.trace}
      d={path}
      stroke="currentColor"
      strokeWidth="1.7"
      pathLength="1"
      strokeDasharray="1"
      strokeDashoffset="1"
      style={{'--packet-delay': `${delay}ms`} as CSSProperties}
    />
  );
}

function StackDiagram({kind}: {kind: StackActivityKind}) {
  switch (kind) {
    case 'models':
      return (
        <>
          <path d="M14 33h55m-55 15h55M14 63h55m47-26h46m-46 22h46" strokeOpacity=".56" />
          <rect x="69" y="23" width="47" height="50" rx="8" />
          <path d="M93 35c1 9 4 12 13 13-9 1-12 4-13 13-1-9-4-12-13-13 9-1 12-4 13-13Z" />
          <Trace path="M93 35c1 9 4 12 13 13-9 1-12 4-13 13-1-9-4-12-13-13 9-1 12-4 13-13Z" delay={-710} />
          <path d="M20 30v6m14 24v6m121-32v6m-10 16v6" strokeOpacity=".7" />
          <Packet x={15} y={33} dx={54} />
          <Packet x={15} y={63} dx={54} delay={-710} />
          <Packet x={116} y={37} dx={45} delay={-1130} />
          <Pulse x={161} y={37} delay={-1130} />
        </>
      );

    case 'agents':
      return (
        <>
          <path d="M16 48h39m22 0h24m0 0V24h42m-42 24h42m-42 0v24h42" strokeOpacity=".62" />
          <rect x="55" y="37" width="22" height="22" rx="5" />
          <path d="M61 48h10m-5-5v10" strokeOpacity=".75" />
          <rect x="143" y="18" width="18" height="12" rx="3" />
          <rect x="143" y="42" width="18" height="12" rx="3" />
          <rect x="143" y="66" width="18" height="12" rx="3" />
          <Packet x={16} y={48} dx={38} />
          <Packet x={101} y={24} dx={51} delay={-930} />
          <Packet x={101} y={72} dx={51} delay={-1560} />
          <Pulse x={152} y={24} delay={-930} />
          <Pulse x={152} y={72} delay={-1560} />
        </>
      );

    case 'retrieval':
      return (
        <>
          <path d="M19 61V21h26l11 11v38H21m24-49v11h11m-30 9h20m-20 8h20m-20 8h13" />
          <path d="M14 28v49h37m5-31h47m-47 10h46m25-10h32m-31 10h31" strokeOpacity=".56" />
          <circle cx="115" cy="50" r="13" />
          <path d="m124 60 10 10M110 50h10m-5-5v10" />
          <Trace path="M115 37a13 13 0 1 1 0 26 13 13 0 1 1 0-26Z" delay={-580} />
          <path d="M147 38h12m-12 26h12" strokeOpacity=".56" />
          <Packet x={57} y={46} dx={45} />
          <Packet x={57} y={56} dx={45} delay={-580} />
          <Packet x={129} y={46} dx={30} delay={-1100} />
          <Pulse x={159} y={46} delay={-1100} />
        </>
      );

    case 'evaluation':
      return (
        <>
          <path d="M16 23v52h145M23 35h138M23 54h138" strokeOpacity=".45" />
          <path d="m24 63 28-14 18 5 23-22 19 10 23-19h23" />
          <Trace path="m24 63 28-14 18 5 23-22 19 10 23-19h23" />
          <path d="M24 70h10m10 0h10m10 0h10m10 0h10m10 0h10m10 0h10m10 0h10" strokeOpacity=".44" />
          <Pulse x={158} y={23} />
        </>
      );

    case 'backend':
      return (
        <>
          <path d="m26 34-13 14 13 14m6-14h26m60-16h43m-43 16h43m-43 16h43" strokeOpacity=".61" />
          <rect x="58" y="26" width="60" height="44" rx="6" />
          <path d="M58 41h60M58 55h60m-49-22h3m-3 15h3m-3 15h3m13-30h21m-21 15h21m-21 15h21" strokeOpacity=".8" />
          <Packet x={32} y={48} dx={25} />
          <Packet x={119} y={32} dx={42} delay={-790} />
          <Packet x={119} y={64} dx={42} delay={-1280} />
          <Pulse x={70} y={48} />
          <Pulse x={70} y={33} delay={-790} />
          <Pulse x={70} y={63} delay={-1280} />
        </>
      );

    case 'webMobile':
      return (
        <>
          <rect x="18" y="23" width="88" height="50" rx="5" />
          <path d="M18 34h88m-81-6h2m4 0h2m4 0h2m-13 13h21v24H26zm28 1h41m-41 10h41m-41 10h25" strokeOpacity=".76" />
          <rect x="132" y="18" width="27" height="60" rx="5" />
          <path d="M132 28h27m-27 40h27m-18 5h9m-11-34h13v10h-13zm0 17h13" strokeOpacity=".76" />
          <path d="M106 42h26m-26 14h26" strokeOpacity=".56" />
          <Trace path="M138 39h13v10h-13Zm0 17h13" delay={-640} />
          <Packet x={55} y={52} dx={40} />
          <Packet x={106} y={42} dx={25} delay={-640} />
          <Packet x={131} y={56} dx={-24} delay={-1240} />
        </>
      );

    case 'data':
      return (
        <>
          <ellipse cx="47" cy="32" rx="25" ry="8" />
          <path d="M22 32v32c0 11 50 11 50 0V32M22 48c0 11 50 11 50 0" />
          <path d="M72 39h40m-40 18h40m-12-22 4 4-4 4m-18 10-4 4 4 4m71-22h10m-10 18h10" strokeOpacity=".63" />
          <rect x="112" y="30" width="41" height="36" rx="5" />
          <path d="M120 39h25m-25 9h25m-25 9h25" strokeOpacity=".68" />
          <Trace path="M22 48c0 11 50 11 50 0M22 64c0 11 50 11 50 0" delay={-840} />
          <Packet x={73} y={39} dx={38} />
          <Packet x={111} y={57} dx={-38} delay={-840} />
          <Pulse x={121} y={39} />
          <Pulse x={121} y={48} delay={-270} />
          <Pulse x={121} y={57} delay={-540} />
        </>
      );

    case 'delivery':
      return (
        <>
          <path d="M11 56h18m23 0h22m24 0h12v-8h8" strokeOpacity=".6" />
          <rect x="29" y="46" width="23" height="20" rx="4" />
          <rect x="74" y="46" width="24" height="20" rx="4" />
          <path d="m35 56 4 4 7-8m34 4 4 4 7-8" />
          <path d="M130 57a9 9 0 0 1-2-18 13 13 0 0 1 24 2 8 8 0 0 1-1 16h-21Z" />
          <path d="M140 47v-6m-3 3 3-3 3 3" />
          <Trace path="m35 56 4 4 7-8" />
          <Trace path="m80 56 4 4 7-8" delay={-650} />
          <Trace path="M130 57a9 9 0 0 1-2-18 13 13 0 0 1 24 2 8 8 0 0 1-1 16h-21Z" delay={-1060} />
          <Packet x={12} y={56} dx={16} />
          <Packet x={52} y={56} dx={21} delay={-650} />
          <Pulse x={110} y={48} delay={-1060} />
        </>
      );
  }
}

export function StackActivity({kind}: {kind: StackActivityKind}) {
  return (
    <svg
      aria-hidden="true"
      focusable="false"
      className={styles.activity}
      width="176"
      height="96"
      viewBox="0 0 176 96"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <StackDiagram kind={kind} />
    </svg>
  );
}
