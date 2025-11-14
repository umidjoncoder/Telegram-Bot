
import React, { useState } from 'react';
import { AppStep, BotCreationData } from './types';
import StepIndicator from './components/StepIndicator';
import Step1Idea from './components/Step1Idea';
import Step2Name from './components/Step2Name';
import Step3ProfilePic from './components/Step3ProfilePic';
import Step4Bio from './components/Step4Bio';
import Step5Summary from './components/Step5Summary';
import { BotIcon } from './components/Icons';

const App: React.FC = () => {
    const initialBotData: BotCreationData = {
        initialIdea: '',
        refinedIdea: '',
        name: '',
        profilePicUrl: '',
        bio: '',
        welcomeMessage: '',
    };

    const [currentStep, setCurrentStep] = useState<AppStep>(AppStep.IDEA);
    const [botData, setBotData] = useState<BotCreationData>(initialBotData);

    const updateBotData = (data: Partial<BotCreationData>) => {
        setBotData(prev => ({ ...prev, ...data }));
    };

    const nextStep = () => {
        if (currentStep < 5) {
            setCurrentStep(currentStep + 1);
        }
    };

    const prevStep = () => {
        if (currentStep > 1) {
            setCurrentStep(currentStep - 1);
        }
    };

    const startOver = () => {
        setBotData(initialBotData);
        setCurrentStep(AppStep.IDEA);
    };

    const renderStep = () => {
        switch (currentStep) {
            case AppStep.IDEA:
                return <Step1Idea botData={botData} updateBotData={updateBotData} nextStep={nextStep} />;
            case AppStep.NAME:
                return <Step2Name botData={botData} updateBotData={updateBotData} nextStep={nextStep} prevStep={prevStep} />;
            case AppStep.PROFILE_PIC:
                return <Step3ProfilePic botData={botData} updateBotData={updateBotData} nextStep={nextStep} prevStep={prevStep} />;
            case AppStep.BIO:
                return <Step4Bio botData={botData} updateBotData={updateBotData} nextStep={nextStep} prevStep={prevStep} />;
            case AppStep.SUMMARY:
                return <Step5Summary botData={botData} startOver={startOver} />;
            default:
                return null;
        }
    };

    return (
        <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-4 sm:p-6 lg:p-8">
            <header className="w-full max-w-4xl text-center mb-8">
                <div className="flex items-center justify-center gap-4 mb-2">
                    <BotIcon className="w-10 h-10 text-purple-400" />
                    <h1 className="text-4xl font-bold tracking-tight bg-gradient-to-r from-purple-400 to-indigo-500 text-transparent bg-clip-text">
                        Telegram Bot Yaratuvchisi
                    </h1>
                </div>
                <p className="text-lg text-gray-400">Gemini yordamida botingizni noldan yarating.</p>
            </header>
            
            <main className="w-full max-w-2xl">
                <StepIndicator currentStep={currentStep} />
                <div className="mt-8 bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl shadow-2xl shadow-purple-900/10 p-6 sm:p-8">
                    {renderStep()}
                </div>
            </main>
             <footer className="text-center mt-12 text-gray-500 text-sm">
                <p>&copy; {new Date().getFullYear()} Gemini bilan ishlangan.</p>
            </footer>
        </div>
    );
};

export default App;
