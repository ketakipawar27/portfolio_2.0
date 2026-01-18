
import React, { useState } from 'react';

interface PasswordGateProps {
  onSuccess: () => void;
  onExit: () => void;
}

export const PasswordGate: React.FC<PasswordGateProps> = ({ onSuccess, onExit }) => {
  const [password, setPassword] = useState('');
  const [error, setError] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '020904') {
      onSuccess();
    } else {
      setError(true);
      setPassword('');
      setTimeout(() => setError(false), 2000);
    }
  };

  return (
    <div className="fixed inset-0 z-[2000] bg-[#0F172A] flex items-center justify-center p-6 font-sans">
      <div className="w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="inline-block p-3 rounded-2xl bg-slate-800/50 border border-slate-700 mb-4">
            <svg className="w-6 h-6 text-indigo-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h1 className="text-xl font-bold text-white tracking-tight">Command Center</h1>
          <p className="text-slate-400 text-sm mt-1">Authorized Access Only</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="relative">
            <input
              type="password"
              autoFocus
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter Command Key"
              className={`w-full bg-slate-800 border ${error ? 'border-red-500 ring-1 ring-red-500' : 'border-slate-700'} rounded-xl px-4 py-3 text-white text-center outline-none focus:border-indigo-500 transition-all`}
            />
            {error && (
              <p className="absolute -bottom-6 left-0 right-0 text-center text-xs text-red-500 font-bold animate-pulse">
                Invalid Command Key
              </p>
            )}
          </div>
          
          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-3 rounded-xl transition-all shadow-lg shadow-indigo-600/20 active:scale-[0.98]"
          >
            Unlock Terminal
          </button>
          
          <button
            type="button"
            onClick={onExit}
            className="w-full text-slate-500 hover:text-slate-300 text-xs font-medium py-2 transition-colors"
          >
            Return to Site
          </button>
        </form>
      </div>
    </div>
  );
};
