import assert from "node:assert/strict";
import { bestTicMoves, createTicOpponent, ticLine } from "../js/tic-strategy.js";

// Independent checks using one bit per square, starting with the top left.
const lines = [7, 56, 448, 73, 146, 292, 273, 84];
const wins = (mask) => lines.some((line) => (mask & line) === line);
const fromMask = (x, o) => Array.from({ length: 9 }, (_, i) =>
  (x >> i) & 1 ? 1 : (o >> i) & 1 ? 2 : 0
);

const opponent = createTicOpponent();
assert.deepEqual(bestTicMoves([1,0,0,0,0,0,0,0,0], 2), [4]);
assert.deepEqual(bestTicMoves([1,0,0,0,2,0,0,0,1], 2), [1,3,5,7]);
assert.deepEqual(bestTicMoves([1,1,0,2,2,0,1,0,0], 2), [5]);
assert.deepEqual(bestTicMoves([1,1,0,0,2,0,0,0,0], 2), [2]);

// Check every legal position, even those created by earlier mistakes.
const visited = new Set();
function check(x, o, turn) {
  const key = x * 512 + o;
  if (visited.has(key)) return;
  visited.add(key);
  const board = Object.freeze(fromMask(x, o));
  const moves = bestTicMoves(board, turn);
  assert.equal(Boolean(ticLine(board)), wins(x) || wins(o));
  if (wins(x) || wins(o) || (x | o) === 511) {
    assert.equal(moves.length, 0);
    assert.equal(opponent(board, turn), undefined);
    return;
  }
  const pick = opponent(board, turn);
  assert.ok(moves.includes(pick));
  const again = opponent(board, turn);
  assert.ok(moves.includes(again));
  if (moves.length > 1) assert.notEqual(again, pick);
  const own = turn === 1 ? x : o;
  const canWin = board.some((v, i) => !v && wins(own | (1 << i)));
  for (const i of moves) {
    assert.equal(board[i], 0);
    if (canWin) assert.ok(wins(own | (1 << i)));
  }
  board.forEach((v, i) => {
    if (v) return;
    if (turn === 1) check(x | (1 << i), o, 2);
    else check(x, o | (1 << i), 1);
  });
}
check(0, 0, 1);
assert.equal(visited.size, 5478);
console.log(visited.size, "legal positions checked");

// Explore all human moves and every possible tie-break by the computer.
for (const cpu of [1, 2]) {
  let victories = 0, draws = 0;
  function play(x, o, turn) {
    assert.ok(!wins(cpu === 1 ? o : x), "A human win was reachable");
    if (wins(cpu === 1 ? x : o)) return victories++;
    if ((x | o) === 511) return draws++;
    const board = fromMask(x, o);
    const choices = turn === cpu
      ? bestTicMoves(board, turn)
      : board.flatMap((v, i) => v ? [] : [i]);
    assert.ok(choices.length);
    for (const i of choices) {
      if (turn === 1) play(x | (1 << i), o, 2);
      else play(x, o | (1 << i), 1);
    }
  }
  play(0, 0, 1);
  assert.ok(victories && draws);
  console.log("Computer as", cpu === 1 ? "X" : "O", { victories, draws, losses: 0 });
}
