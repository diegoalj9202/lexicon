import React, { useState } from 'react';
import OnboardingScreen from './components/OnboardingScreen.tsx';
import MainScreen from './components/MainScreen.tsx';

enum AppView {
  ONBOARDING = 'ONBOARDING',
  MAIN = 'MAIN',
}

export default function App() {
  const [currentView, setCurrentView] = useState<AppView>(AppView.ONBOARDING);

  const handleJoin = () => {
    setCurrentView(AppView.MAIN);
  };

  const handleBack = () => {
      setCurrentView(AppView.ONBOARDING);
  }

  return (
    <div className="w-full h-full min-h-screen bg-background-dark font-display text-white relative overflow-hidden">
      {/* Container to simulate mobile view on desktop if needed, or full width on mobile */}
      <div className="w-full h-full absolute inset-0 sm:max-w-md sm:mx-auto sm:relative sm:h-[900px] sm:rounded-[3rem] sm:border-8 sm:border-gray-900 sm:overflow-hidden sm:shadow-2xl sm:my-10 bg-background-dark">
        
        {/* Render View */}
        {currentView === AppView.ONBOARDING && (
          <OnboardingScreen onJoin={handleJoin} />
        )}
        
        {currentView === AppView.MAIN && (
            <MainScreen onLogout={handleBack} />
        )}
        
        {/* Global iOS Home Indicator (Visual only) */}
        <div className="ios-home-indicator"></div>
      </div>
    </div>
  );
}