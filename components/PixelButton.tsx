import React from 'react';
import { ButtonVariant, ButtonSize, PixelButtonProps } from '../types';

const PixelButton: React.FC<PixelButtonProps> = ({
  variant = ButtonVariant.PRIMARY,
  size = ButtonSize.MEDIUM,
  label,
  icon,
  className = '',
  disabled,
  ...props
}) => {
  // Base styles for all pixel buttons
  const baseStyles = `
    font-pixel 
    relative 
    inline-flex 
    items-center 
    justify-center 
    border-4 
    border-black 
    transition-none
    uppercase 
    tracking-wider
    focus:outline-none 
    focus:ring-2 
    focus:ring-offset-2 
    focus:ring-black
    select-none
  `;

  // Dynamic styles based on variant
  const getVariantStyles = (v: ButtonVariant) => {
    if (disabled) return 'bg-gray-400 text-gray-600 cursor-not-allowed shadow-none border-gray-600';

    switch (v) {
      case ButtonVariant.PRIMARY:
        return 'bg-blue-600 text-white hover:bg-blue-500 active:bg-blue-700 shadow-pixel active:shadow-none active:translate-x-1 active:translate-y-1';
      case ButtonVariant.SECONDARY:
        return 'bg-white text-black hover:bg-gray-100 active:bg-gray-200 shadow-pixel active:shadow-none active:translate-x-1 active:translate-y-1';
      case ButtonVariant.SUCCESS:
        return 'bg-green-500 text-white hover:bg-green-400 active:bg-green-600 shadow-pixel active:shadow-none active:translate-x-1 active:translate-y-1';
      case ButtonVariant.DANGER:
        return 'bg-red-500 text-white hover:bg-red-400 active:bg-red-600 shadow-pixel active:shadow-none active:translate-x-1 active:translate-y-1';
      case ButtonVariant.WARNING:
        return 'bg-yellow-400 text-black hover:bg-yellow-300 active:bg-yellow-500 shadow-pixel active:shadow-none active:translate-x-1 active:translate-y-1';
      case ButtonVariant.GHOST:
        return 'bg-transparent text-black border-transparent hover:bg-gray-100 shadow-none hover:border-black hover:shadow-pixel-sm';
      default:
        return 'bg-blue-600 text-white shadow-pixel';
    }
  };

  // Dynamic styles based on size
  const getSizeStyles = (s: ButtonSize) => {
    switch (s) {
      case ButtonSize.SMALL:
        return 'text-[10px] px-3 py-1'; // Font size is smaller for pixel font
      case ButtonSize.LARGE:
        return 'text-[16px] px-8 py-4';
      case ButtonSize.MEDIUM:
      default:
        return 'text-[12px] px-6 py-3';
    }
  };

  return (
    <button
      className={`${baseStyles} ${getVariantStyles(variant)} ${getSizeStyles(size)} ${className}`}
      disabled={disabled}
      {...props}
    >
      {icon && <span className="mr-3">{icon}</span>}
      {label}
    </button>
  );
};

export default PixelButton;