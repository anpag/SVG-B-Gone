
import React from 'react';

export const Footer: React.FC = () => {
  return (
    <footer className="w-full py-4 mt-8 border-t border-slate-800">
      <div className="container mx-auto text-center text-sm text-slate-500">
        <p>&copy; {new Date().getFullYear()} SVG to PNG Converter. Built with React & Tailwind CSS.</p>
      </div>
    </footer>
  );
};
