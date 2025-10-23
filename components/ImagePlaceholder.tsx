import React from 'react';
import PhotoIcon from './icons/PhotoIcon';

const ImagePlaceholder: React.FC = () => {
  return (
    <div className="text-center text-gray-400 flex flex-col items-center justify-center">
        <PhotoIcon className="w-24 h-24 mb-4" />
        <h3 className="text-xl font-semibold text-gray-600">سيظهر شعارك المتحرك هنا</h3>
        <p className="mt-2 max-w-xs mx-auto">
            ارفع شعارك، اختر حركة، وأضف لمعانًا لإبراز علامتك التجارية!
        </p>
    </div>
  );
};

export default ImagePlaceholder;