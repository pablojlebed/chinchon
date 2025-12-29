import { writable } from 'svelte/store';
import type { GameState, Player, Round } from '../types/game';

const initialState: GameState = {
    players: [],
    rounds: [],
    maxPoints: 100,
    gameEnded: false,
    gameStarted: false
};

const STORAGE_KEY = 'chinchon_game_state';

function createGameStore() {
    // Load initial state from localStorage if available
    const savedState = typeof localStorage !== 'undefined' ? localStorage.getItem(STORAGE_KEY) : null;
    const initial = savedState ? JSON.parse(savedState) : initialState;

    const { subscribe, set, update } = writable<GameState>(initial);

    // Subscribe to changes and save to localStorage
    if (typeof localStorage !== 'undefined') {
        subscribe(state => {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
        });
    }

    return {
        subscribe,
        addPlayer: (name: string) => update(state => {
            const trimmedName = name.trim();
            if (state.players.some(p => p.name.toLowerCase() === trimmedName.toLowerCase())) {
                return state;
            }
            return {
                ...state,
                players: [...state.players, {
                    id: crypto.randomUUID(),
                    name: trimmedName,
                    scores: [],
                    totalScore: 0,
                    isEliminated: false,
                    canReenter: false
                }]
            };
        }),
        removePlayer: (id: string) => update(state => ({
            ...state,
            players: state.players.filter(p => p.id !== id)
        })),
        setGameStarted: (started: boolean) => update(state => ({ ...state, gameStarted: started })),
        addRound: (playerScores: { [playerId: string]: number }) => update(state => {
            const newRound: Round = {
                id: state.rounds.length + 1,
                playerScores
            };

            const updatedPlayers = state.players.map(player => {
                const roundScore = playerScores[player.id] || 0;
                const newScores = [...player.scores, roundScore];
                const newTotalScore = player.totalScore + roundScore;

                let isEliminated = newTotalScore >= state.maxPoints;
                let canReenter = isEliminated && state.players.some(p => p.totalScore < state.maxPoints && p.id !== player.id);

                return {
                    ...player,
                    scores: newScores,
                    totalScore: newTotalScore,
                    isEliminated,
                    canReenter
                };
            });

            const gameEnded = updatedPlayers.filter(p => !p.isEliminated).length <= 1 && updatedPlayers.length > 1;

            return {
                ...state,
                rounds: [...state.rounds, newRound],
                players: updatedPlayers,
                gameEnded
            };
        }),
        reenterPlayer: (playerId: string) => update(state => {
            const highestScore = Math.max(...state.players.filter(p => !p.isEliminated).map(p => p.totalScore), 0);
            const reentryScore = highestScore + 10;

            return {
                ...state,
                players: state.players.map(p => {
                    if (p.id === playerId) {
                        return {
                            ...p,
                            totalScore: reentryScore,
                            isEliminated: false,
                            canReenter: false,
                            scores: [...p.scores, reentryScore - p.totalScore] // Record it as a "adjustment" score
                        };
                    }
                    return p;
                })
            };
        }),
        resetGame: () => update(state => ({
            ...state,
            rounds: [],
            gameEnded: false,
            gameStarted: false,
            players: state.players.map(p => ({
                ...p,
                scores: [],
                totalScore: 0,
                isEliminated: false,
                canReenter: false
            }))
        })),
        setMaxPoints: (points: number) => update(state => ({ ...state, maxPoints: points }))
    };
}

export const gameStore = createGameStore();
