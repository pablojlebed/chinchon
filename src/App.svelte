<script lang="ts">
  import { gameStore } from "./stores/gameStore";
  import PlayerEntry from "./components/PlayerEntry.svelte";
  import Scoreboard from "./components/Scoreboard.svelte";
  import RoundInput from "./components/RoundInput.svelte";
  import HistoryTable from "./components/HistoryTable.svelte";

  $: gameStarted = $gameStore.gameStarted;

  function startGame() {
    if ($gameStore.players.length >= 2) {
      gameStore.setGameStarted(true);
    } else {
      alert("Add at least 2 players to start the game.");
    }
  }

  function resetAll() {
    if (confirm("Are you sure you want to reset the current game?")) {
      gameStore.resetGame();
    }
  }

  $: winner = $gameStore.gameEnded
    ? [...$gameStore.players].sort((a, b) => a.totalScore - b.totalScore)[0]
    : null;
</script>

<main>
  <header class="fade-in">
    <h1>CHINCHÓN</h1>
    <p class="subtitle">Premium Point Counter</p>
  </header>

  {#if !gameStarted}
    <PlayerEntry />
    <div class="actions">
      <button class="primary large" on:click={startGame}>Start Game</button>
    </div>
  {:else}
    {#if $gameStore.gameEnded}
      <div class="winner-screen glass-panel fade-in">
        <div class="crown">👑</div>
        <h2>Winner: {winner?.name}!</h2>
        <div class="final-score">{winner?.totalScore} points</div>
        <button class="primary" on:click={resetAll}>New Game</button>
      </div>
    {:else}
      <Scoreboard />
      <RoundInput />
    {/if}

    <HistoryTable />

    <div class="footer-actions">
      <button class="secondary" on:click={resetAll}>Reset Game</button>
    </div>
  {/if}
</main>

<style>
  main {
    padding-bottom: 5rem;
  }

  header {
    margin-bottom: 3rem;
  }

  .subtitle {
    color: var(--primary-gold);
    text-transform: uppercase;
    letter-spacing: 4px;
    font-weight: 600;
    font-size: 0.9rem;
    margin-top: -1.5rem;
  }

  .actions {
    margin-top: 2rem;
  }

  .large {
    padding: 1.2rem 3rem;
    font-size: 1.2rem;
    border-radius: 16px;
  }

  .footer-actions {
    margin-top: 4rem;
    display: flex;
    justify-content: center;
  }

  .winner-screen {
    max-width: 90%;
    width: 600px;
    margin: 4rem auto;
    padding: 5rem 2rem;
    text-align: center;
    position: relative;
    overflow: hidden;
    background: rgba(255, 255, 255, 0.05);
    border: 1px solid var(--glass-border);
  }

  .crown {
    font-size: 5rem;
    margin-bottom: 1rem;
  }

  .final-score {
    font-size: clamp(2rem, 8vw, 3.5rem);
    font-weight: 900;
    color: var(--primary-gold);
    margin: 1.5rem 0 3rem;
  }

  h2 {
    font-size: clamp(1.8rem, 6vw, 3rem);
    margin: 0;
    font-weight: 800;
    letter-spacing: -1px;
  }

  @media (max-width: 600px) {
    .winner-screen {
      padding: 3rem 1.5rem;
      margin: 2rem auto;
    }
    .crown {
      font-size: 3.5rem;
    }
  }
</style>
