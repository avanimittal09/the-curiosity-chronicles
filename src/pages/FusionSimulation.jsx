
import { useState } from "react";
import { Link } from "react-router-dom";
import "./ResearchWithMe.css";

const choices = [
  {
    id: "a",
    text: "An extremely hot ordinary gas.",
  },
  {
    id: "b",
    text: "An ionised gas containing freely moving charged particles.",
  },
  {
    id: "c",
    text: "A mixture of solid and liquid particles.",
  },
];

function FusionSimulation() {
  const [answer, setAnswer] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const correct = answer === "b";

  return (
    <main className="fusion-stage">
      <nav className="fusion-nav">
        <Link to="/research-with-me">← Research With Me</Link>
        <span>THE FUSION CHALLENGE</span>
      </nav>

      <header className="fusion-hero">
        <p className="fusion-eyebrow">RESEARCH JOURNEY 01 · PHYSICS</p>
        <h1>Can we recreate the power of the Sun?</h1>
        <p>
          You're joining a research team investigating one of science's
          biggest challenges: controlled nuclear fusion.
        </p>
      </header>

      <section className="fusion-progress">
        <span className="active">01 · ENTER THE RESEARCH</span>
        <span>02 · EXAMINE EVIDENCE</span>
        <span>03 · FORM A HYPOTHESIS</span>
        <span>04 · MAKE DECISIONS</span>
        <span>05 · ANALYSE RESULTS</span>
        <span>06 · PRESENT FINDINGS</span>
      </section>

      <section className="fusion-content">
        <p className="fusion-eyebrow">YOUR RESEARCH BRIEF</p>
        <h2>First, understand what you're trying to achieve.</h2>

        <p>
          The Sun produces energy through nuclear fusion. At its core,
          light atomic nuclei combine to form heavier nuclei, releasing
          enormous amounts of energy.
        </p>

        <div className="fusion-concept-grid">
          <article>
            <span>01</span>
            <h3>Deuterium + Tritium</h3>
            <p>
              Two hydrogen isotopes can fuse to produce helium, a neutron
              and energy.
            </p>
          </article>

          <article>
            <span>02</span>
            <h3>Plasma</h3>
            <p>
              At the temperatures needed for fusion, fuel becomes plasma:
              an ionised gas of charged particles.
            </p>
          </article>

          <article>
            <span>03</span>
            <h3>Magnetic confinement</h3>
            <p>
              A tokamak uses powerful magnetic fields to keep hot plasma
              away from the reactor walls.
            </p>
          </article>
        </div>

        <div className="fusion-notebook">
          <p className="fusion-eyebrow">THE CENTRAL PROBLEM</p>
          <h2>Making fusion happen is not the same as sustaining it.</h2>
          <p>
            Fusion requires extreme temperatures, sufficient particle
            density and enough confinement time. But plasma is difficult
            to control. Instabilities and energy losses can prevent a
            reactor from maintaining the conditions needed for sustained
            fusion.
          </p>
          <p>
            Your team's challenge is to understand these problems and
            investigate how they might be addressed.
          </p>
        </div>

        <div className="fusion-checkpoint">
          <p className="fusion-eyebrow">RESEARCH CHECKPOINT 01</p>
          <h2>Before entering the investigation...</h2>
          <p>
            Which statement best describes the plasma inside a fusion
            reactor?
          </p>

          <div className="fusion-options">
            {choices.map((choice) => (
              <button
                key={choice.id}
                className={`fusion-option ${
                  answer === choice.id ? "selected" : ""
                }`}
                onClick={() => {
                  setAnswer(choice.id);
                  setSubmitted(false);
                }}
              >
                {choice.text}
              </button>
            ))}
          </div>

          <button
            className="fusion-submit"
            disabled={!answer}
            onClick={() => setSubmitted(true)}
          >
            Check my understanding →
          </button>

          {submitted && (
            <div className={`fusion-feedback ${correct ? "correct" : ""}`}>
              <h3>{correct ? "Exactly." : "Not quite. Think about charge."}</h3>
              <p>
                Plasma is an ionised gas containing free electrons and
                positive ions. Because these particles are charged,
                magnetic fields can influence their motion. This is what
                makes magnetic confinement possible.
              </p>
              {correct && (
                <p>
                  <strong>Stage 1 checkpoint complete.</strong> You're ready
                  to examine the evidence.
                </p>
              )}
            </div>
          )}
        </div>
      </section>
    </main>
  );
}

export default FusionSimulation;
