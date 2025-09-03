import React from 'react';

export const MpLogoIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M12 3L2 9l10 6 10-6-10-6z" />
    <path d="M2 15l10 6 10-6" />
    <path d="M12 21V9" />
    <path d="M5 12l-3 1.7" />
    <path d="M19 12l3 1.7" />
  </svg>
);
