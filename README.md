# Movie-dle

A Wordle-style game where you guess movie titles! Get feedback on multiple movie attributes after each guess.

## Features

- **7 Feedback Categories**: MPAA rating, release year, genre, lead actors, director, RT audience score, and RT critics score
- **Smart Feedback System**:
  - Green: Exact match
  - Yellow: Partial match (overlapping genres/actors, or scores within 10 points)
  - Red: No match
- **Release Year Arrows**: Directional indicators (↑/↓) show if the target year is higher or lower
- **Autocomplete Search**: Type-ahead search for easy movie selection
- **6 Attempts**: You have 6 tries to guess the correct movie
- **Movie Data from OMDB API**: Real-time movie information from the Open Movie Database

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm
- OMDB API key (get a free one at [omdbapi.com](http://www.omdbapi.com/apikey.aspx))

### Installation

1. Install dependencies:
```bash
npm install
```

2. Set up your OMDB API key:
   - Copy `.env.example` to `.env`
   - Replace `your_api_key_here` with your actual OMDB API key
   ```bash
   VITE_OMDB_API_KEY=your_actual_api_key
   ```

3. Start the development server:
```bash
npm run dev
```

4. Open your browser and navigate to the URL shown in the terminal (usually `http://localhost:5173`)

### Build for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## How to Play

1. Type a movie title in the search box
2. Select a movie from the autocomplete suggestions
3. Review the color-coded feedback for each attribute
4. Use the clues to narrow down your next guess
5. Win by guessing the correct movie in 6 tries or less!

## Tech Stack

- **React 18**: UI framework
- **TypeScript**: Type safety
- **Vite**: Build tool and dev server
- **Tailwind CSS**: Styling
- **Axios**: HTTP client for API requests
- **OMDB API**: Movie data source

## Project Structure

```
src/
├── components/        # React components
│   ├── SearchInput.tsx
│   ├── FeedbackCell.tsx
│   ├── GuessRow.tsx
│   ├── GameBoard.tsx
│   └── HowToPlay.tsx
├── services/         # API services
│   └── omdbApi.ts
├── data/             # Legacy movie database (deprecated)
│   └── movies.ts
├── utils/            # Game logic
│   └── gameLogic.ts
├── types.ts          # TypeScript interfaces
├── App.tsx           # Main app component
└── main.tsx          # Entry point
```

## License

MIT
