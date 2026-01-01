import * as React from 'react';

export const Spinner: React.FC<{ size?: string }> = ({ size = 'w-8 h-8' }) => (
  <div className={`${size} border-4 border-gray-600 border-t-[#ff4e4e] border-solid rounded-full animate-spin`} />
);

export const PageSpinner: React.FC = () => (
    <div className="flex justify-center items-center py-20">
        <Spinner size="w-16 h-16" />
    </div>
);