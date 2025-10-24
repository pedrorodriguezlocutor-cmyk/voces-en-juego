
export interface Question {
    question: string;
    options: string[];
    correctAnswer: string;
    category: string;
}

export enum GameState {
    HOME = 'home',
    PLAYING = 'playing',
    RESULTS = 'results'
}
