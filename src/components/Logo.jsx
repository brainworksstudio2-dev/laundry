import React from 'react';

const LaundryHubLogo = ({ size = 28, color = "#00236f" }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    width={size}
    height={size}
  >
    <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
    <path d="M3 5c0 1.66 4 3 9 3s9-1.34 9-3"/>
    <path d="M21 12c0 1.66-4 3-9 3s-9-1.34-9-3"/>
    <path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"/>
    <path d="M21 5v14"/>
    <circle cx="12" cy="12" r="3"/>
    <path d="M12 9v1"/>
    <path d="M12 14v1"/>
    <path d="M9 12h1"/>
    <path d="M14 12h1"/>
  </svg>
);

export default LaundryHubLogo;
