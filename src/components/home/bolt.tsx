type Point = [number, number];

// Fixed seed: the server renders the same bolt every time, so no client code is needed.
function createRandom(seed: number) {
  let s = seed;
  return () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
}

function fracture(a: Point, b: Point, spread: number, rand: () => number): Point[] {
  let pts: Point[] = [a, b];
  for (let level = 0, d = spread; level < 6; level++, d *= 0.52) {
    const next: Point[] = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      const [x1, y1] = pts[i - 1];
      const [x2, y2] = pts[i];
      const len = Math.hypot(x2 - x1, y2 - y1) || 1;
      const off = (rand() - 0.5) * 2 * d;
      next.push([(x1 + x2) / 2 - ((y2 - y1) / len) * off, (y1 + y2) / 2 + ((x2 - x1) / len) * off], pts[i]);
    }
    pts = next;
  }
  return pts;
}

const toPath = (pts: Point[]) => "M" + pts.map(([x, y]) => `${x.toFixed(1)} ${y.toFixed(1)}`).join("L");

function buildBolt() {
  const rand = createRandom(4217);
  const upper = fracture([770, 40], [500, 480], 70, rand);
  const lower = fracture([500, 480], [285, 960], 70, rand);
  const branches: string[] = [];
  const branch = (from: Point[], at: number, dx: number, dy: number) => {
    const origin = from[Math.floor(from.length * at)];
    const pts = fracture(origin, [origin[0] + dx, origin[1] + dy], 32, rand);
    branches.push(toPath(pts));
    const mid = pts[Math.floor(pts.length * 0.55)];
    branches.push(toPath(fracture(mid, [mid[0] + dx * 0.35, mid[1] + dy * 0.8], 18, rand)));
  };
  branch(upper, 0.2, 170, 90);
  branch(upper, 0.45, -190, -60);
  branch(upper, 0.7, 210, 40);
  branch(lower, 0.25, -200, 80);
  branch(lower, 0.45, 170, 190);
  branch(lower, 0.7, 120, 200);
  return { trunk: toPath([...upper, ...lower.slice(1)]), branches };
}

const bolt = buildBolt();

function Strokes({ trunk, thin, id }: { trunk: number; thin: number; id: string }) {
  return (
    <svg viewBox="0 0 1000 1000" className="absolute inset-0 size-full overflow-visible" fill="none" strokeLinejoin="round">
      <defs>
        <linearGradient id={id} x1="770" y1="40" x2="285" y2="960" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FF4D6A" />
          <stop offset=".42" stopColor="#D94DFF" />
          <stop offset=".6" stopColor="#8A6BFF" />
          <stop offset="1" stopColor="#3D6BFF" />
        </linearGradient>
      </defs>
      <g stroke={`url(#${id})`}>
        <path d={bolt.trunk} strokeWidth={trunk} />
        {bolt.branches.map((d, i) => (
          <path key={i} d={d} strokeWidth={thin} opacity={i % 2 ? 0.55 : 0.8} />
        ))}
      </g>
    </svg>
  );
}

export function Bolt() {
  return (
    <div className="pointer-events-none absolute top-1/2 left-1/2 aspect-square w-[min(980px,125svh)] -translate-x-1/2 -translate-y-1/2 opacity-(--bolt-opacity) [mask-image:radial-gradient(52%_52%_at_50%_50%,#000_35%,transparent_95%)]">
      <div className="bolt-glow absolute inset-0 blur-[34px]">
        <Strokes trunk={46} thin={14} id="bolt-wide" />
      </div>
      <div className="bolt-glow absolute inset-0 blur-[9px]">
        <Strokes trunk={11} thin={5} id="bolt-near" />
      </div>
      <div className="bolt-core absolute inset-0">
        <Strokes trunk={2.6} thin={1.3} id="bolt-core" />
      </div>
    </div>
  );
}
