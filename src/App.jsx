import { useEffect, useState } from "react";
import { Routes, Route, Link, Navigate, useNavigate, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import Explore from "./pages/Explore";
import TopicPage from "./pages/TopicPage";
import ResearchSparkPage from "./pages/ResearchSparkPage";
import Dashboard from "./pages/Dashboard";
import CommunityHome from "./pages/CommunityHome";
import CommunityDiscussion from "./pages/CommunityDiscussion";
import ResearchWithMe from "./pages/ResearchWithMe";
import FusionSimulation from "./pages/FusionSimulation";
import { supabase } from "./supabaseClient";
import "./App.css";

function AuthPage({ mode }) {
  const location = useLocation();
  const navigate = useNavigate();
  const isSignup = mode === "signup";
  const returnTo = location.state?.from;
  const destination = returnTo?.pathname
    ? `${returnTo.pathname}${returnTo.search || ""}${returnTo.hash || ""}`
    : "/dashboard";
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function handleSubmit(event) {
    event.preventDefault(); setError(""); setMessage(""); setLoading(true);
    try {
      if (isSignup) {
        const { data, error: authError } = await supabase.auth.signUp({
          email: email.trim(), password,
          options: { data: { display_name: name.trim() } },
        });
        if (authError) throw authError;
        if (data.session) navigate(destination, { replace: true });
        else setMessage("Your account has been created. Check your email to confirm it, then log in.");
      } else {
        const { error: authError } = await supabase.auth.signInWithPassword({ email: email.trim(), password });
        if (authError) throw authError;
        navigate(destination, { replace: true });
      }
    } catch (err) { setError(err.message || "Something went wrong. Please try again."); }
    finally { setLoading(false); }
  }

  return <main className="auth-page">
    <Link to="/" className="auth-wordmark"><span>✳</span> THE CURIOSITY CHRONICLES</Link>
    <section className="auth-panel">
      <p className="auth-eyebrow">{isSignup ? "A NEW CHAPTER" : "GOOD TO HAVE YOU BACK"}</p>
      <h1>{isSignup ? <>Curiosity looks<br/><em>good on you.</em></> : <>Pick up where<br/><em>you left off.</em></>}</h1>
      <p className="auth-description">{isSignup ? "Make a space for your questions, unfinished ideas and discoveries." : "Your questions and explorations are waiting."}</p>
      <form className="auth-form" onSubmit={handleSubmit}>
        {isSignup && <label>Your name<input value={name} onChange={e=>setName(e.target.value)} placeholder="What should we call you?" autoComplete="name" required /></label>}
        <label>Email address<input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required /></label>
        <label>Password<input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="At least 6 characters" minLength={6} autoComplete={isSignup?"new-password":"current-password"} required /></label>
        {!isSignup && <div className="auth-forgot"><Link to="/forgot-password">Forgot your password?</Link></div>}
        {error && <p className="auth-error">{error}</p>}{message && <p className="auth-message">{message}</p>}
        <button className="auth-submit" disabled={loading}>{loading?"One moment…":isSignup?"Create your account":"Log in"}<span>↗</span></button>
      </form>
      <p className="auth-switch">{isSignup?"Already have an account?":"New around here?"} <Link to={isSignup?"/login":"/signup"}>{isSignup?"Log in":"Create an account"}</Link></p>
      <p className="auth-footnote">Your drafts are yours. You decide what becomes public.</p>
    </section>
    <footer className="auth-footer">THE CURIOSITY CHRONICLES · EXPLORE. RESEARCH. BELONG.</footer>
  </main>;
}

function RequireAuth({ children }) {
  const [session, setSession] = useState(null);
  const [checking, setChecking] = useState(true);
  const location = useLocation();
  useEffect(() => {
    let active = true;
    supabase.auth.getSession().then(({data,error}) => { if(active){setSession(error?null:data.session);setChecking(false);} });
    const {data:{subscription}} = supabase.auth.onAuthStateChange((_event,current) => { if(active){setSession(current);setChecking(false);} });
    return () => {active=false;subscription.unsubscribe();};
  }, []);
  if (checking) return <div className="route-loading">Opening your corner of TCC…</div>;
  if (!session) return <Navigate to="/login" replace state={{from:location}} />;
  return children;
}

function ResetPassword() {
  const navigate = useNavigate();
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  async function submit(event) {
    event.preventDefault(); setError("");
    if (password.length < 6) { setError("Use at least 6 characters."); return; }
    if (password !== confirm) { setError("Those passwords don't match."); return; }
    setLoading(true);
    const { error: updateError } = await supabase.auth.updateUser({ password });
    setLoading(false);
    if (updateError) setError(updateError.message);
    else navigate("/dashboard", { replace: true });
  }
  return <main className="auth-page"><Link to="/" className="auth-wordmark">✳ THE CURIOSITY CHRONICLES</Link><section className="auth-panel"><p className="auth-eyebrow">A FRESH START</p><h1>A new<br/><em>password.</em></h1><form className="auth-form" onSubmit={submit}><label>New password<input type="password" minLength={6} required value={password} onChange={e=>setPassword(e.target.value)}/></label><label>Confirm password<input type="password" minLength={6} required value={confirm} onChange={e=>setConfirm(e.target.value)}/></label>{error&&<p className="auth-error">{error}</p>}<button className="auth-submit" disabled={loading}>{loading?"Updating…":"Save new password"} ↗</button></form></section></main>;
}

function ForgotPassword() {
  const [email,setEmail]=useState(""); const [message,setMessage]=useState(""); const [error,setError]=useState(""); const [loading,setLoading]=useState(false);
  async function submit(e){e.preventDefault();setLoading(true);setError("");setMessage("");const {error:err}=await supabase.auth.resetPasswordForEmail(email.trim(),{redirectTo:`${window.location.origin}/reset-password`});if(err)setError(err.message);else setMessage("If an account exists for that email, a reset link is on its way.");setLoading(false);}
  return <main className="auth-page"><Link to="/" className="auth-wordmark">✳ THE CURIOSITY CHRONICLES</Link><section className="auth-panel"><p className="auth-eyebrow">A SMALL DETOUR</p><h1>Forgotten<br/><em>your key?</em></h1><p className="auth-description">Enter your account email and we'll send you a way back in.</p><form className="auth-form" onSubmit={submit}><label>Email address<input type="email" required value={email} onChange={e=>setEmail(e.target.value)}/></label>{error&&<p className="auth-error">{error}</p>}{message&&<p className="auth-message">{message}</p>}<button className="auth-submit" disabled={loading}>{loading?"Sending…":"Send reset link"} ↗</button></form><p className="auth-switch"><Link to="/login">Back to login</Link></p></section></main>;
}

export default function App() {
  return <Routes>
    <Route path="/" element={<Home/>}/>
    <Route path="/explore" element={<Explore/>}/>
    <Route path="/discover/:slug" element={<TopicPage/>}/>
    <Route path="/spark/:slug" element={<ResearchSparkPage/>}/>
    <Route path="/login" element={<AuthPage mode="login"/>}/>
    <Route path="/signup" element={<AuthPage mode="signup"/>}/>
    <Route path="/forgot-password" element={<ForgotPassword/>}/>
    <Route path="/reset-password" element={<ResetPassword/>}/>
    <Route path="/dashboard" element={<RequireAuth><Dashboard/></RequireAuth>}/>
    <Route path="/community" element={<RequireAuth><CommunityHome/></RequireAuth>}/>
    <Route path="/community/discussion/:id" element={<RequireAuth><CommunityDiscussion/></RequireAuth>}/>
    <Route path="/profile" element={<RequireAuth><div className="coming-soon"><h1>Your profile</h1><p>Profile editing is being built.</p><Link to="/dashboard">Back to feed ↗</Link></div></RequireAuth>}/>
    <Route path="/research-with-me" element={<RequireAuth><ResearchWithMe/></RequireAuth>}/>
    <Route path="/research-with-me/fusion-challenge" element={<RequireAuth><FusionSimulation/></RequireAuth>}/>
    <Route path="*" element={<main className="coming-soon"><h1>Not found.</h1><Link to="/">Return to TCC ↗</Link></main>}/>
  </Routes>;
}
