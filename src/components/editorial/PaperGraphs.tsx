import type { PaperGraph } from "../../types/content";
import PaperInlineText from "./PaperInlineText";

type PaperGraphProps = {
  graph: PaperGraph;
};

function SignalFlowGraph() {
  const nodes = [
    ["Input", 18, 58],
    ["Analysis", 166, 20],
    ["Emphasis", 166, 96],
    ["Tube", 326, 58],
    ["Flux", 326, 122],
    ["Bloom", 326, 186],
    ["Blend", 486, 122],
    ["De-emphasis", 632, 96],
    ["Stereo protect", 632, 172],
    ["Output", 802, 122]
  ] as const;

  return (
    <svg viewBox="0 0 940 244" role="img" aria-label="Hearth signal flow graph">
      <defs>
        <marker id="paper-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" />
        </marker>
      </defs>
      <g className="paper-graph__links">
        <path d="M126 82 C146 82 146 44 166 44" />
        <path d="M126 82 C146 82 146 120 166 120" />
        <path d="M274 120 C296 120 300 82 326 82" />
        <path d="M274 120 C296 120 300 146 326 146" />
        <path d="M274 120 C296 120 300 210 326 210" />
        <path d="M434 82 C462 82 462 146 486 146" />
        <path d="M434 146 L486 146" />
        <path d="M434 210 C462 210 462 146 486 146" />
        <path d="M594 146 C616 146 614 120 632 120" />
        <path d="M740 120 C762 120 762 146 802 146" />
        <path d="M740 196 C768 196 768 146 802 146" />
      </g>
      <g className="paper-graph__control-links">
        <path d="M220 68 L220 96" />
        <path d="M274 44 C328 20 380 20 380 58" />
        <path d="M274 44 C438 12 660 18 686 96" />
        <path d="M274 44 C500 6 724 48 686 172" />
      </g>
      {nodes.map(([label, x, y]) => (
        <g key={label} className="paper-graph__node" transform={`translate(${x} ${y})`}>
          <rect width="108" height="48" />
          <text x="54" y="30">{label}</text>
        </g>
      ))}
    </svg>
  );
}

function ServoResponseGraph() {
  const responseY = (x: number) => 0.92 - 0.48 / (1 + Math.exp(-10 * (x - 0.58)));
  const toSvgX = (x: number) => 54 + x * 520;
  const toSvgY = (y: number) => 42 + (1 - y) * 194;
  const thresholdX = 0.58;
  const thresholdSvgX = toSvgX(thresholdX);
  const thresholdSvgY = toSvgY(responseY(thresholdX));
  const points = Array.from({ length: 38 }, (_, index) => {
    const x = index / 37;
    return `${toSvgX(x)},${toSvgY(responseY(x))}`;
  }).join(" ");

  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="Warmth Servo response graph">
      <g className="paper-graph__axis">
        <path d="M54 236 H584" />
        <path d="M54 236 V34" />
        <text x="54" y="274">low brightness</text>
        <text x="454" y="274">high brightness</text>
        <text x="14" y="48">drive</text>
      </g>
      <path className="paper-graph__threshold" d={`M${thresholdSvgX} 34 V236`} />
      <polyline className="paper-graph__curve" points={points} />
      <circle className="paper-graph__point" cx={thresholdSvgX} cy={thresholdSvgY} r="5" />
      <text className="paper-graph__label" x={thresholdSvgX + 22} y={thresholdSvgY - 12}>servo threshold</text>
      <text className="paper-graph__label" x="314" y="156">upper-band drive backs off</text>
    </svg>
  );
}

