import { ReactNode } from 'react';

export default function AppContainer({ children }) {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center sm:p-4">
      <div className="w-full sm:max-w-[400px] h-[100dvh] sm:h-[720px] bg-white shadow-2xl sm:rounded-2xl overflow-hidden relative flex flex-col">
        {children}
      </div>
    </div>
  );
}
