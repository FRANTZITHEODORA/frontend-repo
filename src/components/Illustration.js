import React from 'react';
export default function Illustration({kind}) {
  return <svg className={`illustration art-${kind}`} viewBox="0 0 320 120" aria-hidden="true" preserveAspectRatio="xMidYMid meet">
    <path className="art-wave" d="M0 120 Q80 48 160 91 T320 58 V120Z" fill="currentColor"/>
    <g fill="#f8e8dc" stroke="#25363b" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {['web','design','code'].includes(kind) && <><rect x="95" y="12" width="130" height="91" rx="9"/><path d="M95 27H225"/><circle cx="106" cy="20" r="1.5"/><circle cx="114" cy="20" r="1.5"/><circle cx="122" cy="20" r="1.5"/></>}
      {kind === 'web' && <><rect x="106" y="37" width="58" height="36" rx="3" fill="#ead0ba" stroke="none"/><path d="m111 66 15-15 12 10 9-8 12 13M174 41h39m-39 10h39m-39 10h25M107 83h48m-48 8h33"/><circle cx="149" cy="45" r="5"/></>}
      {kind === 'design' && <><rect x="106" y="37" width="58" height="38"/><path d="m106 37 58 38m0-38-58 38M174 42h39m-39 10h39m-39 10h24M106 86h48"/><rect x="174" y="77" width="10" height="10"/><rect x="189" y="77" width="10" height="10"/><rect x="204" y="77" width="10" height="10"/></>}
      {kind === 'code' && <path d="m123 43-13 13 13 13m19-30-12 34m20-30 13 13-13 13m24-25h38m-38 12h38m-38 12h28m-66 14h74" fill="none"/>}
      {kind === 'database' && <><path d="M91 32v47c0 17 64 17 64 0V32"/><ellipse cx="123" cy="32" rx="32" ry="12"/><path d="M91 48c0 17 64 17 64 0M91 63c0 17 64 17 64 0M155 78h20" fill="none"/><rect x="175" y="48" width="58" height="47" rx="6"/><path d="M175 60h58m-47 11h35m-35 9h25"/></>}
      {kind === 'android' && <><rect x="132" y="8" width="56" height="102" rx="10"/><circle cx="160" cy="16" r="1.5"/><path d="M143 73V58a17 17 0 0 1 34 0v15m-34-15h34m-27-17-4-7m24 7 4-7"/><circle cx="152" cy="51" r="1"/><circle cx="168" cy="51" r="1"/></>}
      {kind === 'study' && <><path d="m110 48 50-23 50 23-50 23zM130 58v22q30 22 60 0V58M210 48v34"/></>}
    </g>
  </svg>;
}
