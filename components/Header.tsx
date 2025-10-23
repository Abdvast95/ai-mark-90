import React from 'react';
import GeminiLogo from './icons/GeminiLogo';

const Header: React.FC = () => {
  return (
    <div className="text-center mb-8 flex items-center justify-center gap-4">
      <GeminiLogo className="w-12 h-12 text-gray-800" />
      <div>
        <h1 className="text-4xl sm:text-5xl font-bold bg-gradient-to-r from-purple-500 to-indigo-600 bg-clip-text text-transparent">
          محرك الشعارات اللامع
        </h1>
        <p className="text-gray-500 mt-2 text-lg">أضف الحياة واللمعان لشعاراتك</p>
      </div>
    </div>
  );
};

export default Header;