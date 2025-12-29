# Chinchón Point Counter

A premium, responsive web application for tracking points in the card game Chinchón. Built with Svelte, Vite, and a focus on premium aesthetics.

## Features

- **Premium UI**: Dark mode glassmorphism design with gold accents and smooth transitions.
- **State Persistence**: Your game is automatically saved to `localStorage`, so you never lose progress.
- **Smart Logic**:
    - Automatic elimination at 100 points.
    - "Reenganche" (Re-entry) support based on leader score + 10.
    - Quick-action scoring (-10 for closing with 0, etc.).
- **Validation**: Prevents duplicate player names.
- **Mobile First**: Fully responsive design for both desktop and mobile devices.

## Tech Stack

- **Svelte**: Reactive UI components.
- **Vite**: Ultra-fast build tool and dev server.
- **TypeScript**: Type-safe development.
- **CSS3**: Custom design system with glassmorphism and fluid typography.

## How to Play

1. **Add Players**: Enter unique names for each player.
2. **Start Game**: Record scores at the end of each round.
3. **Elimination**: When a player hits 100 points, they are eliminated.
4. **Re-entry**: If a player is eliminated but others are still playing, they can "reenganche" with the current highest score + 10.
5. **Winner**: The last player standing (or the one with the lowest score when the game ends) is crowned the winner.

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build for production
npm run build
```

---
Created by Pablo J. Lebed
