// Squares are numbered left to right. X is 1 and O is 2.
const lines = [
  [0, 1, 2], [3, 4, 5], [6, 7, 8],
  [0, 3, 6], [1, 4, 7], [2, 5, 8],
  [0, 4, 8], [2, 4, 6],
];

export function ticLine(board) {
  return lines.find(([a, b, c]) =>
    board[a] && board[a] === board[b] && board[b] === board[c]
  );
}

// Negamax scores each position from the side about to move. The number
// of empty squares breaks ties in favour of winning sooner or losing later.
const positions = new Map();
function solve(board, turn) {
  const key = turn + board.join("");
  if (positions.has(key)) return positions.get(key);
  const empty = board.filter((value) => value === 0).length;
  if (ticLine(board)) return { score: -1 - empty, moves: [] };
  if (!empty) return { score: 0, moves: [] };

  let score = -Infinity;
  const moves = [];
  for (let i = 0; i < 9; i++) {
    if (board[i]) continue;
    board[i] = turn;
    const value = -solve(board, 3 - turn).score;
    board[i] = 0;
    if (value > score) {
      score = value;
      moves.length = 0;
    }
    if (value === score) moves.push(i);
  }
  const result = { score, moves };
  positions.set(key, result);
  return result;
}

export function bestTicMoves(board, turn) {
  return solve(board.slice(), turn).moves.slice();
}

// Vary repeated positions across rematches without ever picking a weaker
// move. Keep this history in the current page only.
export function createTicOpponent() {
  const lastMove = new Map();
  return (board, turn) => {
    const moves = bestTicMoves(board, turn);
    if (moves.length < 2) return moves[0];
    const key = turn + board.join("");
    const previous = lastMove.get(key);
    const choices = moves.filter((move) => move !== previous);
    const move = choices[Math.floor(Math.random() * choices.length)];
    lastMove.set(key, move);
    return move;
  };
}
