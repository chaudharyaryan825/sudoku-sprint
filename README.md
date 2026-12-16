# Sudoku Sprint (MERN)

A timed Sudoku game with three difficulty levels, a MongoDB leaderboard and a visualiser that shows the backtracking solver step by step.

## Problem statement
Many Sudoku apps generate puzzles that may have more than one solution, show mistakes while the player types, and keep no record of times. Sudoku Sprint generates puzzles with exactly one solution at three levels, lets the player use a limited Check, verifies the board on the server, stores times in MongoDB and shows a top-10 leaderboard. A solver visualiser shows how backtracking works.

## Features
- Easy, medium and hard levels (45, 35 and 27 given cells)
- Every puzzle has exactly one solution
- Timer starts at the first digit entered
- Check: marks all wrong cells in red, limited to 3 uses per game
- Submit: rejects an incomplete or wrong board without showing the mistake
- Leaderboard: 10 fastest times for each level (a name must be typed to save a score)
- Watch solver: animated backtracking (green = placement, red = backtrack) with a speed slider

## Stack
MongoDB Atlas, Express, React (Vite), Node.js

## Run
1. Create a free MongoDB Atlas cluster, add a database user, allow your IP and copy the connection string.
2. Backend:
   ```
   cd server
   cp .env.example .env      (then paste your MONGO_URI into .env)
   npm install
   npm start                 (runs on http://localhost:5000)
   ```
3. Frontend (new terminal):
   ```
   cd client
   npm install
   npm run dev               (opens on http://localhost:5173)
   ```

## API
- GET  /api/generate?difficulty=easy|medium|hard
- POST /api/verify   {puzzle, board} -> wrong cells
- POST /api/solve    {puzzle} -> backtracking steps
- POST /api/scores   {playerName, timeSeconds, difficulty}
- GET  /api/scores?difficulty=  (top 10)

## Files
- server/sudoku.js   : all Sudoku logic (backtracking, unique-solution check)
- server/server.js   : Express routes and MongoDB model
- client/src/App.jsx : React UI
- Sudoku Sprint Project Report.pdf : project report
- Sudoku Sprint Presentation.pptx  : presentation

## Author
Aryan Chaudhary, MCA, KIET Group of Institutions (Web Development-II, CA222B)