function HarmonicProfileGraph() {
  const bars = [
    ["2", 152],
    ["3", 121],
    ["4", 82],
    ["5", 52],
    ["6", 33],
    ["7", 21]
  ] as const;

  return (
    <svg viewBox="0 0 640 300" role="img" aria-label="Hearth harmonic profile graph">
      <g className="paper-graph__axis">
        <path d="M56 236 H584" />
        <path d="M56 236 V34" />
        <text x="248" y="276">harmonic order</text>
        <text x="12" y="48">level</text>
      </g>
      {bars.map(([label, height], index) => {
        const x = 110 + index * 76;
        return (
          <g key={label} className="paper-graph__bar">
            <rect x={x} y={236 - height} width="44" height={height} />
            <text x={x + 22} y="260">{label}</text>
          </g>
        );
      })}
      <polyline
        className="paper-graph__curve paper-graph__curve--thin"
        points="132,84 208,115 284,154 360,184 436,203 512,215"
      />
    </svg>
  );
}

function LiveBoardRuntimeGraph() {
  const nodes = [
    ["Browser", 32, 118, 118],
    ["Caddy", 198, 118, 104],
    ["Replica A", 374, 42, 112],
    ["Replica B", 374, 118, 112],
    ["Replica C", 374, 194, 112],
    ["PostgreSQL", 594, 74, 132],
    ["Redis", 594, 174, 132]
  ] as const;

  return (
    <svg viewBox="0 0 780 286" role="img" aria-label="LiveBoard distributed runtime graph">
      <defs>
        <marker id="paper-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" />
        </marker>
      </defs>
      <g className="paper-graph__links">
        <path d="M150 142 H198" />
        <path d="M302 142 C336 142 336 66 374 66" />
        <path d="M302 142 H374" />
        <path d="M302 142 C336 142 336 218 374 218" />
        <path d="M486 66 C534 66 538 98 594 98" />
        <path d="M486 142 C534 142 538 98 594 98" />
        <path d="M486 218 C534 218 538 98 594 98" />
      </g>
      <g className="paper-graph__control-links">
        <path d="M486 66 C536 66 538 198 594 198" />
        <path d="M486 142 C536 142 538 198 594 198" />
        <path d="M486 218 C536 218 538 198 594 198" />
      </g>
      {nodes.map(([label, x, y, width]) => (
        <g key={label} className="paper-graph__node" transform={`translate(${x} ${y})`}>
          <rect width={width} height="48" />
          <text x={width / 2} y="30">{label}</text>
        </g>
      ))}
      <text className="paper-graph__label" x="606" y="62">durable state</text>
      <text className="paper-graph__label" x="612" y="244">coordination</text>
    </svg>
  );
}

function LiveBoardFanoutGraph() {
  const nodes = [
    ["Client A", 34, 48, 104],
    ["Replica A", 204, 48, 112],
    ["PostgreSQL", 388, 24, 132],
    ["Redis Pub/Sub", 388, 112, 132],
    ["Replica B", 588, 112, 112],
    ["Client B", 744, 112, 104],
    ["Client C", 744, 190, 104]
  ] as const;

  return (
    <svg viewBox="0 0 890 270" role="img" aria-label="LiveBoard cross replica fanout graph">
      <defs>
        <marker id="paper-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" />
        </marker>
      </defs>
      <g className="paper-graph__links">
        <path d="M138 72 H204" />
        <path d="M316 72 C344 72 354 48 388 48" />
        <path d="M520 48 C548 48 550 136 588 136" />
        <path d="M700 136 H744" />
        <path d="M700 136 C724 136 724 214 744 214" />
      </g>
      <g className="paper-graph__control-links">
        <path d="M316 72 C344 72 354 136 388 136" />
        <path d="M520 136 H588" />
      </g>
      {nodes.map(([label, x, y, width]) => (
        <g key={label} className="paper-graph__node" transform={`translate(${x} ${y})`}>
          <rect width={width} height="48" />
          <text x={width / 2} y="30">{label}</text>
        </g>
      ))}
      <text className="paper-graph__label" x="324" y="36">commit first</text>
      <text className="paper-graph__label" x="322" y="174">publish after commit</text>
    </svg>
  );
}

