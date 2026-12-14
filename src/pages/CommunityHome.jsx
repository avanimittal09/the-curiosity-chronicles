import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";
import "./CommunityHome.css";

const starterPrompts = [
  { label: "MONDAY · OPEN QUESTION", title: "What is a question you keep coming back to?", copy: "It can be tiny, ambitious, unfinished or wonderfully strange." },
  { label: "TUESDAY · PAPER WORTH READING", title: "What paper changed how you understood a topic?", copy: "Share the paper, the idea that stayed with you and what you still question." },
  { label: "WEDNESDAY · CHALLENGE AN ASSUMPTION", title: "What is something people in your field take for granted?", copy: "Bring an argument, a source or simply a question worth examining." },
  { label: "THURSDAY · MAKE A CONNECTION", title: "What two subjects have you unexpectedly connected?", copy: "The best starting points often live between disciplines." },
  { label: "FRIDAY · WEEKLY FIELD NOTES", title: "What did you discover this week?", copy: "A useful paper, a failed attempt, a new idea or a better question all count." },
  { label: "THE WEEKEND · STRANGE BUT TRUE", title: "What is the strangest thing you learned recently?", copy: "Give everyone a new rabbit hole to explore." },
];

const rabbitHoles = [
  { title: "Can a city cool itself?", field: "CLIMATE × MATERIALS", detail: "Radiative cooling, urban heat islands and the physics of surfaces.", next: "Follow the trail" },
  { title: "Why do some memories feel louder than others?", field: "MEMORY × NEUROSCIENCE", detail: "Emotional memory, consolidation and the questions sleep researchers are still investigating.", next: "Follow the trail" },
  { title: "Can mathematics describe a melody?", field: "MATHS × MUSIC", detail: "Patterns, symmetry, frequency and the structures hiding inside sound.", next: "Follow the trail" },
  { title: "What would make an AI say 'I don't know'?", field: "AI × EPISTEMOLOGY", detail: "Uncertainty estimation, calibration and what it means for a system to know its limits.", next: "Follow the trail" },
];

const postTypes = [
  ["question", "Ask a question", "?", "Invite explanations and perspectives"],
  ["discussion", "Start a discussion", "↗", "Open a thoughtful conversation"],
  ["discovery", "Share a discovery", "✧", "Something interesting you found"],
  ["research_update", "Research update", "▤", "A note from an ongoing project"],
  ["collaboration", "Find collaborators", "◎", "Invite people into an idea"],
  ["resource", "Share a resource", "⌑", "A paper, dataset, course or tool"],
  ["poll", "Create a poll", "◉", "Gather perspectives from the community"],
];

const editorialConversations = [
  { id: "editorial-1", type: "question", category: "NEUROSCIENCE", title: "When we remember a song, what exactly are we remembering: the sound, the emotion, or the moment around it?", body: "A starting question from the TCC editorial desk. There are interesting connections between autobiographical memory, music and emotion. What would you want to investigate first?", tags: ["Memory", "Music", "Emotion"], author: "TCC Editorial", label: "EDITORIAL STARTER" },
  { id: "editorial-2", type: "discussion", category: "AI & SOCIETY", title: "Should a research tool be required to show how uncertain it is?", body: "Imagine two systems give the same answer, but one can explain where its evidence is weak. Would that change how much you trust it? Bring an argument, a counterexample or a paper.", tags: ["AI", "Uncertainty", "Research ethics"], author: "TCC Editorial", label: "EDITORIAL STARTER" },
  { id: "editorial-3", type: "discovery", category: "CLIMATE FUTURES", title: "A surface can lose heat by radiating it toward the sky. Where could that idea matter most?", body: "Radiative cooling connects materials science, atmospheric physics and building design. What would make it practical in a hot, humid city?", tags: ["Climate", "Materials", "Energy"], author: "TCC Editorial", label: "EDITORIAL STARTER" },
];

function slugify(value) {
  return value.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 58);
}

function relativeDate(value) {
  if (!value) return "JUST NOW";
  const minutes = Math.max(0, Math.floor((Date.now() - new Date(value).getTime()) / 60000));
  if (minutes < 1) return "JUST NOW";
  if (minutes < 60) return `${minutes}m ago`;
  if (minutes < 1440) return `${Math.floor(minutes / 60)}h ago`;
  return `${Math.floor(minutes / 1440)}d ago`;
}

