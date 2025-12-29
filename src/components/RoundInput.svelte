<script lang="ts">
    import { gameStore } from "../stores/gameStore";

    let scores: { [playerId: string]: number } = {};

    $: activePlayers = $gameStore.players.filter((p) => !p.isEliminated);

    function handleAddRound() {
        const playerScores = { ...scores };
        // Ensure all active players have a score (default 0)
        activePlayers.forEach((p) => {
            if (playerScores[p.id] === undefined) playerScores[p.id] = 0;
        });

        gameStore.addRound(playerScores);
        scores = {}; // Reset
    }

    function setScore(playerId: string, value: number) {
        scores[playerId] = value;
    }
</script>

<div class="round-input glass-panel fade-in">
    <h3>New Round</h3>
    <div class="players-list">
        {#each activePlayers as player (player.id)}
            <div class="player-row">
                <span class="name">{player.name}</span>
                <div class="input-container">
                    <input
                        type="number"
                        bind:value={scores[player.id]}
                        placeholder="0"
                    />
                    <div class="quick-btns">
                        <button
                            class="small secondary"
                            on:click={() => setScore(player.id, 0)}>0</button
                        >
                        <button
                            class="small secondary"
                            on:click={() => setScore(player.id, -10)}
                            >-10</button
                        >
                    </div>
                </div>
            </div>
        {/each}
    </div>

    <button
        class="submit-btn"
        on:click={handleAddRound}
        disabled={activePlayers.length === 0}
    >
        Finish Round
    </button>
</div>

<style>
    .round-input {
        max-width: 600px;
        margin: 2rem auto;
    }

    h3 {
        margin-top: 0;
        color: var(--primary-gold);
        text-transform: uppercase;
        letter-spacing: 2px;
        font-size: 1rem;
    }

    .players-list {
        display: flex;
        flex-direction: column;
        gap: 1rem;
        margin-bottom: 2rem;
    }

    .player-row {
        display: flex;
        align-items: center;
        justify-content: space-between;
        padding: 0.5rem 0;
        border-bottom: 1px solid var(--glass-border);
    }

    .name {
        font-weight: 600;
        font-size: 1.1rem;
    }

    .input-container {
        display: flex;
        align-items: center;
        gap: 1rem;
    }

    input {
        width: 80px;
        text-align: center;
    }

    .quick-btns {
        display: flex;
        gap: 0.5rem;
    }

    .small {
        padding: 0.3rem 0.6rem;
        font-size: 0.8rem;
        border-radius: 8px;
    }

    .submit-btn {
        width: 100%;
        padding: 1rem;
        font-size: 1.1rem;
        text-transform: uppercase;
        letter-spacing: 1px;
    }

    button:disabled {
        opacity: 0.5;
        cursor: not-allowed;
        transform: none;
    }
</style>