function LiveBoardRecoveryGraph() {
  const nodes = [
    ["Rejected write", 28, 52, 132],
    ["rate_limited", 226, 28, 126],
    ["Writer snapshot", 414, 28, 146],
    ["preview_reset", 226, 142, 126],
    ["Peer refresh", 414, 142, 146],
    ["Durable canvas", 622, 86, 146]
  ] as const;

  return (
    <svg viewBox="0 0 810 244" role="img" aria-label="LiveBoard rate-limit recovery graph">
      <defs>
        <marker id="paper-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" />
        </marker>
      </defs>
      <g className="paper-graph__links">
        <path d="M160 76 C190 76 192 52 226 52" />
        <path d="M352 52 H414" />
        <path d="M560 52 C594 52 594 110 622 110" />
        <path d="M160 76 C190 76 192 166 226 166" />
        <path d="M352 166 H414" />
        <path d="M560 166 C594 166 594 110 622 110" />
      </g>
      {nodes.map(([label, x, y, width]) => (
        <g key={label} className="paper-graph__node" transform={`translate(${x} ${y})`}>
          <rect width={width} height="48" />
          <text x={width / 2} y="30">{label}</text>
        </g>
      ))}
      <text className="paper-graph__label" x="424" y="18">sender replaces local optimism</text>
      <text className="paper-graph__label" x="424" y="210">peers discard transient preview</text>
    </svg>
  );
}

function OJamlPipelineGraph() {
  const nodes = [
    ["Source", 34, 92, 96],
    ["Lexer", 174, 92, 96],
    ["Tokens", 314, 92, 104],
    ["Parser", 466, 92, 104],
    ["AST", 622, 92, 86],
    ["Checker", 220, 206, 132],
    ["Typed metadata", 438, 206, 154],
    ["WAT emitter", 220, 320, 132],
    ["WebAssembly", 438, 320, 154],
    ["main()", 438, 434, 154]
  ] as const;

  return (
    <svg viewBox="0 70 750 460" role="img" aria-label="OJaml compiler pipeline graph">
      <defs>
        <marker id="paper-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M 0 0 L 10 5 L 0 10 z" />
        </marker>
      </defs>
      <g className="paper-graph__links">
        <path d="M130 116 H174" />
        <path d="M270 116 H314" />
        <path d="M418 116 H466" />
        <path d="M570 116 H622" />
        <path d="M665 140 C665 178 352 178 330 206" />
        <path d="M352 230 H438" />
        <path d="M286 254 V320" />
        <path d="M352 344 H438" />
        <path d="M515 368 V434" />
      </g>
      <g className="paper-graph__control-links">
        <path d="M366 140 C366 162 300 184 300 206" />
      </g>
      {nodes.map(([label, x, y, width]) => (
        <g key={label} className="paper-graph__node" transform={`translate(${x} ${y})`}>
          <rect width={width} height="48" />
          <text x={width / 2} y="30">{label}</text>
        </g>
      ))}
      <text className="paper-graph__label" x="258" y="172">token/span metadata</text>
      <text className="paper-graph__label" x="385" y="278">checked symbols, tokens, main type</text>
      <text className="paper-graph__label" x="225" y="392">WABT conversion</text>
      <text className="paper-graph__label" x="395" y="505">browser instantiate and execute</text>
    </svg>
  );
}

function RichGraphNode({
  x,
  y,
  width,
  height,
  eyebrow,
  title,
  lines = [],
  accent = false,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  eyebrow?: string;
  title: string;
  lines?: string[];
  accent?: boolean;
}) {
  return (
    <g
      className={accent ? "paper-graph__node paper-graph__node--accent" : "paper-graph__node"}
      transform={`translate(${x} ${y})`}
    >
      <rect width={width} height={height} />
      <foreignObject x={0} y={0} width={width} height={height} className="paper-graph__fo">
        <div className="paper-graph__node-html">
          {eyebrow ? <span className="paper-graph__node-eyebrow">{eyebrow}</span> : null}
          <span className="paper-graph__node-title">
            <PaperInlineText text={title} />
          </span>
          {lines.map((line, i) => (
            <span key={i} className="paper-graph__node-sub">
              <PaperInlineText text={line} />
            </span>
          ))}
        </div>
      </foreignObject>
    </g>
  );
}

