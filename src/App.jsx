
import { useEffect, useState } from "react";
import "./App.css";
import { supabase } from "./supabaseClient";

const disciplines = [
  {
    number: "01",
    name: "Natural Sciences",
    description: "Explore the systems, patterns, and phenomena that shape our natural world.",
    subjects: "Biology · Chemistry · Physics",
  },
  {
    number: "02",
    name: "Technology & Computing",
    description: "Build, experiment, and investigate the technologies shaping tomorrow.",
    subjects: "Computer Science · AI · Engineering",
  },
  {
    number: "03",
    name: "Mathematics",
    description: "Discover the structures, relationships, and ideas behind complex problems.",
    subjects: "Pure Mathematics · Statistics · Applied Mathematics",
  },
  {
    number: "04",
    name: "Social Sciences",
    description: "Understand people, societies, behaviour, and the world we share.",
    subjects: "Psychology · Economics · Sociology",
  },
  {
    number: "05",
    name: "Environment",
    description: "Investigate our planet and the challenges facing its future.",
    subjects: "Climate · Ecology · Sustainability",
  },
  {
    number: "06",
    name: "Interdisciplinary",
    description: "Follow questions that cross boundaries and connect different fields.",
    subjects: "Research across disciplines",
  },
];

const journey = [
  {
    number: "01",
    title: "Find your spark",
    description: "Start with a question that genuinely interests you. Explore an idea, identify a problem, or follow something you want to understand.",
  },
  {
    number: "02",
    title: "Share the process",
    description: "Document your thinking, methods, experiments, and discoveries. Research is about the process, not just the final result.",
  },
  {
    number: "03",
    title: "Go further together",
    description: "Connect with a community of curious students, exchange perspectives, and find new directions for your work.",
  },
];

const stages = [
  {
    number: "01",
    title: "An early idea",
    description: "A question taking shape. A hypothesis waiting to be explored.",
  },
  {
    number: "02",
    title: "Work in progress",
    description: "Experiments underway, evidence being gathered, and ideas evolving.",
  },
  {
    number: "03",
    title: "A completed study",
    description: "A finished investigation, with findings, reflections, and limitations.",
  },
];

