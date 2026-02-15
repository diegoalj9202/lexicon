import React, { useEffect, useState } from 'react';
import { WordData } from '../types.ts';
import { fetchDailyWord } from '../services/geminiService.ts';

interface MainScreenProps {
    onLogout: () => void;
}

export default function MainScreen({ onLogout }: MainScreenProps) {
    const [wordData, setWordData] = useState<WordData | null>(null);
    const [loading, setLoading] = useState(true);

    const loadWord = async () => {
        setLoading(true);
        // Add a slight artificial delay for the 'premium feel' if response is too fast, 
        // ensuring the loading animation plays for at least a beat.
        const [data] = await Promise.all([
            fetchDailyWord(),
            new Promise(r => setTimeout(r, 800))
        ]);
        setWordData(data);
        setLoading(false);
    };

    useEffect(() => {
        loadWord();
    }, []);

    return (
        <div className="relative w-full h-full flex flex-col bg-background-dark">
             {/* Header */}
             <div className="flex justify-between items-center px-6 pt-14 pb-4 z-20">
                <button onClick={onLogout} className="group p-2 -ml-2 rounded-full hover:bg-white/5 transition-colors">
                    <span className="material-symbols-outlined text-white/50 group-hover:text-primary transition-colors">grid_view</span>
                </button>
                <div className="flex flex-col items-center">
                    <span className="text-[10px] uppercase tracking-[0.2em] text-primary/80 font-bold">Today's Selection</span>
                </div>
                <button 
                    onClick={loadWord} 
                    disabled={loading}
                    className={`group p-2 -mr-2 rounded-full hover:bg-white/5 transition-colors ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    <span className={`material-symbols-outlined text-white/50 group-hover:text-primary transition-all ${loading ? 'animate-spin' : ''}`}>
                        refresh
                    </span>
                </button>
             </div>

             {/* Divider */}
             <div className="h-px w-full bg-gradient-to-r from-transparent via-white/10 to-transparent mb-4"></div>

             {/* Main Content Card */}
             <div className="flex-1 flex flex-col relative px-6 pb-24 overflow-y-auto no-scrollbar scroll-smooth">
                
                {loading ? (
                    <div className="flex-1 flex flex-col items-center justify-center space-y-8 animate-pulse-slow my-auto">
                        <div className="h-2 w-20 bg-primary/20 rounded-full"></div>
                        <div className="space-y-4 flex flex-col items-center w-full">
                            <div className="h-16 w-3/4 bg-white/5 rounded-2xl blur-sm"></div>
                            <div className="h-4 w-32 bg-white/5 rounded-full blur-sm"></div>
                        </div>
                        <div className="w-full space-y-3 mt-8 opacity-50">
                            <div className="h-24 w-full bg-white/5 rounded-xl border border-white/5"></div>
                            <div className="h-24 w-full bg-white/5 rounded-xl border border-white/5"></div>
                        </div>
                    </div>
                ) : wordData ? (
                    <div className="flex-1 flex flex-col items-center pt-4 animate-fade-in">
                        
                        {/* Word Section */}
                        <div className="flex flex-col items-center text-center mb-10">
                            <span className="mb-4 px-3 py-1 rounded-full border border-white/10 bg-white/5 text-[10px] text-white/40 uppercase tracking-widest font-semibold">
                                Word of the Day
                            </span>

                            <h2 className="text-5xl sm:text-6xl font-display font-medium text-white mb-3 tracking-tight drop-shadow-xl text-balance">
                                {wordData.word}
                            </h2>
                            
                            <p className="text-xl text-primary/90 font-display italic tracking-wide">
                                {wordData.pronunciation}
                            </p>
                        </div>

                        {/* Definition Card */}
                        <div className="w-full glass-panel rounded-2xl p-6 mb-4 text-left border border-white/10 shadow-lg relative overflow-hidden group">
                            <div className="absolute top-0 left-0 w-1 h-full bg-primary/50"></div>
                            <h3 className="text-[10px] uppercase text-gray-500 tracking-[0.2em] mb-3 font-bold flex items-center gap-2">
                                <span className="material-icons text-[14px]">menu_book</span>
                                Definition
                            </h3>
                            <p className="text-xl text-gray-100 leading-relaxed font-light font-display">
                                {wordData.definition}
                            </p>
                        </div>

                        {/* Example Card */}
                        <div className="w-full rounded-2xl p-6 bg-surface-dark/40 text-left border border-white/5 mb-8 relative">
                             <span className="absolute top-4 right-4 text-4xl font-serif text-white/5">"</span>
                             <h3 className="text-[10px] uppercase text-gray-500 tracking-[0.2em] mb-3 font-bold flex items-center gap-2">
                                <span className="material-icons text-[14px]">format_quote</span>
                                In Context
                            </h3>
                            <p className="text-lg text-gray-300 font-display italic leading-relaxed pl-2 border-l border-primary/20">
                                {wordData.example}
                            </p>
                        </div>

                        {/* Origin Section */}
                        <div className="w-full text-center px-8 pb-4">
                            <div className="flex items-center justify-center space-x-2 mb-2 opacity-40">
                                <div className="h-px w-8 bg-white"></div>
                                <span className="material-icons text-[16px]">history_edu</span>
                                <div className="h-px w-8 bg-white"></div>
                            </div>
                            <h3 className="text-[10px] uppercase text-gray-500 tracking-widest mb-2 font-semibold">Etymology</h3>
                            <p className="text-sm text-gray-400 font-light italic">
                                {wordData.origin}
                            </p>
                        </div>

                    </div>
                ) : (
                    <div className="flex-1 flex flex-col items-center justify-center text-center p-8">
                        <span className="material-icons text-4xl text-red-400 mb-4">error_outline</span>
                        <p className="text-white mb-2">Something went wrong.</p>
                        <p className="text-gray-500 text-sm mb-6">We couldn't retrieve your daily word.</p>
                        <button onClick={loadWord} className="text-primary hover:text-white transition-colors underline underline-offset-4">
                            Try Again
                        </button>
                    </div>
                )}
             </div>

            {/* Bottom Controls / Fake Tab Bar */}
            <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background-dark via-background-dark to-transparent pointer-events-none z-20" />
             <div className="absolute bottom-10 left-0 right-0 flex justify-center items-center space-x-8 z-30 pointer-events-auto">
                <button className="p-4 rounded-full bg-[#2a2415] text-white/40 hover:text-white hover:bg-surface-dark transition-all border border-white/5 shadow-xl hover:scale-105 active:scale-95">
                    <span className="material-symbols-outlined">bookmark_border</span>
                </button>
                <button className="p-5 rounded-full bg-primary text-background-dark hover:bg-[#cba01a] transition-all shadow-[0_0_20px_rgba(181,139,13,0.3)] hover:shadow-[0_0_30px_rgba(181,139,13,0.5)] hover:scale-105 active:scale-95">
                    <span className="material-symbols-outlined filled">ios_share</span>
                </button>
                 <button className="p-4 rounded-full bg-[#2a2415] text-white/40 hover:text-white hover:bg-surface-dark transition-all border border-white/5 shadow-xl hover:scale-105 active:scale-95">
                    <span className="material-symbols-outlined">tune</span>
                </button>
             </div>
        </div>
    );
}