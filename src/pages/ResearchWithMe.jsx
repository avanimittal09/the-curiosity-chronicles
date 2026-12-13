
import { Link } from "react-router-dom";
import "./ResearchWithMe.css";

const simulations = [
  {
    number: "01",
    title: "The Fusion Challenge",
    question: "Can we recreate the power of the Sun?",
    discipline: "ENERGY PHYSICS",
    status: "AVAILABLE",
    path: "/research-with-me/fusion-challenge",
  },
  {
    number: "02",
    title: "The Miniature Brain",
    question: "How much can we learn from growing miniature models of the human brain?",
    discipline: "NEUROSCIENCE",
    status: "COMING SOON",
  },
  {
    number: "03",
    title: "The Quantum Problem",
    question: "Can quantum computers solve problems classical computers cannot?",
    discipline: "QUANTUM COMPUTING",
    status: "COMING SOON",
  },
  {
    number: "04",
    title: "Rewriting Life",
    question: "Can gene editing treat inherited diseases?",
    discipline: "GENETICS",
    status: "COMING SOON",
  },
  {
    number: "05",
    title: "The Cooling Paradox",
    question: "Can we cool buildings without consuming additional electricity?",
    discipline: "CLIMATE TECHNOLOGY",
    status: "COMING SOON",
  },
];

export default function ResearchWithMe() {
  return (
    <main className="research-world">
      <nav className="research-nav">
        <Link to="/" className="research-logo">
          ✳ THE CURIOSITY CHRONICLES
        </Link>
        <Link to="/explore">EXPLORE TCC ↗</Link>
      </nav>

      <header className="research-hero">
        <p className="research-kicker">THE RESEARCH ROOM · VOL. 01</p>
        <h1>Research <em>with me.</em></h1>
        <p className="research-subtitle">
          Science isn't finished. Neither are its questions.
        </p>
        <p className="research-intro">
          Five research journeys. Five questions changing how we understand
          the world. Step into the research, make decisions and discover
          what happens.
        </p>
      </header>

      <section className="simulation-list">
        {simulations.map((simulation) => (
          <article className="simulation-card" key={simulation.number}>
            <span className="simulation-number">{simulation.number}</span>

            <div className="simulation-details">
              <p className="simulation-discipline">{simulation.discipline}</p>
              <h2>{simulation.title}</h2>
              <p>{simulation.question}</p>
            </div>

            <div className="simulation-action">
              <span>{simulation.status}</span>
              {simulation.path ? (
                <Link to={simulation.path}>ENTER ↗</Link>
              ) : (
                <span className="simulation-coming">SOON</span>
              )}
            </div>
          </article>
        ))}
      </section>

      <footer className="research-footer">
        THE CURIOSITY CHRONICLES · FOLLOW THE QUESTION.
      </footer>
    </main>
  );
}
