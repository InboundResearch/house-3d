export const MOBILE_DRAW_TILES = 384;

const INITIAL_DRAW_TILES = 220;
const CONSERVATIVE_DRAW_TILES = INITIAL_DRAW_TILES / 2;
const MIN_DRAW_TILES = CONSERVATIVE_DRAW_TILES / 2;
const SLOW_FENCE_MS = 55;
const PRESSURE_LIMIT = 3;
const HEADROOM_LIMIT = 12;
const HEADROOM_PENALTY = 4;
const DRAW_TILE_STEP = 96;

export class MobileTileBudget {
  constructor(recovering) {
    this.maxTiles = recovering ? MIN_DRAW_TILES : MOBILE_DRAW_TILES;
    this.tiles = Math.min(INITIAL_DRAW_TILES, this.maxTiles);
    this.pressure = 0;
    this.headroom = 0;
  }

  limit(paced) {
    return paced ? Math.min(this.tiles, CONSERVATIVE_DRAW_TILES) : this.tiles;
  }

  completed(waitMs) {
    // Fence timing includes the wait for an animation frame to poll it.
    // A late poll costs several good completions. Repeated pressure still
    // halves the batch before the queue can try growing it again.
    if (waitMs >= SLOW_FENCE_MS) {
      this.headroom = Math.max(0, this.headroom - HEADROOM_PENALTY);
      if (++this.pressure === PRESSURE_LIMIT) {
        this.tiles = Math.max(MIN_DRAW_TILES, Math.floor(this.tiles / 2));
        this.pressure = 0;
        this.headroom = 0;
      }
      return;
    }

    this.pressure = Math.max(0, this.pressure - 1);
    if (this.tiles < this.maxTiles && ++this.headroom === HEADROOM_LIMIT) {
      this.tiles = Math.min(this.maxTiles, this.tiles + Math.min(DRAW_TILE_STEP, this.tiles));
      this.headroom = 0;
    }
  }
}
