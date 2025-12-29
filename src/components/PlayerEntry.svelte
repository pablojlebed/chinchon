<script lang="ts">
    import { gameStore } from "../stores/gameStore";

    let playerName = "";
    let error = "";

    function handleAddPlayer() {
        const trimmed = playerName.trim();
        if (!trimmed) return;

        if (
            $gameStore.players.some(
                (p) => p.name.toLowerCase() === trimmed.toLowerCase(),
            )
        ) {
            error = "Player name already exists";
            return;
        }

        gameStore.addPlayer(trimmed);
        playerName = "";
        error = "";
    }

    function handleKeydown(e: KeyboardEvent) {
        if (e.key === "Enter") {
            handleAddPlayer();
        }
    }
</script>

<div class="player-entry glass-panel fade-in">
    <h2>Add Players</h2>
    <div class="input-group" class:has-error={!!error}>
        <input
            type="text"
            bind:value={playerName}
            placeholder="Enter player name..."
            on:keydown={handleKeydown}
        />
        <button on:click={handleAddPlayer}>Add</button>
    </div>
    {#if error}
        <p class="error">{error}</p>
    {/if}

    <div class="player-list">
        {#each $gameStore.players as player (player.id)}
            <div class="player-tag">
                <span>{player.name}</span>
                <button
                    class="remove-btn"
                    on:click={() => gameStore.removePlayer(player.id)}
                    >&times;</button
                >
            </div>
        {/each}
    </div>
</div>

<style>
    .player-entry {
        max-width: 500px;
        margin: 2rem auto;
    }

    h2 {
        margin-top: 0;
        color: var(--primary-gold);
    }

    .input-group {
        display: flex;
        gap: 1rem;
        margin-bottom: 2rem;
    }

    input {
        flex: 1;
    }

    .player-list {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        justify-content: center;
    }

    .player-tag {
        background: var(--glass);
        border: 1px solid var(--glass-border);
        padding: 0.5rem 1rem;
        border-radius: 50px;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        animation: fadeIn 0.3s ease;
    }

    .remove-btn {
        background: none;
        box-shadow: none;
        padding: 0;
        width: 20px;
        height: 20px;
        display: flex;
        align-items: center;
        justify-content: center;
        font-size: 1.2rem;
        color: var(--danger);
    }

    .remove-btn:hover {
        transform: scale(1.2);
        box-shadow: none;
    }

    .has-error input {
        border-color: var(--danger);
        box-shadow: 0 0 0 2px rgba(207, 102, 121, 0.2);
    }

    .error {
        color: var(--danger);
        font-size: 0.85rem;
        margin-top: -1.5rem;
        margin-bottom: 1.5rem;
        text-align: left;
        animation: fadeIn 0.3s ease;
    }
</style>
