<script lang="ts">
    import { gameStore } from "../stores/gameStore";

    $: rounds = $gameStore.rounds.slice().reverse();
    $: players = $gameStore.players;
</script>

<div class="history-container glass-panel fade-in">
    <h3>Game History</h3>
    <div class="table-wrapper">
        <table>
            <thead>
                <tr>
                    <th>Round</th>
                    {#each players as player}
                        <th>{player.name}</th>
                    {/each}
                </tr>
            </thead>
            <tbody>
                {#each rounds as round}
                    <tr>
                        <td class="round-id">#{round.id}</td>
                        {#each players as player}
                            <td
                                class:positive={round.playerScores[player.id] >
                                    0}
                                class:negative={round.playerScores[player.id] <
                                    0}
                            >
                                {round.playerScores[player.id] || 0}
                            </td>
                        {/each}
                    </tr>
                {/each}
                {#if rounds.length === 0}
                    <tr>
                        <td colspan={players.length + 1} class="no-data"
                            >No rounds played yet</td
                        >
                    </tr>
                {/if}
            </tbody>
        </table>
    </div>
</div>

<style>
    .history-container {
        margin-top: 2rem;
        padding: 1.5rem 0;
    }

    h3 {
        margin: 0 1.5rem 1.5rem;
        color: var(--primary-gold);
        text-transform: uppercase;
        letter-spacing: 2px;
        font-size: 1rem;
        text-align: left;
    }

    .table-wrapper {
        overflow-x: auto;
    }

    table {
        width: 100%;
        border-collapse: collapse;
        text-align: center;
    }

    th {
        padding: 1rem;
        font-size: 0.9rem;
        color: var(--primary-gold);
        border-bottom: 1px solid var(--glass-border);
    }

    td {
        padding: 1rem;
        font-family: "JetBrains Mono", monospace;
        border-bottom: 1px solid rgba(255, 255, 255, 0.03);
    }

    .round-id {
        color: rgba(255, 255, 255, 0.4);
        font-size: 0.8rem;
    }

    .positive {
        color: #fff;
    }

    .negative {
        color: #4ade80;
        font-weight: 700;
    }

    .no-data {
        color: rgba(255, 255, 255, 0.3);
        padding: 3rem;
    }
</style>
