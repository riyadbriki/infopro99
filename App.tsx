import React, { useState, useCallback } from 'react';
import { generateLaunchPlan } from './services/geminiService';
import type { Report } from './types';
import { ReportDisplay } from './components/Report';
import { SparklesIcon, LogoIcon } from './components/Icons';

const LoadingState: React.FC = () => (
    <div className="flex flex-col items-center justify-center space-y-4 text-center p-8">
      <div className="animate-spin rounded-full h-16 w-16 border-t-2 border-b-2 border-gray-900"></div>
      <p className="text-gray-600 font-medium">Génération de votre plan de lancement...</p>
      <p className="text-sm text-gray-500">L'IA analyse le marché et rédige votre stratégie. Cela peut prendre un moment.</p>
    </div>
);

const App: React.FC = () => {
  const [userInput, setUserInput] = useState<string>('');
  const [targetCountry, setTargetCountry] = useState<string>('Worldwide');
  const [report, setReport] = useState<Report | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = useCallback(async (e: React.FormEvent) => {
    e.preventDefault();
    if (!userInput.trim() || isLoading) return;

    setIsLoading(true);
    setError(null);
    setReport(null);

    try {
      const result = await generateLaunchPlan(userInput, targetCountry);
      setReport(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Une erreur inconnue est survenue.");
    } finally {
      setIsLoading(false);
    }
  }, [userInput, targetCountry, isLoading]);

  return (
    <div className="min-h-screen bg-white font-sans">
      <main className="max-w-4xl mx-auto p-4 md:p-8">
        <header className="text-center my-16 md:my-24">
            <div className="inline-flex items-center gap-x-3 mx-auto mb-8 border border-gray-300 rounded-full px-4 py-2">
                <LogoIcon className="h-6 w-6" />
                <span className="text-sm font-medium text-gray-700">Infoproduit AI Builder</span>
            </div>
            <h1 className="text-4xl md:text-5xl font-serif font-bold tracking-tight bg-gradient-to-r from-gray-900 to-gray-600 bg-clip-text text-transparent leading-tight">
                De l'idée au premier client.
            </h1>
            <p className="mt-6 max-w-2xl mx-auto text-lg text-gray-600">
                Ne lancez plus au hasard. Obtenez une analyse de marché, une offre irrésistible et un plan marketing complet en un clic.
            </p>
            <div className="mt-8 w-40 h-px mx-auto bg-gray-300"></div>
        </header>

        <section className="mb-10 p-6 bg-white rounded-lg border border-gray-200 shadow-sm">
            <form onSubmit={handleSubmit} className="space-y-6">
                 <div className="space-y-2">
                    <label htmlFor="idea-input" className="block text-sm font-medium text-gray-700">Votre idée d'infoproduit</label>
                    <textarea
                        id="idea-input"
                        value={userInput}
                        onChange={(e) => setUserInput(e.target.value)}
                        placeholder="Ex: 'Un cours en ligne pour apprendre le piano aux débutants adultes, avec des leçons vidéo et des partitions en PDF. Prix envisagé : 97€.'"
                        className="w-full h-32 p-3 bg-gray-50 border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-800 focus:outline-none focus:border-gray-800 transition-colors resize-none disabled:opacity-50"
                        disabled={isLoading}
                        aria-required="true"
                    />
                 </div>
                 <div className="space-y-2">
                    <label htmlFor="country-input" className="block text-sm font-medium text-gray-700">Pays ou région cible</label>
                    <input
                        id="country-input"
                        type="text"
                        value={targetCountry}
                        onChange={(e) => setTargetCountry(e.target.value)}
                        placeholder="Ex: France, USA, Worldwide"
                        className="w-full p-3 bg-gray-50 border border-gray-300 rounded-md focus:ring-2 focus:ring-gray-800 focus:outline-none focus:border-gray-800 transition-colors disabled:opacity-50"
                        disabled={isLoading}
                    />
                 </div>
                 <div className="flex justify-center pt-2">
                     <button
                        type="submit"
                        disabled={isLoading || !userInput.trim()}
                        className="inline-flex items-center justify-center px-8 py-3 bg-black text-white font-bold rounded-full shadow-sm hover:bg-gray-800 disabled:bg-gray-400 disabled:cursor-not-allowed transform transition-all duration-300 ease-in-out hover:scale-105 disabled:scale-100 space-x-2 w-full md:w-auto"
                    >
                        {isLoading ? (
                            <>
                                <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                                </svg>
                                <span>Analyse en cours...</span>
                            </>
                        ) : (
                            <>
                                <span>Analyser et générer mon rapport</span>
                                <SparklesIcon />
                            </>
                        )}
                    </button>
                </div>
            </form>
        </section>

        <section className="min-h-[200px]">
          {isLoading && <LoadingState />}
          {error && <div role="alert" className="text-center p-4 bg-red-100 border border-red-300 text-red-800 rounded-lg">{error}</div>}
          {report && <ReportDisplay report={report} />}
        </section>
        
        <footer className="text-center mt-12 text-gray-500 text-sm">
            <p>© Infoproduit AI Builder. Tous droits réservés.</p>
        </footer>
      </main>
    </div>
  );
};

export default App;