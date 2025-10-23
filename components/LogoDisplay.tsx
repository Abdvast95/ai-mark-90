import React, { forwardRef } from 'react';
import { AnimationType } from '../types';
import SpinnerIcon from './icons/SpinnerIcon';

interface LogoDisplayProps {
  logoUrl: string;
  animationType: AnimationType;
  shimmerColor: string;
  shimmerIntensity: number;
  animationSpeed: number;
  animateIconOnly: boolean;
  iconUrl: string | null;
  textUrl: string | null;
}

const hexToRgba = (hex: string, alpha: number): string => {
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
};

const LogoDisplay = forwardRef<HTMLDivElement, LogoDisplayProps>(({ 
  logoUrl, animationType, shimmerColor, shimmerIntensity, animationSpeed,
  animateIconOnly, iconUrl, textUrl
}, ref) => {
  const animationClasses: Record<AnimationType, string> = {
    none: '',
    pulse: 'animate-logo-pulse',
    spin: 'animate-logo-spin',
    bounce: 'animate-logo-bounce',
    shake: 'animate-logo-shake',
    tada: 'animate-logo-tada',
    'flip-3d': 'animate-logo-flip-3d',
  };

  const shimmerStyle = {
    backgroundImage: `linear-gradient(to right, transparent 0%, ${hexToRgba(shimmerColor, shimmerIntensity)} 50%, transparent 100%)`,
    animationDuration: '4s', // Keep shimmer speed constant
  };
  
  const animationStyle = {
    animationDuration: `${animationSpeed}s`,
  };

  const renderSeparatedLogo = () => (
    <div className="relative w-full h-full flex items-center justify-center">
      {/* Static Text */}
      {textUrl && <img src={textUrl} alt="Logo Text" className="absolute max-w-full max-h-full object-contain" />}

      {/* Animated Icon */}
      {iconUrl && (
         <div 
            className={`relative w-full h-full flex items-center justify-center ${animationClasses[animationType]}`} 
            style={animationStyle}
        >
          <img src={iconUrl} alt="Animated Logo Icon" className="max-w-full max-h-full object-contain" />
          <div
            className="absolute top-0 left-0 w-full h-full pointer-events-none"
            style={{
              maskImage: `url(${iconUrl})`,
              WebkitMaskImage: `url(${iconUrl})`,
              maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat',
              maskPosition: 'center', WebkitMaskPosition: 'center',
              maskSize: 'contain', WebkitMaskSize: 'contain',
            }}
          >
            <div className="absolute top-0 left-0 w-full h-full animate-shimmer" style={shimmerStyle}></div>
          </div>
        </div>
      )}
      {!iconUrl && !textUrl && (
        <div className="flex flex-col items-center text-gray-500">
            <SpinnerIcon className="w-12 h-12 animate-spin text-indigo-500" />
            <p className="mt-4">جاري فصل العناصر...</p>
        </div>
      )}
    </div>
  );

  const renderDefaultLogo = () => (
      <>
        <img
          src={logoUrl}
          alt="Animated Logo"
          className={`max-w-full max-h-full object-contain ${animationClasses[animationType]}`}
          style={animationStyle}
        />
        <div
          className={`absolute top-0 left-0 w-full h-full pointer-events-none ${animationClasses[animationType]}`}
          style={{
            animationDuration: `${animationSpeed}s`,
            maskImage: `url(${logoUrl})`, WebkitMaskImage: `url(${logoUrl})`,
            maskRepeat: 'no-repeat', WebkitMaskRepeat: 'no-repeat',
            maskPosition: 'center', WebkitMaskPosition: 'center',
            maskSize: 'contain', WebkitMaskSize: 'contain',
          }}
        >
          <div className="absolute top-0 left-0 w-full h-full animate-shimmer" style={shimmerStyle}></div>
        </div>
      </>
  );

  return (
    <div 
        ref={ref}
        className="relative w-full h-full flex items-center justify-center overflow-hidden"
        style={{ perspective: '1000px', transformStyle: 'preserve-3d' }}
    >
      {animateIconOnly ? renderSeparatedLogo() : renderDefaultLogo()}
    </div>
  );
});

export default LogoDisplay;