export interface Player {
    id: string;
    name: string;
    scores: number[];
    totalScore: number;
    isEliminated: boolean;
    canReenter: boolean;
}

export interface Round {
    id: number;
    playerScores: { [playerId: string]: number };
    bonusType?: 'chinchon' | 'minus10' | 'none';
}

export interface GameState {
    players: Player[];
    rounds: Round[];
    maxPoints: number;
    gameEnded: boolean;
    gameStarted: boolean;
}
