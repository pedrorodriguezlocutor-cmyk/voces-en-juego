
import React from 'react';

interface ResultsScreenProps {
    score: number;
    totalQuestions: number;
    onRestart: () => void;
}

const ResultsScreen: React.FC<ResultsScreenProps> = ({ score, totalQuestions, onRestart }) => {
    const totalPossibleScore = totalQuestions * 10;
    const percentage = (score / totalPossibleScore) * 100;

    const getMotivationalMessage = () => {
        if (percentage >= 90) {
            return { message: "¡Excelente! Tienes voz de estrella 🌟", emoji: "🏆" };
        } else if (percentage >= 70) {
            return { message: "¡Muy bien hecho! Eres un profesional en potencia 🎤", emoji: "🎉" };
        } else if (percentage >= 50) {
            return { message: "¡Buen intento! Vas por buen camino 🎧", emoji: "👍" };
        } else {
            return { message: "¡Sigue practicando! Tu voz tiene futuro 🎙️", emoji: "💪" };
        }
    };

    const { message, emoji } = getMotivationalMessage();

    return (
        <div className="w-full max-w-md mx-auto flex flex-col items-center justify-center text-center p-8 bg-blue-900/50 backdrop-blur-md rounded-2xl shadow-xl border border-blue-500/30 animate-fade-in">
            <div className="text-6xl mb-4">{emoji}</div>
            <h2 className="text-3xl font-bold text-yellow-400 mb-2">¡Juego Terminado!</h2>
            
            <p className="text-lg text-white/80 mb-6">Tu puntuación final es:</p>
            
            <div className="text-6xl font-bold text-white mb-6">
                {score} <span className="text-3xl text-white/70">/ {totalPossibleScore}</span>
            </div>

            <p className="text-xl italic text-yellow-300 mb-10">"{message}"</p>

            <button
                onClick={onRestart}
                className="bg-yellow-500 text-blue-900 font-bold py-3 px-8 rounded-full hover:bg-yellow-400 transition-colors duration-300 shadow-lg transform hover:scale-105"
            >
                Jugar de Nuevo
            </button>
        </div>
    );
};

export default ResultsScreen;