function App() {
  const [session, setSession] = useState(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [authMode, setAuthMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authMessage, setAuthMessage] = useState("");
  const [authSubmitting, setAuthSubmitting] = useState(false);
  const [formMessage, setFormMessage] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let isMounted = true;

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (isMounted) {
        setSession(session);
        setAuthLoading(false);
      }
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setAuthLoading(false);
    });

    return () => {
      isMounted = false;
      subscription.unsubscribe();
    };
  }, []);

  async function handleAuthSubmit(event) {
    event.preventDefault();
    setAuthSubmitting(true);
    setAuthMessage("");

    try {
      if (authMode === "signup") {
        const { data, error } = await supabase.auth.signUp({
          email,
          password,
          options: {
            emailRedirectTo: window.location.origin,
          },
        });

        if (error) throw error;

        setAuthMessage(
          data.session
            ? "Account created successfully!"
            : "Account created. Please check your email to verify your account."
        );
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });

        if (error) throw error;
        setAuthMessage("Login successful!");
      }
    } catch (error) {
      setAuthMessage(error.message);
    } finally {
      setAuthSubmitting(false);
    }
  }

  function closeMenu() {
    setMenuOpen(false);
  }

  async function handleSubmission(event) {
    event.preventDefault();

    const form = event.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    setFormMessage("Submitting your research...");

    try {
      const { error } = await supabase
        .from("research_submissions")
        .insert({
          userid: session.user.id,
          title: data.title,
          discipline: data.category,
          abstract: data.abstract,
          research_stage: data.stage,
          status: "pending",
        });

      if (error) throw error;

      setFormMessage("Your research has been submitted successfully!");
      form.reset();
    } catch (error) {
      console.error("Submission error:", error);
      setFormMessage("Unable to submit your research. Please try again.");
    }
  }

  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">C</span>
          <span className="brand-name">
            The Curiosity Chronicles
            <small>Youth Research Initiative</small>
          </span>
        </a>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </button>

        <nav className={menuOpen ? "open" : ""}>
          <a href="#mission" onClick={closeMenu}>Our mission</a>
          <a href="#disciplines" onClick={closeMenu}>Explore fields</a>
          <a href="#journey" onClick={closeMenu}>How it works</a>
          <a href="#stages" onClick={closeMenu}>Research stages</a>
          <a className="nav-cta" href="#submit" onClick={closeMenu}>
            {session ? "Submit research" : "Get involved"}
          </a>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-copy">
            <p className="eyebrow">A space for student-led discovery</p>
            <h1>Big questions.<br /><em>Real beginnings.</em></h1>
            <p className="hero-text">
              An independent space for young researchers to explore ideas,
              share discoveries, and take their curiosity further.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="#disciplines">
                Explore research <span>↗</span>
              </a>
              <a className="text-link" href="#submit">
                Share your work <span>→</span>
              </a>
            </div>
            <p className="hero-note">For the curious, the experimental, and the not-yet-figured-out.</p>
          </div>

          <div className="hero-feature">
            <div className="feature-topline">
              <span> A QUESTION TO CONSIDER</span>
              <span>VOL. 01</span>
            </div>
            <div className="feature-content">
              <span className="feature-symbol">✳</span>
              <p className="feature-label">Environmental science</p>
              <h2>What if the smallest changes could reshape our environment?</h2>
              <p>
                Every meaningful discovery begins somewhere. Often, with a
                question no one has thought to ask.
              </p>
            </div>
            <div className="feature-footer">
              <span>FOLLOW YOUR CURIOSITY</span>
              <span>↗</span>
            </div>
          </div>
          <span className="hero-index">01 — 06</span>
        </section>

        <section className="mission-banner" id="mission">
          <div className="mission-mark">“</div>
          <div>
            <p className="eyebrow light">Why we exist</p>
            <h2>Research opportunities shouldn't be limited by university affiliation.</h2>
            <p>
              We believe meaningful questions can come from anywhere. The
              Curiosity Chronicles exists to give student-led research the
              space, visibility, and community it deserves.
            </p>
          </div>
          <span className="mission-side-note">A MORE OPEN RESEARCH COMMUNITY</span>
        </section>

        <section className="section disciplines-section" id="disciplines">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Explore the possibilities</p>
              <h2>Curiosity has no single discipline.</h2>
            </div>
            <p className="section-intro">
              Whether your interests lie in the natural world, technology,
              or human behaviour, there's room to explore.
            </p>
          </div>

          <div className="discipline-grid">
            {disciplines.map((item) => (
              <article className="discipline-card" key={item.number}>
                <div className="card-topline">
                  <span>{item.number}</span>
                  <span className="card-arrow">↗</span>
                </div>
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <span className="subject-list">{item.subjects}</span>
              </article>
            ))}
          </div>
        </section>

        <section className="journey-section" id="journey">
          <div className="journey-heading">
            <p className="eyebrow light">The research journey</p>
            <h2>Every discovery<br /><em>starts somewhere.</em></h2>
            <p>
              Research isn't a straight line. It's a process of asking,
              testing, learning, and asking better questions.
            </p>
          </div>
          <div className="journey-list">
            {journey.map((item) => (
              <article className="journey-item" key={item.number}>
                <span className="journey-number">{item.number}</span>
                <div>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
                <span className="journey-arrow">↗</span>
              </article>
            ))}
          </div>
        </section>

        <section className="section stages-section" id="stages">
          <div className="section-heading">
            <div>
              <p className="eyebrow">Wherever you are in the process</p>
              <h2>There's more than one way to begin.</h2>
            </div>
            <p className="section-intro">
              You don't need a finished paper to have something worth sharing.
              We value the process as much as the outcome.
            </p>
          </div>

          <div className="stage-grid">
            {stages.map((item) => (
              <article className="stage-card" key={item.number}>
                <span className="stage-number">{item.number}</span>
                <div className="stage-line" />
                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="recognition-section">
          <div className="recognition-art">
            <span className="recognition-star">✳</span>
            <span className="recognition-orbit orbit-a" />
            <span className="recognition-orbit orbit-b" />
            <span className="recognition-caption">IDEAS DESERVE<br />TO BE SEEN</span>
          </div>
          <div className="recognition-copy">
            <p className="eyebrow">A place for your work</p>
            <h2>The next generation of discoveries deserves an audience.</h2>
            <p>
              Your research doesn't have to change the world to matter.
              It deserves to be explored, communicated, and taken seriously.
            </p>
          </div>
        </section>

        <section className="closing-section">
          <p className="eyebrow light">Your question is a beginning</p>
          <h2>The next generation of discoveries should have a place to begin.</h2>
          <a className="button lime-button" href="#submit">
            Start with your question <span>↗</span>
          </a>
          <span className="closing-decoration">?</span>
        </section>

        <section className="submit-section" id="submit">
          <div className="submit-copy">
            <p className="eyebrow">Contribute</p>
            <h2>Have a question worth investigating?</h2>
            <p>
              Share a research summary with the Curiosity Chronicles.
              Tell us what you're exploring, how you're approaching it,
              and what you've discovered so far.
            </p>
            <p className="submit-note">
              Ideas, ongoing investigations, and completed studies are welcome.
            </p>
          </div>

          <form className="submission-form" onSubmit={handleSubmission}>
            <h3>Research submission</h3>
            <label>
              Research title
              <input
                name="title"
                required
                minLength="5"
                maxLength="120"
                placeholder="A clear, specific title"
              />
            </label>

            <label>
              Discipline
              <select name="category" required defaultValue="">
                <option value="" disabled>Choose a discipline</option>
                <option>Biology</option>
                <option>Physics</option>
                <option>Chemistry</option>
                <option>Computer Science</option>
                <option>Environmental Science</option>
                <option>Mathematics</option>
                <option>Social Sciences</option>
                <option>Other</option>
              </select>
            </label>

            <label>
              Abstract
              <textarea
                name="abstract"
                required
                minLength="40"
                maxLength="1200"
                rows="5"
                placeholder="Summarize your question, approach, and findings."
              />
            </label>

            <label>
              Research stage
              <select name="stage" required defaultValue="">
                <option value="" disabled>Choose one</option>
                <option>Idea / proposal</option>
                <option>In progress</option>
                <option>Completed</option>
              </select>
            </label>

            <label className="check">
              <input type="checkbox" name="permission" required />
              <span>
                I confirm this is my work or that I have permission to submit it,
                and I have not included private information.
              </span>
            </label>

            <button className="button primary" type="submit">
              Submit research <span>↗</span>
            </button>
            <p className="form-message" role="status">{formMessage}</p>
            <p className="fine-print">
              Do not submit sensitive or confidential information.
            </p>
          </form>
        </section>
      </main>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#home">
          <span className="brand-mark">C</span>
          <span className="brand-name">
            The Curiosity Chronicles
            <small>Youth Research Initiative</small>
          </span>
        </a>
        <p>Built around questions. Guided by evidence.</p>
        <div className="footer-links">
          <a href="#mission">Our mission</a>
          <a href="#disciplines">Explore</a>
          <a href="#submit">Contribute</a>
        </div>
        <span className="copyright">
          © {new Date().getFullYear()} The Curiosity Chronicles
        </span>
      </footer>
    </>
  );
}

export default App;
