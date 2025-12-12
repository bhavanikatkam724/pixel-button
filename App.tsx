import React, { useState } from 'react';
import PixelButton from './components/PixelButton';
import { ButtonVariant, ButtonSize } from './types';

const App: React.FC = () => {
  const [label, setLabel] = useState('Click Me');
  const [variant, setVariant] = useState<ButtonVariant>(ButtonVariant.PRIMARY);
  const [size, setSize] = useState<ButtonSize>(ButtonSize.MEDIUM);
  const [disabled, setDisabled] = useState(false);
  const [clickCount, setClickCount] = useState(0);

  const handleButtonClick = () => {
    setClickCount((prev) => prev + 1);
  };

  const getCodeSnippet = () => {
    return `<PixelButton 
  label="${label}" 
  variant={ButtonVariant.${variant.toUpperCase()}} 
  size={ButtonSize.${size.toUpperCase()}} 
  ${disabled ? 'disabled' : ''}
/>`;
  };

  return (
    <div className="min-h-screen bg-indigo-50 font-console text-gray-800 p-4 md:p-8 flex flex-col items-center">
      
      {/* Header */}
      <header className="mb-12 text-center">
        <h1 className="text-4xl md:text-6xl font-pixel mb-4 text-indigo-900 drop-shadow-[4px_4px_0_rgba(0,0,0,0.2)]">
          Pixel UI
        </h1>
        <p className="text-xl md:text-2xl text-indigo-700">React Component Generator</p>
      </header>

      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-2 gap-8">
        
        {/* Left Column: Playground */}
        <div className="space-y-8">
          
          {/* Preview Stage */}
          <div className="bg-white border-4 border-black shadow-pixel p-8 md:p-16 flex flex-col items-center justify-center min-h-[300px] relative overflow-hidden bg-[radial-gradient(#e5e7eb_1px,transparent_1px)] [background-size:16px_16px]">
             {/* Decorative Corner Elements */}
             <div className="absolute top-2 left-2 w-4 h-4 border-t-4 border-l-4 border-black"></div>
             <div className="absolute top-2 right-2 w-4 h-4 border-t-4 border-r-4 border-black"></div>
             <div className="absolute bottom-2 left-2 w-4 h-4 border-b-4 border-l-4 border-black"></div>
             <div className="absolute bottom-2 right-2 w-4 h-4 border-b-4 border-r-4 border-black"></div>

            <PixelButton 
              label={label}
              variant={variant}
              size={size}
              disabled={disabled}
              onClick={handleButtonClick}
            />

            <div className="mt-8 text-gray-500 font-pixel text-xs">
              Clicks: {clickCount}
            </div>
          </div>

          {/* Generated Code */}
          <div className="bg-gray-900 text-green-400 p-6 border-4 border-black shadow-pixel font-mono text-sm relative">
            <div className="absolute top-0 left-0 bg-black text-white px-2 py-1 text-xs font-pixel border-b-2 border-r-2 border-gray-700">
              JSX Source
            </div>
            <pre className="overflow-x-auto mt-4 whitespace-pre-wrap">
              {getCodeSnippet()}
            </pre>
          </div>
        </div>

        {/* Right Column: Controls */}
        <div className="bg-white border-4 border-black shadow-pixel p-6 md:p-8">
          <h2 className="font-pixel text-xl mb-8 border-b-4 border-black pb-4">Configuration</h2>
          
          <div className="space-y-6">
            
            {/* Label Input */}
            <div>
              <label className="block font-pixel text-xs mb-2">Button Label</label>
              <input 
                type="text" 
                value={label}
                onChange={(e) => setLabel(e.target.value)}
                className="w-full bg-gray-100 border-4 border-gray-300 focus:border-indigo-600 px-4 py-3 font-console text-xl focus:outline-none transition-colors"
                maxLength={20}
              />
            </div>

            {/* Variant Selection */}
            <div>
              <label className="block font-pixel text-xs mb-3">Color Variant</label>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                {Object.values(ButtonVariant).map((v) => (
                  <button
                    key={v}
                    onClick={() => setVariant(v)}
                    className={`
                      px-3 py-2 text-sm font-console uppercase border-2 
                      ${variant === v ? 'border-black bg-indigo-100 font-bold shadow-[2px_2px_0_0_rgba(0,0,0,1)]' : 'border-gray-200 text-gray-500 hover:border-gray-400'}
                    `}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div>
              <label className="block font-pixel text-xs mb-3">Size</label>
              <div className="flex space-x-4">
                {Object.values(ButtonSize).map((s) => (
                  <button
                    key={s}
                    onClick={() => setSize(s)}
                    className={`
                      flex-1 px-3 py-2 text-sm font-console uppercase border-2 
                      ${size === s ? 'border-black bg-indigo-100 font-bold shadow-[2px_2px_0_0_rgba(0,0,0,1)]' : 'border-gray-200 text-gray-500 hover:border-gray-400'}
                    `}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Toggles */}
            <div className="flex items-center space-x-4 pt-4 border-t-4 border-gray-100">
              <label className="flex items-center space-x-3 cursor-pointer group">
                <div className={`w-6 h-6 border-2 border-black flex items-center justify-center ${disabled ? 'bg-black' : 'bg-white'}`}>
                  {disabled && <div className="w-3 h-3 bg-white" />}
                </div>
                <input 
                  type="checkbox" 
                  checked={disabled} 
                  onChange={(e) => setDisabled(e.target.checked)} 
                  className="hidden" 
                />
                <span className="font-pixel text-xs group-hover:text-indigo-600">Disable Button</span>
              </label>
            </div>

          </div>
        </div>
      </div>

      {/* Footer */}
      <footer className="mt-12 text-center font-console text-gray-500">
        <p>Built with Tailwind CSS + React</p>
      </footer>
    </div>
  );
};

export default App;