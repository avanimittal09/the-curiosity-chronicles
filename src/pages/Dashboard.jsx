import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { supabase } from "../supabaseClient";
import CommunityShell from "../components/CommunityShell";
import "./Dashboard.css";

const researchSparks = [
  {
    category: "NEUROSCIENCE",
    title: "Why do certain songs bring back such specific memories?",
    note: "Memory · Music · The human brain",
    symbol: "♫",
  },
  {
    category: "CLIMATE SCIENCE",
    title: "Could cities become cooler without using more electricity?",
    note: "Urban design · Materials · Energy",
    symbol: "☼",
  },
  {
    category: "ARTIFICIAL INTELLIGENCE",
    title: "Can a machine recognise when it doesn't understand something?",
    note: "AI · Reasoning · Uncertainty",
    symbol: "⌘",
  },
];

function formatDate(dateString) {
  if (!dateString) return "RECENTLY";

  const date = new Date(dateString);

  if (Number.isNaN(date.getTime())) return "RECENTLY";

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
  }).format(date).toUpperCase();
}

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const question = location.state?.question;

  const [profile, setProfile] = useState(null);
  const [feed, setFeed] = useState([]);
  const [notifications, setNotifications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [activeTab, setActiveTab] = useState("For You");

  useEffect(() => {
    let active = true;

    async function loadDashboard() {
      const {
        data: { user },
        error: authError,
      } = await supabase.auth.getUser();

      if (authError || !user) {
        navigate("/login", {
          replace: true,
          state: { from: location },
        });
        return;
      }

      const [profileResult, feedResult, notificationResult] =
        await Promise.all([
          supabase
            .from("profiles")
            .select(
              "display_name, bio, research_interests, disciplines, skills, current_explorations, visibility"
            )
            .eq("id", user.id)
            .maybeSingle(),

          supabase.rpc("get_discovery_feed"),

          supabase
            .from("notifications")
            .select("id, title, message, type, read_at, created_at")
            .order("created_at", { ascending: false })
            .limit(5),
        ]);

      if (!active) return;

      if (profileResult.error) {
        console.error("Profile loading error:", profileResult.error);
        setError("Your profile couldn't be loaded right now.");
      } else {
        setProfile(profileResult.data);
      }

      if (feedResult.error) {
        console.error("Feed loading error:", feedResult.error);
        setError("The research feed couldn't be loaded right now.");
      } else {
        setFeed(feedResult.data || []);
      }

      if (notificationResult.error) {
        console.error("Notification loading error:", notificationResult.error);
      } else {
        setNotifications(notificationResult.data || []);
      }

      setLoading(false);
    }

    loadDashboard();

    return () => {
      active = false;
    };
  }, [navigate, location]);

  async function markAsRead(id) {
    const readAt = new Date().toISOString();

    const { error: updateError } = await supabase
      .from("notifications")
      .update({ read_at: readAt })
      .eq("id", id);

    if (updateError) {
      console.error("Could not mark notification as read:", updateError);
      return;
    }

    setNotifications((current) =>
      current.map((item) =>
        item.id === id ? { ...item, read_at: readAt } : item
      )
    );
  }

  const visibleFeed = useMemo(() => {
    if (activeTab === "Latest") {
      return [...feed].sort(
        (a, b) =>
          new Date(b.created_at || 0) - new Date(a.created_at || 0)
      );
    }

    return feed;
  }, [feed, activeTab]);

  const interests = profile?.research_interests || [];
  const unreadCount = notifications.filter((item) => !item.read_at).length;

  if (loading) {
    return (
      <main className="dashboard-loading">
        <span className="loading-star">✳</span>
        <p>Opening your corner of the Chronicles...</p>
      </main>
    );
  }

  return (
    <CommunityShell profile={profile} active="Home">
      <div className="feed-page">
        <section className="feed-welcome">
          <div>
            <p className="feed-eyebrow">A LITTLE SPACE FOR THE CURIOUS</p>
            <h1>
              Hello, {profile?.display_name || "curious mind"}<span>✳</span>
            </h1>
            <p className="feed-welcome-copy">
              There is no particular place you have to begin.
              Just follow something that makes you wonder.
            </p>
          </div>

          <div className="welcome-decoration" aria-hidden="true">
            <span>✧</span>
            <span>?</span>
            <span>✳</span>
          </div>
        </section>

        {question && (
          <section className="feed-return-question">
            <div>
              <p className="feed-eyebrow">A QUESTION YOU BROUGHT WITH YOU</p>
              <h2>{question}</h2>
            </div>
            <button onClick={() => navigate("/explore")}>
              Explore it ↗
            </button>
          </section>
        )}

        {error && <p className="feed-error">{error}</p>}

        <div className="feed-layout">
          <section className="feed-main-column">
            <div className="feed-section-heading">
              <div>
                <p className="feed-eyebrow">THE COMMUNITY NOTEBOOK</p>
                <h2>What's happening in the world of ideas?</h2>
              </div>
              <span className="feed-count">
                {feed.length} {feed.length === 1 ? "entry" : "entries"}
              </span>
            </div>

            <div className="feed-tabs" role="tablist" aria-label="Feed view">
              {["For You", "Following", "Latest", "Communities"].map((tab) => (
                <button
                  key={tab}
                  role="tab"
                  aria-selected={activeTab === tab}
                  className={activeTab === tab ? "selected" : ""}
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                </button>
              ))}
            </div>

            {activeTab === "Following" || activeTab === "Communities" ? (
              <div className="feed-unavailable">
                <span className="feed-unavailable-symbol">✧</span>
                <p className="feed-eyebrow">
                  {activeTab === "Following"
                    ? "YOUR CIRCLE IS TAKING SHAPE"
                    : "A PLACE FOR SHARED CURIOSITY"}
                </p>
                <h3>
                  {activeTab === "Following"
                    ? "Your followed researchers will appear here."
                    : "Community spaces are still being built."}
                </h3>
                <p>
                  {activeTab === "Following"
                    ? "Explore the Chronicles to discover people and projects that interest you."
                    : "Soon, you will be able to find people investigating the same questions."}
                </p>
                <Link to="/explore">Go exploring ↗</Link>
              </div>
            ) : visibleFeed.length === 0 ? (
              <div className="feed-empty">
                <span className="empty-constellation">✳</span>
                <p className="feed-eyebrow">THE FIRST PAGES ARE WAITING</p>
                <h3>It's quiet in the notebook. Not for long.</h3>
                <p>
                  Approved student research will appear here as the community
                  grows. You can start by finding a question worth following.
                </p>
                <Link to="/explore">Find something interesting ↗</Link>
              </div>
            ) : (
              <div className="research-feed-list">
                {visibleFeed.map((item) => (
                  <article className="research-feed-card" key={item.id}>
                    <div className="research-card-meta">
                      <span>{item.discipline || "RESEARCH"}</span>
                      <span>{formatDate(item.created_at)}</span>
                    </div>

                    <h3>{item.title}</h3>

                    {item.abstract && (
                      <p className="research-card-abstract">
                        {item.abstract}
                      </p>
                    )}

                    <div className="research-card-footer">
                      <span>
                        {item.is_anonymous
                          ? "Anonymous researcher"
                          : item.author_name || "Student researcher"}
                      </span>
                      <span>
                        {item.research_stage || "Research"}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}

            <section className="research-sparks-section">
              <div className="sparks-heading">
                <div>
                  <p className="feed-eyebrow">A FEW OPEN DOORS</p>
                  <h2>Research sparks <span>✧</span></h2>
                </div>
                <Link to="/explore">Explore all ↗</Link>
              </div>

              <div className="research-sparks-grid">
                {researchSparks.map((spark) => (
                  <Link
                    to="/explore"
                    className="research-spark-card"
                    key={spark.title}
                  >
                    <div className="spark-symbol">{spark.symbol}</div>
                    <p>{spark.category}</p>
                    <h3>{spark.title}</h3>
                    <span>{spark.note}</span>
                    <b>FOLLOW THE QUESTION ↗</b>
                  </Link>
                ))}
              </div>
              <p className="editorial-disclaimer">
                EDITORIAL STARTING POINTS · NOT STUDENT SUBMISSIONS
              </p>
            </section>
          </section>

          <aside className="feed-right-column">
            <section className="feed-side-card profile-glance">
              <p className="feed-eyebrow">YOUR INTELLECTUAL CORNER</p>
              <div className="profile-glance-avatar">
                {(profile?.display_name || "C").charAt(0).toUpperCase()}
              </div>
              <h3>{profile?.display_name || "Curious mind"}</h3>
              <p>
                {profile?.bio ||
                  "A little introduction to the mind behind the questions."}
              </p>

              {interests.length > 0 ? (
                <div className="profile-interest-tags">
                  {interests.slice(0, 5).map((interest) => (
                    <span key={interest}>{interest}</span>
                  ))}
                </div>
              ) : (
                <p className="profile-missing-note">
                  Your interests can live here when you're ready to add them.
                </p>
              )}

              <Link to="/profile">Visit your profile ↗</Link>
            </section>

            <section className="feed-side-card">
              <div className="side-card-heading">
                <div>
                  <p className="feed-eyebrow">A NOTE FROM TCC</p>
                  <h3>Your inbox</h3>
                </div>
                {unreadCount > 0 && (
                  <span className="notification-count">{unreadCount}</span>
                )}
              </div>

              {notifications.length === 0 ? (
                <p className="side-empty">
                  Nothing new just yet. Important updates will find their way
                  here.
                </p>
              ) : (
                <div className="feed-notification-list">
                  {notifications.map((item) => (
                    <article
                      className={`feed-notification ${
                        item.read_at ? "read" : ""
                      }`}
                      key={item.id}
                    >
                      <h4>{item.title}</h4>
                      <p>{item.message}</p>
                      {!item.read_at && (
                        <button onClick={() => markAsRead(item.id)}>
                          Mark as read
                        </button>
                      )}
                    </article>
                  ))}
                </div>
              )}
            </section>

            <section className="feed-side-note">
              <span>✧ A REMINDER</span>
              <p>
                You don't need to know enough to begin. You just need something
                you genuinely want to understand.
              </p>
            </section>
          </aside>
        </div>
      </div>
    </CommunityShell>
  );
}