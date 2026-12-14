import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import { supabase } from "../supabaseClient";
import "./CommunityDiscussion.css";

export default function CommunityDiscussion() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [post, setPost] = useState(null);
  const [comments, setComments] = useState([]);
  const [bookmarked, setBookmarked] = useState(false);
  const [replyTo, setReplyTo] = useState(null);
  const [commentBody, setCommentBody] = useState("");
  const [reportOpen, setReportOpen] = useState(false);
  const [reportReason, setReportReason] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    let active = true;
    async function load() {
      const { data: { user: currentUser } } = await supabase.auth.getUser();
      if (!currentUser) {
        navigate("/login", { replace: true, state: { from: { pathname: `/community/discussion/${id}` } } });
        return;
      }
      if (!active) return;
      setUser(currentUser);
      const [profileResult, postResult, commentsResult, bookmarkResult] = await Promise.all([
        supabase.from("profiles").select("display_name").eq("id", currentUser.id).maybeSingle(),
        supabase.from("community_posts").select("id, community_id, author_id, post_type, title, body, tags, is_anonymous, created_at").eq("id", id).maybeSingle(),
        supabase.from("community_comments").select("id, post_id, author_id, parent_id, body, created_at").eq("post_id", id).order("created_at", { ascending: true }),
        supabase.from("community_bookmarks").select("post_id").eq("post_id", id).eq("user_id", currentUser.id).maybeSingle(),
      ]);
      if (!active) return;
      if (postResult.error || !postResult.data) setError(postResult.error?.message || "This discussion could not be found.");
      else setPost(postResult.data);
      if (commentsResult.error) setError(commentsResult.error.message);
      else setComments(commentsResult.data || []);
      setProfile(profileResult.data || null);
      setBookmarked(Boolean(bookmarkResult.data));
      setLoading(false);
    }
    load();
    return () => { active = false; };
  }, [id, navigate]);

  async function submitComment(event) {
    event.preventDefault();
    if (!commentBody.trim()) return;
    setSaving(true); setError(""); setNotice("");
    const { data, error: commentError } = await supabase.from("community_comments").insert({
      post_id: id, author_id: user.id, parent_id: replyTo, body: commentBody.trim(),
    }).select("id, post_id, author_id, parent_id, body, created_at").single();
    setSaving(false);
    if (commentError) { setError(commentError.message); return; }
    setComments(current => [...current, data]);
    setCommentBody(""); setReplyTo(null);
    setNotice("Your reply has been added.");
  }

  async function toggleBookmark() {
    setSaving(true); setError("");
    if (bookmarked) {
      const { error: removeError } = await supabase.from("community_bookmarks").delete().eq("post_id", id).eq("user_id", user.id);
      setSaving(false);
      if (removeError) { setError(removeError.message); return; }
      setBookmarked(false);
    } else {
      const { error: addError } = await supabase.from("community_bookmarks").insert({ post_id: id, user_id: user.id });
      setSaving(false);
      if (addError) { setError(addError.message); return; }
      setBookmarked(true);
    }
  }

  async function submitReport(event) {
    event.preventDefault();
    if (reportReason.trim().length < 5) return;
    setSaving(true); setError("");
    const { error: reportError } = await supabase.from("community_reports").insert({
      reporter_id: user.id, target_type: "post", target_id: id, reason: reportReason.trim(),
    });
    setSaving(false);
    if (reportError) { setError(reportError.message); return; }
    setReportOpen(false); setReportReason(""); setNotice("Thank you. Your report has been sent for review.");
  }

  if (loading) return <main className="discussion-loading">Opening the conversation…</main>;
  if (!post) return <main className="discussion-page"><Link to="/community">← Back to the Commons</Link><p>{error || "Discussion not found."}</p></main>;

  const postAuthor = post.is_anonymous ? "Anonymous member" : post.author_id === user?.id ? (profile?.display_name || "You") : "TCC member";
  const roots = comments.filter(comment => !comment.parent_id);
  const repliesFor = parentId => comments.filter(comment => comment.parent_id === parentId);

  return (
    <main className="discussion-page">
      <header className="discussion-top"><Link to="/community" className="discussion-back">← The Commons</Link><Link to="/dashboard" className="discussion-wordmark">TCC✳</Link></header>
      {notice && <p className="discussion-notice" role="status">{notice}</p>}
      {error && <p className="discussion-error" role="alert">{error}</p>}
      <div className="discussion-layout">
        <article className="discussion-main">
          <p className="discussion-eyebrow">A CONVERSATION IN THE COMMONS · {post.post_type.replace("_", " ").toUpperCase()}</p>
          <h1>{post.title}</h1>
          <div className="discussion-byline"><span>{postAuthor}</span><span>{new Intl.DateTimeFormat("en", { day: "numeric", month: "short", year: "numeric" }).format(new Date(post.created_at))}</span></div>
          <p className="discussion-body">{post.body}</p>
          <div className="discussion-tags">{(post.tags || []).map(tag => <span key={tag}>{tag}</span>)}</div>
          <div className="discussion-actions"><button onClick={toggleBookmark} disabled={saving}>{bookmarked ? "★ Saved" : "☆ Save discussion"}</button><button onClick={() => setReportOpen(value => !value)}>Report</button></div>
          {reportOpen && <form className="discussion-report" onSubmit={submitReport}><label>Tell the moderation team what concerns you.<textarea value={reportReason} onChange={event => setReportReason(event.target.value)} minLength={5} maxLength={1000} required placeholder="Describe the issue…"/></label><div><button type="button" onClick={() => setReportOpen(false)}>Cancel</button><button type="submit" disabled={saving}>Send report</button></div></form>}
          <section className="discussion-replies">
            <div className="discussion-replies-heading"><p className="discussion-eyebrow">THE CONVERSATION</p><h2>{comments.length} {comments.length === 1 ? "response" : "responses"}</h2></div>
            {roots.map(comment => <div className="discussion-comment" key={comment.id}>
              <div className="discussion-comment-meta"><strong>{comment.author_id === user?.id ? (profile?.display_name || "You") : "TCC member"}</strong><span>{new Intl.DateTimeFormat("en", { day: "numeric", month: "short" }).format(new Date(comment.created_at))}</span></div>
              <p>{comment.body}</p><button onClick={() => { setReplyTo(comment.id); setCommentBody(`@member `); document.getElementById("reply-box")?.focus(); }}>Reply to this thought ↗</button>
              {repliesFor(comment.id).map(reply => <div className="discussion-nested-reply" key={reply.id}><div className="discussion-comment-meta"><strong>{reply.author_id === user?.id ? (profile?.display_name || "You") : "TCC member"}</strong><span>Reply</span></div><p>{reply.body}</p></div>)}
            </div>)}
            {!comments.length && <div className="discussion-first-reply"><span>✧</span><h3>Be the first to add a perspective.</h3><p>A thoughtful question, a source or a respectful disagreement can move this conversation somewhere new.</p></div>}
          </section>
          <form className="discussion-reply-form" onSubmit={submitComment}>
            <p className="discussion-eyebrow">{replyTo ? "REPLYING TO A COMMENT" : "ADD YOUR PERSPECTIVE"}</p>
            {replyTo && <button className="discussion-cancel-reply" type="button" onClick={() => setReplyTo(null)}>Cancel reply ×</button>}
            <textarea id="reply-box" value={commentBody} onChange={event => setCommentBody(event.target.value)} maxLength={5000} required placeholder="Build on an idea, ask a follow-up or share a source…"/>
            <button type="submit" disabled={saving || !commentBody.trim()}>{saving ? "Sending…" : "Add to the conversation ↗"}</button>
          </form>
        </article>
        <aside className="discussion-aside"><div><p className="discussion-eyebrow">A NOTE FROM THE COMMONS</p><h3>Disagree with the idea. Respect the person.</h3><p>Good conversations make room for uncertainty, evidence and different perspectives. Keep it curious and kind.</p></div><Link to="/community">Find another conversation ↗</Link></aside>
      </div>
    </main>
  );
}
