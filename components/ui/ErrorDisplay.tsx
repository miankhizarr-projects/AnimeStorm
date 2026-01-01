import * as React from 'react';

interface ErrorDisplayProps {
  message: string;
}

export const ErrorDisplay: React.FC<ErrorDisplayProps> = ({ message }) => {
  return (
    <div className="flex justify-center items-center h-screen bg-[#181a20]">
      <div className="text-center p-8 bg-[#1a1c23] rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold text-[#ff4e4e] mb-4">An Error Occurred</h2>
        <p className="text-gray-300">{message}</p>
      </div>
    </div>
  );
};