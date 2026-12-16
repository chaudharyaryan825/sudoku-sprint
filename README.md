# Sudoku Sprint (MERN)

Timed Sudoku with difficulty levels, red wrong-cell highlighting, a MongoDB leaderboard and a backtracking solver visualizer.

## Problem statement
Most Sudoku apps are single-player and keep no record of progress. Players cannot compare times, and puzzle difficulty is inconsistent. Sudoku Sprint generates unique-solution puzzles at three difficulty levels, validates solutions, times each game, stores scores in MongoDB and shows a leaderboard. A solver visualizer shows how backtracking works.

## Stack
MongoDB Atlas, Express, React (Vite), Node.js

## Run
1. Create a free MongoDB Atlas cluster, add a database user, allow your IP, copy the connection string.
2. Backend:
   cd server && cp .env.example .env   (paste your MONGO_URI)
   npm install && npm start            (runs on http://localhost:5000)
3. Frontend (new terminal):
   cd client && npm install && npm run dev   (opens on http://localhost:5173)

## API
- GET  /api/generate?difficulty=easy|medium|hard
- POST /api/verify   {puzzle, board} -> wrong cells
- POST /api/solve    {puzzle} -> backtracking steps
- POST /api/scores   {playerName, timeSeconds, difficulty}
- GET  /api/scores?difficulty=  (top 10)

## Files
- server/sudoku.js  : all Sudoku logic (backtracking, unique-solution check)
- server/server.js  : Express routes + MongoDB model
- client/src/App.jsx: React UI
