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
                  Round 2: Multi-Agent Heuristic (TSV vs. Engram)
                </h3>
                <p className="text-gray-400 text-sm mt-1">
                  3 agents (Explorer, Refiner, Specialist) use heuristic reasoning to tune 7 hyperparameters.
                  One group uses separate TSVs (simulating git merge), the other uses shared Engram semantic memory.
                </p>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="flex-shrink-0 w-10 h-10 rounded-full bg-blue-950 border border-blue-800 flex items-center justify-center text-blue-400 font-bold">
                3
              </div>
              <div>
                <h3 className="font-semibold text-white">
                  Round 3: Multi-Agent LLM (TSV vs. Engram)
                </h3>
                <p className="text-gray-400 text-sm mt-1">
                  Same 3 agents and search space, but now powered by Gemini Flash LLMs for reasoning.
                  One group queries merged TSVs, the other queries shared Engram semantic memory.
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

      {/* Results */}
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
              <Metric label="val_bpb" value="1.189370" />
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

          {/* Experiment Summary Table */}
          <div className="rounded-xl border border-gray-800 bg-gray-950 p-6 mb-6">
            <h3 className="text-xl font-semibold text-white mb-4">
              Overall Experiment Summary
            </h3>
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-800">
                <thead>
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Round</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Memory</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Reasoning</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Best val_bpb</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Improvement</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-gray-400 uppercase tracking-wider">Hit Rate</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-800 text-sm">
                  <tr>
                    <td className="px-4 py-2 font-medium text-gray-200">R1</td>
                    <td className="px-4 py-2 text-blue-400">TSV</td>
                    <td className="px-4 py-2 text-yellow-400">Heuristic</td>
                    <td className="px-4 py-2 font-mono text-white">1.185400</td>
                    <td className="px-4 py-2 text-green-400">+0.003970</td>
                    <td className="px-4 py-2 text-gray-300">10%</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-medium text-gray-200">R1</td>
                    <td className="px-4 py-2 text-purple-400">Engram</td>
                    <td className="px-4 py-2 text-yellow-400">Heuristic</td>
                    <td className="px-4 py-2 font-mono text-white">1.188500</td>
                    <td className="px-4 py-2 text-green-400">+0.000870</td>
                    <td className="px-4 py-2 text-gray-300">10%</td>
                  </tr>
                  <tr className="bg-gray-900/50">
                    <td className="px-4 py-2 font-medium text-gray-200">R2</td>
                    <td className="px-4 py-2 text-blue-400">TSV</td>
                    <td className="px-4 py-2 text-yellow-400">Heuristic</td>
                    <td className="px-4 py-2 font-mono text-green-400 font-bold">1.184903</td>
                    <td className="px-4 py-2 text-green-400 font-bold">+0.004467</td>
                    <td className="px-4 py-2 text-green-400 font-bold">20.5%</td>
                  </tr>
                  <tr className="bg-gray-900/50">
                    <td className="px-4 py-2 font-medium text-gray-200">R2</td>
                    <td className="px-4 py-2 text-purple-400">Engram</td>
                    <td className="px-4 py-2 text-yellow-400">Heuristic</td>
                    <td className="px-4 py-2 font-mono text-white">1.185472</td>
                    <td className="px-4 py-2 text-green-400">+0.003898</td>
                    <td className="px-4 py-2 text-gray-300">15%</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-medium text-gray-200">R3</td>
                    <td className="px-4 py-2 text-blue-400">TSV</td>
                    <td className="px-4 py-2 text-cyan-400">LLM</td>
                    <td className="px-4 py-2 font-mono text-white">1.186019</td>
                    <td className="px-4 py-2 text-green-400">+0.003351</td>
                    <td className="px-4 py-2 text-gray-300">12%</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 font-medium text-gray-200">R3</td>
                    <td className="px-4 py-2 text-purple-400">Engram</td>
                    <td className="px-4 py-2 text-cyan-400">LLM</td>
                    <td className="px-4 py-2 font-mono text-white">1.186845</td>
                    <td className="px-4 py-2 text-green-400">+0.002525</td>
                    <td className="px-4 py-2 text-gray-300">14%</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-gray-500">
              Baseline val_bpb: 1.189370 &middot; Lower val_bpb is better.
            </p>
          </div>

          {/* Overall Conclusion */}
          <div className="rounded-xl border border-red-900/50 bg-red-950/20 p-6">
            <div className="flex items-center gap-2 mb-2">
              <div className="w-2 h-2 rounded-full bg-red-400" />
              <h3 className="text-xl font-semibold text-red-400">
                Conclusion: Hypothesis Not Supported for this Search Space
              </h3>
            </div>
            <p className="text-gray-400 text-sm mb-3">
              The hypothesis that Engram semantic memory would provide a significant advantage for multi-agent
              collaboration in this specific hyperparameter search problem was <strong>not supported</strong> by the experimental data.
            </p>
            <ul className="text-gray-400 text-sm space-y-2 list-disc ml-4">
              <li>
                <strong>Heuristic agents (R2 Control) found the best overall score:</strong> The simplest approach
                (TSV + Heuristic) achieved the deepest minimum (val_bpb = 1.184903).
                This suggests that in small, bounded search spaces, random exploration (even with weak heuristics)
                can sometimes find impactful solutions by chance.
              </li>
              <li>
                <strong>LLM agents provided consistent exploration, but not deeper minima:</strong> Both LLM-powered
                groups (R3 Control & R3 Test) showed more even distributions of improvements, preventing the long plateaus
                seen with heuristic agents. However, they did not surpass the best score found by the heuristic.
                This indicates that for this problem, the LLM's reasoning was either too conservative or the search space was
                too simple to benefit from complex inference.
              </li>
              <li>
                <strong>Memory format (TSV vs. Engram) showed no significant advantage:</strong> Across both heuristic and LLM
                reasoning, the choice between TSV and Engram did not produce a substantial difference in the final best val_bpb.
              </li>
            </ul>
            <p className="text-gray-500 text-xs mt-3">
              This experiment highlights that the true value of semantic memory and advanced reasoning will likely
              emerge in more complex, unstructured search spaces (e.g., code-level changes), where keyword-based search
              fundamentally breaks down. This aligns with Karpathy's own observations about code-level modifications.
            </p>
            <p className="text-gray-500 text-xs mt-2">
              Completed: March 10, 2026 @ 3:20 PM EST
            </p>
          </div>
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
