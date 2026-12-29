---
title: Sudoku Solver
shortTitle: Sudoku Solver
summary: "An interactive Sudoku solver that uses recursive backtracking to complete a 9×9 puzzle instantly or replay the recorded placements through a simple visual interface."
seoDescription: "An interactive Next.js Sudoku solver that uses recursive backtracking for 9×9 puzzles and replays recorded placements through an animated board."
year: "2024"
type: "Interactive algorithm visualisation"
role: "Sole developer"
featured: false
order: 9
draft: false
listed: false
accent: "#b86fa6"
technologies:
  - Next.js 15
  - React 19
  - TypeScript
  - Tailwind CSS
repoUrl: https://github.com/gabrieldorosh/sudoku_solver
coverAlt: "A Sudoku board part-way through being solved, with the given numbers in black and the placed numbers in pink."
---

## Goal

I built this small web tool to show how a recursive backtracking algorithm works on a Sudoku board. You can solve a puzzle straight away or watch the attempted placements play back one at a time. The visual mode is meant for anyone learning how a depth-first search works.

## Algorithm

The solver scans the board row by row until it finds an empty cell. It tries the values 1 to 9 and rejects any that already appear in the same row, column or 3×3 box.

When a value fits, the solver places it and moves on to the next empty cell. If it reaches a dead end, it resets the cell and tries the next value. It returns the first solution it finds, or reports that there isn't one once every option has been tried.

## Interface

Each cell takes a value from 1 to 9 or can be left blank. Solve completes the puzzle, Clear resets the board, and Animate switches between instant and visual solving. During an animation the board can't be edited, and the current row, column, box and new number are highlighted.

It still needs better checks on the starting numbers. A full board with mistakes in it isn't always rejected.

## Animated solving

The animation replays the placements recorded while the solver runs. Backtrack removals are not recorded, so the playback is an illustration of attempted placements rather than a complete trace of the algorithm. Recording those removals would make the failed branches much easier to follow.

## Reflection

The solver lives in `lib/sudokuSolver.ts`, separate from the React interface and animation state. The tricky part was that the solver changes the board as it searches, while the animation needs a reliable sequence of steps to show.

Next, I'd check puzzles before solving them, add automated tests and accessible cell labels, and let you change the animation speed.
