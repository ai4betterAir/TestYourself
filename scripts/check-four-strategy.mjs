import assert from "node:assert/strict";
import { createFourPicker, fourLine, rankFourMoves } from "../js/four-strategy.js";

// Reference rules are intentionally independent of the game's line table.
const empty = () => Array(42).fill(0);
const columns = [0, 1, 2, 3, 4, 5, 6];
const legal = (board) => columns.filter((c) => !board[c]);
function drop(board, c, player) {
  const next = board.slice();
  let i = c;
  while (i < 35 && !board[i + 7]) i += 7;
  assert.equal(board[i], 0);
  next[i] = player;
  return next;
}
function won(board) {
  for (let i = 0; i < 42; i++) {
    if (!board[i]) continue;
    for (const [x, y] of [[0, 1], [1, 0], [1, 1], [-1, 1]]) {
      const end = i % 7 + 3 * x;
      if (end < 0 || end > 6) continue;
      const d = y * 7 + x;
      if (board[i + d] === board[i] && board[i + 2*d] === board[i] &&
          board[i + 3*d] === board[i]) return true;
    }
  }
  return false;
}
const wins = (board, player) => legal(board).filter((c) => won(drop(board, c, player)));
const position = (moves) => [...moves].reduce((b,c,i) => drop(b, +c, i % 2 + 1), empty());

const pick = createFourPicker();
const opening = rankFourMoves(empty(), 1);
const first = Array.from({ length: 3 }, () => pick(empty(), opening));
assert.equal(new Set(first).size, 3);
assert.deepEqual(rankFourMoves(position("010102"), 1), [0]);
assert.deepEqual(rankFourMoves(position("001122"), 1), [3]); // Win before blocking.
assert.deepEqual(rankFourMoves(position("0011225"), 2), [3]);
assert.deepEqual(rankFourMoves(position("162"), 2), [3]); // Stop a fork before it forms.
assert.deepEqual(rankFourMoves(position("1626"), 1), [3]); // Set up two wins.
assert.deepEqual(rankFourMoves(position("0101010"), 2), []);
assert.deepEqual(rankFourMoves(position("0101010"), 1), []);
assert.equal(pick(empty(), [6]), 6);
assert.equal(pick(empty(), [6]), 6);

// Enumerate all line shapes and check that the edges never wrap.
let lines = 0;
for (let i = 0; i < 42; i++) {
  for (const d of [1, 6, 7, 8]) {
    if (i + 3*d >= 42) continue;
    const board = empty();
    for (let j = 0; j <= 3; j++) board[i + d*j] = 2;
    assert.equal(Boolean(fourLine(board)), won(board));
    if (won(board)) lines++;
  }
}
assert.equal(lines, 69);

let seed = 12345;
function sample(list) {
  seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
  return list[Math.floor(seed / 2**32 * list.length)];
}
function outcome(board, player) {
  if (won(board)) return -1;
  const moves = legal(board);
  if (!moves.length) return 0;
  let best = -1;
  for (const c of moves) {
    best = Math.max(best, -outcome(drop(board, c, player), 3 - player));
    if (best === 1) break;
  }
  return best;
}
let tactical = 0, endgames = 0, support = 0;
for (let game = 0; game < 130; game++) {
  let board = empty();
  for (let i = 0; i < 42; i++) {
    const turn = i % 2 + 1;
    const immediate = wins(board, turn);
    const danger = wins(board, 3 - turn);
    const quiet = legal(board).filter((c) => !immediate.includes(c));
    const safe = quiet.filter((c) => !wins(drop(board, c, turn), 3 - turn).length);
    if (immediate.length || danger.length || i >= 36 ||
        (support < 50 && safe.length && safe.length < quiet.length)) {
      const choices = rankFourMoves(Object.freeze(board), turn, i >= 36 ? 2000 : 4);
      assert.ok(choices.length);
      for (const c of choices) {
        assert.ok(legal(board).includes(c));
        if (immediate.length) assert.ok(immediate.includes(c));
        else if (danger.length) assert.ok(danger.includes(c));
        else if (safe.length) assert.ok(safe.includes(c));
      }
      if (immediate.length || danger.length) tactical++;
      else if (safe.length && safe.length < quiet.length) support++;
      if (i >= 36 && !immediate.length) {
        const target = outcome(board, turn);
        for (const c of choices) {
          assert.ok(-outcome(drop(board, c, turn), 3 - turn) === target);
        }
        endgames++;
      }
    }
    if (!quiet.length) break;
    board = drop(board, sample(quiet), turn);
  }
}
assert.ok(tactical > 1000 && support >= 50 && endgames > 100);
console.log({ lines, tactical, support, endgames });
