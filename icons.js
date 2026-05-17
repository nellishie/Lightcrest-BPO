document.addEventListener('DOMContentLoaded', () => {
  const defsMarkup = `
    <defs>
      <linearGradient id="orbGold" x1="16" y1="10" x2="50" y2="54" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#ffe29a"/>
        <stop offset="0.45" stop-color="#d9a72c"/>
        <stop offset="1" stop-color="#8f6710"/>
      </linearGradient>
      <linearGradient id="orbCream" x1="16" y1="10" x2="50" y2="54" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#ffffff"/>
        <stop offset="0.48" stop-color="#f4ead6"/>
        <stop offset="1" stop-color="#c9b490"/>
      </linearGradient>
      <linearGradient id="orbGreen" x1="16" y1="10" x2="50" y2="54" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#9ed0b3"/>
        <stop offset="0.5" stop-color="#3e7c5b"/>
        <stop offset="1" stop-color="#20442f"/>
      </linearGradient>
      <linearGradient id="orbRose" x1="16" y1="10" x2="50" y2="54" gradientUnits="userSpaceOnUse">
        <stop offset="0" stop-color="#ffd9cb"/>
        <stop offset="0.48" stop-color="#e4a579"/>
        <stop offset="1" stop-color="#8b5432"/>
      </linearGradient>
      <filter id="orbShadow" x="-30%" y="-30%" width="160%" height="180%">
        <feDropShadow dx="0" dy="5" stdDeviation="3" flood-color="#0f1d14" flood-opacity="0.18"/>
      </filter>
    </defs>
  `;

  const iconBodies = {
    menu: `
      <g filter="url(#orbShadow)">
        <rect x="10" y="10" width="44" height="44" rx="15" fill="url(#orbCream)"/>
        <rect x="18" y="21" width="28" height="4" rx="2" fill="#1a2e1e"/>
        <rect x="18" y="30" width="28" height="4" rx="2" fill="#274634"/>
        <rect x="18" y="39" width="20" height="4" rx="2" fill="#b8860b"/>
        <ellipse cx="24" cy="18" rx="14" ry="7" fill="#fff" opacity=".35"/>
      </g>
    `,
    support: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbGold)"/>
        <path d="M20 32a12 12 0 0 1 24 0" fill="none" stroke="#1a2e1e" stroke-width="4" stroke-linecap="round"/>
        <rect x="16" y="31" width="7" height="12" rx="3.5" fill="#234330"/>
        <rect x="41" y="31" width="7" height="12" rx="3.5" fill="#234330"/>
        <path d="M44 44c0 4-3 7-9 7h-4" fill="none" stroke="#234330" stroke-width="4" stroke-linecap="round"/>
        <rect x="26" y="47" width="10" height="4.5" rx="2.25" fill="#fff3d2"/>
        <ellipse cx="25" cy="20" rx="11" ry="6" fill="#fff" opacity=".28"/>
      </g>
    `,
    assistant: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbCream)"/>
        <circle cx="32" cy="26" r="8" fill="#d9a72c"/>
        <path d="M18 47c3-7 9-11 14-11s11 4 14 11" fill="#3b6b4d"/>
        <path d="M45 18l2.5 4.5L52 25l-4.5 2.5L45 32l-2.5-4.5L38 25l4.5-2.5Z" fill="#b8860b"/>
        <ellipse cx="25" cy="18" rx="12" ry="6" fill="#fff" opacity=".32"/>
      </g>
    `,
    ops: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbGreen)"/>
        <rect x="19" y="24" width="26" height="19" rx="5" fill="#f8f3e6"/>
        <path d="M26 24v-3.5c0-2.5 2-4.5 6-4.5s6 2 6 4.5V24" fill="none" stroke="#d9a72c" stroke-width="3.5"/>
        <rect x="29" y="30" width="6" height="5" rx="1.5" fill="#1a2e1e"/>
        <ellipse cx="25" cy="18" rx="11" ry="6" fill="#fff" opacity=".22"/>
      </g>
    `,
    growth: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbGold)"/>
        <path d="M20 41h24" stroke="#234330" stroke-width="4" stroke-linecap="round"/>
        <path d="M23 39l8-9 6 5 8-11" fill="none" stroke="#234330" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M40 24h8v8" fill="none" stroke="#234330" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <ellipse cx="24" cy="19" rx="11" ry="6" fill="#fff" opacity=".25"/>
      </g>
    `,
    tech: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbCream)"/>
        <rect x="18" y="20" width="28" height="18" rx="3" fill="#214131"/>
        <rect x="21" y="23" width="22" height="12" rx="1.5" fill="#87b69d"/>
        <path d="M24 43h16" stroke="#d9a72c" stroke-width="4" stroke-linecap="round"/>
        <path d="M29 38v5m6-5v5" stroke="#d9a72c" stroke-width="3.5" stroke-linecap="round"/>
        <ellipse cx="24" cy="18" rx="12" ry="6" fill="#fff" opacity=".32"/>
      </g>
    `,
    finance: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbGreen)"/>
        <rect x="19" y="33" width="6" height="11" rx="2" fill="#f8f3e6"/>
        <rect x="29" y="27" width="6" height="17" rx="2" fill="#d9a72c"/>
        <rect x="39" y="22" width="6" height="22" rx="2" fill="#fff3d2"/>
        <path d="M18 45h28" stroke="#1a2e1e" stroke-width="3.5" stroke-linecap="round"/>
        <ellipse cx="24" cy="18" rx="11" ry="6" fill="#fff" opacity=".25"/>
      </g>
    `,
    health: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbRose)"/>
        <rect x="20" y="20" width="24" height="24" rx="7" fill="#f8f3e6"/>
        <path d="M32 24v16M24 32h16" stroke="#2f5c43" stroke-width="4.5" stroke-linecap="round"/>
        <ellipse cx="24" cy="18" rx="12" ry="6" fill="#fff" opacity=".28"/>
      </g>
    `,
    team: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbGold)"/>
        <circle cx="32" cy="25" r="6" fill="#214131"/>
        <circle cx="22" cy="29" r="4.5" fill="#487559"/>
        <circle cx="42" cy="29" r="4.5" fill="#487559"/>
        <path d="M21 45c2-5 6-8 11-8s9 3 11 8" fill="#f8f3e6"/>
        <path d="M16 43c1.5-3.5 4.5-5.5 7.5-6M48 43c-1.5-3.5-4.5-5.5-7.5-6" fill="none" stroke="#f8f3e6" stroke-width="3.5" stroke-linecap="round"/>
        <ellipse cx="24" cy="18" rx="11" ry="6" fill="#fff" opacity=".24"/>
      </g>
    `,
    trophy: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbGold)"/>
        <path d="M24 18h16v8c0 5-4 9-8 9s-8-4-8-9Z" fill="#f8f3e6"/>
        <path d="M24 20h-5c0 6 2 10 7 11M40 20h5c0 6-2 10-7 11" fill="none" stroke="#f8f3e6" stroke-width="3" stroke-linecap="round"/>
        <path d="M32 35v6m-7 5h14" fill="none" stroke="#214131" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="24" cy="18" rx="11" ry="6" fill="#fff" opacity=".24"/>
      </g>
    `,
    globe: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbGreen)"/>
        <circle cx="32" cy="32" r="12" fill="none" stroke="#f8f3e6" stroke-width="3"/>
        <path d="M20 32h24M32 20c4 4 6 8 6 12s-2 8-6 12c-4-4-6-8-6-12s2-8 6-12Z" fill="none" stroke="#f8f3e6" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M23 25c3 2 6 3 9 3s6-1 9-3M23 39c3-2 6-3 9-3s6 1 9 3" fill="none" stroke="#d9a72c" stroke-width="2.5" stroke-linecap="round"/>
        <ellipse cx="24" cy="18" rx="11" ry="6" fill="#fff" opacity=".22"/>
      </g>
    `,
    approval: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbCream)"/>
        <circle cx="32" cy="32" r="13" fill="#2f5c43"/>
        <path d="m26 32 4 4 8-9" fill="none" stroke="#fff7e2" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <ellipse cx="24" cy="18" rx="11" ry="6" fill="#fff" opacity=".3"/>
      </g>
    `,
    commerce: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbGold)"/>
        <path d="M21 24h4l3 14h13l3-10H27" fill="none" stroke="#214131" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <circle cx="30" cy="43" r="2.6" fill="#214131"/>
        <circle cx="41" cy="43" r="2.6" fill="#214131"/>
        <ellipse cx="24" cy="18" rx="11" ry="6" fill="#fff" opacity=".24"/>
      </g>
    `,
    bank: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbCream)"/>
        <path d="M19 27h26M22 27v13m7-13v13m7-13v13m7-13v13M18 42h28" fill="none" stroke="#214131" stroke-width="3.5" stroke-linecap="round"/>
        <path d="M18 24 32 18l14 6Z" fill="#d9a72c"/>
        <ellipse cx="24" cy="18" rx="11" ry="6" fill="#fff" opacity=".28"/>
      </g>
    `,
    travel: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbRose)"/>
        <path d="M18 35 46 29l-7 6 4 8-4 1-6-6-5 5-3-.5 3-6-8 1Z" fill="#f8f3e6" stroke="#214131" stroke-width="1.8" stroke-linejoin="round"/>
        <ellipse cx="24" cy="18" rx="11" ry="6" fill="#fff" opacity=".24"/>
      </g>
    `,
    retail: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbGreen)"/>
        <path d="M24 24h16l-1 17H25Z" fill="#f8f3e6"/>
        <path d="M28 24c0-3 2-5 4-5s4 2 4 5" fill="none" stroke="#d9a72c" stroke-width="3.5" stroke-linecap="round"/>
        <rect x="28" y="30" width="8" height="5" rx="1.5" fill="#214131"/>
        <ellipse cx="24" cy="18" rx="11" ry="6" fill="#fff" opacity=".2"/>
      </g>
    `,
    chat: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbGold)"/>
        <path d="M20 22h24v15H31l-8 7v-7h-3Z" fill="#f8f3e6"/>
        <circle cx="27" cy="30" r="2" fill="#214131"/>
        <circle cx="32" cy="30" r="2" fill="#214131"/>
        <circle cx="37" cy="30" r="2" fill="#214131"/>
        <ellipse cx="24" cy="18" rx="11" ry="6" fill="#fff" opacity=".26"/>
      </g>
    `,
    package: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbCream)"/>
        <path d="M22 25 32 20l10 5-10 5Z" fill="#d9a72c"/>
        <path d="M22 25v14l10 5 10-5V25" fill="none" stroke="#214131" stroke-width="3.5" stroke-linejoin="round"/>
        <path d="M32 30v14" stroke="#214131" stroke-width="3.5" stroke-linecap="round"/>
        <ellipse cx="24" cy="18" rx="11" ry="6" fill="#fff" opacity=".3"/>
      </g>
    `,
    shield: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbGreen)"/>
        <path d="M32 19 20 24v8c0 8 5 13 12 16 7-3 12-8 12-16v-8Z" fill="#f8f3e6"/>
        <path d="m26 32 4 4 8-9" fill="none" stroke="#214131" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <ellipse cx="24" cy="18" rx="11" ry="6" fill="#fff" opacity=".23"/>
      </g>
    `,
    tools: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbRose)"/>
        <path d="m25 23 4 4-9 9-4-4Zm12 0 4 4 3-3a5 5 0 0 0-7-7l-3 3 4 4Zm-1 9 8 8" fill="none" stroke="#214131" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <ellipse cx="24" cy="18" rx="11" ry="6" fill="#fff" opacity=".24"/>
      </g>
    `,
    heart: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbCream)"/>
        <path d="M32 45 21 34c-3.5-3.4-3.5-9 0-12.4 3.2-3.1 8.3-3.1 11.5 0l-.5.5.5-.5c3.2-3.1 8.3-3.1 11.5 0 3.5 3.4 3.5 9 0 12.4Z" fill="#c96a4a"/>
        <ellipse cx="24" cy="18" rx="11" ry="6" fill="#fff" opacity=".3"/>
      </g>
    `,
    star: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbGold)"/>
        <path d="m32 18 4.5 9.2 10.1 1.5-7.3 7.1 1.7 10-9-4.8-9 4.8 1.7-10-7.3-7.1 10.1-1.5Z" fill="#f8f3e6"/>
        <ellipse cx="24" cy="18" rx="11" ry="6" fill="#fff" opacity=".24"/>
      </g>
    `,
    rocket: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbRose)"/>
        <path d="M36 19c5 4 7 11 6 17l-9 9c-6 1-13-1-17-6l9-9c6-1 13 1 17 6Z" fill="#f8f3e6"/>
        <circle cx="37" cy="27" r="3" fill="#87b69d"/>
        <path d="m26 38-5 5 1-6m10 10-6 1 5-5" fill="none" stroke="#d9a72c" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>
        <ellipse cx="24" cy="18" rx="11" ry="6" fill="#fff" opacity=".24"/>
      </g>
    `,
    balance: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbCream)"/>
        <path d="M32 21v24M23 25h18M18 28l5 9h-10Zm23 0 5 9H36Z" fill="none" stroke="#214131" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="M26 45h12" stroke="#d9a72c" stroke-width="4" stroke-linecap="round"/>
        <ellipse cx="24" cy="18" rx="11" ry="6" fill="#fff" opacity=".3"/>
      </g>
    `,
    bulb: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbGold)"/>
        <path d="M32 19c-7 0-12 5-12 11 0 4 2 7 5 9 2 1.5 3 3 3 5h8c0-2 1-3.5 3-5 3-2 5-5 5-9 0-6-5-11-12-11Z" fill="#f8f3e6"/>
        <path d="M28 46h8m-7 4h6" stroke="#214131" stroke-width="3.5" stroke-linecap="round"/>
        <ellipse cx="24" cy="18" rx="11" ry="6" fill="#fff" opacity=".24"/>
      </g>
    `,
    mail: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbCream)"/>
        <rect x="18" y="22" width="28" height="20" rx="4" fill="#f8f3e6" stroke="#214131" stroke-width="3"/>
        <path d="m20 24 12 9 12-9" fill="none" stroke="#d9a72c" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
        <ellipse cx="24" cy="18" rx="11" ry="6" fill="#fff" opacity=".3"/>
      </g>
    `,
    phone: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbGreen)"/>
        <path d="M25 20c1 6 4 12 8 16s10 7 16 8l-4 5c-8-1-15-5-21-11S14 25 13 17Z" fill="#f8f3e6"/>
        <path d="m22 22 4-4m18 22 4-4" stroke="#d9a72c" stroke-width="3.5" stroke-linecap="round"/>
        <ellipse cx="24" cy="18" rx="11" ry="6" fill="#fff" opacity=".22"/>
      </g>
    `,
    pin: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbRose)"/>
        <path d="M32 18c-6 0-11 5-11 11 0 9 11 18 11 18s11-9 11-18c0-6-5-11-11-11Z" fill="#f8f3e6"/>
        <circle cx="32" cy="29" r="4" fill="#214131"/>
        <ellipse cx="24" cy="18" rx="11" ry="6" fill="#fff" opacity=".24"/>
      </g>
    `,
    clock: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbCream)"/>
        <circle cx="32" cy="32" r="12" fill="none" stroke="#214131" stroke-width="3.5"/>
        <path d="M32 25v8l6 4" fill="none" stroke="#d9a72c" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
        <ellipse cx="24" cy="18" rx="11" ry="6" fill="#fff" opacity=".3"/>
      </g>
    `,
    wallet: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbGold)"/>
        <rect x="18" y="24" width="28" height="18" rx="5" fill="#214131"/>
        <rect x="31" y="29" width="15" height="8" rx="3.5" fill="#f8f3e6"/>
        <circle cx="37" cy="33" r="1.8" fill="#d9a72c"/>
        <ellipse cx="24" cy="18" rx="11" ry="6" fill="#fff" opacity=".26"/>
      </g>
    `,
    sprout: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbGreen)"/>
        <path d="M32 44V26" stroke="#f8f3e6" stroke-width="4" stroke-linecap="round"/>
        <path d="M32 28c0-7 6-11 13-11 0 7-4 13-11 13-1 0-1.5 0-2-2ZM32 32c0-7-6-11-13-11 0 7 4 13 11 13 1 0 1.5 0 2-2Z" fill="#d7ecdc"/>
        <ellipse cx="24" cy="18" rx="11" ry="6" fill="#fff" opacity=".2"/>
      </g>
    `,
    person: `
      <g filter="url(#orbShadow)">
        <circle cx="32" cy="32" r="22" fill="url(#orbCream)"/>
        <circle cx="32" cy="26" r="8" fill="#214131"/>
        <path d="M20 46c2.5-7 7.5-11 12-11s9.5 4 12 11" fill="#d9a72c"/>
        <ellipse cx="24" cy="18" rx="11" ry="6" fill="#fff" opacity=".3"/>
      </g>
    `
  };

  const lucideIconBodies = {
    menu: `<path d="M4 6h16M4 12h16M4 18h16"/>`,
    support: `<path d="M4 12a8 8 0 0 1 16 0"/><path d="M4 12v4a2 2 0 0 0 2 2h1v-6H6a2 2 0 0 0-2 2"/><path d="M20 12v4a2 2 0 0 1-2 2h-1v-6h1a2 2 0 0 1 2 2"/><path d="M18 18c0 2-2 3-5 3h-2"/>`,
    assistant: `<path d="M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z"/><path d="M4 21a8 8 0 0 1 16 0"/><path d="m18 4 1 2 2 1-2 1-1 2-1-2-2-1 2-1Z"/>`,
    ops: `<path d="M10 6V5a2 2 0 0 1 2-2h0a2 2 0 0 1 2 2v1"/><rect x="3" y="6" width="18" height="14" rx="3"/><path d="M3 12h18"/><path d="M12 11v2"/>`,
    growth: `<path d="M3 17 9 11l4 4 8-8"/><path d="M15 7h6v6"/>`,
    tech: `<rect x="3" y="4" width="18" height="13" rx="2"/><path d="M8 21h8"/><path d="M12 17v4"/><path d="m8 9 2 2-2 2"/><path d="M13 13h3"/>`,
    finance: `<path d="M4 20V10"/><path d="M10 20V4"/><path d="M16 20v-7"/><path d="M22 20H2"/>`,
    health: `<path d="M12 3v18"/><path d="M3 12h18"/><rect x="4" y="4" width="16" height="16" rx="4"/>`,
    team: `<path d="M16 21v-2a4 4 0 0 0-8 0v2"/><circle cx="12" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.8"/><path d="M16 3.2a4 4 0 0 1 0 7.6"/><path d="M2 21v-2a4 4 0 0 1 3-3.8"/><path d="M8 3.2a4 4 0 0 0 0 7.6"/>`,
    trophy: `<path d="M8 21h8"/><path d="M12 17v4"/><path d="M7 4h10v5a5 5 0 0 1-10 0Z"/><path d="M7 6H4a2 2 0 0 0 2 4h1"/><path d="M17 6h3a2 2 0 0 1-2 4h-1"/>`,
    globe: `<circle cx="12" cy="12" r="10"/><path d="M2 12h20"/><path d="M12 2a15 15 0 0 1 0 20"/><path d="M12 2a15 15 0 0 0 0 20"/>`,
    approval: `<circle cx="12" cy="12" r="10"/><path d="m8 12 3 3 5-6"/>`,
    commerce: `<circle cx="9" cy="20" r="1"/><circle cx="18" cy="20" r="1"/><path d="M2 3h3l3 12h10l3-8H6"/>`,
    bank: `<path d="m3 10 9-6 9 6"/><path d="M4 10h16"/><path d="M6 10v8"/><path d="M10 10v8"/><path d="M14 10v8"/><path d="M18 10v8"/><path d="M4 18h16"/><path d="M3 22h18"/>`,
    travel: `<path d="M22 2 11 13"/><path d="m22 2-7 20-4-9-9-4Z"/>`,
    retail: `<path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/>`,
    chat: `<path d="M21 15a4 4 0 0 1-4 4H8l-5 3V7a4 4 0 0 1 4-4h10a4 4 0 0 1 4 4Z"/><path d="M8 10h8"/><path d="M8 14h5"/>`,
    package: `<path d="m21 8-9-5-9 5 9 5Z"/><path d="M3 8v8l9 5 9-5V8"/><path d="M12 13v8"/>`,
    shield: `<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10"/><path d="m9 12 2 2 4-5"/>`,
    tools: `<path d="M14.7 6.3a4 4 0 0 0-5 5L3 18l3 3 6.7-6.7a4 4 0 0 0 5-5L15 12l-3-3Z"/>`,
    heart: `<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.6l-1-1a5.5 5.5 0 1 0-7.8 7.8l8.8 8.8 8.8-8.8a5.5 5.5 0 0 0 0-7.8Z"/>`,
    star: `<path d="m12 2 3.1 6.3 6.9 1-5 4.9 1.2 6.8-6.2-3.3L5.8 21 7 14.2 2 9.3l6.9-1Z"/>`,
    rocket: `<path d="M4.5 16.5c-1 1-1.5 3.5-1.5 3.5s2.5-.5 3.5-1.5"/><path d="M9 15 4 10l4-2 8 8-2 4Z"/><path d="M14 4c3 0 6 0 6 0s0 3-2 6l-4 4-4-4Z"/><circle cx="15" cy="9" r="1"/>`,
    balance: `<path d="M12 3v18"/><path d="M5 21h14"/><path d="M3 7h18"/><path d="m6 7-3 6h6Z"/><path d="m18 7-3 6h6Z"/>`,
    bulb: `<path d="M9 18h6"/><path d="M10 22h4"/><path d="M8 14a6 6 0 1 1 8 0c-1 1-1 2-1 4H9c0-2 0-3-1-4Z"/>`,
    mail: `<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>`,
    phone: `<path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3 5.2 2 2 0 0 1 5 3h3a2 2 0 0 1 2 1.7l.5 3a2 2 0 0 1-.6 1.8l-1.3 1.3a16 16 0 0 0 5.6 5.6l1.3-1.3a2 2 0 0 1 1.8-.6l3 .5a2 2 0 0 1 1.7 1.9Z"/>`,
    pin: `<path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="3"/>`,
    clock: `<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>`,
    wallet: `<path d="M3 7h16a2 2 0 0 1 2 2v10H5a2 2 0 0 1-2-2Z"/><path d="M3 7V5a2 2 0 0 1 2-2h12v4"/><path d="M16 14h5"/><circle cx="17.5" cy="14" r=".5"/>`,
    sprout: `<path d="M12 22V12"/><path d="M12 12c0-5 4-8 9-8 0 5-3 9-8 9"/><path d="M12 15c0-5-4-8-9-8 0 5 3 9 8 9"/>`,
    person: `<circle cx="12" cy="7" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>`
  };

  const createIcon = (name) => {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
      <svg class="icon-3d icon-lucide" viewBox="0 0 24 24" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">
        ${lucideIconBodies[name] || lucideIconBodies.chat}
      </svg>
    `.trim();
    return wrapper.firstElementChild;
  };

  const setIcon = (node, name) => {
    if (!node || !name) return;
    node.textContent = '';
    node.appendChild(createIcon(name));
  };

  const clean = (value) => value.replace(/\s+/g, ' ').trim();

  const serviceIcons = {
    'Customer Support Services': 'support',
    'Virtual Assistance': 'assistant',
    'Back Office Support': 'ops',
    'Sales & Lead Generation': 'growth',
    'IT & Technical Support': 'tech',
    'Finance & Accounting Support': 'finance',
    'Healthcare BPO Services': 'health',
    'Human Resource Support': 'team'
  };

  const statIcons = {
    'Years of Experience': 'trophy',
    'Skilled Professionals': 'team',
    'Global Clients': 'globe',
    'Client Satisfaction': 'approval',
    'Years of Expertise & AI Innovation': 'trophy',
    'Talent Amplified by Technology': 'team',
    'Global Partners Transforming Operations': 'globe',
    'Satisfaction Through Precision & Care': 'approval'
  };

  const industryIcons = {
    'E-commerce': 'commerce',
    'Healthcare': 'health',
    'Technology': 'tech',
    'Finance & Banking': 'bank',
    'Travel & Hospitality': 'travel',
    'Retail': 'retail'
  };

  const footerIcons = {
    'Global Delivery': 'package',
    'Data Security': 'shield',
    'Scalable Solutions': 'tools',
    'People First': 'heart'
  };

  const valueIcons = {
    'Integrity': 'shield',
    'Excellence': 'star',
    'Collaboration': 'team',
    'Innovation': 'bulb',
    'Customer Focus': 'heart'
  };

  const whyIcons = {
    'Career Growth': 'rocket',
    'Global Exposure': 'globe',
    'Collaborative Culture': 'team',
    'Work-Life Balance': 'balance',
    'Recognition & Rewards': 'trophy',
    'Innovation Mindset': 'bulb'
  };

  const contactIcons = {
    'Email Us': 'mail',
    'Call Us': 'phone',
    'Our Offices': 'pin',
    'Live Chat': 'chat'
  };

  const ctaIcons = {
    'Ready to elevate your business?': 'growth',
    "Let's build a solution that works for you.": 'chat',
    "Let's build a better future together.": 'sprout',
    "Don't see the right role?": 'mail'
  };

  document.querySelectorAll('.hamburger').forEach((node) => setIcon(node, 'menu'));

  document.querySelectorAll('.service-card, .service-row').forEach((card) => {
    const iconNode = card.querySelector('.service-icon');
    const title = clean(card.querySelector('h3')?.textContent || '');
    setIcon(iconNode, serviceIcons[title]);
  });

  document.querySelectorAll('.stat-item').forEach((item) => {
    const iconNode = item.querySelector('.stat-icon');
    const label = clean(item.querySelector('.stat-label')?.textContent || '');
    setIcon(iconNode, statIcons[label]);
  });

  document.querySelectorAll('.industry-item').forEach((item) => {
    const iconNode = item.querySelector('.ind-icon');
    const label = clean(item.textContent.replace(iconNode?.textContent || '', ''));
    setIcon(iconNode, industryIcons[label]);
  });

  document.querySelectorAll('.footer-item').forEach((item) => {
    const iconNode = item.querySelector('.footer-item-icon');
    const label = clean(item.querySelector('h5')?.textContent || '');
    setIcon(iconNode, footerIcons[label]);
  });

  document.querySelectorAll('.value-item').forEach((item) => {
    const iconNode = item.querySelector('.value-icon');
    const label = clean(item.querySelector('h4')?.textContent || '');
    setIcon(iconNode, valueIcons[label]);
  });

  document.querySelectorAll('.leader-avatar').forEach((item) => setIcon(item, 'person'));

  document.querySelectorAll('.why-card').forEach((item) => {
    const iconNode = item.querySelector('.why-icon');
    const label = clean(item.querySelector('h4')?.textContent || '');
    setIcon(iconNode, whyIcons[label]);
  });

  document.querySelectorAll('.contact-info-item').forEach((item) => {
    const iconNode = item.querySelector('.contact-info-icon');
    const label = clean(item.querySelector('h5')?.textContent || '');
    setIcon(iconNode, contactIcons[label]);
  });

  document.querySelectorAll('.cta-band').forEach((band) => {
    const iconNode = band.querySelector('.cta-band-icon');
    const label = clean(band.querySelector('h3')?.textContent || '');
    setIcon(iconNode, ctaIcons[label] || 'chat');
  });

  document.querySelectorAll('.job-meta').forEach((meta) => {
    const names = ['pin', 'clock', 'wallet'];
    const matches = [
      /(Remote|Hybrid|On-Site)/i,
      /(Part-Time \/ Full-Time|Full-Time)/i,
      /(Base \+ Commission|Competitive)/i
    ];

    meta.querySelectorAll('span').forEach((span, index) => {
      const source = clean(span.textContent);
      const label = source.match(matches[index])?.[1] || source.replace(/^[^A-Za-z0-9]+/, '').trim();
      span.textContent = '';
      span.appendChild(createIcon(names[index]));
      const text = document.createElement('span');
      text.textContent = label;
      span.appendChild(text);
    });
  });
});
