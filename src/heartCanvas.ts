export interface HeartPoint {
  x: number;
  y: number;
  color: string;
  fontSize: number;
  word: string;
  angle: number;
}

const COLORS = [
  '#e91e8c', '#c2185b', '#f06292', '#f48fb1',
  '#ad1457', '#ff4081', '#ff80ab', '#d81b60',
];

const WORDS = ['I', 'love', 'you'];

function insideHeart(x: number, y: number): boolean {
  const lhs = Math.pow(x * x + y * y - 1, 3);
  const rhs = x * x * Math.pow(y, 3);
  return lhs <= rhs;
}

class SpatialGrid {
  private cells: Map<string, HeartPoint[]> = new Map();
  private cellSize: number;
  constructor(cellSize: number) { this.cellSize = cellSize; }
  private key(cx: number, cy: number): string { return `${cx},${cy}`; }
  add(p: HeartPoint): void {
    const k = this.key(Math.floor(p.x / this.cellSize), Math.floor(p.y / this.cellSize));
    if (!this.cells.has(k)) this.cells.set(k, []);
    this.cells.get(k)!.push(p);
  }
  tooClose(px: number, py: number, minDist: number): boolean {
    const cx = Math.floor(px / this.cellSize);
    const cy = Math.floor(py / this.cellSize);
    for (let dx = -2; dx <= 2; dx++) {
      for (let dy = -2; dy <= 2; dy++) {
        const neighbors = this.cells.get(this.key(cx + dx, cy + dy));
        if (!neighbors) continue;
        for (const n of neighbors) {
          const ddx = n.x - px, ddy = n.y - py;
          if (ddx * ddx + ddy * ddy < minDist * minDist) return true;
        }
      }
    }
    return false;
  }
}

export function generateHeartPoints(canvasSize: number): HeartPoint[] {
  const points: HeartPoint[] = [];
  const minDist = 17;
  const grid = new SpatialGrid(minDist);
  let attempts = 0;

  while (attempts < 600000) {
    attempts++;
    const px = Math.random() * canvasSize;
    const py = Math.random() * canvasSize;

    // Verified mapping: scale=2.6, y-center=0.5 → correct heart with two bumps
    const hx =  ((px / canvasSize) - 0.5) * 2.6;
    const hy = -((py / canvasSize) - 0.5) * 2.6;

    if (!insideHeart(hx, hy)) continue;
    if (grid.tooClose(px, py, minDist)) continue;

    const p: HeartPoint = {
      x: px,
      y: py,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      fontSize: 12 + Math.random() * 5,
      word: WORDS[points.length % 3],
      angle: (Math.random() - 0.5) * 0.35,
    };
    points.push(p);
    grid.add(p);
  }

  points.sort(() => Math.random() - 0.5);
  return points;
}

export function drawHeartText(
  canvas: HTMLCanvasElement,
  points: HeartPoint[],
  progress: number,
): void {
  const dpr = window.devicePixelRatio || 1;
  const W = canvas.clientWidth;
  const H = canvas.clientHeight;
  canvas.width  = W * dpr;
  canvas.height = H * dpr;
  const ctx = canvas.getContext('2d')!;
  ctx.scale(dpr, dpr);
  ctx.clearRect(0, 0, W, H);

  const genSize: number = canvas.dataset.genSize ? parseFloat(canvas.dataset.genSize) : W;
  const scale = W / genSize;
  const visibleCount = Math.floor(points.length * progress);

  for (let i = 0; i < visibleCount; i++) {
    const p = points[i];
    ctx.save();
    ctx.translate(p.x * scale, p.y * scale);
    ctx.rotate(p.angle);
    ctx.font = `bold ${p.fontSize * scale}px 'VT323', monospace`;
    ctx.fillStyle = p.color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(p.word, 0, 0);
    ctx.restore();
  }
}