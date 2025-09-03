import React from 'react';
// Fix: Update icon import path to resolve to the correct module index file.
import { SparkleIcon, TrashIcon } from './icons/index';

interface InputFormProps {
  text: string;
  onTextChange: (newText: string) => void;
  onSubmit: () => void;
  isLoading: boolean;
}

const InputForm: React.FC<InputFormProps> = ({ text, onTextChange, onSubmit, isLoading }) => {
  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit();
  };

  const handleClear = () => {
    onTextChange('');
  };

  return (
    <form onSubmit={handleFormSubmit} className="space-y-6">
       <div className="flex justify-between items-center">
        <label htmlFor="atendimento-input" className="block text-lg font-semibold text-slate-700">
          Descrição do Atendimento
        </label>
        <button
          type="button"
          onClick={handleClear}
          disabled={isLoading || !text}
          className="flex items-center gap-2 px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
          aria-label="Limpar campo de texto"
        >
          <TrashIcon className="h-4 w-4" />
          Limpar
        </button>
      </div>
      <textarea
        id="atendimento-input"
        value={text}
        onChange={(e) => onTextChange(e.target.value)}
        placeholder="Descreva o caso do atendimento aqui. Inclua nomes, o assunto principal e qualquer informação relevante..."
        className="w-full h-48 p-4 border border-slate-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-shadow duration-200 resize-y"
        disabled={isLoading}
      />
      <div className="flex justify-end">
        <button
          type="submit"
          disabled={isLoading || !text.trim()}
          className="px-8 py-3 bg-blue-600 text-white font-semibold rounded-lg shadow-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-slate-400 disabled:cursor-not-allowed transition-all duration-300 ease-in-out flex items-center gap-2"
        >
          {isLoading ? (
            <>
              <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
              </svg>
              Analisando...
            </>
          ) : (
            <>
              <SparkleIcon className="h-5 w-5" />
              Obter Orientação
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default InputForm;