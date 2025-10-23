import React from 'react';

const GeminiLogo: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
<svg 
    viewBox="0 0 128 128" 
    xmlns="http://www.w3.org/2000/svg"
    {...props}
>
    <defs>
        <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" style={{stopColor: '#8B5CF6', stopOpacity:1}} />
            <stop offset="100%" style={{stopColor: '#4F46E5', stopOpacity:1}} />
        </linearGradient>
    </defs>
    <path 
        fill="url(#grad1)"
        d="M64 0c35.346 0 64 28.654 64 64s-28.654 64-64 64S0 99.346 0 64 28.654 0 64 0zm0 15.111c-26.997 0-48.889 21.892-48.889 48.889s21.892 48.889 48.889 48.889 48.889-21.892 48.889-48.889S90.997 15.111 64 15.111zm24.444 24.444L64 64l24.444 24.444-24.444-24.444L39.556 39.555 64 64l-24.444 24.444L64 64z"
    />
</svg>
);

export default GeminiLogo;
