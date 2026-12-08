/**
 * Educational diagram library — all diagrams are hand-coded SVG.
 *
 * Every diagram is drawn from exact geometry (positions computed from the data
 * structure), so labels and arrows are always correct. The same geometry is
 * rendered in two styles:
 *   - "notebook": ruled white paper, blue-pen structure, red-pen annotations
 *   - "exam":     clean black-and-white version to reproduce in an answer sheet
 *
 * To add a diagram: write a component below and register it in `DIAGRAMS`.
 * Lessons reference diagrams by id (DiagramRef.id or [[diagram:id]] in markdown).
 */
import { createContext, ReactNode, useContext, useId } from "react";

export type DiagramVariant = "notebook" | "exam";

interface Ctx {
  rough?: string; // filter url for hand-drawn wobble
  arrowBlue: string;
  arrowRed: string;
}
const DCtx = createContext<Ctx>({ arrowBlue: "", arrowRed: "" });

// ───────────────────────── Frame ─────────────────────────

function Frame({ w, h, variant, title, children }: { w: number; h: number; variant: DiagramVariant; title: string; children: ReactNode }) {
  const uid = useId().replace(/:/g, "");
  const ctx: Ctx = {
    rough: variant === "notebook" ? `url(#rough-${uid})` : undefined,
    arrowBlue: `url(#ab-${uid})`,
    arrowRed: `url(#ar-${uid})`,
  };
  return (
    <svg className={`dg dg-${variant}`} viewBox={`0 0 ${w} ${h}`} role="img" aria-label={title} preserveAspectRatio="xMidYMid meet">
      <defs>
        <filter id={`rough-${uid}`} filterUnits="userSpaceOnUse" x={-20} y={-20} width={w + 40} height={h + 40}>
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="3" />
          <feDisplacementMap in="SourceGraphic" scale="2.2" />
        </filter>
        <marker id={`ab-${uid}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="dg-ink-fill" />
        </marker>
        <marker id={`ar-${uid}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" className="dg-red-fill" />
        </marker>
        <pattern id={`ruled-${uid}`} width="24" height="24" patternUnits="userSpaceOnUse">
          <line x1="0" y1="23.5" x2="24" y2="23.5" className="dg-rule" />
        </pattern>
      </defs>
      <rect x="0" y="0" width={w} height={h} className="dg-paper" />
      {variant === "notebook" && (
        <>
          <rect x="0" y="0" width={w} height={h} fill={`url(#ruled-${uid})`} />
          <line x1="34" y1="0" x2="34" y2={h} className="dg-margin" />
        </>
      )}
      <DCtx.Provider value={ctx}>{children}</DCtx.Provider>
    </svg>
  );
}

// ───────────────────────── Primitives ─────────────────────────

type Tone = "ink" | "red";

function Txt({ x, y, children, tone = "ink", size = 15, anchor = "middle", weight }: { x: number; y: number; children: ReactNode; tone?: Tone; size?: number; anchor?: "start" | "middle" | "end"; weight?: number }) {
  return (
    <text x={x} y={y} className={`dg-text dg-${tone}-text`} fontSize={size} textAnchor={anchor} dominantBaseline="central" fontWeight={weight}>
      {children}
    </text>
  );
}

function Line({ x1, y1, x2, y2, tone = "ink", arrow, dashed, width }: { x1: number; y1: number; x2: number; y2: number; tone?: Tone; arrow?: "end" | "both"; dashed?: boolean; width?: number }) {
  const c = useContext(DCtx);
  const m = tone === "red" ? c.arrowRed : c.arrowBlue;
  return (
    <line
      x1={x1}
      y1={y1}
      x2={x2}
      y2={y2}
      className={`dg-stroke dg-${tone}`}
      strokeDasharray={dashed ? "5 4" : undefined}
      strokeWidth={width}
      markerEnd={arrow ? m : undefined}
      markerStart={arrow === "both" ? m : undefined}
      filter={c.rough}
    />
  );
}

function Path({ d, tone = "ink", arrow, dashed }: { d: string; tone?: Tone; arrow?: boolean; dashed?: boolean }) {
  const c = useContext(DCtx);
  return (
    <path
      d={d}
      fill="none"
      className={`dg-stroke dg-${tone}`}
      strokeDasharray={dashed ? "5 4" : undefined}
      markerEnd={arrow ? (tone === "red" ? c.arrowRed : c.arrowBlue) : undefined}
      filter={c.rough}
    />
  );
}

function Circle({ x, y, r = 18, label, mark, tone = "ink", size }: { x: number; y: number; r?: number; label?: ReactNode; mark?: boolean; tone?: Tone; size?: number }) {
  const c = useContext(DCtx);
  return (
    <g>
      <circle cx={x} cy={y} r={r} className={`dg-node ${mark ? "dg-node-mark" : ""} dg-${tone}`} filter={c.rough} />
      {label !== undefined && (
        <Txt x={x} y={y} size={size ?? 15} weight={600}>
          {label}
        </Txt>
      )}
    </g>
  );
}

function Rect({ x, y, w, h, label, tone = "ink", mark, size, dashed }: { x: number; y: number; w: number; h: number; label?: ReactNode; tone?: Tone; mark?: boolean; size?: number; dashed?: boolean }) {
  const c = useContext(DCtx);
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={3} className={`dg-node ${mark ? "dg-node-mark" : ""} dg-${tone}`} strokeDasharray={dashed ? "5 4" : undefined} filter={c.rough} />
      {label !== undefined && (
        <Txt x={x + w / 2} y={y + h / 2} size={size ?? 14} tone={tone}>
          {label}
        </Txt>
      )}
    </g>
  );
}

/** Line between two circles, trimmed so it starts/ends at the circle edges. */
function Link({ a, b, r = 18, arrow, tone = "ink", dashed, label, labelTone = "red" }: { a: P; b: P; r?: number; arrow?: boolean; tone?: Tone; dashed?: boolean; label?: string; labelTone?: Tone }) {
  const dx = b.x - a.x,
    dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const ux = dx / len,
    uy = dy / len;
  const x1 = a.x + ux * r,
    y1 = a.y + uy * r,
    x2 = b.x - ux * (r + (arrow ? 1 : 0)),
    y2 = b.y - uy * (r + (arrow ? 1 : 0));
  const mx = (a.x + b.x) / 2,
    my = (a.y + b.y) / 2;
  return (
    <g>
      <Line x1={x1} y1={y1} x2={x2} y2={y2} arrow={arrow ? "end" : undefined} tone={tone} dashed={dashed} />
      {label && (
        <g>
          <rect x={mx - 11 - uy * 12} y={my - 10 + ux * 12} width={22} height={20} className="dg-label-bg" />
          <Txt x={mx - uy * 12} y={my + ux * 12} tone={labelTone} size={14} weight={600}>
            {label}
          </Txt>
        </g>
      )}
    </g>
  );
}

