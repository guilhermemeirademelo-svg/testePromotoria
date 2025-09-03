import React, { useState } from 'react';
// Fix: Update icon import path to resolve to the correct module index file.
import { AnalysisIcon, GuidanceIcon, ClipboardIcon } from './icons/index';

interface ResponseDisplayProps {
  response: string;
  originalPrompt: string;
}

const extractInfo = (text: string, key: string): string | null => {
    const regex = new RegExp(`\\*\\s*\\*\\*${key}:\\*\\*\\s*(.+)`, 'i');
    const match = text.match(regex);
    return match ? match[1].trim() : null;
};

const ResponseDisplay: React.FC<ResponseDisplayProps> = ({ response, originalPrompt }) => {
  const [copyStatus, setCopyStatus] = useState<'idle' | 'copied'>('idle');

  const assunto = extractInfo(response, 'Assunto');
  const areaDeAtuacao = extractInfo(response, 'Área de Atuação');

  const handleCopy = () => {
    navigator.clipboard.writeText(response).then(() => {
        setCopyStatus('copied');
        setTimeout(() => setCopyStatus('idle'), 2000);
    }).catch(err => {
        console.error('Failed to copy text: ', err);
    });
  };

  const parseResponse = (text: string) => {
    const lines = text.split('\n').filter(line => line.trim() !== '');
    
    let currentList: React.ReactNode[] = [];
    const elements: React.ReactNode[] = [];

    const flushList = () => {
      if (currentList.length > 0) {
        elements.push(<ul key={`ul-${elements.length}`} className="list-none p-0 space-y-1">{currentList}</ul>);
        currentList = [];
      }
    };

    lines.forEach((line, index) => {
      // Section Headers (e.g., **Análise do Atendimento:**)
      if (line.startsWith('**') && line.endsWith('**')) {
        flushList();
        const title = line.replace(/\*\*/g, '');
        const Icon = title.startsWith('Análise') ? AnalysisIcon : GuidanceIcon;
        elements.push(
          <h3 key={index} className="text-xl font-bold text-slate-800 mt-6 mb-3 flex items-center gap-3">
            <Icon className="h-6 w-6 text-blue-600" />
            {title}
          </h3>
        );
        return;
      }
      
      // Key-Value list items (e.g., *   **Interessados:** Nome)
      if (line.trim().startsWith('*') && line.includes('**')) {
        const parts = line.substring(line.indexOf('*') + 1).trim().split(':');
        if (parts.length > 1 && parts[0].includes('**')) {
            const key = parts.shift()?.replace(/\*\*/g, '').trim();
            const value = parts.join(':').trim();
            currentList.push(
                <li key={index} className="flex items-start gap-3 py-2 border-b border-slate-100 last:border-b-0">
                    <span className="font-semibold text-slate-700 w-40 sm:w-48 shrink-0">{key}:</span>
                    <span className="text-slate-600">{value}</span>
                </li>
            );
            return;
        }
      }

      // Simple bullet points (e.g., *   Informar à parte...)
      if (line.trim().startsWith('*')) {
        currentList.push(
           <li key={index} className="flex items-start gap-3 py-2">
                <div className="mt-2 h-1.5 w-1.5 rounded-full bg-blue-500 shrink-0"></div>
                <span className="text-slate-600">{line.substring(line.indexOf('*') + 1).trim()}</span>
            </li>
        );
        return;
      }

      // Fallback for any other lines
      flushList();
      elements.push(<p key={index} className="text-slate-600">{line}</p>);
    });

    flushList(); // Add any remaining list items
    return elements;
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 animate-fade-in relative">
        <div className="absolute top-4 right-4">
            <button 
                onClick={handleCopy}
                className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ${
                  copyStatus === 'copied' 
                  ? 'bg-green-100 text-green-700'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
                aria-label="Copiar orientação"
            >
                <ClipboardIcon className="h-4 w-4" />
                {copyStatus === 'copied' ? 'Copiado!' : 'Copiar'}
            </button>
        </div>

        <div className="mb-6 border-b pb-4">
            <h3 className="text-lg font-semibold text-slate-700 mb-2">Resumo do Atendimento Enviado:</h3>
            <p className="text-slate-600 italic bg-slate-50 p-3 rounded-md">{originalPrompt}</p>
        </div>

        {(assunto || areaDeAtuacao) && (
            <div className="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <h3 className="text-lg font-semibold text-blue-900/80 mb-3">Classificação Rápida da IA</h3>
                <div className="space-y-2">
                    {assunto && (
                        <div className="flex items-start gap-3">
                            <span className="font-semibold text-slate-600 w-32 shrink-0">Assunto:</span>
                            <span className="text-blue-800">{assunto}</span>
                        </div>
                    )}
                    {areaDeAtuacao && (
                        <div className="flex items-start gap-3">
                            <span className="font-semibold text-slate-600 w-32 shrink-0">Área de Atuação:</span>
                            <span className="text-blue-800 font-medium bg-blue-100 px-3 py-1 rounded-full text-sm">{areaDeAtuacao}</span>
                        </div>
                    )}
                </div>
            </div>
        )}

        <div>{parseResponse(response)}</div>
    </div>
  );
};

// Simple fade-in animation
const style = document.createElement('style');
style.innerHTML = `
  @keyframes fade-in {
    from { opacity: 0; transform: translateY(10px); }
    to { opacity: 1; transform: translateY(0); }
  }
  .animate-fade-in {
    animation: fade-in 0.5s ease-out forwards;
  }
`;
document.head.appendChild(style);

export default ResponseDisplay;