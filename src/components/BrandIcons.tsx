interface IconProps {
  className?: string;
}

export function ZaloIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <rect x="2" y="2" width="20" height="20" rx="5.5" fill="currentColor" fillOpacity="0.14" stroke="currentColor" strokeWidth="1.6" />
      <path
        d="M6.8 8.3h5.1l-4.9 6.6h5.2M14.3 10.6c0-1 .7-1.7 1.7-1.7s1.7.7 1.7 1.7v4.3m0-2.6a1.7 1.7 0 1 1-3.4 0"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function MessengerIcon({ className = 'w-4 h-4' }: IconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M12 3C6.9 3 3 6.7 3 11.4c0 2.6 1.3 4.9 3.3 6.4V21l3.1-1.7c.8.2 1.7.4 2.6.4 5.1 0 9-3.7 9-8.3C21 6.7 17.1 3 12 3Z"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinejoin="round"
      />
      <path
        d="m8.2 13.4 2.8-3 1.9 2 2.9-3-2.8 3-1.9-2-2.9 3Z"
        fill="currentColor"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  );
}
