# Viva Q&A: Sudoku Sprint

**Q1. What is MERN? Where is each part used?**
MongoDB stores scores, Express defines the API routes, React is the UI, Node runs the backend JavaScript.

**Q2. Why MongoDB?** Each score is one independent document (name, time, difficulty, date), no joins needed. Sorting by time and limiting to 10 is a single query.

**Q3. What is Express?** A Node framework that maps URLs and HTTP methods (GET /api/generate) to functions.

**Q4. What is CORS and why enabled?** React runs on port 5173 and the API on 5000. Browsers block cross-origin calls unless the server allows them; `cors()` does that.

**Q5. What is Mongoose / a schema?** Mongoose is the library that connects Node to MongoDB. The schema defines fields and validation (name max 20 chars, difficulty must be easy/medium/hard).

**Q6. What does express.json() do?** Parses JSON request bodies into req.body.

**Q7. GET vs POST here?** GET reads (generate puzzle, leaderboard). POST sends data (verify board, save score).

**Q8. How is a puzzle generated?** Fill an empty grid with backtracking using random candidate order, then remove cells one by one.

**Q9. How do you ensure one solution?** After removing a cell, `countSolutions` counts solutions and stops at 2. If more than 1, the cell is put back.

**Q10. Explain the backtracking.** Pick an empty cell, try 1-9 that obey row/column/box rules, recurse. If no number fits, undo the last placement and try the next number.

**Q11. Time complexity?** Worst case exponential (about 9^empty cells), but constraint checks and choosing the cell with fewest candidates prune it heavily in practice.

**Q12. How does wrong-move detection work?** The frontend compares the typed number to the solution grid returned by /api/generate; mismatch turns the cell red.

**Q13. How does Submit work?** The server solves the original puzzle, compares every filled cell, and returns the list of wrong cells for the frontend to highlight.

**Q14. How does the visualizer work?** The server records every placement and backtrack as a step. React replays them on a timer: green for placement, red for backtrack.

**Q15. What does async/await do?** Lets the code wait for a fetch or database call to finish without blocking the UI/server.

**Q16. Limitation you know about?** The solution is sent to the browser, so a determined user could read it. A production app would keep it server-side. Scores also come from the client without login.
