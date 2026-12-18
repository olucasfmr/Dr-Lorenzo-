export type IconName =
  | "whatsapp" | "phone" | "instagram"
  | "pin" | "clock" | "menu" | "close" | "chevron-left" | "chevron-right" | "plus" | "quote" | "check";

const paths: Record<IconName, React.ReactNode> = {
  whatsapp: (
    <>
      <path d="M4 20l1.2-3.6A8 8 0 1 1 8 19Z" />
      <path d="M9.2 8.6c.2-.4.6-.4.8 0l.6 1.3c.1.3 0 .6-.2.8l-.4.4c.5 1.1 1.4 2 2.5 2.5l.4-.4c.2-.2.5-.3.8-.2l1.3.6c.4.2.4.6 0 .8-.6.6-1.4.9-2.2.6a7 7 0 0 1-4.2-4.2c-.3-.8 0-1.6.6-2.2Z" />
    </>
  ),
  phone: <path d="M5 4h3l1.5 4-2 1.2a11 11 0 0 0 5.3 5.3L14 12.5l4 1.5v3a2 2 0 0 1-2 2A13 13 0 0 1 3 6a2 2 0 0 1 2-2Z" />,
  instagram: (
    <>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <path d="M17 7h.01" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
      <circle cx="12" cy="10" r="2.3" />
    </>
  ),
  clock: (
    <>
      <circle cx="12" cy="12" r="8.5" />
      <path d="M12 7.5V12l3 2" />
    </>
  ),
  menu: <path d="M4 7h16M4 12h16M4 17h16" />,
  close: <path d="M6 6l12 12M18 6 6 18" />,
  "chevron-left": <path d="m14.5 6-6 6 6 6" />,
  "chevron-right": <path d="m9.5 6 6 6-6 6" />,
  plus: <path d="M12 5v14M5 12h14" />,
  quote: <path d="M9 7c-2.5.8-4 2.8-4 5.5V17h4.5v-4.5H7c0-1.7.8-2.8 2.5-3.3Zm9 0c-2.5.8-4 2.8-4 5.5V17h4.5v-4.5H16c0-1.7.8-2.8 2.5-3.3Z" />,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
};

export function Icon({ name, className = "size-5" }: { name: IconName; className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.4}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      {paths[name]}
    </svg>
  );
}