/** Red annotation: text at (tx,ty) with an arrow pointing to (x,y). */
function Note({ x, y, tx, ty, text, anchor = "middle", size = 14 }: { x: number; y: number; tx: number; ty: number; text: string | string[]; anchor?: "start" | "middle" | "end"; size?: number }) {
  const lines = Array.isArray(text) ? text : [text];
  // start the arrow from the edge of the text block nearest the target
  const sx = anchor === "start" ? tx - 4 : anchor === "end" ? tx + 4 : tx;
  const sy = ty + (y > ty ? (lines.length - 0.5) * (size + 3) : -size * 0.6);
  return (
    <g>
      <Line x1={sx} y1={sy} x2={x} y2={y} tone="red" arrow="end" width={1.4} />
      {lines.map((l, i) => (
        <Txt key={i} x={tx} y={ty + i * (size + 3)} tone="red" size={size} anchor={anchor}>
          {l}
        </Txt>
      ))}
    </g>
  );
}

// ───────────────────────── Tree layout ─────────────────────────

interface P {
  x: number;
  y: number;
}
export interface TreeSpec {
  v: string;
  c?: (TreeSpec | null)[];
}
interface Laid {
  v: string;
  x: number;
  y: number;
  depth: number;
  parent?: string;
}

/** Tidy layout: leaves (and null placeholders) take consecutive slots; a parent
 *  sits midway between its first and last child slot. `null` children keep
 *  left/right position in binary trees without drawing anything. */
function layoutTree(spec: TreeSpec, x0: number, y0: number, dx: number, dy: number) {
  const nodes: Laid[] = [];
  let slot = 0;
  function walk(s: TreeSpec | null, depth: number, parent?: string): number {
    if (!s) return slot++;
    const kids = s.c || [];
    if (kids.length === 0 || kids.every((k) => k === null)) {
      const my = slot++;
      if (kids.length > 0) slot += kids.length - 1; // all-null children still reserve space
      nodes.push({ v: s.v, x: my, y: depth, depth, parent });
      return my;
    }
    const xs = kids.map((k) => walk(k, depth + 1, s.v));
    const mid = (xs[0] + xs[xs.length - 1]) / 2;
    nodes.push({ v: s.v, x: mid, y: depth, depth, parent });
    return mid;
  }
  walk(spec, 0);
  const pos: Record<string, P> = {};
  nodes.forEach((n) => {
    n.x = x0 + n.x * dx;
    n.y = y0 + n.depth * dy;
    pos[n.v] = { x: n.x, y: n.y };
  });
  const width = (slot - 1) * dx;
  return { nodes, pos, width };
}

