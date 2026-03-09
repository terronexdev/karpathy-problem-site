export default function Home() {
  return (
    <main className="min-h-screen bg-black">
      {/* Hero */}
      <section className="relative overflow-hidden border-b border-gray-800">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-950/40 via-black to-purple-950/30" />
        <div className="relative mx-auto max-w-4xl px-6 py-24 md:py-32">
          <p className="mb-4 font-mono text-sm text-blue-400 tracking-wider uppercase">
            Terronex Research
          </p>
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white leading-tight">
            The Karpathy Problem
          </h1>
          <p className="mt-6 text-xl md:text-2xl text-gray-300 max-w-3xl leading-relaxed">
            Git assumes convergence. Multi-agent research needs divergence.{" "}
            <span className="text-blue-400 font-semibold">Engram v2.1</span>{" "}
            solves this with semantic memory.
          </p>
          <div className="mt-8 flex gap-4 flex-wrap">
            <a
              href="https://github.com/terronexdev/karpathy-problem"
              className="inline-flex items-center gap-2 rounded-lg bg-white/10 border border-white/20 px-5 py-2.5 text-sm font-medium text-white hover:bg-white/20 transition"
            >
              GitHub Repository
            </a>
            <a
              href="https://www.npmjs.com/package/@terronex/engram"
              className="inline-flex items-center gap-2 rounded-lg bg-blue-600 px-5 py-2.5 text-sm font-medium text-white hover:bg-blue-500 transition"
            >
              npm: @terronex/engram
            </a>
          </div>
        </div>
      </section>

      {/* The Quote */}
      <section className="border-b border-gray-800 bg-gray-950/50">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <blockquote className="text-lg md:text-xl text-gray-300 italic border-l-4 border-blue-500 pl-6">
            &ldquo;Git(Hub) is <em>almost</em> but not really suited for
            [multi-agent collaborative research]. It has a softly built in
            assumption of one &lsquo;master&rsquo; branch, which temporarily
            forks off into PRs just to merge back a bit later.&rdquo;
          </blockquote>
          <p className="mt-4 text-gray-500 pl-6">
            &mdash;{" "}
            <a
              href="https://x.com/karpathy/status/2029701092347630069"
              className="text-blue-400 hover:underline"
            >
              Andrej Karpathy, March 2026
            </a>
          </p>
        </div>
      </section>

      {/* The Problem */}
      <section className="border-b border-gray-800">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-3xl font-bold text-white mb-8">The Problem</h2>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="rounded-xl border border-red-900/50 bg-red-950/20 p-6">
              <h3 className="text-lg font-semibold text-red-400 mb-3">
                Git&rsquo;s Model: Converge
              </h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Branches are temporary &mdash; they merge back to main</li>
                <li>Merge conflicts punish divergent exploration</li>
                <li>results.tsv is flat, unsearchable, append-only</li>
                <li>Agent B can&rsquo;t learn <em>why</em> Agent A&rsquo;s experiment failed</li>
                <li>Knowledge is locked in commit messages nobody reads</li>
              </ul>
            </div>
            <div className="rounded-xl border border-green-900/50 bg-green-950/20 p-6">
              <h3 className="text-lg font-semibold text-green-400 mb-3">
                Research Needs: Diverge
              </h3>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Multiple agents exploring different directions simultaneously</li>
                <li>Semantic knowledge sharing without merge conflicts</li>
                <li>Ask &ldquo;what happened when we tried higher LR?&rdquo; &mdash; get answers</li>
                <li>Every experiment enriches the shared knowledge base</li>
                <li>Failures are as valuable as successes</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* The Solution */}
      <section className="border-b border-gray-800">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-3xl font-bold text-white mb-4">
            The Solution: Engram v2.1
          </h2>
          <p className="text-gray-400 mb-8 text-lg">
            Replace <code className="text-blue-400 bg-blue-950/50 px-2 py-0.5 rounded">results.tsv</code> with{" "}
            <code className="text-green-400 bg-green-950/50 px-2 py-0.5 rounded">research.engram</code>.
            Semantic memory that agents can query by meaning, not grep by keyword.
          </p>

          <div className="rounded-xl border border-gray-800 bg-gray-950 overflow-hidden">
            <div className="border-b border-gray-800 px-4 py-2 flex gap-2">
              <div className="w-3 h-3 rounded-full bg-red-500" />
              <div className="w-3 h-3 rounded-full bg-yellow-500" />
              <div className="w-3 h-3 rounded-full bg-green-500" />
            </div>
            <pre className="p-6 text-sm font-mono text-gray-300 overflow-x-auto">
{`# Before: grep a TSV file
grep "learning_rate" results.tsv | sort -t$'\\t' -k2 -n

# After: ask a question
python research_memory.py recall "what happened when we \\
  increased the learning rate?"

# Engram returns semantically relevant results:
# [1] (relevance: 0.96)
#     Experiment by agent-1: Doubled EMBEDDING_LR to 1.2
#     Result: val_bpb=1.142, VRAM=1.9GB
#     Outcome: improved. Reasoning: Higher LR with warmdown
#     helped convergence in limited time budget.`}
            </pre>
          </div>
        </div>
      </section>

      {/* Methodology */}
      <section className="border-b border-gray-800">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-3xl font-bold text-white mb-8">Methodology</h2>
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-950 border border-blue-800 flex items-center justify-center text-blue-400 font-bold">
                1
              </div>
              <div>
                <h3 className="font-semibold text-white">Baseline</h3>
                <p className="text-gray-400 text-sm mt-1">
                  Train a GPT model (11.5M params) on FineWeb-Edu using
                  Karpathy&rsquo;s autoresearch architecture, scaled for RTX 4070
                  Super. Establish baseline val_bpb.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-950 border border-blue-800 flex items-center justify-center text-blue-400 font-bold">
                2
              </div>
              <div>
                <h3 className="font-semibold text-white">
                  Control Group (Git + TSV)
                </h3>
                <p className="text-gray-400 text-sm mt-1">
                  3 agents (Explorer, Refiner, Specialist), each with their own TSV.
                  After each round, TSVs are merged — simulating git&rsquo;s branch/merge model.
                  Agents grep the merged file to inform decisions.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-950 border border-blue-800 flex items-center justify-center text-blue-400 font-bold">
                3
              </div>
              <div>
                <h3 className="font-semibold text-white">
                  Test Group (Git + Engram)
                </h3>
                <p className="text-gray-400 text-sm mt-1">
                  Same 3 agents, same search space. One shared Engram file.
                  Before each experiment, agents query Engram semantically —
                  getting results from all agents ranked by relevance. No merge
                  step needed.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-950 border border-blue-800 flex items-center justify-center text-blue-400 font-bold">
                4
              </div>
              <div>
                <h3 className="font-semibold text-white">Compare</h3>
                <p className="text-gray-400 text-sm mt-1">
                  Measure best val_bpb achieved, hit rate (% of experiments that
                  improve), and time-to-discovery for each group.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Live Results */}
      <section className="border-b border-gray-800">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-3xl font-bold text-white mb-8">
            Results
          </h2>

          {/* Baseline */}
          <div className="rounded-xl border border-gray-800 bg-gray-950 p-6 mb-6">
            <h3 className="text-lg font-semibold text-white mb-4">
              Baseline (March 8, 2026)
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <Metric label="val_bpb" value="1.189" />
              <Metric label="Parameters" value="11.5M" />
              <Metric label="Training Time" value="300s" />
              <Metric label="Peak VRAM" value="1.9 GB" />
            </div>
            <p className="mt-4 text-xs text-gray-500">
              Hardware: NVIDIA RTX 4070 Super (12GB) &middot; Architecture:
              Karpathy autoresearch GPT, depth=4, head_dim=64 &middot; Data:
              FineWeb-Edu
            </p>
          </div>

          {/* Round 2 - Multi-Agent (Active) */}
          <div className="rounded-xl border border-green-900/50 bg-green-950/20 p-6 mb-6">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <h3 className="text-lg font-semibold text-green-400">
                Round 2: Multi-Agent Experiment (In Progress)
              </h3>
            </div>
            <p className="text-gray-400 text-sm mb-4">
              3 agents with distinct strategies — Explorer (aggressive), Refiner
              (conservative), Specialist (LR-focused) — interleaved on a single GPU.
              Control group uses separate TSVs merged after each round (simulating git).
              Test group will use shared Engram semantic memory.
            </p>
            <h4 className="text-sm font-semibold text-gray-300 mb-3">
              Control Group Progress (8-hour run)
            </h4>
            <div className="space-y-3">
              <div className="flex justify-between items-center border-b border-gray-800 pb-2">
                <span className="text-sm text-gray-400">Agent 1 &mdash; Explorer</span>
                <span className="font-mono text-white">1.1859</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-800 pb-2">
                <span className="text-sm text-gray-400">Agent 2 &mdash; Refiner</span>
                <span className="font-mono text-green-400 font-bold">1.1849</span>
              </div>
              <div className="flex justify-between items-center border-b border-gray-800 pb-2">
                <span className="text-sm text-gray-400">Agent 3 &mdash; Specialist</span>
                <span className="font-mono text-white">1.1886</span>
              </div>
            </div>
            <p className="text-gray-500 text-xs mt-3">
              Round 7 of ~29 &middot; ~6.4 hours remaining &middot; Last updated: March 9, 2026 9:14 AM
            </p>
          </div>

          {/* Round 1 - Single Agent (Completed) */}
          <details className="mb-6">
            <summary className="cursor-pointer text-gray-400 hover:text-gray-200 text-sm font-medium">
              Round 1: Single-Agent Preliminary (Completed March 8) &rarr;
            </summary>
            <div className="mt-4 grid md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-blue-900/50 bg-blue-950/20 p-6">
                <h3 className="text-lg font-semibold text-blue-400 mb-4">
                  Control: Git + TSV
                </h3>
                <div className="space-y-2">
                  <Metric label="Best val_bpb" value="1.1854" />
                  <Metric label="Improvement" value="0.0039" />
                  <Metric label="Hit Rate" value="10%" />
                  <Metric label="Winning Change" value="WEIGHT_DECAY 0.2→0.1" />
                </div>
              </div>
              <div className="rounded-xl border border-purple-900/50 bg-purple-950/20 p-6">
                <h3 className="text-lg font-semibold text-purple-400 mb-4">
                  Test: Git + Engram
                </h3>
                <div className="space-y-2">
                  <Metric label="Best val_bpb" value="1.1885" />
                  <Metric label="Improvement" value="0.0008" />
                  <Metric label="Hit Rate" value="10%" />
                  <Metric label="Winning Change" value="MATRIX_LR 0.04→0.03" />
                </div>
              </div>
            </div>
            <div className="rounded-xl border border-yellow-900/50 bg-yellow-950/20 p-5 mt-4">
              <h4 className="text-sm font-semibold text-yellow-400 mb-2">
                Why Round 1 Was Inconclusive
              </h4>
              <ul className="text-gray-400 text-xs space-y-1 list-disc ml-4">
                <li>Single agent — didn&rsquo;t test multi-agent knowledge sharing</li>
                <li>10 experiments — too few for HNSW semantic search to build density</li>
                <li>Heuristic agent — couldn&rsquo;t reason about Engram&rsquo;s semantic results</li>
                <li>These limitations motivated the multi-agent Round 2 design</li>
              </ul>
            </div>
          </details>
        </div>
      </section>

      {/* How Engram Works */}
      <section className="border-b border-gray-800">
        <div className="mx-auto max-w-4xl px-6 py-16">
          <h2 className="text-3xl font-bold text-white mb-4">
            How Engram Works
          </h2>
          <p className="text-gray-400 mb-8">
            Engram is a spatial intelligence format that stores content and
            embeddings in a single binary file. No external database, no API
            keys, no infrastructure.
          </p>
          <div className="grid md:grid-cols-3 gap-6">
            <Feature
              title="Single File"
              desc="Content + embeddings + metadata in one .engram file. No databases, no services."
            />
            <Feature
              title="Semantic Search"
              desc="Query by meaning, not keywords. 'What improved loss?' finds relevant experiments even if they used different terminology."
            />
            <Feature
              title="No Merge Conflicts"
              desc="Append-only memory. Multiple agents write simultaneously. Every experiment enriches the shared knowledge base."
            />
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 text-center text-gray-600 text-sm">
        <p>
          Built by{" "}
          <a href="https://github.com/terronexdev" className="text-gray-400 hover:text-white">
            Terronex
          </a>{" "}
          &middot;{" "}
          <a
            href="https://www.npmjs.com/package/@terronex/engram"
            className="text-gray-400 hover:text-white"
          >
            @terronex/engram v2.1
          </a>{" "}
          &middot;{" "}
          <a
            href="https://github.com/terronexdev/karpathy-problem"
            className="text-gray-400 hover:text-white"
          >
            Source & Data
          </a>
        </p>
      </footer>
    </main>
  );
}

function Metric({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <p className="text-2xl font-bold text-white font-mono">{value}</p>
      <p className="text-xs text-gray-500 mt-1">{label}</p>
    </div>
  );
}

function Feature({ title, desc }: { title: string; desc: string }) {
  return (
    <div className="rounded-xl border border-gray-800 bg-gray-950 p-5">
      <h3 className="font-semibold text-white mb-2">{title}</h3>
      <p className="text-gray-400 text-sm">{desc}</p>
    </div>
  );
}