export default function CommunityHome() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [communities, setCommunities] = useState([]);
  const [memberships, setMemberships] = useState([]);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [schemaReady, setSchemaReady] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [filter, setFilter] = useState("All conversations");
  const [search, setSearch] = useState("");
  const [showComposer, setShowComposer] = useState(false);
  const [showCommunityForm, setShowCommunityForm] = useState(false);
  const [postType, setPostType] = useState("question");
  const [postTitle, setPostTitle] = useState("");
  const [postBody, setPostBody] = useState("");
  const [postTags, setPostTags] = useState("");
  const [postCommunity, setPostCommunity] = useState("");
  const [anonymous, setAnonymous] = useState(false);
  const [communityName, setCommunityName] = useState("");
  const [communityDescription, setCommunityDescription] = useState("");
  const [communityDiscipline, setCommunityDiscipline] = useState("");
  const [saving, setSaving] = useState(false);
  const [rouletteIndex, setRouletteIndex] = useState(0);
  const [promptIndex, setPromptIndex] = useState(new Date().getDay() % starterPrompts.length);

  async function load() {
    setLoading(true);
    setError("");
    const { data: { user: currentUser }, error: authError } = await supabase.auth.getUser();
    if (authError || !currentUser) {
      navigate("/login", { replace: true, state: { from: { pathname: "/community" } } });
      return;
    }
    setUser(currentUser);

    const [profileResult, communityResult, membershipResult, postResult] = await Promise.all([
      supabase.from("profiles").select("display_name").eq("id", currentUser.id).maybeSingle(),
      supabase.from("communities").select("id, slug, name, description, discipline, is_editorial, created_by").order("name"),
      supabase.from("community_memberships").select("community_id, role, notification_level").eq("user_id", currentUser.id),
      supabase.from("community_posts").select("id, community_id, author_id, post_type, title, body, tags, is_anonymous, created_at").order("created_at", { ascending: false }).limit(40),
    ]);

    if (profileResult.data) setProfile(profileResult.data);
    const missingSchema = [communityResult, membershipResult, postResult].some(result => result.error?.code === "42P01" || result.error?.code === "PGRST205");
    if (missingSchema) {
      setSchemaReady(false);
      setCommunities([]);
      setMemberships([]);
      setPosts([]);
    } else {
      setSchemaReady(true);
      if (communityResult.error) setError(communityResult.error.message);
      else setCommunities(communityResult.data || []);
      if (membershipResult.error) setError(membershipResult.error.message);
      else setMemberships(membershipResult.data || []);
      if (postResult.error) setError(postResult.error.message);
      else setPosts(postResult.data || []);
    }
    setLoading(false);
  }

  useEffect(() => {
    let active = true;
    (async () => {
      await load();
    })();
    return () => { active = false; };
  }, []);

  const joinedIds = useMemo(() => new Set(memberships.map(item => item.community_id)), [memberships]);
  const joinedCommunities = communities.filter(item => joinedIds.has(item.id));
  const visiblePosts = useMemo(() => {
    const realPosts = posts.map(item => ({
      ...item,
      author: item.is_anonymous ? "Anonymous member" : item.author_id === user?.id ? (profile?.display_name || "You") : "TCC member",
      category: communities.find(c => c.id === item.community_id)?.name || "THE COMMONS",
      label: "MEMBER POST",
    }));
    const combined = [...realPosts, ...editorialConversations];
    return combined.filter(item => {
      const matchesType = filter === "All conversations" ||
        (filter === "Questions" && item.post_type === "question") ||
        (filter === "Discussions" && ["discussion", "poll"].includes(item.post_type)) ||
        (filter === "Research updates" && ["research_update", "discovery", "resource"].includes(item.post_type));
      const query = search.trim().toLowerCase();
      const matchesSearch = !query || `${item.title} ${item.body} ${item.category} ${(item.tags || []).join(" ")}`.toLowerCase().includes(query);
      return matchesType && matchesSearch;
    });
  }, [posts, communities, user, profile, filter, search]);

  async function joinCommunity(community) {
    if (!schemaReady) return;
    setNotice(""); setSaving(true);
    const { error: joinError } = await supabase.from("community_memberships").insert({ community_id: community.id, user_id: user.id, role: "member" });
    setSaving(false);
    if (joinError && joinError.code !== "23505") { setError(joinError.message); return; }
    setMemberships(current => current.some(m => m.community_id === community.id) ? current : [...current, { community_id: community.id, role: "member", notification_level: "mentions" }]);
    setNotice(`You're part of ${community.name} now.`);
  }

  async function leaveCommunity(community) {
    setSaving(true);
    const { error: leaveError } = await supabase.from("community_memberships").delete().eq("community_id", community.id).eq("user_id", user.id);
    setSaving(false);
    if (leaveError) { setError(leaveError.message); return; }
    setMemberships(current => current.filter(m => m.community_id !== community.id));
    setNotice(`You've left ${community.name}.`);
  }

  async function createCommunity(event) {
    event.preventDefault();
    if (!communityName.trim() || !communityDescription.trim() || !communityDiscipline.trim()) return;
    setSaving(true); setError(""); setNotice("");
    const slug = slugify(communityName);
    const { data, error: createError } = await supabase.from("communities").insert({
      slug, name: communityName.trim(), description: communityDescription.trim(),
      discipline: communityDiscipline.trim(), created_by: user.id, is_editorial: false,
    }).select("id, slug, name, description, discipline, is_editorial, created_by").single();
    if (createError) { setSaving(false); setError(createError.message); return; }
    const { error: membershipError } = await supabase.from("community_memberships").insert({ community_id: data.id, user_id: user.id, role: "host" });
    setSaving(false);
    if (membershipError) { setError("Your community was created, but joining as its host failed. Refresh and try again."); return; }
    setCommunities(current => [...current, data]);
    setMemberships(current => [...current, { community_id: data.id, role: "host", notification_level: "mentions" }]);
    setCommunityName(""); setCommunityDescription(""); setCommunityDiscipline(""); setShowCommunityForm(false);
    setNotice(`${data.name} is open. Invite people who share the question.`);
  }

  async function publishPost(event) {
    event.preventDefault();
    if (!postTitle.trim() || !postBody.trim()) return;
    setSaving(true); setError(""); setNotice("");
    const { data, error: postError } = await supabase.from("community_posts").insert({
      author_id: user.id, community_id: postCommunity || null, post_type: postType,
      title: postTitle.trim(), body: postBody.trim(),
      tags: postTags.split(",").map(tag => tag.trim()).filter(Boolean).slice(0, 6),
      is_anonymous: anonymous,
    }).select("id, community_id, author_id, post_type, title, body, tags, is_anonymous, created_at").single();
    setSaving(false);
    if (postError) { setError(postError.message); return; }
    setPosts(current => [data, ...current]);
    setPostTitle(""); setPostBody(""); setPostTags(""); setAnonymous(false); setShowComposer(false);
    setNotice("Your contribution is now part of the conversation.");
  }

  const prompt = starterPrompts[promptIndex];
  const rabbitHole = rabbitHoles[rouletteIndex % rabbitHoles.length];
  const displayName = profile?.display_name || "Curious mind";

  if (loading) return <main className="community-loading"><span>✳</span><p>Finding your people…</p></main>;

  return (
    <main className="community-hub">
      <header className="hub-topbar">
        <Link to="/dashboard" className="hub-brand"><span>TCC✳</span><small>THE CURIOSITY CHRONICLES</small></Link>
        <nav aria-label="TCC navigation">
          <Link to="/dashboard">Main feed</Link>
          <Link to="/explore">Explore</Link>
          <Link to="/community" className="active">Community</Link>
          <Link to="/profile">Your profile</Link>
        </nav>
        <span className="hub-user">{displayName}</span>
      </header>

      <section className="hub-intro">
        <div>
          <p className="hub-kicker">THE TCC COMMONS · YOUR SPACE, SHAPED TOGETHER</p>
          <h1>Find your people.<br/><em>Follow your curiosity.</em></h1>
          <p>Questions, unfinished ideas and thoughtful conversations belong here. You don't need a project or a publication to join in.</p>
        </div>
        <div className="hub-intro-mark" aria-hidden="true"><span>✳</span><small>A WORLD OF<br/>OPEN QUESTIONS</small></div>
      </section>

      {notice && <p className="hub-notice" role="status">{notice}</p>}
      {error && <p className="hub-error" role="alert">{error}</p>}
      {!schemaReady && <section className="hub-setup-note"><strong>The community tables aren't connected yet.</strong><p>Apply <code>supabase/migrations/202612140001_community_foundation.sql</code> in your Supabase SQL Editor. The editorial starters below remain available; joining, creating and posting will activate after the migration.</p></section>}

      <div className="hub-grid">
        <aside className="hub-left">
          <section className="hub-panel">
            <div className="hub-panel-heading"><span>YOUR COMMUNITIES</span><button onClick={() => setShowCommunityForm(value => !value)}>{showCommunityForm ? "Close" : "+ Create"}</button></div>
            {joinedCommunities.length ? joinedCommunities.map(item => <div className="hub-community-link" key={item.id}><span className="hub-community-dot">{item.name.slice(0,1)}</span><span>{item.name}</span><button title={`Leave ${item.name}`} onClick={() => leaveCommunity(item)} disabled={saving}>×</button></div>) : <p className="hub-muted">Your spaces will appear here when you join them.</p>}
            <button className="hub-text-button" onClick={() => document.getElementById("discover-communities")?.scrollIntoView({ behavior: "smooth" })}>Discover communities ↗</button>
          </section>
          {showCommunityForm && <form className="hub-panel hub-create-form" onSubmit={createCommunity}>
            <p className="hub-kicker">START A SPACE</p><h2>Build a corner of TCC.</h2>
            <label>Community name<input value={communityName} onChange={e => setCommunityName(e.target.value)} maxLength={70} required placeholder="e.g. Theoretical Biology"/></label>
            <label>What is it about?<textarea value={communityDescription} onChange={e => setCommunityDescription(e.target.value)} maxLength={500} required placeholder="Describe the questions and people this space welcomes."/></label>
            <label>Primary interest<input value={communityDiscipline} onChange={e => setCommunityDiscipline(e.target.value)} required placeholder="e.g. Biology"/></label>
            <button className="hub-primary-button" disabled={saving || !schemaReady}>{saving ? "Creating…" : "Create community"}</button>
          </form>}
          <section className="hub-panel hub-recent-panel"><p className="hub-panel-label">A FEW DOORS TO OPEN</p><Link to="/explore">Research Sparks ↗</Link><Link to="/research-with-me">Research With Me ↗</Link><Link to="/dashboard">Main discovery feed ↗</Link></section>
        </aside>

        <section className="hub-centre">
          <div className="hub-section-title"><div><p className="hub-kicker">THE COMMUNITY NOTEBOOK</p><h2>Your intellectual corner of the world.</h2></div><span>✧</span></div>
          <div className="hub-composer-invite"><div className="hub-avatar">{displayName.slice(0,1).toUpperCase()}</div><button onClick={() => setShowComposer(value => !value)}>What's on your mind today?</button><span>✎</span></div>
          {showComposer && <form className="hub-panel hub-composer" onSubmit={publishPost}>
            <p className="hub-kicker">ADD SOMETHING TO THE COMMONS</p>
            <div className="hub-type-grid">{postTypes.map(([value, label, symbol, hint]) => <button type="button" key={value} className={postType === value ? "selected" : ""} onClick={() => setPostType(value)}><b>{symbol}</b><span>{label}</span><small>{hint}</small></button>)}</div>
            <label>Where should this live?<select value={postCommunity} onChange={event => setPostCommunity(event.target.value)}><option value="">The Commons (everyone)</option>{joinedCommunities.map(item => <option key={item.id} value={item.id}>{item.name}</option>)}</select></label>
            <label>Give it a title<input value={postTitle} onChange={event => setPostTitle(event.target.value)} maxLength={180} required placeholder="What's the question or idea?"/></label>
            <label>Tell us more<textarea value={postBody} onChange={event => setPostBody(event.target.value)} maxLength={12000} required rows={5} placeholder="Share context, what you've found so far, or what perspectives would help."/></label>
            <label>Topics <input value={postTags} onChange={event => setPostTags(event.target.value)} placeholder="Separate topics with commas"/></label>
            <label className="hub-check"><input type="checkbox" checked={anonymous} onChange={event => setAnonymous(event.target.checked)}/> Post anonymously (your account remains accountable to TCC moderation)</label>
            <div className="hub-form-actions"><button type="button" className="hub-secondary-button" onClick={() => setShowComposer(false)}>Cancel</button><button className="hub-primary-button" disabled={saving}>{saving ? "Publishing…" : "Share with the community ↗"}</button></div>
          </form>}

          <div className="hub-feed-toolbar"><div className="hub-filter-tabs">{["All conversations", "Questions", "Discussions", "Research updates"].map(item => <button key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)}>{item}</button>)}</div><input aria-label="Search conversations" value={search} onChange={event => setSearch(event.target.value)} placeholder="Find a conversation…"/></div>

          <div className="hub-feed-list">
            {visiblePosts.map(item => <article className="hub-post" key={item.id}>
              <div className="hub-post-meta"><span>{item.category || "THE COMMONS"}</span><span>{item.label || "MEMBER POST"}</span><span>{item.created_at ? relativeDate(item.created_at) : "STARTER"}</span></div>
              <div className="hub-post-heading"><span className={`hub-post-type type-${item.post_type}`}>{postTypes.find(type => type[0] === item.post_type)?.[1] || "Community post"}</span><span className="hub-author">{item.author || "Community member"}</span></div>
              <h3>{item.title}</h3><p className="hub-post-body">{item.body}</p>
              <div className="hub-tags">{(item.tags || []).map(tag => <span key={tag}>{tag}</span>)}</div>
              <div className="hub-post-footer"><span>{item.is_anonymous ? "Identity hidden from members" : item.author || "Community member"}</span>{item.id.startsWith("editorial-") ? <span className="hub-editorial-label">Editorial prompt · Not a member submission</span> : <button onClick={() => navigate(`/community/discussion/${item.id}`)}>Open discussion ↗</button>}</div>
            </article>)}
            {!visiblePosts.length && <div className="hub-empty"><span>✧</span><h3>No conversations match that yet.</h3><p>Try another filter, or start the first thread.</p><button onClick={() => setShowComposer(true)}>Start a conversation</button></div>}
          </div>
        </section>

        <aside className="hub-right">
          <section className="hub-daily-card"><p className="hub-kicker">{prompt.label}</p><span className="hub-date">{new Intl.DateTimeFormat("en", { day: "numeric", month: "long" }).format(new Date())}</span><h2>{prompt.title}</h2><p>{prompt.copy}</p><button onClick={() => { setPostType("question"); setPostTitle(prompt.title); setPostBody(""); setShowComposer(true); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Respond to today's curiosity ↗</button><button className="hub-subtle-action" onClick={() => setPromptIndex(index => (index + 1) % starterPrompts.length)}>Another prompt ↻</button></section>
          <section className="hub-panel hub-rabbit-card"><p className="hub-panel-label">THE RABBIT HOLE</p><p className="hub-rabbit-field">{rabbitHole.field}</p><h3>{rabbitHole.title}</h3><p>{rabbitHole.detail}</p><button className="hub-text-button" onClick={() => setRouletteIndex(index => (index + 1) % rabbitHoles.length)}>Take me somewhere else ↗</button></section>
          <section className="hub-panel hub-roulette"><p className="hub-panel-label">THE CURIOSITY ROULETTE</p><h3>One click. Somewhere unexpected.</h3><p>Find a question, connection or conversation you weren't looking for.</p><button className="hub-primary-button" onClick={() => { setRouletteIndex(index => (index + 1) % rabbitHoles.length); setFilter("All conversations"); setSearch(""); }}>Surprise me ✧</button></section>
          <section className="hub-panel hub-commons-note"><p className="hub-panel-label">THE COMMONS</p><h3>This space is shaped by its members.</h3><p>Start a community, suggest a reading circle, host a discussion or tell us what should exist here.</p><Link to="/profile">Your profile ↗</Link></section>
        </aside>
      </div>

      <section className="hub-discover" id="discover-communities"><div className="hub-section-title"><div><p className="hub-kicker">FIND YOUR CORNER</p><h2>Communities looking for their people.</h2></div><button onClick={() => setShowCommunityForm(true)}>Start your own ↗</button></div>
        {!schemaReady && <p className="hub-muted">Starter communities will appear after the Supabase migration is applied.</p>}
        <div className="hub-community-grid">{communities.map(item => <article className="hub-discover-card" key={item.id}><span>{item.discipline}</span><h3>{item.name}</h3><p>{item.description}</p>{joinedIds.has(item.id) ? <button className="hub-secondary-button" onClick={() => leaveCommunity(item)} disabled={saving}>Joined · Leave</button> : <button className="hub-primary-button" onClick={() => joinCommunity(item)} disabled={saving || !schemaReady}>Join this space ↗</button>}</article>)}</div>
      </section>
      <footer className="hub-footer">THE COMMONS IS YOURS TO SHAPE · EXPLORE. RESEARCH. BELONG.</footer>
    </main>
  );
}