function RichGraphEdgeLabel({
  x,
  y,
  width,
  height,
  text,
}: {
  x: number;
  y: number;
  width: number;
  height: number;
  text: string;
}) {
  return (
    <foreignObject x={x} y={y} width={width} height={height} className="paper-graph__fo">
      <div className="paper-graph__edge-html">
        <PaperInlineText text={text} />
      </div>
    </foreignObject>
  );
}

function PipsNetMpnnGraph() {
  return (
    <svg
      viewBox="0 0 880 326"
      role="img"
      aria-label="PipsNet multi-relational message flow per recurrent step"
    >
      <defs>
        <marker
          id="paper-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--paper-muted)" />
        </marker>
        <marker
          id="paper-arrow-accent"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--paper-accent-strong)" />
        </marker>
      </defs>

      <g className="paper-graph__links">
        {/* Same-Region Neighbors -> Cell c */}
        <path d="M 248 164 C 276 164 280 184 306 184" />
        {/* Region Siblings -> Cell c */}
        <path d="M 248 266 C 276 266 280 246 306 246" />
        {/* Cross-Region Neighbors -> Cell c */}
        <path d="M 632 164 C 604 164 600 184 574 184" />
      </g>

      <g className="paper-graph__control-links paper-graph__control-links--accent">
        {/* Global Unplaced Pool -> Cell c */}
        <path d="M 440 84 L 440 132" />
        {/* Self + Static Input Skip -> Cell c */}
        <path d="M 632 266 C 604 266 600 246 574 246" />
      </g>

      <RichGraphNode
        x={250}
        y={14}
        width={380}
        height={70}
        title="Global Unplaced Pool"
        lines={["$g^{(t)} = \\operatorname{mean}_{c \\in U}\\, h_c^{(t)}$"]}
      />

      <RichGraphNode
        x={16}
        y={124}
        width={232}
        height={80}
        title="Same-Region Neighbors"
        lines={["$\\tfrac{1}{4}\\sum_{k \\in \\mathcal{N}_s(c)} W_{\\text{gs}}\\,h_k^{(t)}$"]}
      />

      <RichGraphNode
        x={16}
        y={226}
        width={232}
        height={80}
        title="Region Hyperedge Siblings"
        lines={["$\\tfrac{1}{4}\\sum_{j \\in \\mathcal{R}(c)\\setminus\\{c\\}} W_{\\text{reg}}\\,h_j^{(t)}$"]}
      />

      <RichGraphNode
        x={310}
        y={136}
        width={260}
        height={160}
        eyebrow="Weight-Tied Step"
        title="Cell $c$ · Minimal GRU"
        lines={[
          "Aggregate 6 channels $\\rightarrow a_c^{(t)}$",
          "Gate $z_c^{(t)}$, candidate $\\tilde{h}_c^{(t)}$",
          "State update $h_c^{(t)} \\mapsto h_c^{(t+1)}$",
        ]}
        accent
      />

      <RichGraphNode
        x={632}
        y={124}
        width={232}
        height={80}
        title="Cross-Region Neighbors"
        lines={["$\\tfrac{1}{4}\\sum_{k \\in \\mathcal{N}_d(c)} W_{\\text{gd}}\\,h_k^{(t)}$"]}
      />

      <RichGraphNode
        x={632}
        y={226}
        width={232}
        height={80}
        title="Self + Static Input Skip"
        lines={["$W_{\\text{self}}\\,h_c^{(t)} + W_{x0}\\,h_c^{(0)}$"]}
      />

      <RichGraphEdgeLabel x={448} y={96} width={54} height={26} text={"$W_{\\text{glob}}$"} />
    </svg>
  );
}

