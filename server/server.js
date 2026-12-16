require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const { generatePuzzle, solve, solveWithSteps } = require('./sudoku');

const app = express();
app.use(cors());          // lets the React app (another port) call this API
app.use(express.json());  // parses JSON request bodies

// ---------- MongoDB model: one document per finished game ----------
const Score = mongoose.model('Score', new mongoose.Schema({
  playerName: { type: String, required: true, trim: true, maxlength: 20 },
  timeSeconds: { type: Number, required: true, min: 1 },
  difficulty: { type: String, enum: ['easy', 'medium', 'hard'], required: true },
  createdAt: { type: Date, default: Date.now },
}));

const validGrid = g => Array.isArray(g) && g.length === 9 &&
  g.every(r => Array.isArray(r) && r.length === 9 && r.every(n => Number.isInteger(n) && n >= 0 && n <= 9));

// GET /api/generate?difficulty=easy|medium|hard -> new puzzle + its unique solution
app.get('/api/generate', (req, res) => {
  res.json(generatePuzzle(req.query.difficulty));
});

// POST /api/verify {puzzle, board} -> which filled cells are wrong
app.post('/api/verify', (req, res) => {
  const { puzzle, board } = req.body;
  if (!validGrid(puzzle) || !validGrid(board)) return res.status(400).json({ error: 'Invalid grid' });
  const solution = puzzle.map(r => [...r]);
  solve(solution);
  const wrongCells = [];
  let empty = 0;
  for (let r = 0; r < 9; r++)
    for (let c = 0; c < 9; c++) {
      if (!board[r][c]) empty++;
      else if (board[r][c] !== solution[r][c]) wrongCells.push({ row: r, col: c });
    }
  res.json({ correct: wrongCells.length === 0 && empty === 0, wrongCells, empty });
});

// POST /api/solve {puzzle} -> every backtracking step, for the visualizer
app.post('/api/solve', (req, res) => {
  if (!validGrid(req.body.puzzle)) return res.status(400).json({ error: 'Invalid grid' });
  res.json(solveWithSteps(req.body.puzzle));
});

// POST /api/scores {playerName, timeSeconds, difficulty} -> save a result
app.post('/api/scores', async (req, res) => {
  try {
    const s = await Score.create(req.body);
    res.status(201).json(s);
  } catch (e) { res.status(400).json({ error: e.message }); }
});

// GET /api/scores?difficulty=easy -> top 10 fastest times
app.get('/api/scores', async (req, res) => {
  const filter = ['easy', 'medium', 'hard'].includes(req.query.difficulty) ? { difficulty: req.query.difficulty } : {};
  res.json(await Score.find(filter).sort({ timeSeconds: 1 }).limit(10));
});

const PORT = process.env.PORT || 5000;
mongoose.connect(process.env.MONGO_URI)
  .then(() => app.listen(PORT, () => console.log('API running on http://localhost:' + PORT)))
  .catch(e => console.error('MongoDB connection failed:', e.message));
