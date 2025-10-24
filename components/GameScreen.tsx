import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Question } from '../types';

interface GameScreenProps {
    question: Question;
    questionNumber: number;
    totalQuestions: number;
    score: number;
    onAnswer: (isCorrect: boolean) => void;
    onNext: () => void;
}

const encouragingPhrases = [
    "¡No te preocupes, la práctica hace al maestro!",
    "¡Casi! La próxima será tuya.",
    "¡Buen intento! Cada error es un aprendizaje.",
    "¡Sigue así! Lo importante es seguir aprendiendo.",
    "¡Ánimo! El camino del experto tiene tropiezos."
];

const GameScreen: React.FC<GameScreenProps> = ({
    question,
    questionNumber,
    totalQuestions,
    score,
    onAnswer,
    onNext
}) => {
    const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
    const [isAnswered, setIsAnswered] = useState(false);
    const [timeLeft, setTimeLeft] = useState(15);
    const [feedback, setFeedback] = useState<string | null>(null);
    const timerRef = useRef<number | null>(null);

    const handleTimeUp = useCallback(() => {
        // This function is only called when the timer runs out, which means the user hasn't answered.
        // The check for `isAnswered` was redundant because handleAnswerClick clears the timer,
        // and it was based on a stale closure.
        setIsAnswered(true);
        onAnswer(false);
        setFeedback(`¡Se acabó el tiempo! ⏰ La respuesta correcta era: "${question.correctAnswer}"`);
    }, [onAnswer, question.correctAnswer]);

    useEffect(() => {
        // Reset state for new question
        setSelectedAnswer(null);
        setIsAnswered(false);
        setTimeLeft(15);
        setFeedback(null);

        // Clear previous timer and start a new one
        if (timerRef.current) {
            clearInterval(timerRef.current);
        }
        timerRef.current = window.setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    if (timerRef.current) {
                        clearInterval(timerRef.current);
                    }
                    handleTimeUp();
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);

        return () => {
            if (timerRef.current) {
                clearInterval(timerRef.current);
            }
        };
    }, [question, handleTimeUp]);

    const handleAnswerClick = (option: string) => {
        if (isAnswered) return;

        if (timerRef.current) {
            clearInterval(timerRef.current);
        }
        setIsAnswered(true);
        setSelectedAnswer(option);
        const isCorrect = option === question.correctAnswer;
        onAnswer(isCorrect);
        
        if (isCorrect) {
            setFeedback("¡Correcto! ✨ ¡Excelente trabajo!");
        } else {
            const randomPhrase = encouragingPhrases[Math.floor(Math.random() * encouragingPhrases.length)];
            setFeedback(`${randomPhrase} La respuesta correcta era: "${question.correctAnswer}"`);
        }
    };
    
    const getButtonClass = (option: string) => {
        if (!isAnswered) {
            return "bg-blue-800 hover:bg-blue-700";
        }
        if (option === question.correctAnswer) {
            return "bg-green-600 animate-pulse";
        }
        if (option === selectedAnswer && option !== question.correctAnswer) {
            return "bg-red-600";
        }
        return "bg-blue-800 opacity-50";
    };

    return (
        <div className="w-full max-w-3xl mx-auto flex flex-col p-4 md:p-8 bg-blue-900/50 backdrop-blur-md rounded-2xl shadow-xl border border-blue-500/30">
            <div className="flex justify-between items-center mb-6">
                <div className="text-lg font-semibold text-yellow-400">Pregunta {questionNumber}/{totalQuestions}</div>
                <div className="text-lg font-semibold text-white">Puntos: <span className="text-yellow-400">{score}</span></div>
            </div>

            <div className="relative w-full h-4 bg-gray-700 rounded-full mb-4 overflow-hidden">
                <div 
                    className="absolute top-0 left-0 h-full bg-yellow-400 transition-all duration-1000 linear"
                    style={{ width: `${(timeLeft / 15) * 100}%` }}
                ></div>
                <span className="absolute inset-0 flex items-center justify-center text-sm font-bold text-blue-900">
                    {timeLeft}s
                </span>
            </div>

            <div className="bg-black/20 p-6 rounded-lg mb-6 min-h-[120px] flex items-center justify-center">
                <h2 className="text-xl md:text-2xl font-semibold text-center text-white">{question.question}</h2>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {question.options.map((option, index) => (
                    <button
                        key={index}
                        onClick={() => handleAnswerClick(option)}
                        disabled={isAnswered}
                        className={`w-full p-4 rounded-lg text-white font-semibold text-left transition-all duration-300 transform hover:scale-105 disabled:cursor-not-allowed disabled:transform-none ${getButtonClass(option)}`}
                    >
                        {option}
                    </button>
                ))}
            </div>

            {isAnswered && (
                <div className="mt-6 text-center animate-fade-in">
                     {feedback && (
                        <p className={`mb-4 text-lg font-semibold p-2 rounded-md ${
                            selectedAnswer === question.correctAnswer && selectedAnswer !== null ? 'text-green-300' : 'text-yellow-200'
                        }`}>
                            {feedback}
                        </p>
                    )}
                    <button
                        onClick={onNext}
                        className="bg-yellow-500 text-blue-900 font-bold py-3 px-8 rounded-full hover:bg-yellow-400 transition-colors duration-300 shadow-lg"
                    >
                        Siguiente
                    </button>
                </div>
            )}
        </div>
    );
};

export default GameScreen;