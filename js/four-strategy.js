// Board indices run from top left to bottom right, as in the game UI.
const order = [3, 2, 4, 1, 5, 0, 6];
const lines = [];
const through = Array.from({ length: 42 }, () => []);
for (let i = 0; i < 42; i++) {
  for (const direction of [1, 7, 6, 8]) {
    if (i + 3 * direction >= 42) continue;
    if (direction === 6 && i % 7 < 3) continue;
    if ((direction === 1 || direction === 8) && i % 7 > 3) continue;
    const line = [i, i + direction, i + 2 * direction, i + 3 * direction];
    for (const square of line) through[square].push(lines.length);
    lines.push(line);
  }
}

export function fourLine(board) {
  return lines.find(([a, b, c, d]) =>
    board[a] && board[a] === board[b] && board[a] === board[c] && board[a] === board[d]
  );
}

// Count each player's counters in each of the 69 possible lines. A blue
// counter adds 1 and an orange one adds 5, so mixed lines score zero.
const weight = new Int16Array(21);
weight[1] = 1;
weight[2] = 9;
weight[3] = 44;
weight[5] = -1;
weight[10] = -9;
weight[15] = -44;
const WIN = 100000;
const LIMIT = 2 * WIN;
const timeout = Symbol("budget");

// Seven bits per column: the highest set bit is the next available slot,
// and each occupied slot below encodes its colour. All 49 bits fit exactly
// in a JS number. A given position always has the same turn within a search.
const bit = Array.from({ length: 42 }, (_, i) =>
  2 ** ((i % 7) * 7 + 5 - Math.floor(i / 7))
);

export function rankFourMoves(board, turn, budgetMs = 280) {
  if (fourLine(board)) return [];
  const next = [35, 36, 37, 38, 39, 40, 41];
  const counts = new Uint8Array(lines.length);
  const deadline = performance.now() + budgetMs;
  let score = 0, key = 0, remaining = 42, nodes = 0;
  function update(square, player, sign) {
    const increment = (player === 1 ? 1 : 5) * sign;
    const indices = through[square];
    for (let i = 0; i < indices.length; i++) {
      const id = indices[i];
      score -= weight[counts[id]];
      counts[id] += increment;
      score += weight[counts[id]];
    }
    // Adding one slot raises the column's marker and stores the new colour.
    key += bit[square] * player * sign;
    next[square % 7] -= 7 * sign;
  }
  for (let c = 0; c < 7; c++) {
    key += bit[35 + c];
    while (next[c] >= 0 && board[next[c]]) {
      update(next[c], board[next[c]], 1);
      remaining--;
    }
  }
  if (!remaining) return [];

  function winsAt(square, target) {
    const indices = through[square];
    for (let i = 0; i < indices.length; i++) {
      if (counts[indices[i]] === target) return true;
    }
    return false;
  }
  const legal = order.filter((c) => next[c] >= 0);
  const wins = legal.filter((c) => winsAt(next[c], turn === 1 ? 3 : 15));
  if (wins.length) return wins;
  const blocks = legal.filter((c) => winsAt(next[c], turn === 1 ? 15 : 3));
  if (blocks.length) return blocks;

  // A drop can make the square above it playable for the opponent.
  const safe = legal.filter((c) =>
    next[c] < 7 || !winsAt(next[c] - 7, turn === 1 ? 15 : 3)
  );
  const candidates = safe.length ? safe : legal;
  if (candidates.length === 1) return candidates;
  // Choose among the central openings when there are no threats.
  if (remaining === 42) return [3, 2, 4];

  const cache = new Map();
  function search(player, depth, ply, alpha, beta) {
    if ((++nodes & 511) === 0 && performance.now() >= deadline) throw timeout;
    if (ply === remaining) return 0;
    const prior = cache.get(key);
    if (prior && prior.depth >= depth) {
      if (prior.bound === 0 || (prior.bound > 0 && prior.value >= beta) ||
          (prior.bound < 0 && prior.value <= alpha)) return prior.value;
    }
    const mine = player === 1 ? 3 : 15;
    const theirs = player === 1 ? 15 : 3;
    let forced = -1, threats = 0;
    for (let c = 0; c < 7; c++) {
      const square = next[c];
      if (square < 0) continue;
      if (winsAt(square, mine)) return WIN - ply - 1;
      if (winsAt(square, theirs)) {
        forced = c;
        threats++;
      }
    }
    if (threats > 1) return -WIN + ply + 2;
    // Follow forced replies even at the depth boundary.
    if (depth <= 0 && !threats) return player === 1 ? score : -score;

    let best = -LIMIT, bestColumn = -1;
    const first = threats ? forced : prior?.column;
    for (let j = first == null ? 0 : -1; j < 7; j++) {
      const c = j === -1 ? first : order[j];
      if (next[c] < 0 || (j >= 0 && c === first)) continue;
      const square = next[c];
      update(square, player, 1);
      const value = -search(3 - player, depth - 1, ply + 1, -beta, -alpha);
      update(square, player, -1);
      if (value > best) {
        best = value;
        bestColumn = c;
      }
      if (threats || best >= beta) break;
      if (best > alpha) alpha = best;
    }
    if (cache.size < 80000 || prior) {
      cache.set(key, {
        depth, value: best, column: bestColumn,
        bound: best >= beta ? 1 : best <= alpha ? -1 : 0,
      });
    }
    return best;
  }

  // Each candidate receives a full search window so a cutoff cannot make
  // a weak move look tied. Only use the last fully completed depth.
  let choices = candidates;
  for (let depth = 1; depth <= Math.min(12, remaining); depth++) {
    try {
      const ranked = candidates.map((column) => {
        const square = next[column];
        update(square, turn, 1);
        const value = -search(3 - turn, depth - 1, 1, -LIMIT, LIMIT);
        update(square, turn, -1);
        return { column, value };
      });
      ranked.sort((a, b) => b.value - a.value);
      const best = ranked[0].value;
      const decided = Math.abs(best) > WIN / 2 || depth === remaining;
      const margin = decided ? 0 : remaining >= 37 ? 12 : 4;
      choices = ranked.filter(({ value }) => value >= best - margin).map(({ column }) => column);
      if (decided) break;
    } catch (error) {
      if (error !== timeout) throw error;
      break;
    }
  }
  return choices;
}

// Prefer fresh replies to a familiar position. Never widen the set of
// candidates to avoid repeating a forced block or win.
export function createFourPicker() {
  const history = new Map();
  return (board, choices) => {
    if (choices.length < 2) return choices[0];
    const key = board.join("");
    const recent = history.get(key) || [];
    const fresh = choices.filter((c) => !recent.includes(c));
    const options = fresh.length ? fresh : choices.filter((c) => c !== recent[0]);
    const column = options[Math.floor(Math.random() * options.length)];
    history.set(key, [column, ...recent.slice(0, 1)]);
    return column;
  };
}
