import React, { useState, useCallback } from 'react';
import Header from './components/Header';
import InputForm from './components/InputForm';
import ResponseDisplay from './components/ResponseDisplay';
import Spinner from './components/Spinner';
import ErrorMessage from './components/ErrorMessage';
import { getAIAssistance } from './services/geminiService';

const App: React.FC = () => {
  const [userInput, setUserInput] = useState<string>('');
  const [aiResponse, setAiResponse] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async () => {
    if (!userInput.trim()) {
      setError('Por favor, insira a descrição do atendimento.');
      return;
    }
    
    setIsLoading(true);
    setError(null);
    setAiResponse('');

    try {
      const result = await getAIAssistance(userInput);
      setAiResponse(result);
    } catch (err) {
      console.error(err);
      setError('Ocorreu um erro ao contatar a IA. Por favor, tente novamente.');
    } finally {
      setIsLoading(false);
    }
  }, [userInput]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-200 font-sans text-slate-800 flex flex-col items-center p-4 sm:p-6 lg:p-8">
      <div className="w-full max-w-4xl mx-auto">
        <Header />
        <main className="mt-8">
          <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 transition-shadow hover:shadow-xl">
            <InputForm 
              text={userInput}
              onTextChange={setUserInput}
              onSubmit={handleSubmit}
              isLoading={isLoading} 
            />
          </div>

          {isLoading && (
            <div className="mt-8 flex justify-center">
              <Spinner />
            </div>
          )}

          {error && (
            <div className="mt-8">
              <ErrorMessage message={error} />
            </div>
          )}

          {aiResponse && !isLoading && (
            <div className="mt-8">
              <ResponseDisplay response={aiResponse} originalPrompt={userInput} />
            </div>
          )}
        </main>
      </div>
       <footer className="w-full max-w-4xl mx-auto text-center text-slate-500 text-sm py-8 mt-8">
            <p>Desenvolvido para a 2ª Promotoria de Justiça da Comarca de Trindade</p>
            <p>&copy; 2024. Todos os direitos reservados.</p>
        </footer>
    </div>
  );
};

export default App;