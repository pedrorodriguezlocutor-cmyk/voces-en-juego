
import React from 'react';
import { MicrophoneIcon, HeadphonesIcon, FilmReelIcon } from './icons';

interface HomeScreenProps {
    onStart: () => void;
}

const BackgroundIcon: React.FC<{ icon: React.ReactNode; className: string }> = ({ icon, className }) => {
    return (
        <div className={`absolute text-white/5 text-7xl md:text-8xl animate-pulse ${className}`}>
            {icon}
        </div>
    );
};

const HomeScreen: React.FC<HomeScreenProps> = ({ onStart }) => {
    return (
        <div className="relative w-full max-w-2xl mx-auto h-screen flex flex-col items-center justify-center text-center p-4 overflow-hidden">
            <BackgroundIcon icon={<MicrophoneIcon />} className="top-10 left-5" />
            <BackgroundIcon icon={<HeadphonesIcon />} className="top-1/3 right-10" />
            <BackgroundIcon icon={<FilmReelIcon />} className="bottom-10 left-1/4" />
            <BackgroundIcon icon={<MicrophoneIcon />} className="bottom-1/2 right-1/4" />
            <BackgroundIcon icon={<HeadphonesIcon />} className="bottom-20 right-5" />
            
            <div className="z-10 bg-black/30 backdrop-blur-sm p-8 rounded-2xl shadow-2xl border border-blue-500/30">
                <h1 className="text-5xl md:text-7xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-yellow-300 to-yellow-500 mb-2">
                    Voces en Juego
                </h1>
                <p className="text-white/80 text-lg md:text-xl mb-10">La trivia definitiva sobre Doblaje y Locución</p>

                <button
                    onClick={onStart}
                    className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-bold text-blue-900 bg-gradient-to-r from-yellow-400 to-amber-500 rounded-full shadow-lg overflow-hidden transition-all duration-300 ease-in-out hover:scale-105 focus:outline-none focus:ring-4 focus:ring-yellow-300"
                >
                    <span className="absolute inset-0 w-full h-full bg-yellow-400 transition-all duration-300 ease-in-out group-hover:w-0"></span>
                    <span className="relative flex items-center">
                        <span className="mr-2 text-2xl">🎤</span>
                        ¡Comenzar el Desafío!
                    </span>
                </button>
            </div>
        </div>
    );
};

export default HomeScreen;
