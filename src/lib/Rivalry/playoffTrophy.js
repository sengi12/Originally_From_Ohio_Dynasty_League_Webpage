// The playoff round banner's art, shared with the league's TripleCrown app: two original
// trophies drawn to read at 30 to 90px. A football on a tapered column for the championship,
// a two-handled cup for the rounds before it. Each is filled from its tier's metal (the
// --po-* colours the banner sets) and its gradient ids carry the tier, so two banners of
// different rounds on one page cannot paint each other.
export const trophySVG = (kind, tier) => {
  const g=`laPoG-${tier}`, gd=`laPoD-${tier}`;
  const defs=`<defs>
    <linearGradient id="${g}" x1="0" y1="0" x2="1" y2="1"><stop offset="0" style="stop-color:var(--po-hi)"/><stop offset=".45" style="stop-color:var(--po-mid)"/><stop offset="1" style="stop-color:var(--po-lo)"/></linearGradient>
    <linearGradient id="${gd}" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:var(--po-lo)"/><stop offset="1" style="stop-color:var(--po-deep)"/></linearGradient></defs>`;
  const O=`style="stroke:var(--po-deep)" stroke-width="1.3" stroke-linejoin="round"`;
  const base=`<path d="M14.5 53h19l2.5 5h-24z" fill="url(#${g})" ${O}/><path d="M9.5 58h29v5h-29z" fill="url(#${gd})" ${O}/>`;
  if(kind==='football'){
    // The title game's, drawn after the trophy itself: a football tilted up to the right with a
    // fine row of laces just inside its upper-left rim, a bright crown, and a seam below the
    // middle with the panel under it in shadow — on a slim tapered column with a bright near
    // edge, a front face shadowed under the ball, a dark facet right of centre and a shaded
    // side. It carries its own gradients (the ball's chrome bands, the column's faces).
    return `<svg class="la-po-svg" viewBox="0 0 40 64" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><defs>
    <linearGradient id="laPoB-${tier}" gradientUnits="userSpaceOnUse" x1="-3" y1="-10.6" x2="4" y2="10.6">
      <stop offset="0" style="stop-color:var(--po-shine)"/><stop offset=".22" style="stop-color:var(--po-hi)"/><stop offset=".5" style="stop-color:var(--po-mid)"/>
      <stop offset=".6" style="stop-color:var(--po-lo)"/><stop offset=".78" style="stop-color:var(--po-mid)"/><stop offset="1" style="stop-color:var(--po-lo)"/></linearGradient>
    <linearGradient id="laPoC-${tier}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--po-lo)"/><stop offset=".3" style="stop-color:var(--po-mid)"/><stop offset=".8" style="stop-color:var(--po-mid)"/><stop offset="1" style="stop-color:var(--po-hi)"/></linearGradient>
    <linearGradient id="laPoS-${tier}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--po-deep)"/><stop offset="1" style="stop-color:var(--po-lo)"/></linearGradient>
  </defs>
    <path d="M16.2 24h7.6L30 64H10z" fill="url(#laPoC-${tier})"/>
    <path d="M22.6 24h1.2L30 64h-4z" fill="url(#laPoS-${tier})"/>
    <path d="M21.9 24h.8L26.1 64h-1.7z" style="fill:var(--po-deep)"/>
    <path d="M16.2 24 10 64h1.5L17.1 24z" style="fill:var(--po-shine)" opacity=".9"/>
    <path d="M17.1 24h4.8l.6 9.5c-2.1 1.4-4.5 1.7-6.6 1.2z" style="fill:var(--po-deep)" opacity=".28"/>
    <path d="M16.2 24h7.6L30 64H10z" fill="none" style="stroke:var(--po-deep)" stroke-width=".9" stroke-linejoin="round"/>
    <g transform="translate(21 13.6) rotate(-44)">
      <path d="M-15.5 0C-12-7.8-6-10.6 0-10.6S12-7.8 15.5 0C12 7.8 6 10.6 0 10.6S-12 7.8-15.5 0Z" fill="url(#laPoB-${tier})" style="stroke:var(--po-deep)" stroke-width=".9" stroke-linejoin="round"/>
      <ellipse cx="-1.5" cy="-4.6" rx="8.4" ry="3.1" style="fill:var(--po-shine)" opacity=".5"/>
      <path d="M-15 .6C-8 5.2 8 5.2 15 .6" style="stroke:var(--po-deep)" stroke-width=".8" stroke-linecap="round" fill="none" opacity=".75"/>
      <path d="M-13.6 2.4C-7 7 7.3 7.2 13.8 2.3" style="stroke:var(--po-shine)" stroke-width=".65" stroke-linecap="round" fill="none" opacity=".55"/>
      <path d="M-6.6 -8.44Q-1 -10.05 4.6 -8.97" style="stroke:var(--po-deep)" stroke-width=".55" stroke-linecap="round" fill="none" opacity=".8"/>
      <path d="M-6.39 -9.24L-6.81 -7.74M-5.03 -9.64L-5.37 -8.14M-3.68 -9.93L-3.92 -8.43M-2.32 -10.12L-2.48 -8.62M-0.97 -10.23L-1.03 -8.73M0.39 -10.25L0.41 -8.75M1.74 -10.18L1.86 -8.68M3.1 -10.02L3.3 -8.52M4.45 -9.77L4.75 -8.27" style="stroke:var(--po-deep)" stroke-width="1.15" stroke-linecap="round" fill="none"/>
      <path d="M-6.39 -9.24L-6.81 -7.74M-5.03 -9.64L-5.37 -8.14M-3.68 -9.93L-3.92 -8.43M-2.32 -10.12L-2.48 -8.62M-0.97 -10.23L-1.03 -8.73M0.39 -10.25L0.41 -8.75M1.74 -10.18L1.86 -8.68M3.1 -10.02L3.3 -8.52M4.45 -9.77L4.75 -8.27" style="stroke:var(--po-shine)" stroke-width=".6" stroke-linecap="round" fill="none"/>
    </g>
  </svg>`;
  }
  const hl=`fill="none" stroke-linecap="round"`;
  return `<svg class="la-po-svg" viewBox="0 0 48 64" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${defs}
    <path d="M12 11.5c-7.5 0-9.8 5-8.8 10.5 1.2 6.5 6.3 9.5 11.3 9.5" ${hl} style="stroke:var(--po-deep)" stroke-width="5.2"/>
    <path d="M36 11.5c7.5 0 9.8 5 8.8 10.5-1.2 6.5-6.3 9.5-11.3 9.5" ${hl} style="stroke:var(--po-deep)" stroke-width="5.2"/>
    <path d="M12 11.5c-7.5 0-9.8 5-8.8 10.5 1.2 6.5 6.3 9.5 11.3 9.5" ${hl} stroke="url(#${g})" stroke-width="2.8"/>
    <path d="M36 11.5c7.5 0 9.8 5 8.8 10.5-1.2 6.5-6.3 9.5-11.3 9.5" ${hl} stroke="url(#${gd})" stroke-width="2.8"/>
    <path d="M10.5 7.5h27c0 15-3 27.5-13.5 30.5C13.5 35 10.5 22.5 10.5 7.5z" fill="url(#${g})" ${O}/>
    <path d="M24 7.5h13.5c0 15-3 27.5-13.5 30.5z" fill="url(#${gd})" opacity=".5"/>
    <path d="M14.8 11c0 9.5 1.7 17 5.4 22" style="stroke:var(--po-hi)" stroke-width="1.9" ${hl} opacity=".9"/>
    <rect x="8.5" y="4.5" width="31" height="4.2" rx="2" fill="url(#${g})" ${O}/>
    <path d="M20.5 38h7l1.8 8.5h-10.6z" fill="url(#${g})" ${O}/><ellipse cx="24" cy="46.8" rx="6.8" ry="2.4" fill="url(#${gd})" ${O}/>
    <path d="M19.5 48.5h9l3.5 4.5H16z" fill="url(#${g})" ${O}/>
    ${base}
  </svg>`;
}

export const SPARK = `<svg class="la-po-spark" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 0l1.4 4.6L12 6 7.4 7.4 6 12 4.6 7.4 0 6l4.6-1.4z" fill="currentColor"/></svg>`;
