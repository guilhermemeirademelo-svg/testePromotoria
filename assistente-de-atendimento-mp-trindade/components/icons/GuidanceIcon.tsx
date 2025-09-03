import React from 'react';

export const GuidanceIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    {...props}
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M15 14c.2-1 .7-1.7 1.5-2.5C17.7 10.2 18 9 18 8c0-2.2-1.8-4-4-4-3.5 0-4 2.8-4 5" />
    <path d="M9 18h6" />
    <path d="M10 22h4" />
    <path d="M12 18v-2.3c0-.6.2-1.2.7-1.7" />
  </svg>
);
