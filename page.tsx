 "use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { Home, Search, PlusSquare, MessageCircle, UserRound, Heart, MessageSquare, Share2, Sparkles, Menu, X, LogOut } from "lucide-react";

type Post = { id: string; user_id: string; username: string; avatar?: string; content: string; image_url?: string; created_at: string; likes_count?: number };

const demoPosts: Post[] = [
  { id: "demo-1", user_id: "demo", username: "neon.creator", content: "Welcome to Social Connect ✨ Share your moments, meet new people, and build your community.", image_url: "https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=1200", created_at: new Date().toISOString(), likes_count: 128 },
  { id: "demo-2", user_id: "demo2", username: "travel.diary", content: "A little inspiration for your next adventure. Where would you go? 🌌", image_url: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1200", created_at: new Date().toISOString(), likes_count: 86 }
];

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>(demoPosts);
  const [user, setUser] = useState<any>(null);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [authOpen, setAuthOpen] = useState(false);
  const [caption, setCaption] = useState("");
  const [imageUrl, setImageUrl] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const [liked, setLiked] = useState<string[]>([]);
  const [mobileMenu, setMobileMenu] = useState(false);

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(({ data }) => setUser(data.session?.user ?? null));
    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => setUser(session?.user ?? null));
    supabase.from("posts").select("*").order("created_at", { ascending: false }).limit(30)
      .then(({ data, error }) => { if (!error && data?.length) setPosts(data as Post[]); });
    return () => listener.subscription.unsubscribe();
  }, []);

  async function signIn(mode: "in" | "up") {
    if (!supabase) { setNotice("پہلے Supabase کی keys .env.local میں شامل کریں۔"); return; }
    setBusy(true);
    const result = mode === "up"
      ? await supabase.auth.signUp({ email, password })
      : await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    setNotice(result.error?.message ?? (mode === "up" ? "اکاؤنٹ بن گیا۔ ای میل چیک کریں۔" : "Welcome back!"));
    if (!result.error) setAuthOpen(false);
  }

  async function publish() {
    if (!supabase || !user) { setNotice("پوسٹ کرنے کے لیے لاگ اِن کریں اور Supabase کنیکٹ کریں۔"); setAuthOpen(true); return; }
    if (!caption.trim()) return;
    setBusy(true);
    const row = { user_id: user.id, username: user.email?.split("@")[0] ?? "member", content: caption.trim(), image_url: imageUrl.trim() || null };
    const { data, error } = await supabase.from("posts").insert(row).select().single();
    setBusy(false);
    if (error) setNotice(error.message);
    else { setPosts([data as Post, ...posts]); setCaption(""); setImageUrl(""); setNotice("آپ کی پوسٹ شائع ہو گئی!"); }
  }

  async function signOut() { await supabase?.auth.signOut(); setUser(null); }
  async function like(post: Post) {
    if (!user || !supabase || post.id.startsWith("demo")) {
      setLiked(old => old.includes(post.id) ? old.filter(x => x !== post.id) : [...old, post.id]);
      return;
    }
    const { error } = await supabase.from("likes").insert({ post_id: post.id, user_id: user.id });
    if (error && !error.message.toLowerCase().includes("duplicate")) setNotice(error.message);
    else setLiked(old => [...old, post.id]);
  }

  return <main className="shell">
    <aside className={`sidebar ${mobileMenu ? "show" : ""}`}>
      <div className="brand"><span className="brand-mark">SC</span><span>Social<span className="neon">Connect</span></span><button className="close mobile" onClick={() => setMobileMenu(false)}><X size={18}/></button></div>
      <div className="side-label">MENU / مینو</div>
      <nav>
        <a className="active"><Home size={19}/> Home <span>ہوم</span></a>
        <a><Search size={19}/> Explore <span>دریافت</span></a>
        <a onClick={() => setAuthOpen(true)}><MessageCircle size={19}/> Messages <span>پیغامات</span></a>
        <a onClick={() => setAuthOpen(true)}><UserRound size={19}/> Profile <span>پروفائل</span></a>
      </nav>
      <div className="side-bottom">
        <div className="premium"><Sparkles size={18}/><b>Go Premium</b><p>More ways to connect.</p><button onClick={() => setNotice("Premium billing setup is not connected yet.")}>Explore plans</button></div>
        {user ? <button className="logout" onClick={signOut}><LogOut size={17}/> Log out</button> : <button className="login-side" onClick={() => setAuthOpen(true)}>Login / Sign up</button>}
        <small>© 2026 Social Connect</small>
      </div>
    </aside>

    <section className="main">
      <header className="topbar"><button className="icon-btn mobile" onClick={() => setMobileMenu(true)}><Menu/></button><div><div className="eyebrow">YOUR WORLD, YOUR PEOPLE</div><h1>Home Feed <span>ہوم فیڈ</span></h1></div><div className="top-actions"><span className="online-dot"/> {user ? user.email : "Guest mode"} <button className="avatar" onClick={() => setAuthOpen(true)}>{user?.email?.[0]?.toUpperCase() ?? "G"}</button></div></header>

      <div className="content">
        <div className="welcome"><div><span className="eyebrow">WELCOME TO YOUR COMMUNITY</span><h2>Connect beyond <em>limits.</em></h2><p>اپنی دنیا شیئر کریں، نئے دوست بنائیں۔</p></div><div className="orb">✦</div></div>

        <div className="stories"><div className="story add-story" onClick={() => setAuthOpen(true)}><span>＋</span><small>Your story<br/>آپ کی اسٹوری</small></div>{["Ayesha","Hamza","Noor","Ali","Zara"].map((n,i)=><div className="story" key={n}><div className={`story-ring ring${i}`}><span>{n[0]}</span></div><small>{n}</small></div>)}</div>

        <div className="section-heading"><h3>Latest posts <span>تازہ پوسٹس</span></h3><span className="live-tag">● LIVE COMMUNITY</span></div>
        <div className="composer"><div className="mini-avatar">{user?.email?.[0]?.toUpperCase() ?? "G"}</div><div className="compose-fields"><textarea value={caption} onChange={e=>setCaption(e.target.value)} placeholder="What's on your mind? / آپ کے ذہن میں کیا ہے؟"/><input value={imageUrl} onChange={e=>setImageUrl(e.target.value)} placeholder="Image URL (optional) / تصویر کا لنک"/><div className="compose-bottom"><span>✦ Share something positive</span><button onClick={publish} disabled={busy || !caption.trim()}><PlusSquare size={16}/> Post / شائع کریں</button></div></div></div>

        {notice && <div className="notice" role="status">{notice}<button onClick={()=>setNotice("")}>×</button></div>}
        <div className="feed">{posts.map(post=><article className="post" key={post.id}><div className="post-head"><div className="post-avatar">{post.username?.[0]?.toUpperCase() ?? "S"}</div><div><b>{post.username}</b><small>{new Date(post.created_at).toLocaleString()}</small></div><span className="post-menu">•••</span></div><p className="post-copy">{post.content}</p>{post.image_url && <img className="post-image" src={post.image_url} alt="Post visual"/>}<div className="post-actions"><button onClick={()=>like(post)} className={liked.includes(post.id) ? "liked" : ""}><Heart size={18} fill={liked.includes(post.id) ? "currentColor" : "none"}/> {((post.likes_count ?? 0) + (liked.includes(post.id) ? 1 : 0)).toLocaleString()}</button><button onClick={()=>setNotice("Comments module will be enabled after database setup.")}><MessageSquare size={18}/> Comment</button><button onClick={()=>navigator.clipboard?.writeText(location.href)}><Share2 size={18}/> Share</button></div></article>)}</div>
        <footer>Made for real connections <span>✦</span> Social Connect</footer>
      </div>
    </section>

    <aside className="rightbar"><div className="right-card"><span className="eyebrow">TRENDING NOW</span><h3>Explore what's happening</h3>{["#SocialConnect","#DailyInspiration","#Photography","#Community"].map((tag,i)=><div className="trend" key={tag}><span>0{i+1}</span><b>{tag}</b><small>{(12-i*2)+"K posts"}</small></div>)}</div><div className="right-card tip"><Sparkles/><h3>Your space to shine</h3><p>Share your creativity, discover new voices, and make meaningful connections.</p></div><div className="language">اردو <span>•</span> English</div></aside>

    {authOpen && <div className="modal-backdrop" onClick={()=>setAuthOpen(false)}><div className="modal" onClick={e=>e.stopPropagation()}><button className="modal-close" onClick={()=>setAuthOpen(false)}><X/></button><div className="brand modal-brand"><span className="brand-mark">SC</span> Social<span className="neon">Connect</span></div><h2>Welcome back</h2><p>اپنی کمیونٹی سے جڑیں</p><input type="email" value={email} onChange={e=>setEmail(e.target.value)} placeholder="Email address"/><input type="password" value={password} onChange={e=>setPassword(e.target.value)} placeholder="Password (minimum 6 characters)"/><button className="primary wide" disabled={busy || !email || password.length<6} onClick={()=>signIn("in")}>Login / لاگ اِن</button><button className="secondary wide" disabled={busy || !email || password.length<6} onClick={()=>signIn("up")}>Create account / اکاؤنٹ بنائیں</button><small>Supabase connection is required for real accounts.</small></div></div>}
  </main>;
}
