import React from 'react';

interface OnboardingScreenProps {
    onJoin: () => void;
}

export default function OnboardingScreen({ onJoin }: OnboardingScreenProps) {
    return (
        <div className="relative w-full h-full flex flex-col items-center justify-end pb-12 overflow-hidden bg-background-dark">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0 select-none">
                <img 
                    src="https://images.unsplash.com/photo-1544377892-cb8a0613248c?q=80&w=2670&auto=format&fit=crop" 
                    alt="Dark Library" 
                    className="w-full h-full object-cover opacity-50 scale-105 animate-[pulse_10s_ease-in-out_infinite]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/80 to-background-dark/30" />
            </div>

            {/* Content */}
            <div className="relative z-10 w-full px-8 flex flex-col items-center text-center animate-fade-in-up">
                <div className="mb-8 border border-primary/30 rounded-full px-4 py-1 bg-black/40 backdrop-blur-md shadow-lg">
                    <span className="text-primary text-[10px] sm:text-xs tracking-[0.2em] uppercase font-bold">The Daily Ritual</span>
                </div>
                
                <h1 className="text-6xl sm:text-7xl font-display font-medium text-white mb-6 tracking-tight drop-shadow-2xl">
                    Lexicon
                </h1>
                
                <p className="text-gray-300 text-lg leading-relaxed mb-12 max-w-xs font-light tracking-wide text-balance">
                    Refine your lexicon and elevate your prose with daily curated words.
                </p>

                <button 
                    onClick={onJoin}
                    className="group relative w-full max-w-xs bg-primary text-background-dark font-bold text-lg py-4 rounded-xl overflow-hidden transition-all shadow-[0_0_30px_rgba(181,139,13,0.2)] hover:shadow-[0_0_50px_rgba(181,139,13,0.4)] active:scale-95"
                >
                    <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300 ease-out"></div>
                    <span className="relative z-10">Begin Journey</span>
                </button>
                
                <div className="mt-8 flex items-center space-x-2 opacity-50">
                    <span className="h-px w-8 bg-gray-500"></span>
                    <span className="text-[10px] text-gray-400 uppercase tracking-widest">Est. MMXXIV</span>
                    <span className="h-px w-8 bg-gray-500"></span>
                </div>
            </div>
        </div>
    );
}