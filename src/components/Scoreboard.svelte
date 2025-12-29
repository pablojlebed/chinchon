<script lang="ts">
    import { gameStore } from "../stores/gameStore";

    $: sortedPlayers = [...$gameStore.players].sort(
        (a, b) => a.totalScore - b.totalScore,
    );
</script>

<div class="scoreboard-container fade-in">
    <div class="scoreboard-grid">
        {#each sortedPlayers as player (player.id)}
            <div
                class="player-card glass-panel"
                class:eliminated={player.isEliminated}
            >
                <div class="rank">#{sortedPlayers.indexOf(player) + 1}</div>
                <div class="player-info">
                    <span class="name">{player.name}</span>
                    <span class="total-score">{player.totalScore}</span>
                </div>
                {#if player.isEliminated}
                    <div class="status-badge eliminated">Eliminated</div>
                    {#if player.canReenter}
                        <button
                            class="reenter-btn"
                            on:click={() => gameStore.reenterPlayer(player.id)}
                        >
                            Re-enter (+10)
                        </button>
                    {/if}
                {:else}
                    <div class="status-badge active">In Game</div>
                {/if}
            </div>
        {/each}
    </div>
</div>

<style>
    .scoreboard-grid {
        display: grid;
        grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
        gap: 1.5rem;
        margin: 2rem 0;
    }

    .player-card {
        position: relative;
        display: flex;
        flex-direction: column;
        align-items: center;
        padding: 2rem;
        transition: transform 0.3s ease;
    }

    .player-card:hover {
        transform: scale(1.02);
    }

    .rank {
        position: absolute;
        top: 1rem;
        left: 1rem;
        font-size: 0.9rem;
        color: var(--primary-gold);
        font-weight: 700;
        opacity: 0.7;
    }

    .player-info {
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        margin-bottom: 1.5rem;
    }

    .name {
        font-size: 1.5rem;
        font-weight: 700;
        letter-spacing: -0.5px;
    }

    .total-score {
        font-size: 3rem;
        font-weight: 800;
        color: var(--primary-gold);
        text-shadow: 0 0 20px var(--primary-gold-glow);
    }

    .status-badge {
        padding: 0.3rem 0.8rem;
        border-radius: 50px;
        font-size: 0.8rem;
        font-weight: 700;
        text-transform: uppercase;
    }

    .status-badge.active {
        background: var(--emerald-glow);
        color: #4ade80;
        border: 1px solid rgba(74, 222, 128, 0.2);
    }

    .status-badge.eliminated {
        background: rgba(207, 102, 121, 0.1);
        color: var(--danger);
        border: 1px solid rgba(207, 102, 121, 0.2);
    }

    .player-card.eliminated {
        opacity: 0.6;
        filter: grayscale(0.5);
    }

    .reenter-btn {
        margin-top: 1rem;
        font-size: 0.8rem;
        padding: 0.5rem 1rem;
    }
</style>
