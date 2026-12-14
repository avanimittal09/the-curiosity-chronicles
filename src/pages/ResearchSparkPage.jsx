import { Link, useParams } from "react-router-dom";
import { getResearchSpark, contentStatus } from "../data/researchContent";
import "./ResearchSparkPage.css";

export default function ResearchSparkPage() {
  const { slug } = useParams();
  const spark = getResearchSpark(slug);

  if (!spark) return <main className="spark-detail"><Link to="/explore">← Back to Explore</Link><h1>This question is still waiting to be opened.</h1></main>;

  return (
    <main className="spark-detail">
      <header className="spark-detail-nav">
        <Link to="/" className="spark-detail-brand">TCC✦ <span>The Curiosity Chronicles</span></Link>
        <nav><Link to="/explore">Explore</Link><Link to="/research-with-me">Research With Me</Link><Link to="/signup">Join TCC ↗</Link></nav>
      </header>
      <section className="spark-detail-hero">
        <Link to="/explore">← BACK TO EXPLORE</Link>
        <p>{spark.category} · {spark.discipline}</p>
        <h1>{spark.title}</h1>
        <div>{spark.dek}</div>
        <small>{contentStatus}</small>
      </section>
      <div className="spark-detail-layout">
        <article className="spark-detail-main">
          <section><p className="spark-detail-eyebrow">THE QUESTION BEHIND THE QUESTION</p><p className="spark-detail-opening">{spark.opening}</p></section>
          <section><p className="spark-detail-eyebrow">WHAT RESEARCH ALREADY TELLS US</p><h2>A little context</h2><div className="spark-detail-facts">{spark.background.map((item,i)=><p key={i}><span>0{i+1}</span>{item}</p>)}</div></section>
          <section><p className="spark-detail-eyebrow">FOLLOW THESE THREADS</p><h2>Questions worth pursuing</h2><div className="spark-detail-questions">{spark.questions.map((q,i)=><article key={q}><span>0{i+1}</span><h3>{q}</h3></article>)}</div></section>
          <section className="spark-detail-method"><p className="spark-detail-eyebrow">A POSSIBLE WAY IN</p><h2>How might you investigate?</h2><p>{spark.method}</p><ul>{spark.nextSteps.map(step=><li key={step}>{step}</li>)}</ul></section>
          <section className="spark-detail-caution"><p className="spark-detail-eyebrow">A NOTE ON EVIDENCE</p><p>{spark.cautions}</p></section>
          <section><p className="spark-detail-eyebrow">START A SOURCE TRAIL</p><h2>Places to read further</h2><div className="spark-detail-sources">{spark.sources.map(source=><a key={source.url} href={source.url} target="_blank" rel="noreferrer">{source.label}<span>↗</span></a>)}</div></section>
        </article>
        <aside className="spark-detail-aside">
          <div><span>✧</span><p className="spark-detail-eyebrow">THE TCC WAY</p><h3>Start with a question. Stay honest about what you find.</h3><p>This page is a research starting point, not a finished answer. Follow the evidence, record uncertainty and make the next question your own.</p><Link to="/signup">Build your research space ↗</Link></div>
          <div className="spark-detail-aside-note"><b>KEEP IN MIND</b><p>Separate established findings, open questions and your own hypotheses. They are not the same thing.</p></div>
        </aside>
      </div>
      <footer className="spark-detail-footer"><strong>TCC✦</strong><span>Explore. Research. Belong.</span><Link to="/explore">Find another thread ↗</Link></footer>
    </main>
  );
}
