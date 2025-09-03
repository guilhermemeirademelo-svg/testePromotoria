import React from 'react';
// Fix: Update icon import path to resolve to the correct module index file.
import { MpLogoIcon } from './icons/index';

const Header: React.FC = () => {
  return (
    <header className="text-center">
      <div className="flex items-center justify-center gap-4">
        <MpLogoIcon className="h-12 w-12 text-slate-700" />
        <div>
            <h1 className="text-3xl sm:text-4xl font-bold text-slate-800 tracking-tight">
                Assistente de Atendimento
            </h1>
            <p className="text-md text-slate-600 mt-1">
                2ª Promotoria de Justiça da Comarca de Trindade
            </p>
        </div>
      </div>
    </header>
  );
};

export default Header;