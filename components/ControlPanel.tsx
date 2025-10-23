import React, { useState, useRef } from 'react';
import { ImageFile, AnimationType } from '../types';
import UploadIcon from './icons/UploadIcon';
import DownloadIcon from './icons/DownloadIcon';
import Switch from './Switch';
import SpinnerIcon from './icons/SpinnerIcon';

interface ControlPanelProps {
  setLogo: (file: ImageFile | null) => void;
  animationType: AnimationType;
  setAnimationType: (type: AnimationType) => void;
  shimmerColor: string;
  setShimmerColor: (color: string) => void;
  shimmerIntensity: number;
  setShimmerIntensity: (intensity: number) => void;
  currentLogo: ImageFile | null;
  animationSpeed: number;
  setAnimationSpeed: (speed: number) => void;
  animateIconOnly: boolean;
  setAnimateIconOnly: (value: boolean) => void;
  isSeparating: boolean;
  separationError: string | null;
  onGenerateGif: () => void;
  isGeneratingGif: boolean;
}

const ControlPanel: React.FC<ControlPanelProps> = ({ 
    setLogo, 
    animationType, setAnimationType,
    shimmerColor, setShimmerColor,
    shimmerIntensity, setShimmerIntensity,
    currentLogo,
    animationSpeed, setAnimationSpeed,
    animateIconOnly, setAnimateIconOnly,
    isSeparating, separationError,
    onGenerateGif, isGeneratingGif
}) => {
  const [error, setError] = useState<string | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = (file: File) => {
    if (!file || !file.type.startsWith('image/')) {
      setError('الرجاء رفع ملف صورة صالح.');
      return;
    }
    setError(null);
    const reader = new FileReader();
    reader.onloadend = () => {
      const result = reader.result as string;
      setLogo({
        file,
        base64: result.substring(result.indexOf(',') + 1),
      });
    };
    reader.readAsDataURL(file);
  }

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      processFile(file);
    }
  };

  const triggerFileUpload = () => {
    fileInputRef.current?.click();
  };
  
  const handleDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(true);
  };
    
  const handleDragLeave = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
  };

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file) {
      processFile(file);
    }
  };
  
  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
  };
  
  const clearImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setLogo(null);
    setAnimateIconOnly(false);
    if(fileInputRef.current) {
        fileInputRef.current.value = "";
    }
  }

  return (
    <div className="flex flex-col h-full space-y-4">
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">1. رفع الشعار</label>
        <div 
          className={`relative mt-1 flex justify-center p-6 border-2 ${isDragging ? 'border-indigo-500 bg-indigo-50/50' : 'border-gray-300'} border-dashed rounded-md cursor-pointer transition-colors duration-200 ease-in-out`}
          onClick={triggerFileUpload}
          onDrop={handleDrop}
          onDragOver={handleDragOver}
          onDragEnter={handleDragEnter}
          onDragLeave={handleDragLeave}
        >
          {currentLogo ? (
            <div className="text-center">
              <img src={`data:${currentLogo.file.type};base64,${currentLogo.base64}`} alt="preview" className="mx-auto h-24 w-auto object-contain rounded-md" />
               <button onClick={clearImage} className="mt-2 text-sm text-indigo-600 hover:text-indigo-800 font-semibold">تغيير الشعار</button>
            </div>
          ) : (
            <div className="space-y-1 text-center">
              <UploadIcon className="mx-auto h-12 w-12 text-gray-400" />
              <div className="flex text-sm text-gray-600 justify-center">
                <p className="pl-1">اسحب وأفلت أو انقر للرفع</p>
              </div>
              <p className="text-xs text-gray-500">PNG, JPG, GIF, etc.</p>
            </div>
          )}
        </div>
        <input id="image-upload" name="image-upload" type="file" className="sr-only" accept="image/*" onChange={handleFileChange} ref={fileInputRef}/>
      </div>
      
      {error && <p className="text-red-500 text-sm">{error}</p>}

      <div>
          <label htmlFor="animation-type" className="block text-sm font-medium text-gray-700">2. إعدادات الحركة</label>
          <select id="animation-type" value={animationType} onChange={(e) => setAnimationType(e.target.value as AnimationType)} className="mt-1 block w-full pl-3 pr-10 py-2 text-base border-gray-300 focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 sm:text-sm rounded-md">
              <option value="none">بدون حركة</option>
              <option value="pulse">نبض</option>
              <option value="spin">دوران</option>
              <option value="bounce">ارتداد</option>
              <option value="shake">اهتزاز</option>
              <option value="tada">تألق مفاجئ</option>
              <option value="flip-3d">استدارة ثلاثية الأبعاد</option>
          </select>
          <div className='mt-4'>
            <label htmlFor="animation-speed" className="flex justify-between items-center text-xs text-gray-500 mb-1">
              <span>سرعة الحركة</span>
              <span>{animationSpeed.toFixed(1)} ثانية</span>
            </label>
            <input id="animation-speed" type="range" min="0.5" max="10" step="0.1" value={animationSpeed} onChange={(e) => setAnimationSpeed(parseFloat(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"/>
          </div>
      </div>

      <div>
          <label className="block text-sm font-medium text-gray-700">3. إعدادات اللمعان</label>
          <div className='flex items-center gap-4 mt-2'>
              <input type="color" value={shimmerColor} onChange={(e) => setShimmerColor(e.target.value)} className="w-10 h-10 rounded-md border-gray-300 cursor-pointer"/>
              <div className='flex-1'>
                  <label htmlFor="shimmer-intensity" className="block text-xs text-gray-500 mb-1">قوة اللمعان</label>
                  <input id="shimmer-intensity" type="range" min="0" max="1" step="0.05" value={shimmerIntensity} onChange={(e) => setShimmerIntensity(parseFloat(e.target.value))} className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"/>
              </div>
          </div>
      </div>

      <div>
          <label className="block text-sm font-medium text-gray-700">4. فصل العناصر (تجريبي)</label>
          <div className="flex items-center justify-between mt-2 bg-gray-50 p-3 rounded-lg">
              <span className="text-gray-600 text-sm">تطبيق الحركة على الأيقونة فقط</span>
              {isSeparating ? (
                  <SpinnerIcon className="animate-spin w-5 h-5 text-indigo-600" />
              ) : (
                  <Switch checked={animateIconOnly} onChange={setAnimateIconOnly} disabled={!currentLogo || isSeparating} />
              )}
          </div>
          {separationError && <p className="text-red-500 text-xs mt-2 text-center">{separationError}</p>}
          <p className="text-xs text-gray-500 mt-2">
              بواسطة الذكاء الاصطناعي، يتم فصل الأيقونة عن النص. قد لا تعمل هذه الميزة مع جميع الشعارات.
          </p>
      </div>
      
      <div className="pt-4 border-t border-gray-200/80">
          <label className="block text-sm font-medium text-gray-700 mb-2">5. تنزيل</label>
          <button onClick={onGenerateGif} disabled={!currentLogo || isGeneratingGif} className="w-full flex items-center justify-center gap-2 px-4 py-3 border border-transparent text-base font-medium rounded-md shadow-sm text-white bg-indigo-600 hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors">
            {isGeneratingGif ? (
              <>
                <SpinnerIcon className="animate-spin w-5 h-5" />
                <span>جاري التصدير...</span>
              </>
            ) : (
              <>
                <DownloadIcon className="w-5 h-5" />
                <span>تنزيل بصيغة GIF</span>
              </>
            )}
          </button>
           {isGeneratingGif && <p className="text-xs text-gray-500 mt-2 text-center">قد تستغرق هذه العملية بعض الوقت...</p>}
      </div>
    </div>
  );
};

export default ControlPanel;