function TreeView({ t, r = 18, mark = [], arrows, tone }: { t: ReturnType<typeof layoutTree>; r?: number; mark?: string[]; arrows?: boolean; tone?: Tone }) {
  return (
    <g>
      {t.nodes.map((n) => (n.parent ? <Link key={`e${n.v}`} a={t.pos[n.parent]} b={n} r={r} arrow={arrows} tone={tone} /> : null))}
      {t.nodes.map((n) => (
        <Circle key={n.v} x={n.x} y={n.y} r={r} label={n.v.replace(/'+$/, "")} mark={mark.includes(n.v)} />
      ))}
    </g>
  );
}

const T = (v: string, ...c: (TreeSpec | null)[]): TreeSpec => ({ v, c });

// ───────────────────────── Diagrams: Trees ─────────────────────────

function TreeTerminology({ variant }: { variant: DiagramVariant }) {
  const t = layoutTree(T("A", T("B", T("E", T("H")), T("F")), T("C"), T("D", T("G"))), 210, 60, 90, 85);
  const p = t.pos;
  return (
    <Frame w={780} h={420} variant={variant} title="Tree terminology">
      {/* subtree outline */}
      <Path d={`M ${p.B.x - 40} ${p.B.y - 28} L ${p.B.x + 40} ${p.B.y - 28} L ${p.F.x + 34} ${p.F.y + 30} L ${p.F.x + 34} ${p.H.y + 28} L ${p.H.x - 32} ${p.H.y + 28} L ${p.E.x - 34} ${p.E.y - 10} Z`} tone="red" dashed />
      <Txt x={p.B.x} y={p.H.y + 52} tone="red" size={13}>
        subtree rooted at B
      </Txt>
      <TreeView t={t} mark={["A"]} />
      {[0, 1, 2, 3].map((l) => (
        <Txt key={l} x={70} y={60 + l * 85} tone="red" size={14}>
          Level {l}
        </Txt>
      ))}
      <Line x1={712} y1={60} x2={712} y2={315} tone="red" arrow="both" width={1.4} />
      <Txt x={700} y={340} tone="red" size={14}>
        height = 3
      </Txt>
      <Txt x={690} y={358} tone="red" size={12}>
        (edges on A→B→E→H)
      </Txt>
      <Note x={p.A.x + 20} y={p.A.y - 8} tx={p.A.x + 120} ty={30} text="root (no parent) · degree 3" anchor="start" />
      <Note x={p.B.x - 20} y={p.B.y - 6} tx={p.B.x - 70} ty={p.B.y - 40} text="parent of E, F" anchor="end" />
      <Note x={p.C.x + 4} y={p.C.y + 20} tx={p.C.x + 6} ty={p.C.y + 150} text="leaf (degree 0)" anchor="start" />
      <Note x={p.G.x + 20} y={p.G.y + 6} tx={p.G.x + 50} ty={p.G.y + 46} text="leaf" anchor="start" />
      <Note x={p.H.x - 18} y={p.H.y + 6} tx={p.H.x - 70} ty={p.H.y + 40} text="leaf" anchor="end" />
      <Path d={`M ${p.B.x - 6} ${p.B.y + 26} Q ${p.C.x} ${p.B.y + 66} ${p.D.x + 6} ${p.D.y + 26}`} tone="red" dashed />
      <Txt x={p.D.x + 60} y={p.D.y - 2} tone="red" size={13} anchor="start">
        B, C, D are siblings
      </Txt>
      <Txt x={(p.A.x + p.D.x) / 2 + 14} y={(p.A.y + p.D.y) / 2 - 8} tone="red" size={12} anchor="start">
        edge
      </Txt>
    </Frame>
  );
}

function BinaryTreeTypes({ variant }: { variant: DiagramVariant }) {
  const panels: { title: string; sub: string[]; spec: TreeSpec }[] = [
    { title: "Full (strict)", sub: ["every node has", "0 or 2 children"], spec: T("1", T("2"), T("3", T("6"), T("7"))) },
    { title: "Complete", sub: ["all levels full except last;", "last filled left → right"], spec: T("1", T("2", T("4"), T("5")), T("3", T("6"), null)) },
    { title: "Perfect", sub: ["all internal nodes have 2;", "all leaves on same level"], spec: T("1", T("2", T("4"), T("5")), T("3", T("6"), T("7"))) },
    { title: "Right-skewed", sub: ["every node has at most", "one child (like a list)"], spec: T("1", null, T("2", null, T("3", null, T("4")))) },
  ];
  return (
    <Frame w={800} h={330} variant={variant} title="Types of binary trees">
      {panels.map((pn, i) => {
        const cx = 60 + i * 190;
        const t = layoutTree(pn.spec, 0, 90, 38, 58);
        const off = cx + (150 - t.width) / 2;
        const shifted = { ...t, nodes: t.nodes.map((n) => ({ ...n, x: n.x + off })), pos: Object.fromEntries(Object.entries(t.pos).map(([k, v]) => [k, { x: v.x + off, y: v.y }])) };
        return (
          <g key={i}>
            <Txt x={cx + 75} y={40} weight={700} size={16}>
              {pn.title}
            </Txt>
            <TreeView t={shifted} r={14} />
            {pn.sub.map((s, j) => (
              <Txt key={j} x={cx + 75} y={290 + j * 17} tone="red" size={12.5}>
                {s}
              </Txt>
            ))}
          </g>
        );
      })}
    </Frame>
  );
}

const SAMPLE_BT = T("A", T("B", T("D"), T("E")), T("C", null, T("F")));

function TreeArrayRep({ variant }: { variant: DiagramVariant }) {
  const t = layoutTree(SAMPLE_BT, 110, 60, 62, 75);
  const cells = ["A", "B", "C", "D", "E", "", "F"];
  return (
    <Frame w={720} h={330} variant={variant} title="Sequential (array) representation of a binary tree">
      <TreeView t={t} />
      {cells.map((c, i) => (
        <g key={i}>
          <Rect x={360 + i * 46} y={95} w={46} h={42} label={c || "—"} mark={!c} />
          <Txt x={383 + i * 46} y={155} tone="red" size={13}>
            {i}
          </Txt>
        </g>
      ))}
      <Txt x={360} y={75} anchor="start" weight={600}>
        tree[ ] (0-indexed)
      </Txt>
      <Txt x={360} y={200} anchor="start" tone="red">
        For node at index i:
      </Txt>
      <Txt x={380} y={224} anchor="start" tone="red">
        left child = 2i + 1
      </Txt>
      <Txt x={380} y={246} anchor="start" tone="red">
        right child = 2i + 2
      </Txt>
      <Txt x={380} y={268} anchor="start" tone="red">
        parent = ⌊(i − 1) / 2⌋
      </Txt>
      <Note x={383 + 5 * 46} y={92} tx={600} ty={50} text="slot 5 wasted (C has no left child)" anchor="middle" size={12.5} />
    </Frame>
  );
}

/** [ L | data | R ] node box used by linked representations. */
function LinkedNode({ x, y, label, leftNull, rightNull }: { x: number; y: number; label: string; leftNull?: boolean; rightNull?: boolean }) {
  const w = 30;
  return (
    <g>
      <Rect x={x} y={y} w={w} h={34} />
      <Rect x={x + w} y={y} w={w + 6} h={34} label={label} />
      <Rect x={x + 2 * w + 6} y={y} w={w} h={34} />
      {leftNull && <Line x1={x + 4} y1={y + 30} x2={x + w - 4} y2={y + 4} tone="red" />}
      {rightNull && <Line x1={x + 2 * w + 10} y1={y + 30} x2={x + 3 * w + 2} y2={y + 4} tone="red" />}
    </g>
  );
}

function TreeLinkedRep({ variant }: { variant: DiagramVariant }) {
  const W = 96; // node width
  const n: Record<string, P> = { A: { x: 312, y: 40 }, B: { x: 160, y: 140 }, C: { x: 464, y: 140 }, D: { x: 70, y: 245 }, E: { x: 250, y: 245 }, F: { x: 560, y: 245 } };
  const ptr = (from: string, side: "L" | "R", to: string) => {
    const a = n[from],
      b = n[to];
    const sx = side === "L" ? a.x + 15 : a.x + W - 15;
    return <Line key={from + side} x1={sx} y1={a.y + 17} x2={b.x + W / 2} y2={b.y - 2} arrow="end" />;
  };
  return (
    <Frame w={720} h={340} variant={variant} title="Linked representation of a binary tree">
      {ptr("A", "L", "B")}
      {ptr("A", "R", "C")}
      {ptr("B", "L", "D")}
      {ptr("B", "R", "E")}
      {ptr("C", "R", "F")}
      <LinkedNode x={n.A.x} y={n.A.y} label="A" />
      <LinkedNode x={n.B.x} y={n.B.y} label="B" />
      <LinkedNode x={n.C.x} y={n.C.y} label="C" leftNull />
      <LinkedNode x={n.D.x} y={n.D.y} label="D" leftNull rightNull />
      <LinkedNode x={n.E.x} y={n.E.y} label="E" leftNull rightNull />
      <LinkedNode x={n.F.x} y={n.F.y} label="F" leftNull rightNull />
      <Txt x={n.A.x + 15} y={n.A.y - 14} tone="red" size={12}>
        left
      </Txt>
      <Txt x={n.A.x + 48} y={n.A.y - 14} tone="red" size={12}>
        data
      </Txt>
      <Txt x={n.A.x + 81} y={n.A.y - 14} tone="red" size={12}>
        right
      </Txt>
      <Note x={n.C.x + 15} y={n.C.y + 36} tx={n.C.x - 20} ty={n.C.y + 80} text="NULL pointer (no left child)" anchor="middle" size={12.5} />
      <Txt x={360} y={315} tone="red" size={13}>
        struct node {"{"} node *left; char data; node *right; {"}"}
      </Txt>
    </Frame>
  );
}

function Traversals({ variant }: { variant: DiagramVariant }) {
  const t = layoutTree(T("A", T("B", T("D"), T("E")), T("C", T("F"), T("G"))), 70, 70, 58, 80);
  const rows: [string, string, string][] = [
    ["Preorder", "Root → L → R", "A B D E C F G"],
    ["Inorder", "L → Root → R", "D B E A F C G"],
    ["Postorder", "L → R → Root", "D E B F G C A"],
    ["Level order (BFS)", "level by level", "A B C D E F G"],
  ];
  return (
    <Frame w={720} h={320} variant={variant} title="Binary tree traversals">
      <TreeView t={t} />
      {rows.map(([name, rule, order], i) => (
        <g key={name}>
          <Txt x={440} y={60 + i * 62} anchor="start" weight={700}>
            {name}
          </Txt>
          <Txt x={440} y={60 + i * 62 + 22} anchor="start" tone="red" size={13}>
            {rule}:
          </Txt>
          <Txt x={560} y={60 + i * 62 + 22} anchor="start" size={15} weight={600}>
            {order}
          </Txt>
        </g>
      ))}
      <Txt x={200} y={300} tone="red" size={13}>
        "Pre / In / Post" = where the Root is visited
      </Txt>
    </Frame>
  );
}

function BstSearch({ variant }: { variant: DiagramVariant }) {
  const t = layoutTree(T("50", T("30", T("20"), T("40")), T("70", T("60"), T("80"))), 90, 70, 70, 90);
  const p = t.pos;
  return (
    <Frame w={720} h={330} variant={variant} title="Binary search tree — searching for 60">
      {t.nodes.map((n) => (n.parent ? <Link key={n.v} a={p[n.parent]} b={n} tone={["70", "60"].includes(n.v) ? "red" : "ink"} arrow={["70", "60"].includes(n.v)} /> : null))}
      {t.nodes.map((n) => (
        <Circle key={n.v} x={n.x} y={n.y} label={n.v} mark={["50", "70", "60"].includes(n.v)} />
      ))}
      <Note x={p["50"].x + 20} y={p["50"].y} tx={420} ty={60} text="60 > 50 → go right" anchor="start" />
      <Note x={p["70"].x + 20} y={p["70"].y} tx={460} ty={150} text="60 < 70 → go left" anchor="start" />
      <Note x={p["60"].x + 14} y={p["60"].y + 12} tx={400} ty={270} text="60 == 60 → found (3 comparisons)" anchor="start" />
      <Txt x={150} y={310} tone="red" size={13}>
        Rule: left subtree &lt; node &lt; right subtree
      </Txt>
    </Frame>
  );
}

function ThreadedBst({ variant }: { variant: DiagramVariant }) {
  const t = layoutTree(T("20", T("10", T("5"), T("15")), T("30", null, T("40"))), 150, 110, 95, 85);
  const p = t.pos;
  const head = { x: 60, y: 40 };
  const curve = (a: P, b: P, bend: number, sideA: number) => {
    const sx = a.x + sideA * 14,
      sy = a.y + 12;
    const ex = b.x,
      ey = b.y + 19;
    const cx = (sx + ex) / 2 + bend,
      cy = Math.max(sy, ey) + 55;
    return `M ${sx} ${sy} Q ${cx} ${cy} ${ex} ${ey}`;
  };
  return (
    <Frame w={720} h={360} variant={variant} title="Inorder threaded binary search tree">
      <Rect x={head.x - 34} y={head.y - 16} w={68} h={32} label="HEAD" />
      <TreeView t={t} />
      {/* threads (dashed red): left thread → inorder predecessor, right thread → inorder successor */}
      <Path d={curve(p["5"], p["10"], 20, 1)} tone="red" dashed arrow />
      <Path d={curve(p["15"], p["10"], -10, -1)} tone="red" dashed arrow />
      <Path d={`M ${p["15"].x + 14} ${p["15"].y + 12} Q ${p["15"].x + 80} ${p["15"].y + 40} ${p["20"].x + 6} ${p["20"].y + 19}`} tone="red" dashed arrow />
      <Path d={`M ${p["30"].x - 14} ${p["30"].y + 12} Q ${p["30"].x - 40} ${p["30"].y + 60} ${p["20"].x + 12} ${p["20"].y + 18}`} tone="red" dashed arrow />
      <Path d={`M ${p["40"].x - 14} ${p["40"].y + 12} Q ${p["40"].x - 55} ${p["40"].y + 50} ${p["30"].x + 8} ${p["30"].y + 18}`} tone="red" dashed arrow />
      <Path d={`M ${p["5"].x - 14} ${p["5"].y + 10} Q ${head.x - 40} ${p["5"].y} ${head.x - 10} ${head.y + 17}`} tone="red" dashed arrow />
      <Path d={`M ${p["40"].x + 16} ${p["40"].y - 8} Q ${p["40"].x + 40} ${head.y - 30} ${head.x + 35} ${head.y - 4}`} tone="red" dashed arrow />
      <Txt x={560} y={110} anchor="start" size={13} tone="red">
        Inorder: 5 10 15 20 30 40
      </Txt>
      <Txt x={560} y={140} anchor="start" size={13}>
        —— real child link
      </Txt>
      <Txt x={560} y={162} anchor="start" size={13} tone="red">
        - - - thread
      </Txt>
      <Txt x={560} y={192} anchor="start" size={12.5} tone="red">
        empty left → predecessor
      </Txt>
      <Txt x={560} y={212} anchor="start" size={12.5} tone="red">
        empty right → successor
      </Txt>
      <Txt x={560} y={232} anchor="start" size={12.5} tone="red">
        first/last → HEAD
      </Txt>
    </Frame>
  );
}

function GeneralToBinary({ variant }: { variant: DiagramVariant }) {
  const g = layoutTree(T("A", T("B", T("E"), T("F")), T("C"), T("D", T("G"))), 60, 70, 62, 85);
  const b = layoutTree(T("A", T("B", T("E", null, T("F")), T("C", null, T("D", T("G"), null))), null), 420, 50, 48, 62);
  const gp = g.pos;
  return (
    <Frame w={760} h={360} variant={variant} title="Converting a general tree to a binary tree (left-child right-sibling)">
      <Txt x={170} y={28} weight={700}>
        General tree
      </Txt>
      <TreeView t={g} />
      <Link a={gp.B} b={gp.C} tone="red" dashed arrow />
      <Link a={gp.C} b={gp.D} tone="red" dashed arrow />
      <Link a={gp.E} b={gp.F} tone="red" dashed arrow />
      <Txt x={170} y={330} tone="red" size={13}>
        keep first-child link · link siblings left → right
      </Txt>
      <Line x1={350} y1={180} x2={395} y2={180} arrow="end" />
      <Txt x={590} y={28} weight={700}>
        Binary tree
      </Txt>
      <TreeView t={b} r={16} />
      <Txt x={560} y={330} tone="red" size={13}>
        left = first child · right = next sibling
      </Txt>
    </Frame>
  );
}

function ExpressionTree({ variant }: { variant: DiagramVariant }) {
  const t = layoutTree(T("*", T("+", T("a"), T("b")), T("−", T("c"), T("d"))), 90, 70, 70, 85);
  return (
    <Frame w={720} h={300} variant={variant} title="Expression tree for (a + b) * (c − d)">
      <TreeView t={t} />
      <Txt x={420} y={70} anchor="start" weight={700}>
        (a + b) * (c − d)
      </Txt>
      <Txt x={420} y={110} anchor="start" tone="red" size={13.5}>
        operators → internal nodes
      </Txt>
      <Txt x={420} y={132} anchor="start" tone="red" size={13.5}>
        operands → leaves
      </Txt>
      <Txt x={420} y={172} anchor="start" size={14}>
        Inorder → a + b * c − d (infix)
      </Txt>
      <Txt x={420} y={196} anchor="start" size={14}>
        Preorder → * + a b − c d (prefix)
      </Txt>
      <Txt x={420} y={220} anchor="start" size={14}>
        Postorder → a b + c d − * (postfix)
      </Txt>
      <Txt x={420} y={256} anchor="start" tone="red" size={13}>
        Evaluate bottom-up (postorder)
      </Txt>
    </Frame>
  );
}

// ───────────────────────── Diagrams: Graphs ─────────────────────────

const G4: Record<string, P> = { A: { x: 0, y: 0 }, B: { x: 130, y: 0 }, C: { x: 0, y: 120 }, D: { x: 130, y: 120 } };
const G4_EDGES: [string, string, number][] = [
  ["A", "B", 4],
  ["A", "C", 2],
  ["B", "C", 1],
  ["C", "D", 5],
];
const off = (p: P, dx: number, dy: number): P => ({ x: p.x + dx, y: p.y + dy });

function GraphTypes({ variant }: { variant: DiagramVariant }) {
  const panels: { title: string; directed?: boolean; weighted?: boolean; sub: string }[] = [
    { title: "Undirected", sub: "edge (A,B) = (B,A)" },
    { title: "Directed (digraph)", directed: true, sub: "edge <A,B> ≠ <B,A>" },
    { title: "Weighted", weighted: true, sub: "each edge has a cost" },
  ];
  const dirEdges: [string, string][] = [
    ["A", "B"],
    ["B", "C"],
    ["C", "A"],
    ["C", "D"],
  ];
  return (
    <Frame w={760} h={300} variant={variant} title="Undirected, directed and weighted graphs">
      {panels.map((pn, i) => {
        const dx = 80 + i * 240,
          dy = 80;
        const pos = (k: string) => off(G4[k], dx, dy);
        return (
          <g key={i}>
            <Txt x={dx + 65} y={36} weight={700}>
              {pn.title}
            </Txt>
            {pn.directed
              ? dirEdges.map(([a, b]) => <Link key={a + b} a={pos(a)} b={pos(b)} arrow />)
              : G4_EDGES.map(([a, b, w]) => <Link key={a + b} a={pos(a)} b={pos(b)} label={pn.weighted ? String(w) : undefined} />)}
            {Object.keys(G4).map((k) => (
              <Circle key={k} {...pos(k)} label={k} />
            ))}
            <Txt x={dx + 65} y={265} tone="red" size={13}>
              {pn.sub}
            </Txt>
          </g>
        );
      })}
    </Frame>
  );
}

function AdjMatrix({ variant }: { variant: DiagramVariant }) {
  const V = ["A", "B", "C", "D"];
  const adj = new Set(G4_EDGES.flatMap(([a, b]) => [a + b, b + a]));
  const mx = 390,
    my = 70,
    cs = 46;
  return (
    <Frame w={720} h={330} variant={variant} title="Adjacency matrix of an undirected graph">
      {G4_EDGES.map(([a, b]) => (
        <Link key={a + b} a={off(G4[a], 90, 90)} b={off(G4[b], 90, 90)} />
      ))}
      {V.map((k) => (
        <Circle key={k} {...off(G4[k], 90, 90)} label={k} />
      ))}
      {V.map((r, i) => (
        <g key={r}>
          <Txt x={mx - 22} y={my + cs * (i + 1) + cs / 2} weight={700}>
            {r}
          </Txt>
          <Txt x={mx + cs * i + cs / 2} y={my + cs / 2} weight={700}>
            {r}
          </Txt>
          {V.map((c, j) => (
            <Rect key={c} x={mx + cs * j} y={my + cs * (i + 1)} w={cs} h={cs} label={adj.has(r + c) ? "1" : "0"} mark={adj.has(r + c)} size={16} />
          ))}
        </g>
      ))}
      <Txt x={mx + 2 * cs} y={my + 5 * cs + 30} tone="red" size={13}>
        M[i][j] = 1 if edge (i, j) exists, else 0
      </Txt>
      <Txt x={mx + 2 * cs} y={my + 5 * cs + 50} tone="red" size={13}>
        undirected ⇒ symmetric · row sum = degree
      </Txt>
      <Txt x={155} y={300} tone="red" size={13}>
        space O(V²)
      </Txt>
    </Frame>
  );
}

function AdjList({ variant }: { variant: DiagramVariant }) {
  const lists: [string, string[]][] = [
    ["A", ["B", "C"]],
    ["B", ["A", "C"]],
    ["C", ["A", "B", "D"]],
    ["D", ["C"]],
  ];
  return (
    <Frame w={720} h={330} variant={variant} title="Adjacency list of an undirected graph">
      {G4_EDGES.map(([a, b]) => (
        <Link key={a + b} a={off(G4[a], 80, 90)} b={off(G4[b], 80, 90)} />
      ))}
      {Object.keys(G4).map((k) => (
        <Circle key={k} {...off(G4[k], 80, 90)} label={k} />
      ))}
      {lists.map(([v, ns], i) => {
        const y = 50 + i * 58;
        return (
          <g key={v}>
            <Rect x={330} y={y} w={44} h={36} label={v} />
            {ns.map((n, j) => {
              const x = 410 + j * 92;
              return (
                <g key={n}>
                  <Line x1={j === 0 ? 374 : x - 22} y1={y + 18} x2={x - 2} y2={y + 18} arrow="end" />
                  <Rect x={x} y={y} w={40} h={36} label={n} />
                  <Rect x={x + 40} y={y} w={30} h={36} />
                  {j === ns.length - 1 && <Line x1={x + 44} y1={y + 32} x2={x + 66} y2={y + 4} tone="red" />}
                </g>
              );
            })}
          </g>
        );
      })}
      <Txt x={352} y={290} tone="red" size={13}>
        head array
      </Txt>
      <Txt x={540} y={290} tone="red" size={13}>
        nodes: [vertex | next] · last next = NULL
      </Txt>
      <Txt x={145} y={300} tone="red" size={13}>
        space O(V + E)
      </Txt>
    </Frame>
  );
}

const G6: Record<string, P> = { A: { x: 120, y: 0 }, B: { x: 40, y: 95 }, C: { x: 200, y: 95 }, D: { x: 0, y: 195 }, E: { x: 95, y: 195 }, F: { x: 200, y: 195 } };
const G6_E: [string, string][] = [
  ["A", "B"],
  ["A", "C"],
  ["B", "D"],
  ["B", "E"],
  ["C", "F"],
  ["E", "F"],
];

function BfsDfs({ variant }: { variant: DiagramVariant }) {
  const panel = (dx: number, title: string, order: string[], struct: string, extra: string) => (
    <g>
      <Txt x={dx + 120} y={30} weight={700}>
        {title}
      </Txt>
      {G6_E.map(([a, b]) => (
        <Link key={a + b} a={off(G6[a], dx, 70)} b={off(G6[b], dx, 70)} />
      ))}
      {Object.keys(G6).map((k) => {
        const p = off(G6[k], dx, 70);
        const n = order.indexOf(k) + 1;
        return (
          <g key={k}>
            <Circle {...p} label={k} mark={k === "A"} />
            <Circle x={p.x + 22} y={p.y - 20} r={9} tone="red" />
            <Txt x={p.x + 22} y={p.y - 20} tone="red" size={11} weight={700}>
              {n}
            </Txt>
          </g>
        );
      })}
      <Txt x={dx + 120} y={318} size={14} weight={600}>
        Order: {order.join(" → ")}
      </Txt>
      <Txt x={dx + 120} y={340} tone="red" size={13}>
        {struct}
      </Txt>
      <Txt x={dx + 120} y={360} tone="red" size={12}>
        {extra}
      </Txt>
    </g>
  );
  return (
    <Frame w={760} h={380} variant={variant} title="BFS and DFS from vertex A (neighbours taken alphabetically)">
      {panel(70, "BFS from A", ["A", "B", "C", "D", "E", "F"], "uses a QUEUE (FIFO)", "visits level by level")}
      <Line x1={380} y1={40} x2={380} y2={290} dashed />
      {panel(450, "DFS from A", ["A", "B", "D", "E", "F", "C"], "uses a STACK / recursion (LIFO)", "goes deep, then backtracks")}
    </Frame>
  );
}

// ───────────────────────── Diagrams: Linear structures ─────────────────────────

function SNode({ x, y, v, nul, prev, prevNull }: { x: number; y: number; v: string; nul?: boolean; prev?: boolean; prevNull?: boolean }) {
  const pw = prev ? 26 : 0;
  return (
    <g>
      {prev && <Rect x={x} y={y} w={26} h={34} />}
      {prevNull && <Line x1={x + 4} y1={y + 30} x2={x + 22} y2={y + 4} tone="red" />}
      <Rect x={x + pw} y={y} w={42} h={34} label={v} />
      <Rect x={x + pw + 42} y={y} w={26} h={34} />
      {nul && <Line x1={x + pw + 46} y1={y + 30} x2={x + pw + 64} y2={y + 4} tone="red" />}
    </g>
  );
}

function LinkedLists({ variant }: { variant: DiagramVariant }) {
  const vals = ["10", "20", "30"];
  return (
    <Frame w={760} h={400} variant={variant} title="Singly, doubly and circular linked lists">
      <Txt x={60} y={40} anchor="start" weight={700}>
        Singly linked list
      </Txt>
      <Txt x={80} y={82} tone="red" size={13}>
        head
      </Txt>
      <Line x1={104} y1={82} x2={138} y2={82} arrow="end" />
      {vals.map((v, i) => (
        <g key={v}>
          <SNode x={140 + i * 130} y={65} v={v} nul={i === 2} />
          {i < 2 && <Line x1={140 + i * 130 + 55} y1={82} x2={140 + (i + 1) * 130 - 2} y2={82} arrow="end" />}
        </g>
      ))}
      <Txt x={560} y={82} tone="red" size={12.5} anchor="start">
        [data | next], last next = NULL
      </Txt>

      <Txt x={60} y={150} anchor="start" weight={700}>
        Doubly linked list
      </Txt>
      {vals.map((v, i) => {
        const x = 140 + i * 150;
        return (
          <g key={v}>
            <SNode x={x} y={175} v={v} prev nul={i === 2} prevNull={i === 0} />
            {i < 2 && (
              <>
                <Line x1={x + 81} y1={186} x2={x + 150 - 2} y2={186} arrow="end" />
                <Line x1={x + 150 + 13} y1={200} x2={x + 81} y2={200} arrow="end" tone="ink" />
              </>
            )}
          </g>
        );
      })}
      <Txt x={600} y={192} tone="red" size={12.5} anchor="start">
        [prev | data | next]
      </Txt>

      <Txt x={60} y={262} anchor="start" weight={700}>
        Circular linked list
      </Txt>
      {vals.map((v, i) => (
        <g key={v}>
          <SNode x={140 + i * 130} y={290} v={v} />
          {i < 2 && <Line x1={140 + i * 130 + 55} y1={307} x2={140 + (i + 1) * 130 - 2} y2={307} arrow="end" />}
        </g>
      ))}
      <Path d={`M ${140 + 2 * 130 + 55} 307 Q ${140 + 2 * 130 + 110} 307 ${140 + 2 * 130 + 90} 360 L 160 360 Q 120 360 155 326`} arrow />
      <Txt x={340} y={378} tone="red" size={12.5}>
        last node's next points back to the first node (no NULL)
      </Txt>
    </Frame>
  );
}

function LinkedListOps({ variant }: { variant: DiagramVariant }) {
  return (
    <Frame w={760} h={360} variant={variant} title="Linked list insertion and deletion">
      <Txt x={60} y={36} anchor="start" weight={700}>
        Insert 15 after node p (10)
      </Txt>
      <SNode x={110} y={70} v="10" />
      <SNode x={380} y={70} v="20" nul />
      <Line x1={165} y1={80} x2={378} y2={80} dashed tone="red" />
      <Txt x={270} y={66} tone="red" size={12}>
        old link (replaced)
      </Txt>
      <SNode x={245} y={140} v="15" />
      <Path d="M 300 157 Q 360 157 400 106" arrow />
      <Path d="M 165 93 Q 190 157 243 157" arrow />
      <Txt x={240} y={198} tone="red" size={12} anchor="start">
        new
      </Txt>
      <Txt x={510} y={110} anchor="start" tone="red" size={13}>
        ① new→next = p→next
      </Txt>
      <Txt x={510} y={134} anchor="start" tone="red" size={13}>
        ② p→next = new
      </Txt>
      <Txt x={510} y={158} anchor="start" size={12}>
        (order matters — do ① first)
      </Txt>

      <Txt x={60} y={236} anchor="start" weight={700}>
        Delete the node after p
      </Txt>
      <SNode x={110} y={270} v="10" />
      <SNode x={245} y={270} v="15" />
      <SNode x={380} y={270} v="20" nul />
      <Line x1={300} y1={287} x2={378} y2={287} arrow="end" />
      <Line x1={250} y1={265} x2={310} y2={309} tone="red" />
      <Line x1={310} y1={265} x2={250} y2={309} tone="red" />
      <Path d="M 165 280 Q 270 220 400 268" arrow tone="red" />
      <Txt x={510} y={280} anchor="start" tone="red" size={13}>
        temp = p→next
      </Txt>
      <Txt x={510} y={304} anchor="start" tone="red" size={13}>
        p→next = temp→next; free(temp)
      </Txt>
    </Frame>
  );
}

function StackQueue({ variant }: { variant: DiagramVariant }) {
  const stack = ["10", "20", "30"];
  const q = ["5", "8", "3", "9"];
  return (
    <Frame w={760} h={340} variant={variant} title="Stack and queue operations">
      <Txt x={150} y={30} weight={700}>
        Stack (LIFO)
      </Txt>
      {stack.map((v, i) => (
        <Rect key={v} x={110} y={240 - i * 44} w={80} h={44} label={v} mark={i === 2} />
      ))}
      <Line x1={110} y1={110} x2={110} y2={284} />
      <Line x1={190} y1={110} x2={190} y2={284} />
      <Line x1={110} y1={284} x2={190} y2={284} />
      <Note x={192} y={174} tx={250} ty={160} text="top" anchor="start" />
      <Line x1={70} y1={70} x2={135} y2={140} arrow="end" />
      <Txt x={60} y={58} tone="red" size={13}>
        push(x)
      </Txt>
      <Line x1={165} y1={140} x2={230} y2={70} arrow="end" />
      <Txt x={245} y={58} tone="red" size={13}>
        pop()
      </Txt>
      <Txt x={150} y={312} tone="red" size={12.5}>
        insert & delete at the same end
      </Txt>

      <Txt x={540} y={30} weight={700}>
        Queue (FIFO)
      </Txt>
      {q.map((v, i) => (
        <Rect key={v} x={380 + i * 70} y={110} w={70} h={46} label={v} />
      ))}
      <Line x1={330} y1={133} x2={376} y2={133} arrow="end" tone="red" />
      <Txt x={330} y={112} tone="red" size={12.5}>
        dequeue
      </Txt>
      <Line x1={710} y1={133} x2={664} y2={133} arrow="end" tone="red" />
      <Txt x={712} y={112} tone="red" size={12.5}>
        enqueue
      </Txt>
      <Txt x={415} y={180} tone="red" size={13}>
        front
      </Txt>
      <Txt x={625} y={180} tone="red" size={13}>
        rear
      </Txt>
      <Txt x={540} y={230} size={13}>
        Circular queue: rear = (rear + 1) % N
      </Txt>
      <Txt x={540} y={252} size={13}>
        front = (front + 1) % N
      </Txt>
      <Txt x={540} y={282} tone="red" size={12.5}>
        reuses freed slots at the start of the array
      </Txt>
      <Txt x={540} y={304} tone="red" size={12.5}>
        Priority queue: highest priority leaves first (use a heap)
      </Txt>
    </Frame>
  );
}

// ───────────────────────── Diagrams: Hashing ─────────────────────────

function HashCollision({ variant }: { variant: DiagramVariant }) {
  const chains: Record<number, string[]> = { 1: ["15", "8", "22"], 4: ["11"], 6: ["27"] };
  const probe = ["", "15", "8", "22", "11", "", "27"];
  return (
    <Frame w={760} h={400} variant={variant} title="Collision resolution — separate chaining vs linear probing">
      <Txt x={380} y={26} size={14}>
        Keys 15, 11, 27, 8, 22 · h(k) = k mod 7
      </Txt>
      <Txt x={190} y={58} weight={700}>
        Separate chaining
      </Txt>
      {Array.from({ length: 7 }, (_, i) => (
        <g key={i}>
          <Txt x={70} y={100 + i * 40} tone="red" size={13}>
            {i}
          </Txt>
          <Rect x={86} y={84 + i * 40} w={46} h={32} />
          {!chains[i] && <Line x1={90} y1={112 + i * 40} x2={128} y2={88 + i * 40} tone="red" />}
          {(chains[i] || []).map((k, j) => (
            <g key={k}>
              <Line x1={j === 0 ? 109 : 132 + j * 70 - 6} y1={100 + i * 40} x2={148 + j * 70} y2={100 + i * 40} arrow="end" />
              <Rect x={150 + j * 70} y={86 + i * 40} w={44} h={28} label={k} mark={i === 1} />
            </g>
          ))}
        </g>
      ))}
      <Note x={280} y={110} tx={300} ty={66} text="15, 8, 22 all hash to 1" anchor="start" size={12.5} />

      <Txt x={560} y={58} weight={700}>
        Linear probing
      </Txt>
      {probe.map((k, i) => (
        <g key={i}>
          <Txt x={490} y={100 + i * 40} tone="red" size={13}>
            {i}
          </Txt>
          <Rect x={506} y={84 + i * 40} w={70} h={32} label={k || "—"} mark={k === "8" || k === "22"} />
        </g>
      ))}
      <Path d="M 578 106 Q 610 120 578 138" tone="red" arrow />
      <Path d="M 578 106 Q 650 160 578 218" tone="red" arrow />
      <Txt x={600} y={208} anchor="start" tone="red" size={12.5}>
        8 → 1 taken → 2
      </Txt>
      <Txt x={600} y={230} anchor="start" tone="red" size={12.5}>
        22 → 1, 2 taken → 3
      </Txt>
      <Txt x={600} y={252} anchor="start" tone="red" size={12.5}>
        probe: (h(k) + i) mod 7
      </Txt>
    </Frame>
  );
}

// ───────────────────────── Diagrams: Balanced / multiway trees ─────────────────────────

function AvlRotations({ variant }: { variant: DiagramVariant }) {
  type Case = { name: string; ins: string; before: TreeSpec; bf: Record<string, string>; rot: string };
  const after = T("20", T("10"), T("30"));
  const cases: Case[] = [
    { name: "LL", ins: "30, 20, 10", before: T("30", T("20", T("10"), null), null), bf: { "30": "+2", "20": "+1", "10": "0" }, rot: "single right rotation at 30" },
    { name: "RR", ins: "10, 20, 30", before: T("10", null, T("20", null, T("30"))), bf: { "10": "−2", "20": "−1", "30": "0" }, rot: "single left rotation at 10" },
    { name: "LR", ins: "30, 10, 20", before: T("30", T("10", null, T("20")), null), bf: { "30": "+2", "10": "−1", "20": "0" }, rot: "left at 10, then right at 30" },
    { name: "RL", ins: "10, 30, 20", before: T("10", null, T("30", T("20"), null)), bf: { "10": "−2", "30": "+1", "20": "0" }, rot: "right at 30, then left at 10" },
  ];
  return (
    <Frame w={780} h={560} variant={variant} title="AVL rotations: LL, RR, LR, RL">
      <Txt x={390} y={22} tone="red" size={13}>
        BF = height(left) − height(right); allowed −1, 0, +1
      </Txt>
      {cases.map((c, i) => {
        const col = i % 2,
          row = Math.floor(i / 2);
        const ox = 40 + col * 380,
          oy = 60 + row * 250;
        const b = layoutTree(c.before, ox + 20, oy + 40, 40, 55);
        const a = layoutTree(after, ox + 220, oy + 70, 50, 60);
        return (
          <g key={c.name}>
            <Txt x={ox + 10} y={oy + 6} anchor="start" weight={700}>
              {c.name} case (insert {c.ins})
            </Txt>
            <TreeView t={b} r={15} mark={[c.before.v]} />
            {b.nodes.map((n) => (
              <Txt key={n.v} x={n.x + 26} y={n.y - 14} tone="red" size={12} anchor="start">
                {c.bf[n.v]}
              </Txt>
            ))}
            <Line x1={ox + 150} y1={oy + 100} x2={ox + 200} y2={oy + 100} arrow="end" />
            <TreeView t={a} r={15} />
            <Txt x={ox + 170} y={oy + 205} tone="red" size={12.5}>
              {c.rot}
            </Txt>
          </g>
        );
      })}
    </Frame>
  );
}

function HeapDiagram({ variant }: { variant: DiagramVariant }) {
  const t = layoutTree(T("90", T("80", T("50"), T("60")), T("70", T("30"), T("40"))), 60, 70, 62, 85);
  const arr = ["90", "80", "70", "50", "60", "30", "40"];
  return (
    <Frame w={760} h={320} variant={variant} title="Max heap and its array representation">
      <TreeView t={t} mark={["90"]} />
      <Note x={t.pos["90"].x + 20} y={t.pos["90"].y - 6} tx={t.pos["90"].x + 90} ty={34} text="max at root" anchor="start" />
      <Txt x={250} y={300} tone="red" size={13}>
        complete binary tree + parent ≥ children
      </Txt>
      {arr.map((v, i) => (
        <g key={i}>
          <Rect x={430 + i * 44} y={110} w={44} h={40} label={v} />
          <Txt x={452 + i * 44} y={166} tone="red" size={13}>
            {i}
          </Txt>
        </g>
      ))}
      <Txt x={430} y={88} anchor="start" weight={600}>
        heap[ ] stored level by level
      </Txt>
      <Txt x={430} y={205} anchor="start" tone="red" size={13}>
        children of i: 2i + 1, 2i + 2
      </Txt>
      <Txt x={430} y={228} anchor="start" tone="red" size={13}>
        parent of i: ⌊(i − 1) / 2⌋
      </Txt>
      <Txt x={430} y={258} anchor="start" size={13}>
        Min heap: parent ≤ children (min at root)
      </Txt>
    </Frame>
  );
}

function KeyNode({ x, y, keys, cw = 40 }: { x: number; y: number; keys: string[]; cw?: number }) {
  return (
    <g>
      {keys.map((k, i) => (
        <Rect key={i} x={x + i * cw} y={y} w={cw} h={34} label={k} />
      ))}
    </g>
  );
}

function BTrees({ variant }: { variant: DiagramVariant }) {
  return (
    <Frame w={780} h={380} variant={variant} title="B-tree and B+ tree of order 3">
      <Txt x={190} y={30} weight={700}>
        B-tree (order 3)
      </Txt>
      <KeyNode x={150} y={70} keys={["20", "40"]} />
      <Line x1={152} y1={104} x2={70} y2={168} arrow="end" />
      <Line x1={190} y1={104} x2={190} y2={168} arrow="end" />
      <Line x1={228} y1={104} x2={300} y2={168} arrow="end" />
      <KeyNode x={50} y={170} keys={["10"]} />
      <KeyNode x={170} y={170} keys={["30"]} />
      <KeyNode x={280} y={170} keys={["50", "60"]} />
      <Txt x={190} y={250} tone="red" size={12.5}>
        ≤ 2 keys & ≤ 3 children per node
      </Txt>
      <Txt x={190} y={272} tone="red" size={12.5}>
        keys/records in every node
      </Txt>
      <Txt x={190} y={294} tone="red" size={12.5}>
        all leaves on the same level
      </Txt>

      <Line x1={390} y1={40} x2={390} y2={330} dashed />

      <Txt x={590} y={30} weight={700}>
        B+ tree (order 3)
      </Txt>
      <KeyNode x={550} y={70} keys={["30", "50"]} />
      <Line x1={552} y1={104} x2={470} y2={168} arrow="end" />
      <Line x1={590} y1={104} x2={590} y2={168} arrow="end" />
      <Line x1={628} y1={104} x2={700} y2={168} arrow="end" />
      <KeyNode x={420} y={170} keys={["10", "20"]} />
      <KeyNode x={550} y={170} keys={["30", "40"]} />
      <KeyNode x={670} y={170} keys={["50", "60"]} />
      <Line x1={500} y1={200} x2={548} y2={200} arrow="end" tone="red" />
      <Line x1={630} y1={200} x2={668} y2={200} arrow="end" tone="red" />
      <Txt x={590} y={250} tone="red" size={12.5}>
        internal nodes = index (keys only)
      </Txt>
      <Txt x={590} y={272} tone="red" size={12.5}>
        all data in leaves; leaves linked → range scans
      </Txt>
      <Txt x={590} y={294} tone="red" size={12.5}>
        separator key repeats in the leaf (30, 50)
      </Txt>
    </Frame>
  );
}

// ───────────────────────── Registry ─────────────────────────

export interface DiagramDef {
  title: string;
  Component: (p: { variant: DiagramVariant }) => JSX.Element;
}

export const DIAGRAMS: Record<string, DiagramDef> = {
  "tree-terminology": { title: "Tree terminology", Component: TreeTerminology },
  "binary-tree-types": { title: "Types of binary trees", Component: BinaryTreeTypes },
  "tree-array-rep": { title: "Sequential (array) representation", Component: TreeArrayRep },
  "tree-linked-rep": { title: "Linked representation", Component: TreeLinkedRep },
  "general-to-binary": { title: "General tree → binary tree", Component: GeneralToBinary },
  "tree-traversals": { title: "Binary tree traversals", Component: Traversals },
  "bst-search": { title: "BST search", Component: BstSearch },
  "threaded-bst": { title: "Inorder threaded BST", Component: ThreadedBst },
  "expression-tree": { title: "Expression tree", Component: ExpressionTree },
  "graph-types": { title: "Graph types", Component: GraphTypes },
  "adjacency-matrix": { title: "Adjacency matrix", Component: AdjMatrix },
  "adjacency-list": { title: "Adjacency list", Component: AdjList },
  "bfs-dfs": { title: "BFS and DFS", Component: BfsDfs },
  "linked-lists": { title: "Linked lists", Component: LinkedLists },
  "linked-list-ops": { title: "Linked list insertion & deletion", Component: LinkedListOps },
  "stack-queue": { title: "Stack & queue", Component: StackQueue },
  "hash-collision": { title: "Collision resolution", Component: HashCollision },
  "avl-rotations": { title: "AVL rotations", Component: AvlRotations },
  "heap": { title: "Max heap", Component: HeapDiagram },
  "b-trees": { title: "B-tree & B+ tree", Component: BTrees },
};
