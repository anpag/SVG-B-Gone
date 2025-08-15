
import React, { useState, useCallback, useMemo } from 'react';
import { Header } from './components/Header';
import { SvgInput } from './components/SvgInput';
import { PngPreview } from './components/PngPreview';
import { Footer } from './components/Footer';

const App: React.FC = () => {
  const [svgInput, setSvgInput] = useState<string>('');
  const [pngDataUrl, setPngDataUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [scale, setScale] = useState<number>(2);

  const svgBlobUrl = useMemo(() => {
    if (!svgInput) return null;
    try {
      // Basic validation: check for <svg> tag
      if (!svgInput.trim().startsWith('<svg')) {
        return null;
      }
      const blob = new Blob([svgInput], { type: 'image/svg+xml' });
      return URL.createObjectURL(blob);
    } catch (e) {
      return null;
    }
  }, [svgInput]);

  const handleConvert = useCallback(() => {
    if (!svgInput) {
      setError('Please provide SVG code to convert.');
      return;
    }
    if (!svgBlobUrl) {
      setError('Invalid SVG code. Please check your input.');
      return;
    }


    setIsLoading(true);
    setError(null);
    setPngDataUrl(null);

    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    const img = new Image();

    img.onload = () => {
      // Use a default size if naturalWidth/Height are 0 (e.g., for SVGs with only % dimensions)
      const width = img.naturalWidth || 300;
      const height = img.naturalHeight || 150;
      
      const scaledWidth = width * scale;
      const scaledHeight = height * scale;

      canvas.width = scaledWidth;
      canvas.height = scaledHeight;
      
      if(ctx) {
        ctx.imageSmoothingQuality = 'high';
        ctx.drawImage(img, 0, 0, scaledWidth, scaledHeight);
        const pngUrl = canvas.toDataURL('image/png');
        setPngDataUrl(pngUrl);
      } else {
        setError('Could not get canvas context.');
      }
      
      setIsLoading(false);
      URL.revokeObjectURL(img.src);
    };

    img.onerror = () => {
      setError('Invalid SVG code. Could not load the image.');
      setIsLoading(false);
      URL.revokeObjectURL(img.src);
    };

    img.src = svgBlobUrl;
   
  }, [svgInput, svgBlobUrl, scale]);

  const handleClear = useCallback(() => {
    setSvgInput('');
    setPngDataUrl(null);
    setError(null);
    setIsLoading(false);
    if(svgBlobUrl) {
      URL.revokeObjectURL(svgBlobUrl);
    }
  }, [svgBlobUrl]);

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Header />
      <main className="flex-grow container mx-auto p-4 md:p-6 lg:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-8 h-full">
          <SvgInput
            svgInput={svgInput}
            setSvgInput={setSvgInput}
            onConvert={handleConvert}
            onClear={handleClear}
            isLoading={isLoading}
            scale={scale}
            setScale={setScale}
          />
          <PngPreview
            svgBlobUrl={svgBlobUrl}
            pngDataUrl={pngDataUrl}
            error={error}
            isLoading={isLoading}
          />
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default App;
