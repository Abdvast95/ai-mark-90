import React, { useState, useRef, useEffect } from 'react';
import ControlPanel from './components/ControlPanel';
import LogoDisplay from './components/LogoDisplay';
import ImagePlaceholder from './components/ImagePlaceholder';
import { ImageFile, AnimationType } from './types';
import Header from './components/Header';
import { GoogleGenAI, Type } from "@google/genai";

// Declare global variables from CDN scripts
declare var html2canvas: any;
declare var GIF: any;


function App() {
  const [logo, setLogo] = useState<ImageFile | null>(null);
  const [animationType, setAnimationType] = useState<AnimationType>('pulse');
  const [shimmerColor, setShimmerColor] = useState('#FFFFFF');
  const [shimmerIntensity, setShimmerIntensity] = useState(0.5);
  const [animationSpeed, setAnimationSpeed] = useState(4);

  // States for new features
  const [animateIconOnly, setAnimateIconOnly] = useState(false);
  const [isSeparating, setIsSeparating] = useState(false);
  const [iconUrl, setIconUrl] = useState<string | null>(null);
  const [textUrl, setTextUrl] = useState<string | null>(null);
  const [separationError, setSeparationError] = useState<string | null>(null);
  const [isGeneratingGif, setIsGeneratingGif] = useState(false);

  const logoDisplayRef = useRef<HTMLDivElement>(null);

  const separateLogoParts = async () => {
      if (!logo || !animateIconOnly) return;

      setIsSeparating(true);
      setSeparationError(null);
      setIconUrl(null);
      setTextUrl(null);

      try {
          const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
          
          const response = await ai.models.generateContent({
              model: 'gemini-2.5-flash',
              contents: {
                  parts: [
                      { inlineData: { mimeType: logo.file.type, data: logo.base64 } },
                      { text: "Separate the icon/symbol from the text in this logo. Provide the output as a JSON object containing two properties: 'icon' and 'text'. Each property should be a base64 encoded string of a PNG image with a transparent background. The icon should contain only the graphical elements, and the text should contain only the textual elements. Ensure both images have the same dimensions as the original." }
                  ]
              },
              config: {
                  responseMimeType: "application/json",
                  responseSchema: {
                      type: Type.OBJECT,
                      properties: {
                          icon: {
                              type: Type.STRING,
                              description: 'Base64 encoded PNG of the icon part with a transparent background.'
                          },
                          text: {
                              type: Type.STRING,
                              description: 'Base64 encoded PNG of the text part with a transparent background.'
                          }
                      },
                      required: ['icon', 'text']
                  }
              }
          });
          
          const jsonResponse = JSON.parse(response.text);
          
          if (jsonResponse.icon && jsonResponse.text) {
              setIconUrl(`data:image/png;base64,${jsonResponse.icon}`);
              setTextUrl(`data:image/png;base64,${jsonResponse.text}`);
          } else {
              throw new Error('Invalid response from AI model.');
          }

      } catch (e) {
          console.error("Error separating logo:", e);
          setSeparationError("حدث خطأ أثناء فصل الأيقونة عن النص. قد لا تدعم هذه الميزة صورتك الحالية.");
          setAnimateIconOnly(false); // Revert switch on error
      } finally {
          setIsSeparating(false);
      }
  };
  
  const handleGenerateGif = async () => {
    if (!logoDisplayRef.current || !logo) return;
    setIsGeneratingGif(true);
    
    const elementToCapture = logoDisplayRef.current;
    
    // Determine duration from state, as computed style can be tricky
    const duration = animationType === 'none' ? 100 : animationSpeed * 1000;
    
    const gif = new GIF({
        workers: 2,
        quality: 10,
        workerScript: 'https://cdnjs.cloudflare.com/ajax/libs/gif.js/0.2.0/gif.worker.js',
        background: '#00000000' // Transparent background
    });

    const frameRate = 15;
    const frameDelay = 1000 / frameRate;
    const totalFrames = Math.max(1, Math.floor(duration / frameDelay));

    const captureFrame = (delay: number): Promise<HTMLCanvasElement> => {
        return new Promise((resolve) => {
            const clone = elementToCapture.cloneNode(true) as HTMLElement;
            const animatedElementsInClone = clone.querySelectorAll('[class*="animate-logo-"], .animate-shimmer');
            
            animatedElementsInClone.forEach(el => {
                const htmlEl = el as HTMLElement;
                htmlEl.style.animationIterationCount = '1';
                htmlEl.style.animationDelay = `${delay}s`;
                htmlEl.style.animationPlayState = 'paused';
            });
    
            clone.style.position = 'absolute';
            clone.style.top = '-9999px';
            clone.style.left = '-9999px';
            document.body.appendChild(clone);
            
            requestAnimationFrame(() => {
                setTimeout(async () => {
                    const canvas = await html2canvas(clone, { backgroundColor: null });
                    document.body.removeChild(clone);
                    resolve(canvas);
                }, 50); // Small delay to ensure styles are applied
            });
        });
    };

    for (let i = 0; i < totalFrames; i++) {
        const delay = -i * (duration / totalFrames) / 1000;
        const canvas = await captureFrame(delay);
        gif.addFrame(canvas, { delay: frameDelay });
    }

    gif.on('finished', (blob: Blob) => {
        const url = URL.createObjectURL(blob);
        const link = document.createElement('a');
        link.href = url;
        const name = logo.file.name.substring(0, logo.file.name.lastIndexOf('.')) || 'animated-logo';
        link.download = `${name}.gif`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
        setIsGeneratingGif(false);
    });

    gif.render();
  };

  useEffect(() => {
    if (logo && animateIconOnly) {
        separateLogoParts();
    } else {
        setIconUrl(null);
        setTextUrl(null);
        setSeparationError(null);
    }
  }, [logo, animateIconOnly]);

  return (
    <div className="min-h-screen bg-transparent flex flex-col items-center justify-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-5xl mx-auto">
        <Header />
        <div className="grid md:grid-cols-2 gap-8 mt-6">
          <div className="bg-white/60 p-6 rounded-2xl shadow-xl backdrop-blur-lg border border-white/20">
            <ControlPanel
              setLogo={setLogo}
              animationType={animationType}
              setAnimationType={setAnimationType}
              shimmerColor={shimmerColor}
              setShimmerColor={setShimmerColor}
              shimmerIntensity={shimmerIntensity}
              setShimmerIntensity={setShimmerIntensity}
              currentLogo={logo}
              animationSpeed={animationSpeed}
              setAnimationSpeed={setAnimationSpeed}
              animateIconOnly={animateIconOnly}
              setAnimateIconOnly={setAnimateIconOnly}
              isSeparating={isSeparating}
              separationError={separationError}
              onGenerateGif={handleGenerateGif}
              isGeneratingGif={isGeneratingGif}
            />
          </div>
          <div className="bg-white/60 p-6 rounded-2xl shadow-xl backdrop-blur-lg border border-white/20 flex items-center justify-center min-h-[450px] aspect-square md:aspect-auto">
            {logo ? (
              <LogoDisplay 
                ref={logoDisplayRef}
                logoUrl={`data:${logo.file.type};base64,${logo.base64}`}
                animationType={animationType}
                shimmerColor={shimmerColor}
                shimmerIntensity={shimmerIntensity}
                animationSpeed={animationSpeed}
                animateIconOnly={animateIconOnly}
                iconUrl={iconUrl}
                textUrl={textUrl}
              />
            ) : (
              <ImagePlaceholder />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;