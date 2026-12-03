import HeroViz from "@/components/HeroViz";
import ThesisExplorer from "@/components/ThesisExplorer";
import PositioningExplorer from "@/components/PositioningExplorer";
import RouteStory from "@/components/RouteStory";
import ContextVisualizer from "@/components/ContextVisualizer";
import HomeChapterRail from "@/components/HomeChapterRail";

// Results vs. targets: only list things that have actually run. Keep "how" out (Ted, Dec 3).
// Source: qAI37 Seed Pitch Deck (December 2026), non-confidential.
const RESULTS = [
  { when: "September 2026", where: "Real hardware", what: "A model's memory held on a quantum processor." },
  { when: "November 2026", where: "Real hardware", what: "Next-word generation with no GPU in the path." },
  { when: "November 2026", where: "Simulator", what: "A Qwen-based chat model answering prompts end to end." },
];

export default function Home() {
  return (
    <div className="p-home">
      <HomeChapterRail />
      {/* HERO */}
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-text">
            <span className="eyebrow rise d1">The neutral route to post-silicon AI</span>
            <h1 className="rise d2">AI inference without the GPU or its memory.</h1>
            <p className="lede rise d3">
              AI is running out of power and memory. Every answer it gives draws on scarce
              GPUs and memory chips, and more spending only buys more of the same limits.
              qAI37 is software that runs AI inference on quantum processors, so the
              model&apos;s memory stays in the processor and nothing about the past is
              re-sent. We don&apos;t build hardware.
            </p>
          </div>
          <div className="hero-visual" role="img" aria-label="Live visualization of incoming context, persistent state, and an adaptive route">
            <div className="hero-visual-head" aria-hidden="true">
              <span>Context engine</span>
              <span className="hero-visual-live"><i /> Live</span>
            </div>
            <HeroViz />
            <div className="hero-visual-footer" aria-hidden="true">
              <span>Incoming context</span>
              <span>Persistent state</span>
              <span>Adaptive route</span>
            </div>
          </div>
        </div>
      </section>

      {/* STEALTH-SAFE CONTEXT STORY */}
      <RouteStory />
      <section className="home-interlude" aria-label="qAI37 perspective">
        <div className="wrap home-interlude-inner">
          <div className="home-interlude-copy">
            <span className="eyebrow reveal">A different relationship with context</span>
            <p className="home-interlude-statement reveal s1">
              AI remembers.
              <br />
              <em>It should not have to reread.</em>
            </p>
          </div>
          <div className="home-interlude-orbit reveal s2" aria-hidden="true">
            <span />
            <i />
          </div>
        </div>
      </section>
      <section className="context-viz-section" id="context-model">
        <div className="wrap">
          <ContextVisualizer />
        </div>
      </section>

      {/* WHAT HAS RUN (new, Dec 2026) */}
      <section className="results-section" id="what-has-run">
        <div className="wrap">
          <span className="eyebrow reveal">What has run so far</span>
          <h2 className="reveal s1">It runs today, on today&apos;s machines.</h2>
          <ul className="results-list reveal s2">
            {RESULTS.map((r) => (
              <li key={r.when + r.what}>
                <span className="results-when">{r.when} · {r.where}</span>
                <span className="results-what">{r.what}</span>
              </li>
            ))}
          </ul>
          <p className="results-note reveal s3">
            Company-reported, early and small in scale. Not yet run: a head-to-head
            comparison with a GPU system. Our power advantage is a target, not yet measured.
          </p>
        </div>
      </section>

      {/* THESIS */}
      <section className="thesis" id="home-thesis">
        <div className="wrap">
          <span className="eyebrow reveal">The thesis</span>
          <ThesisExplorer />
        </div>
      </section>

      {/* POSITIONING */}
      <section className="positioning">
        <div className="wrap">
          <span className="sec-eyebrow reveal">What qAI37 is not</span>
          <PositioningExplorer />
        </div>
      </section>

      {/* CAREERS */}
      <section className="careers-section" id="careers">
        <div className="wrap careers-inner">
          <div>
            <span className="eyebrow reveal">Careers</span>
            <h2 className="reveal s1">Build the route beneath the interface.</h2>
          </div>
          <div className="careers-action reveal s2">
            <p>
              We&apos;re assembling a small team for a problem that sits between AI infrastructure,
              systems software, and quantum computing.
            </p>
            <a className="btn" href="mailto:careers@qAI37.com">Contact us</a>
          </div>
        </div>
      </section>
    </div>
  );
}
