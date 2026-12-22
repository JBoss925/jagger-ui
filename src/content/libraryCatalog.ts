import { docsUrl, papersUrl } from "../urls";

export type LibraryEntry = {
  slug: string;
  name: string;
  title: string;
  subtitle: string;
  abstract: string;
  authors: string[];
  date: string;
  categories: string[];
  tags: string[];
  repoUrl: string;
  paperHref: string;
  docsHref?: string;
};

export const libraryCatalog: LibraryEntry[] = [
  {
    slug: "erdos-558",
    name: "Erdős Problem #558",
    title: "Erdős Problem #558 in Lean 4: Multicolor Bipartite Ramsey Numbers and Symmetric Generalized Hadamard Records",
    subtitle: "A zero-sorry Lean 4 formalization of DeepMind's Erdős #558 specification, unified spectral trace obstructions, tight algebraic asymptotics, and three new coprime-regime Symmetric Generalized Hadamard frontier records.",
    abstract: "A zero-sorry, zero-native_decide Lean 4.35.0 and Mathlib formalization (13 modules, 6,593 lines, 271 theorems, strictly standard axioms) of multicolor bipartite Ramsey numbers R_k(K_{s,t}) matching Google DeepMind's FormalConjectures/ErdosProblems/558.lean specification. Proves exact infinite families (Burr–Roberts multicolor star theorem), exact small values via Turán decoupling, a unified spectral trace obstruction yielding R_k(C_4) ≤ k² + k + 1 and 7 frontier upper bounds, tight C_4 / K_{2,t} / K_{3,3} algebraic asymptotics, and three new coprime-regime Symmetric Generalized Hadamard frontier records: R_3(K_{2,5}) ∈ [37, 40], R_4(K_{2,4}) ∈ [49, 53], and R_5(K_{2,3}) ∈ [51, 56].",
    authors: ["Jagger Brulato"],
    date: "2026",
    categories: ["Formal Verification", "Research Notes", "Systems"],
    tags: ["Lean 4", "Mathlib", "Ramsey Theory", "Erdős Problems", "Extremal Graph Theory", "Spectral Graph Theory", "Generalized Hadamard", "Formal Verification"],
    repoUrl: "https://github.com/JBoss925/erdos-problems/tree/main/558",
    paperHref: papersUrl("/erdos-558"),
  },
  {
    slug: "nfl-rulebook-verification",
    name: "NFL Rulebook Verification",
    title: "Formal Verification of the 2026 NFL Rulebook in Lean 4",
    subtitle: "How encoding all 19 Rules, 116 Sections, and 348 Articles in pure Lean 4 proves core game soundness while exposing 32 rulebook defects and 39 back-matter errors.",
    abstract: "A complete machine-checked formalization and adversarial Devil's Advocate audit of the 91-page 2026 Official Playing Rules of the National Football League in pure Lean 4.37.1 (18,389 lines, 1,182 declarations, 571 theorems, 59/59 Lake build jobs, 0 sorry, 0 axiom). Proves 8 positive cross-rule invariants—including exact NFL score reachability and 3D solid-steel goalpost equivalence—while isolating 13 direct contradictions, 12 real bugs (including a 2026 Rule 6-1-5 touchback non-monotonicity), 7 structural paradoxes, 34 Penalty Summary errors, and a published PDF Index truncated at letter U.",
    authors: ["Jagger Brulato"],
    date: "2026",
    categories: ["Formal Verification", "Language Tooling", "Research Notes"],
    tags: ["Lean 4", "Formal Verification", "Dependent Types", "Theorem Proving", "NFL Rulebook", "Domain Modeling", "Adversarial Audit", "Invariant Proofs"],
    repoUrl: "https://github.com/JBoss925/nfl-rulebook-verification",
    paperHref: papersUrl("/nfl-rulebook-verification"),
  },
  {
    slug: "boss-rush",
    name: "Boss Rush",
    title: "Boss Rush: Authoritative 2.5D Cooperative Bullet-Hell Simulation in Godot 4.5",
    subtitle: "How a player-hosted 1–4 player roguelike achieves 60 Hz >1,200-projectile fairness, 360° rotatable 2.5D depth sorting, MTU-bounded ENet snapshots, and atomic persistence.",
    abstract: "Boss Rush is a 1–4 player cooperative bullet-hell roguelike in Godot 4.5 and typed GDScript featuring a pure 60 Hz simulation boundary, zero-node pooled projectiles, O(N) 512-bin rotatable 2.5D depth sorting, flat-packed MTU-safe ENet snapshots, domain-separated xoshiro128++ RNG, and SHA-256 verified A/B checkpoints.",
    authors: ["Jagger Brulato"],
    date: "2026",
    categories: ["Game Systems", "Engine Architecture", "Systems"],
    tags: ["Godot 4.5", "GDScript", "ENet P2P", "Bullet-Hell", "2.5D Rendering", "Deterministic RNG", "Spatial Hashing", "VitePress"],
    repoUrl: "https://github.com/JBoss925/BossRush",
    paperHref: papersUrl("/boss-rush"),
  },
  {
    slug: "pipsnet",
    name: "PipsNet",
    title: "PipsNet: A 15K-Parameter Constraint-Graph Neural Solver and In-Browser Trainer for NYT Pips",
    subtitle: "How a zero-dependency recurrent graph neural network learns domino constraint reasoning, trains live in a Web Worker, and cuts backtracking by 16.6× on hard puzzles.",
    abstract: "PipsNet is a browser-native neuro-symbolic solver and live training lab for NYT Pips built in pure TypeScript Float32 arrays. A 15,408-parameter (~30 KB int16) 4-step recurrent Graph Neural Network trained via analytical BPTT on solution-first procedural puzzles guides an MRV + checkerboard-parity solver, cutting hard-puzzle backtracks by 16.6×.",
    authors: ["Jagger Brulato"],
    date: "2026",
    categories: ["Machine Learning", "Systems", "Research Notes"],
    tags: ["Graph Neural Networks", "Neuro-Symbolic AI", "TypeScript", "Backpropagation", "Web Workers", "Constraint Satisfaction", "AdamW", "Int16 Quantization"],
    repoUrl: "https://github.com/JBoss925/PipsNet",
    paperHref: papersUrl("/pipsnet"),
  },
  {
    slug: "ojaml",
    name: "OJaml",
    title: "OJaml: An OCaml-Inspired Language Compiled to WebAssembly",
    subtitle: "How an OCaml-inspired language with type inference compiles to WebAssembly and runs directly in the browser.",
    abstract: "OJaml is a small functional language written from scratch in TypeScript that compiles directly to WebAssembly in the browser—covering lexing, parsing, Hindley-Milner type inference, closure conversion, and Monaco IDE tooling.",
    authors: ["Jagger Brulato"],
    date: "2026",
    categories: ["Language Tooling", "Systems", "Research Notes"],
    tags: ["OJaml", "TypeScript", "WebAssembly", "WABT", "Type Inference", "Hindley-Milner", "Compiler", "Closures", "Monaco"],
    repoUrl: "https://github.com/JBoss925/OJaml",
    paperHref: papersUrl("/ojaml"),
    docsHref: docsUrl("/ojaml"),
  },
  {
    slug: "liveboard",
    name: "LiveBoard",
    title: "LiveBoard: A Real-Time Collaborative Canvas Platform",
    subtitle: "How a multiplayer drawing canvas coordinates live edits, room state, and durable history across clients.",
    abstract: "LiveBoard is a real-time collaborative canvas built around typed operations, authoritative validation, Redis-backed fanout, and durable persistence so multi-user boards stay coherent under concurrency and reconnects.",
    authors: ["Jagger Brulato"],
    date: "2026",
    categories: ["Systems", "Research Notes"],
    tags: ["TypeScript", "React", "WebSockets", "Redis", "PostgreSQL", "Collaborative Editing", "Distributed Systems"],
    repoUrl: "https://github.com/JBoss925/LiveBoard",
    paperHref: papersUrl("/liveboard"),
    docsHref: docsUrl("/liveboard"),
  },
  {
    slug: "hearth",
    name: "Hearth",
    title: "Hearth: A Tube-Inspired Saturation Max for Live Device",
    subtitle: "How an audio saturation plugin shapes harmonic warmth with a dynamic brightness servo and output protection.",
    abstract: "Hearth is a Max for Live audio effect that combines input conditioning, asymmetric nonlinear shaping, an adaptive brightness servo, and peak protection into a musical warmth processor.",
    authors: ["Jagger Brulato"],
    date: "2026",
    categories: ["Audio DSP", "Max for Live", "Research Notes"],
    tags: ["Audio DSP", "Max for Live", "Saturation", "Harmonics", "Real-Time Audio", "Signal Processing"],
    repoUrl: "https://github.com/JBoss925/Hearth",
    paperHref: papersUrl("/hearth"),
    docsHref: docsUrl("/hearth"),
  },
  {
    slug: "jaggerscript",
    name: "JaggerScript",
    title: "JaggerScript: A Typed Browser-Runnable Scripting Language",
    subtitle: "How a typed scripting language parses, normalizes, checks, and executes programs live in the browser.",
    abstract: "JaggerScript is an end-to-end typed scripting language with its own lexer, parser, normalization pass, tree-walking runtime, diagnostics, and interactive browser playground.",
    authors: ["Jagger Brulato"],
    date: "2026",
    categories: ["Language Tooling", "Systems", "Research Notes"],
    tags: ["JaggerScript", "TypeScript", "Parser", "Interpreter", "AST", "Diagnostics", "Monaco"],
    repoUrl: "https://github.com/JBoss925/JaggerScript",
    paperHref: papersUrl("/jaggerscript"),
    docsHref: docsUrl("/jaggerscript"),
  },
  {
    slug: "aixc-compressor",
    name: "AIXC Compressor",
    title: "AIXC: Predictor-Driven Residual Compression",
    subtitle: "How a language-model predictor turns predictable text into a compact stream of hits and miss residuals.",
    abstract: "AIXC explores lossless predictor-driven compression: store only what a shared deterministic next-unit predictor cannot reproduce, packing hit/miss flags alongside residual streams.",
    authors: ["Jagger Brulato"],
    date: "2026",
    categories: ["Compression", "Systems", "Research Notes"],
    tags: ["Compression", "Predictors", "Binary Format", "Information Theory", "Deterministic Decoding"],
    repoUrl: "https://github.com/JBoss925/aixc-compressor",
    paperHref: papersUrl("/aixc-compressor"),
    docsHref: docsUrl("/aixc-compressor"),
  },
  {
    slug: "genetic-ts",
    name: "GeneticTS",
    title: "GeneticTS: Interactive Evolutionary Physics Optimization",
    subtitle: "How a small population of candidate launches evolves to solve a 2D ballistics target under gravity and wind.",
    abstract: "GeneticTS pairs a deterministic 2D physics loop with elitist selection, crossover, and mutation so users can watch launch velocities adapt live as gravity, wind, or target position change.",
    authors: ["Jagger Brulato"],
    date: "2026",
    categories: ["Simulation", "Research Notes"],
    tags: ["TypeScript", "Genetic Algorithms", "Physics Simulation", "Evolutionary Computing", "SVG"],
    repoUrl: "https://github.com/JBoss925/GeneticTS",
    paperHref: papersUrl("/genetic-ts"),
    docsHref: docsUrl("/genetic-ts"),
  },
  {
    slug: "rengine",
    name: "Rengine",
    title: "Rengine: A Composable Scene-Graph Rendering Engine",
    subtitle: "How transform hierarchies, component loops, and local/world space inspection fit together in a tiny 2D engine.",
    abstract: "Rengine focuses on clean scene-graph composition: nested parent-child transform matrices, pluggable animation components, wireframe pivot overlays, and a live local/world inspector.",
    authors: ["Jagger Brulato"],
    date: "2026",
    categories: ["Engine Architecture", "Systems", "Research Notes"],
    tags: ["TypeScript", "Rendering Engine", "Scene Graph", "Transforms", "Canvas", "Animation Loop"],
    repoUrl: "https://github.com/JBoss925/Rengine",
    paperHref: papersUrl("/rengine"),
    docsHref: docsUrl("/rengine"),
  },
  {
    slug: "tsxlight-renderer",
    name: "TSXLight",
    title: "TSXLight: A Lightweight Server-Driven TSX Renderer",
    subtitle: "How server-rendered TSX trees reconcile interactive UI updates across a minimal client shell.",
    abstract: "TSXLight examines server-driven UI architecture—preserving component identity, callback dispatch, and predictable rerendering with a deliberately small client footprint.",
    authors: ["Jagger Brulato"],
    date: "2026",
    categories: ["Systems", "Language Tooling", "Research Notes"],
    tags: ["TypeScript", "TSX", "Server-Driven UI", "Renderer", "Reconciliation"],
    repoUrl: "https://github.com/JBoss925/tsxlight-renderer",
    paperHref: papersUrl("/tsxlight-renderer"),
    docsHref: docsUrl("/tsxlight-renderer"),
  },
];

export const librarySlugs = new Set(libraryCatalog.map((entry) => entry.slug));

export function getLibraryEntry(slug: string | undefined): LibraryEntry | undefined {
  return libraryCatalog.find((entry) => entry.slug === slug);
}