function NflVerificationPipelineGraph() {
  return (
    <svg
      viewBox="0 0 900 326"
      role="img"
      aria-label="2026 NFL Rulebook Lean 4 formalization and adversarial verification architecture"
    >
      <defs>
        <marker
          id="paper-arrow"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--paper-muted)" />
        </marker>
        <marker
          id="paper-arrow-accent"
          viewBox="0 0 10 10"
          refX="8"
          refY="5"
          markerWidth="7"
          markerHeight="7"
          orient="auto-start-reverse"
        >
          <path d="M 0 0 L 10 5 L 0 10 z" fill="var(--paper-accent-strong)" />
        </marker>
      </defs>

      <g className="paper-graph__links">
        {/* Source PDF -> Core Domain */}
        <path d="M 224 72 C 254 72 254 114 286 114" />
        {/* Core Domain -> 19 Rule Modules */}
        <path d="M 224 216 C 254 216 254 176 286 176" />
        {/* Lean Kernel -> CrossRuleInvariants */}
        <path d="M 556 108 C 594 108 594 56 632 56" />
        {/* Lean Kernel -> Contradictions */}
        <path d="M 556 146 L 632 146" />
        {/* Lean Kernel -> PenaltySummaryAudit */}
        <path d="M 556 184 C 594 184 594 236 632 236" />
      </g>

      <g className="paper-graph__control-links paper-graph__control-links--accent">
        {/* Adversarial Audit -> Kernel */}
        <path d="M 421 264 L 421 214" />
      </g>

      <RichGraphNode
        x={14}
        y={24}
        width={210}
        height={96}
        eyebrow="Source Corpus"
        title="2026 NFL PDF"
        lines={["91 pp. · 63,414 words", "SHA-256 verified"]}
      />

      <RichGraphNode
        x={14}
        y={168}
        width={210}
        height={96}
        eyebrow="Core Ontology"
        title="`Core/*` + `Rule01..19`"
        lines={["116 Sections · 348 Articles", "1,182 decls · 18,389 LOC"]}
      />

      <RichGraphNode
        x={286}
        y={78}
        width={270}
        height={136}
        eyebrow="Pure Lean 4.37.1 Kernel"
        title="59/59 Lake Build Jobs"
        lines={[
          "571 machine-checked theorems",
          "`0 sorry` · `0 axiom` · `0 admit`",
          "`autoImplicit = false`",
        ]}
        accent
      />

      <RichGraphNode
        x={286}
        y={264}
        width={270}
        height={52}
        title="Devil's Advocate Trial"
        lines={["Prunes false positives & `lex specialis`"]}
      />

      <RichGraphNode
        x={632}
        y={16}
        width={254}
        height={80}
        title="Positive Invariants (8)"
        lines={["Score reachability, 3D posts, OT"]}
      />

      <RichGraphNode
        x={632}
        y={106}
        width={254}
        height={80}
        title="Rulebook Defects (32)"
        lines={["13 Tier-1 · 12 Tier-2 · 7 Tier-3"]}
      />

      <RichGraphNode
        x={632}
        y={196}
        width={254}
        height={80}
        title="Back-Matter Audit (39)"
        lines={["34 Summary + 5 PDF Index bugs"]}
      />
    </svg>
  );
}

function PaperGraphFigure({ graph }: PaperGraphProps) {
  return (
    <figure className="paper-figure">
      <div className="paper-graph">
        {graph.kind === "signal-flow" ? <SignalFlowGraph /> : null}
        {graph.kind === "servo-response" ? <ServoResponseGraph /> : null}
        {graph.kind === "harmonic-profile" ? <HarmonicProfileGraph /> : null}
        {graph.kind === "liveboard-runtime" ? <LiveBoardRuntimeGraph /> : null}
        {graph.kind === "liveboard-fanout" ? <LiveBoardFanoutGraph /> : null}
        {graph.kind === "liveboard-recovery" ? <LiveBoardRecoveryGraph /> : null}
        {graph.kind === "ojaml-pipeline" ? <OJamlPipelineGraph /> : null}
        {graph.kind === "pipsnet-mpnn" ? <PipsNetMpnnGraph /> : null}
        {graph.kind === "nfl-verification-pipeline" ? <NflVerificationPipelineGraph /> : null}
      </div>
      <figcaption>
        <strong>{graph.title}.</strong>{" "}
        <PaperInlineText text={graph.description} />
      </figcaption>
    </figure>
  );
}

export default PaperGraphFigure;
