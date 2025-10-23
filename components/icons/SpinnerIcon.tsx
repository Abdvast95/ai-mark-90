import React from 'react';

const SpinnerIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    {...props}
  >
    <path
      clipRule="evenodd"
      d="M12 3C16.9706 3 21 7.02944 21 12C21 16.9706 16.9706 21 12 21C7.02944 21 3 16.9706 3 12C3 9.43852 4.20455 7.15942 6.00223 5.59938C6.39833 5.28118 6.47924 4.69345 6.16104 4.29734C5.84284 3.90124 5.25511 3.82033 4.85901 4.13853C2.69437 5.9614 1.5 8.82414 1.5 12C1.5 17.799 6.20101 22.5 12 22.5C17.799 22.5 22.5 17.799 22.5 12C22.5 6.20101 17.799 1.5 12 1.5V3Z"
      fill="currentColor"
      fillRule="evenodd"
    />
  </svg>
);

export default SpinnerIcon;
