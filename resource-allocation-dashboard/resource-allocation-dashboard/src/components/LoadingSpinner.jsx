import React from 'react';

export function LoadingSpinner() {
  return (
    <div className="flex items-center justify-center p-8">
      <div className="animate-spin">
        <div className="w-8 h-8 border-4 border-purple-200 border-t-purple-600 rounded-full"></div>
      </div>
      <span className="ml-3 text-gray-600">Loading...</span>
    </div>
  );
}

export function ErrorMessage({ error }) {
  return (
    <div className="bg-red-50 border border-red-200 rounded-lg p-4 text-red-700">
      <p className="font-semibold">Error</p>
      <p className="text-sm">{error}</p>
    </div>
  );
}
