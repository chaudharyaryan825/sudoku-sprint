// ---------- Sudoku logic (pure backtracking, no database) ----------
const MAX_NODES = 300000; // safety cap for the visualizer solver
const MAX_STEPS = 4000;   // steps sent to the browser for animation

// Can value v be placed at (r,c) without breaking row / column / 3x3 box rules?
function isValid(g, r, c, v) {
  for (let i = 0; i < 9; i++) if (g[r][i] === v || g[i][c] === v) return false;
  const br = r - (r % 3), bc = c - (c % 3);
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++) if (g[br + i][bc + j] === v) return false;
  return true;
}

function candidates(g, r, c) {
  const out = [];
  for (let v = 1; v <= 9; v++) if (isValid(g, r, c, v)) out.push(v);
  return out;
}

function shuffle(a) {
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// Backtracking solver. Picks the empty cell with the fewest candidates (faster).
// random=true tries candidates in random order -> used to build a random full grid.
function solve(g, random = false) {
  let best = null, bestC = null;
  for (let r = 0; r < 9; r++)
    for (let c = 0; c < 9; c++)
      if (!g[r][c]) {
        const cand = candidates(g, r, c);
        if (cand.length === 0) return false; // dead end -> backtrack
        if (!bestC || cand.length < bestC.length) { best = [r, c]; bestC = cand; }
      }
  if (!best) return true; // no empty cell left -> solved
  for (const v of random ? shuffle(bestC) : bestC) {
    g[best[0]][best[1]] = v;
    if (solve(g, random)) return true;
    g[best[0]][best[1]] = 0; // undo (backtrack)
  }
  return false;
}

// Counts solutions, stops as soon as `limit` is reached (we only need to know 0, 1 or 2+).
function countSolutions(g, limit = 2) {
  let best = null, bestC = null;
  for (let r = 0; r < 9; r++)
    for (let c = 0; c < 9; c++)
      if (!g[r][c]) {
        const cand = candidates(g, r, c);
        if (cand.length === 0) return 0;
        if (!bestC || cand.length < bestC.length) { best = [r, c]; bestC = cand; }
      }
  if (!best) return 1;
  let n = 0;
  for (const v of bestC) {
    g[best[0]][best[1]] = v;
    n += countSolutions(g, limit - n);
    g[best[0]][best[1]] = 0;
    if (n >= limit) break;
  }
  return n;
}

const REMOVE = { easy: 36, medium: 46, hard: 54 }; // cells to blank out

// 1) build a random full grid  2) remove cells one by one, keeping a removal
// only if the puzzle still has EXACTLY ONE solution.
function generatePuzzle(difficulty = 'medium') {
  const solution = Array.from({ length: 9 }, () => Array(9).fill(0));
  solve(solution, true);
  const puzzle = solution.map(r => [...r]);
  const target = REMOVE[difficulty] || REMOVE.medium;
  const cells = shuffle([...Array(81).keys()]);
  let removed = 0;
  for (const k of cells) {
    if (removed >= target) break;
    const r = Math.floor(k / 9), c = k % 9, keep = puzzle[r][c];
    puzzle[r][c] = 0;
    if (countSolutions(puzzle.map(row => [...row]), 2) !== 1) puzzle[r][c] = keep;
    else removed++;
  }
  return { puzzle, solution };
}

// Plain row-by-row backtracking that RECORDS every move, so the browser can animate it.
// step = [row, col, value, 1]  -> placed a number
// step = [row, col, 0, 0]      -> backtracked (removed it)
function solveWithSteps(grid) {
  const g = grid.map(r => [...r]);
  const steps = [];
  let placements = 0, backtracks = 0, nodes = 0, truncated = false;
  function go() {
    let r = -1, c = -1;
    outer: for (let i = 0; i < 9; i++)
      for (let j = 0; j < 9; j++) if (!g[i][j]) { r = i; c = j; break outer; }
    if (r < 0) return true;
    for (let v = 1; v <= 9; v++) {
      if (!isValid(g, r, c, v)) continue;
      if (++nodes > MAX_NODES) { truncated = true; return false; }
      g[r][c] = v; placements++;
      if (steps.length < MAX_STEPS) steps.push([r, c, v, 1]);
      if (go()) return true;
      if (truncated) return false;
      g[r][c] = 0; backtracks++;
      if (steps.length < MAX_STEPS) steps.push([r, c, 0, 0]);
    }
    return false;
  }
  go();
  const solution = grid.map(r => [...r]);
  solve(solution); // fast solver gives the final answer even if animation was capped
  return { steps, placements, backtracks, solution, capped: steps.length >= MAX_STEPS };
}

module.exports = { generatePuzzle, solve, solveWithSteps, countSolutions };
