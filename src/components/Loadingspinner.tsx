import React from 'react';
import { LoadingSpinnerProps } from '../types';

const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({ 
  size = 'medium', 
  text = 'Loading...' 
}) => {
  const getSizeClasses = () => {
    switch (size) {
      case 'small':
        return 'w-4 h-4 border-2';
      case 'large':
        return 'w-12 h-12 border-4';
      case 'medium':
      default:
        return 'w-8 h-8 border-3';
    }
  };

  const getTextSizeClass = () => {
    switch (size) {
      case 'small':
        return 'text-sm';
      case 'large':
        return 'text-lg';
      case 'medium':
      default:
        return 'text-base';
    }
  };

  return (
    <div className="flex flex-col items-center justify-center p-4">
      <div 
        className={`
          ${getSizeClasses()} 
          border-gray-200 border-t-blue-600 
          rounded-full animate-spin
        `}
      />
      {text && (
        <p className={`mt-3 text-gray-600 ${getTextSizeClass()}`}>
          {text}
        </p>
      )}
    </div>
  );
};

export default LoadingSpinner;