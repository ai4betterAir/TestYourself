import { rankFourMoves } from "./four-strategy.js?v=1";

self.onmessage = ({ data: { board, turn } }) => {
  self.postMessage(rankFourMoves(board, turn));
};
