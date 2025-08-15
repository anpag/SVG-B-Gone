
import React from 'react';
import { DownloadIcon } from './icons/DownloadIcon';
import { ImageIcon } from './icons/ImageIcon';

interface PngPreviewProps {
  svgBlobUrl: string | null;
  pngDataUrl: string | null;
  error: string | null;
  isLoading: boolean;
}

export const PngPreview: React.FC<PngPreviewProps> = ({ svgBlobUrl, pngDataUrl, error, isLoading }) => {
  const handleDownload = () => {
    if (!pngDataUrl) return;
    const link = document.createElement('a');
    link.href = pngDataUrl;
    link.download = 'converted.png';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const renderContent = () => {
    if (isLoading) {
      return (
        <div className="flex flex-col items-center justify-center h-full text-slate-400">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-cyan-400"></div>
          <p className="mt-4">Converting...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="flex items-center justify-center h-full text-center">
          <div className="bg-red-900/50 border border-red-700 text-red-300 px-4 py-3 rounded-md">
            <p className="font-bold">Conversion Error</p>
            <p className="text-sm">{error}</p>
          </div>
        </div>
      );
    }
    
    if (pngDataUrl) {
        return <img src={pngDataUrl} alt="Converted PNG" className="max-w-full max-h-full object-contain" />;
    }

    if (svgBlobUrl) {
      return <img src={svgBlobUrl} alt="SVG Preview" className="max-w-full max-h-full object-contain" />;
    }

    return (
      <div className="flex flex-col items-center justify-center h-full text-slate-500">
        <ImageIcon className="w-16 h-16 mb-4" />
        <p className="text-lg">Preview will appear here</p>
        <p className="text-sm">Paste your SVG code and click "Convert".</p>
      </div>
    );
  };

  return (
    <div className="flex flex-col bg-slate-800 rounded-lg border border-slate-700 shadow-lg h-[60vh] lg:h-auto">
      <div className="p-4 border-b border-slate-700 flex items-center justify-between">
        <h2 className="text-lg font-semibold text-slate-300">{pngDataUrl ? 'PNG Output' : 'Preview'}</h2>
        {pngDataUrl && (
          <button
            onClick={handleDownload}
            className="flex items-center space-x-2 px-4 py-1.5 text-sm font-medium text-white bg-green-600 rounded-md hover:bg-green-500 transition-colors"
          >
            <DownloadIcon className="w-4 h-4" />
            <span>Download PNG</span>
          </button>
        )}
      </div>
      <div className="flex-grow p-4 bg-grid-pattern flex items-center justify-center">
        {renderContent()}
      </div>
       <style>{`
          .bg-grid-pattern {
            background-color: #1e293b;
            background-image:
              linear-gradient(rgba(255, 255, 255, 0.07) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.07) 1px, transparent 1px);
            background-size: 20px 20px;
            background-position: center;
          }
        `}</style>
    </div>
  );
};
