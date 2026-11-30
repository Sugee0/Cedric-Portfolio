// Original, decorative category glyphs; no icon package or remote asset.
export default function TechIcon({ index }: { index: number }) {
  return (
    <svg aria-hidden="true" focusable="false" className="tech-icon" viewBox="0 0 32 32" width="32" height="32" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
      {index === 0 ? <><rect x="3" y="5" width="26" height="22" rx="4"/><path d="M3 11h26M10 16l-4 4 4 4M22 16l4 4-4 4M18 15l-4 10"/></> :
       index === 1 ? <><path d="m11 8-8 8 8 8m10-16 8 8-8 8M19 5l-6 22"/></> :
       index === 2 ? <><ellipse cx="16" cy="7" rx="11" ry="4"/><path d="M5 7v18c0 5 22 5 22 0V7M5 13c0 5 22 5 22 0M5 19c0 5 22 5 22 0"/></> :
       <><path d="M4 4v24h24M9 22v-6m7 6V9m7 13V5"/><circle cx="9" cy="13" r="1"/><circle cx="16" cy="6" r="1"/></>}
    </svg>
  );
}
