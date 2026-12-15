type P = { className?: string };

export const WhatsAppIcon = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12.04 2a9.9 9.9 0 0 0-8.53 14.94L2 22l5.2-1.47A9.9 9.9 0 1 0 12.04 2Zm0 18.05a8.1 8.1 0 0 1-4.15-1.14l-.3-.18-3.08.87.88-3-.2-.31a8.13 8.13 0 1 1 6.85 3.76Zm4.46-6.08c-.24-.12-1.45-.72-1.68-.8-.22-.08-.39-.12-.55.12-.16.25-.63.8-.77.96-.14.17-.28.19-.53.07-.24-.12-1.03-.38-1.96-1.21-.72-.65-1.21-1.44-1.35-1.69-.14-.24-.02-.37.1-.5.12-.11.25-.28.37-.42.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.55-1.33-.76-1.82-.2-.48-.4-.41-.55-.42h-.47a.9.9 0 0 0-.65.3c-.22.25-.86.84-.86 2.05 0 1.2.88 2.37 1 2.53.12.17 1.73 2.64 4.2 3.7.58.25 1.04.4 1.4.52.58.19 1.12.16 1.54.1.47-.07 1.45-.6 1.66-1.17.2-.58.2-1.07.14-1.17-.06-.1-.22-.17-.47-.29Z" />
  </svg>
);

export const ArrowIcon = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const MailIcon = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <rect x="3" y="5" width="18" height="14" rx="1.5" />
    <path d="m3.5 6 8.5 7 8.5-7" />
  </svg>
);

export const PinIcon = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

export const InstagramIcon = ({ className }: P) => (
  <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
  </svg>
);

/** Motivos geométricos abstractos para cada área (sin iconografía jurídica). */
export function AreaMotif({ id, className }: { id: string; className?: string }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 2 } as const;
  return (
    <svg className={className} viewBox="0 0 64 64" aria-hidden="true">
      {id === "civil-comercial" && (
        <>
          <rect x="10" y="10" width="30" height="30" {...common} />
          <rect x="24" y="24" width="30" height="30" {...common} />
        </>
      )}
      {id === "laboral" && (
        <>
          <path d="M8 52h48" {...common} />
          <path d="M16 52V30M28 52V20M40 52V26M52 52V12" {...common} />
        </>
      )}
      {id === "familia-sucesiones" && (
        <>
          <circle cx="24" cy="32" r="16" {...common} />
          <circle cx="40" cy="32" r="16" {...common} />
        </>
      )}
      {id === "consumidor" && (
        <>
          <circle cx="32" cy="32" r="22" {...common} />
          <path d="M32 10v44M10 32h44" {...common} />
        </>
      )}
    </svg>
  );
}
