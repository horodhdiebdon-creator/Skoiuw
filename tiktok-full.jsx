import { useState, useRef, useEffect, useCallback } from "react";

// ─── Mock Data ───────────────────────────────────────────────────────────────
const INITIAL_USERS = [
  { id: 1, username: "sara_dz", name: "Sara Benali", avatar: "S", bio: "🌊 أحب السفر والطبيعة | الجزائر", followers: 48200, following: 312, verified: true, bg: "#fe2c55" },
  { id: 2, username: "chef_omar", name: "Omar Cuisine", avatar: "O", bio: "👨‍🍳 طباخ محترف | وصفات يومية", followers: 92500, following: 180, verified: true, bg: "#ff6b35" },
  { id: 3, username: "dance_aya", name: "Aya Dance", avatar: "A", bio: "💃 راقصة | مدرّبة رياضية", followers: 213000, following: 450, verified: false, bg: "#7c3aed" },
  { id: 4, username: "tech_yacine", name: "Yacine Tech", avatar: "Y", bio: "💻 مطوّر برمجيات | تيك توك تقني", followers: 37800, following: 220, verified: false, bg: "#0ea5e9" },
  { id: 5, username: "nature_rania", name: "Rania Nature", avatar: "R", bio: "🏜️ مصوّرة طبيعة | صحراء الجزائر", followers: 156000, following: 390, verified: true, bg: "#d97706" },
  { id: 6, username: "music_karim", name: "Karim Beats", avatar: "K", bio: "🎵 موسيقى | بيتس أصلية", followers: 88400, following: 260, verified: false, bg: "#10b981" },
];

const INITIAL_VIDEOS = [
  { id: 1, userId: 1, emoji: "🌊", desc: "يوم جميل في الجزائر العاصمة ✨", hashtags: ["#الجزائر", "#travel", "#صيف"], song: "Ambiance Algérie - DJ Karim", likes: 48200, comments: 1230, shares: 890, saves: 340, color: ["#0f0c29", "#302b63"], views: 234000, trending: true },
  { id: 2, userId: 2, emoji: "🍲", desc: "طريقة تحضير الكسكس الأصلي ❤️", hashtags: ["#طبخ", "#وصفات", "#جزائري"], song: "Rai Mix - Khaled", likes: 92500, comments: 4100, shares: 2300, saves: 1200, color: ["#7c2d12", "#c2410c"], views: 512000, trending: true },
  { id: 3, userId: 3, emoji: "💃", desc: "تحدي الرقص الجديد 🔥", hashtags: ["#رقص", "#تحدي", "#ترفيه"], song: "Beat Drop - Remix 2026", likes: 213000, comments: 8700, shares: 14200, saves: 5600, color: ["#1a1a2e", "#4c1d95"], views: 1200000, trending: true },
  { id: 4, userId: 4, emoji: "💻", desc: "أفضل 5 تطبيقات للمطورين في 2026 🚀", hashtags: ["#تكنولوجيا", "#برمجة"], song: "Lofi Study Beats", likes: 37800, comments: 920, shares: 560, saves: 890, color: ["#0d0d0d", "#1e3a5f"], views: 189000, trending: false },
  { id: 5, userId: 5, emoji: "🏜️", desc: "جمال الصحراء الجزائرية 🌅", hashtags: ["#طبيعة", "#سياحة", "#صحراء"], song: "Desert Wind - Ambient", likes: 156000, comments: 3200, shares: 7800, saves: 4200, color: ["#3d1a00", "#92400e"], views: 780000, trending: true },
  { id: 6, userId: 6, emoji: "🎵", desc: "بيت جديد 🎶 واش تعجبكم؟", hashtags: ["#موسيقى", "#rai", "#جزائر"], song: "Original Beat - Karim", likes: 61000, comments: 2100, shares: 3400, saves: 1800, color: ["#064e3b", "#065f46"], views: 345000, trending: false },
  { id: 7, userId: 1, emoji: "🌺", desc: "الربيع في تيزي وزو 🌸✨", hashtags: ["#طبيعة", "#ربيع", "#جزائر"], song: "Spring Vibes", likes: 29000, comments: 780, shares: 450, saves: 210, color: ["#1e1b4b", "#312e81"], views: 145000, trending: false },
  { id: 8, userId: 3, emoji: "🤸", desc: "تمارين الصباح مع أيا 💪", hashtags: ["#رياضة", "#صحة", "#fitness"], song: "Workout Motivation", likes: 88000, comments: 3400, shares: 6700, saves: 3100, color: ["#4a044e", "#701a75"], views: 567000, trending: true },
];

const INITIAL_COMMENTS = {
  1: [
    { id: 1, userId: 2, text: "ماشاء الله جميلة جداً! 😍", likes: 234, time: "2س" },
    { id: 2, userId: 4, text: "أين هذا المكان بالضبط؟", likes: 89, time: "3س" },
    { id: 3, userId: 6, text: "الجزائر دائماً تبهر 🇩🇿", likes: 445, time: "5س" },
  ],
  2: [
    { id: 1, userId: 1, text: "جربت الوصفة وطلعت بنينة 😋", likes: 567, time: "1س" },
    { id: 2, userId: 5, text: "شكراً على المشاركة يا شيف!", likes: 123, time: "4س" },
  ],
  3: [
    { id: 1, userId: 2, text: "واو ماشاء الله على الرقصة! 🔥", likes: 1200, time: "30د" },
    { id: 2, userId: 1, text: "جربت التحدي وفشلت 😂", likes: 890, time: "1س" },
  ],
};

const INITIAL_NOTIFICATIONS = [
  { id: 1, type: "like", userId: 2, videoId: 1, time: "5د", read: false },
  { id: 2, type: "follow", userId: 3, time: "12د", read: false },
  { id: 3, type: "comment", userId: 4, videoId: 1, text: "رائع جداً! 🔥", time: "20د", read: false },
  { id: 4, type: "like", userId: 5, videoId: 1, time: "1س", read: true },
  { id: 5, type: "follow", userId: 6, time: "2س", read: true },
  { id: 6, type: "comment", userId: 2, videoId: 1, text: "أين هذا؟", time: "3س", read: true },
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
const fmt = (n) => n >= 1000000 ? (n/1000000).toFixed(1)+"M" : n >= 1000 ? (n/1000).toFixed(1)+"K" : String(n);

// ─── Icons ────────────────────────────────────────────────────────────────────
const Icon = ({ d, size = 24, fill = "none", stroke = "currentColor", sw = 2, style = {} }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} fill={fill} stroke={stroke} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" style={style}>
    {Array.isArray(d) ? d.map((p, i) => <path key={i} d={p} />) : <path d={d} />}
  </svg>
);

const Icons = {
  home: "M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  search: ["M11 17a6 6 0 1 0 0-12 6 6 0 0 0 0 12z", "M21 21l-4.35-4.35"],
  trending: "M23 6l-9.5 9.5-5-5L1 18",
  bell: "M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9M13.73 21a2 2 0 0 1-3.46 0",
  user: ["M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2", "M12 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z"],
  heart: "M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z",
  comment: "M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  share: ["M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8", "M16 6l-4-4-4 4", "M12 2v13"],
  bookmark: "M19 21l-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z",
  music: ["M9 18V5l12-2v13", "M6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6z", "M18 19a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"],
  back: "M19 12H5M12 5l-7 7 7 7",
  close: "M18 6L6 18M6 6l12 12",
  plus: ["M12 5v14", "M5 12h14"],
  check: "M20 6L9 17l-5-5",
  eye: ["M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z", "M12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"],
  send: "M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z",
  upload: ["M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", "M17 8l-5-5-5 5", "M12 3v12"],
  verified: "M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 0 0 1.946-.806 3.42 3.42 0 0 1 4.438 0 3.42 3.42 0 0 0 1.946.806 3.42 3.42 0 0 1 3.138 3.138 3.42 3.42 0 0 0 .806 1.946 3.42 3.42 0 0 1 0 4.438 3.42 3.42 0 0 0-.806 1.946 3.42 3.42 0 0 1-3.138 3.138 3.42 3.42 0 0 0-1.946.806 3.42 3.42 0 0 1-4.438 0 3.42 3.42 0 0 0-1.946-.806 3.42 3.42 0 0 1-3.138-3.138 3.42 3.42 0 0 0-.806-1.946 3.42 3.42 0 0 1 0-4.438 3.42 3.42 0 0 0 .806-1.946 3.42 3.42 0 0 1 3.138-3.138z",
};

// ─── Avatar ───────────────────────────────────────────────────────────────────
function Avatar({ user, size = 40 }) {
  return (
    <div style={{
      width: size, height: size, borderRadius: "50%",
      background: `linear-gradient(135deg, ${user.bg}, ${user.bg}88)`,
      display: "flex", alignItems: "center", justifyContent: "center",
      fontWeight: 800, fontSize: size * 0.4, color: "white",
      flexShrink: 0, border: "2px solid rgba(255,255,255,0.15)",
      fontFamily: "system-ui",
    }}>
      {user.avatar}
    </div>
  );
}

// ─── Auth Screen ──────────────────────────────────────────────────────────────
function AuthScreen({ onAuth }) {
  const [mode, setMode] = useState("login");
  const [form, setForm] = useState({ username: "", name: "", password: "" });
  const [err, setErr] = useState("");

  const handle = () => {
    if (!form.username || !form.password) { setErr("يرجى ملء جميع الحقول"); return; }
    if (mode === "signup" && !form.name) { setErr("يرجى إدخال الاسم"); return; }
    const newUser = {
      id: 99,
      username: form.username,
      name: form.name || form.username,
      avatar: form.username[0].toUpperCase(),
      bio: "مرحباً بالجميع! 👋",
      followers: 0, following: 0,
      verified: false, bg: "#fe2c55",
    };
    onAuth(newUser);
  };

  return (
    <div style={{
      height: "100%", background: "#000", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center", padding: 24, gap: 32,
    }}>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 48, marginBottom: 8 }}>🎬</div>
        <div style={{ fontSize: 32, fontWeight: 900, color: "white", letterSpacing: -1, fontFamily: "system-ui" }}>
          VidFlow
        </div>
        <div style={{ color: "#666", fontSize: 14, marginTop: 4 }}>شارك لحظاتك مع العالم</div>
      </div>

      <div style={{ width: "100%", maxWidth: 340, display: "flex", flexDirection: "column", gap: 14 }}>
        {mode === "signup" && (
          <input value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))}
            placeholder="الاسم الكامل" style={inputStyle} />
        )}
        <input value={form.username} onChange={e => setForm(f => ({ ...f, username: e.target.value }))}
          placeholder="اسم المستخدم" style={inputStyle} />
        <input value={form.password} onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
          placeholder="كلمة المرور" type="password" style={inputStyle} />

        {err && <div style={{ color: "#fe2c55", fontSize: 13, textAlign: "center" }}>{err}</div>}

        <button onClick={handle} style={{
          background: "#fe2c55", border: "none", borderRadius: 8, padding: "14px 0",
          color: "white", fontWeight: 700, fontSize: 16, cursor: "pointer",
          fontFamily: "system-ui",
        }}>
          {mode === "login" ? "تسجيل الدخول" : "إنشاء حساب"}
        </button>

        <div style={{ textAlign: "center", color: "#666", fontSize: 14 }}>
          {mode === "login" ? "ليس لديك حساب؟ " : "لديك حساب؟ "}
          <span onClick={() => { setMode(m => m === "login" ? "signup" : "login"); setErr(""); }}
            style={{ color: "#fe2c55", cursor: "pointer", fontWeight: 600 }}>
            {mode === "login" ? "إنشاء حساب" : "تسجيل الدخول"}
          </span>
        </div>

        {mode === "login" && (
          <button onClick={() => onAuth(INITIAL_USERS[0])} style={{
            background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
            borderRadius: 8, padding: "12px 0", color: "#aaa", cursor: "pointer",
            fontSize: 14, fontFamily: "system-ui",
          }}>
            تجربة كضيف (sara_dz)
          </button>
        )}
      </div>
    </div>
  );
}

const inputStyle = {
  background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)",
  borderRadius: 8, padding: "14px 16px", color: "white", fontSize: 15,
  outline: "none", fontFamily: "system-ui", direction: "rtl",
};

// ─── Video Card ───────────────────────────────────────────────────────────────
function VideoCard({ video, user, isActive, onComment, onProfile, currentUserId, onLike, onSave, likedIds, savedIds }) {
  const liked = likedIds.has(video.id);
  const saved = savedIds.has(video.id);
  const [showHeart, setShowHeart] = useState(false);
  const [localLikes, setLocalLikes] = useState(video.likes);

  const doubleTap = () => {
    if (!liked) { onLike(video.id); setLocalLikes(l => l + 1); }
    setShowHeart(true); setTimeout(() => setShowHeart(false), 900);
  };

  const handleLike = () => {
    onLike(video.id);
    setLocalLikes(l => liked ? l - 1 : l + 1);
  };

  const actions = [
    { icon: Icons.heart, fill: liked ? "#fe2c55" : "none", stroke: liked ? "#fe2c55" : "white", count: fmt(localLikes), action: handleLike },
    { icon: Icons.comment, fill: "none", stroke: "white", count: fmt(video.comments), action: () => onComment(video) },
    { icon: Icons.share, fill: "none", stroke: "white", count: fmt(video.shares), action: null },
    { icon: Icons.bookmark, fill: saved ? "#ffd700" : "none", stroke: saved ? "#ffd700" : "white", count: fmt(video.saves), action: () => onSave(video.id) },
  ];

  return (
    <div style={{
      position: "relative", width: "100%", height: "100%", flexShrink: 0,
      background: `linear-gradient(160deg, ${video.color[0]}, ${video.color[1]})`,
      display: "flex", alignItems: "center", justifyContent: "center", overflow: "hidden",
    }} onDoubleClick={doubleTap}>

      {/* BG emoji */}
      <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 200, opacity: 0.06, filter: "blur(3px)", userSelect: "none" }}>
        {video.emoji}
      </div>

      {/* Center emoji */}
      <div style={{ fontSize: 100, filter: "drop-shadow(0 0 40px rgba(255,255,255,0.2))", animation: isActive ? "pulse 2.5s ease-in-out infinite" : "none" }}>
        {video.emoji}
      </div>

      {/* Views badge */}
      <div style={{ position: "absolute", top: 60, left: 16, background: "rgba(0,0,0,0.5)", backdropFilter: "blur(8px)", borderRadius: 20, padding: "4px 10px", display: "flex", alignItems: "center", gap: 5 }}>
        <Icon d={Icons.eye} size={13} stroke="white" />
        <span style={{ color: "white", fontSize: 12, fontFamily: "system-ui" }}>{fmt(video.views)}</span>
      </div>

      {/* Double tap heart */}
      {showHeart && (
        <div style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", fontSize: 100, animation: "heartPop 0.9s forwards", pointerEvents: "none" }}>❤️</div>
      )}

      {/* Bottom info */}
      <div style={{ position: "absolute", bottom: 80, left: 16, right: 80 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }} onClick={() => onProfile(user)}>
          <Avatar user={user} size={42} />
          <div>
            <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
              <span style={{ color: "white", fontWeight: 700, fontSize: 15, fontFamily: "system-ui", textShadow: "0 1px 4px rgba(0,0,0,0.8)" }}>@{user.username}</span>
              {user.verified && <Icon d={Icons.verified} size={14} stroke="#20d5ec" fill="none" />}
            </div>
          </div>
          {user.id !== currentUserId && (
            <div style={{ marginLeft: 6, border: "1.5px solid white", borderRadius: 4, padding: "2px 12px", fontSize: 12, fontWeight: 600, background: "rgba(255,255,255,0.1)", backdropFilter: "blur(4px)", color: "white", cursor: "pointer" }}>
              متابعة
            </div>
          )}
        </div>

        <div style={{ color: "white", fontSize: 14, lineHeight: 1.5, marginBottom: 8, textShadow: "0 1px 4px rgba(0,0,0,0.9)", fontFamily: "system-ui" }}>
          {video.desc}
        </div>
        <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 8 }}>
          {video.hashtags.map(h => (
            <span key={h} style={{ color: "#20d5ec", fontSize: 13, fontWeight: 600, fontFamily: "system-ui", cursor: "pointer" }}>{h}</span>
          ))}
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
          <Icon d={Icons.music} size={14} stroke="white" />
          <span style={{ color: "rgba(255,255,255,0.85)", fontSize: 13, fontFamily: "system-ui" }}>{video.song}</span>
        </div>
      </div>

      {/* Right actions */}
      <div style={{ position: "absolute", right: 12, bottom: 90, display: "flex", flexDirection: "column", alignItems: "center", gap: 18 }}>
        {actions.map((a, i) => (
          <div key={i} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 4, cursor: "pointer" }} onClick={a.action}>
            <div style={{ width: 48, height: 48, borderRadius: "50%", background: "rgba(0,0,0,0.4)", backdropFilter: "blur(8px)", display: "flex", alignItems: "center", justifyContent: "center", border: "1px solid rgba(255,255,255,0.1)" }}>
              <Icon d={a.icon} size={24} fill={a.fill} stroke={a.stroke} />
            </div>
            <span style={{ color: "white", fontSize: 11, fontWeight: 700, fontFamily: "system-ui", textShadow: "0 1px 3px rgba(0,0,0,0.8)" }}>{a.count}</span>
          </div>
        ))}
        {/* Spinning disc */}
        <div style={{ width: 44, height: 44, borderRadius: "50%", background: "linear-gradient(135deg, #111, #333)", border: "3px solid rgba(255,255,255,0.5)", display: "flex", alignItems: "center", justifyContent: "center", animation: isActive ? "spin 4s linear infinite" : "none", boxShadow: "0 0 16px rgba(254,44,85,0.4)" }}>
          <div style={{ width: 14, height: 14, borderRadius: "50%", background: "white" }} />
        </div>
      </div>

      <style>{`
        @keyframes pulse{0%,100%{transform:scale(1)}50%{transform:scale(1.07)}}
        @keyframes spin{from{transform:rotate(0deg)}to{transform:rotate(360deg)}}
        @keyframes heartPop{0%{opacity:1;transform:translate(-50%,-50%) scale(0.3)}40%{opacity:1;transform:translate(-50%,-50%) scale(1.4)}70%{opacity:1;transform:translate(-50%,-50%) scale(1)}100%{opacity:0;transform:translate(-50%,-60%) scale(1)}}
        @keyframes slideUp{from{transform:translateY(100%)}to{transform:translateY(0)}}
        @keyframes fadeIn{from{opacity:0}to{opacity:1}}
      `}</style>
    </div>
  );
}

// ─── Comment Sheet ────────────────────────────────────────────────────────────
function CommentSheet({ video, users, currentUser, comments, onClose, onAddComment }) {
  const [text, setText] = useState("");
  const vComments = comments[video.id] || [];

  const submit = () => {
    if (!text.trim()) return;
    onAddComment(video.id, text);
    setText("");
  };

  return (
    <div style={{ position: "absolute", inset: 0, zIndex: 50, display: "flex", flexDirection: "column", justifyContent: "flex-end" }}>
      <div style={{ position: "absolute", inset: 0, background: "rgba(0,0,0,0.5)" }} onClick={onClose} />
      <div style={{ position: "relative", background: "#111", borderRadius: "20px 20px 0 0", maxHeight: "70%", display: "flex", flexDirection: "column", animation: "slideUp 0.3s ease" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
          <span style={{ color: "white", fontWeight: 700, fontSize: 16, fontFamily: "system-ui" }}>التعليقات</span>
          <div onClick={onClose} style={{ cursor: "pointer" }}><Icon d={Icons.close} size={20} stroke="white" /></div>
        </div>
        <div style={{ overflowY: "auto", flex: 1, padding: "12px 16px", display: "flex", flexDirection: "column", gap: 16 }}>
          {vComments.map(c => {
            const u = users.find(x => x.id === c.userId) || users[0];
            return (
              <div key={c.id} style={{ display: "flex", gap: 10 }}>
                <Avatar user={u} size={34} />
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", gap: 8, alignItems: "baseline" }}>
                    <span style={{ color: "white", fontWeight: 600, fontSize: 13, fontFamily: "system-ui" }}>@{u.username}</span>
                    <span style={{ color: "#666", fontSize: 11 }}>{c.time}</span>
                  </div>
                  <div style={{ color: "#ddd", fontSize: 14, marginTop: 3, fontFamily: "system-ui" }}>{c.text}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 4, marginTop: 6 }}>
                    <Icon d={Icons.heart} size={13} stroke="#666" />
                    <span style={{ color: "#666", fontSize: 12 }}>{c.likes}</span>
                  </div>
                </div>
              </div>
            );
          })}
          {vComments.length === 0 && <div style={{ color: "#555", textAlign: "center", padding: 24, fontFamily: "system-ui" }}>لا توجد تعليقات بعد</div>}
        </div>
        <div style={{ padding: "12px 16px", borderTop: "1px solid rgba(255,255,255,0.08)", display: "flex", gap: 10 }}>
          <Avatar user={currentUser} size={34} />
          <div style={{ flex: 1, background: "rgba(255,255,255,0.07)", borderRadius: 20, display: "flex", alignItems: "center", paddingRight: 16, paddingLeft: 8 }}>
            <input value={text} onChange={e => setText(e.target.value)} placeholder="أضف تعليقاً..." onKeyDown={e => e.key === "Enter" && submit()}
              style={{ flex: 1, background: "none", border: "none", outline: "none", color: "white", fontSize: 14, fontFamily: "system-ui", direction: "rtl", padding: "10px 0" }} />
            <div onClick={submit} style={{ cursor: "pointer", opacity: text ? 1 : 0.3 }}>
              <Icon d={Icons.send} size={18} stroke="#fe2c55" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// ─── Feed ─────────────────────────────────────────────────────────────────────
function Feed({ videos, users, currentUser, likedIds, savedIds, onLike, onSave, onProfile }) {
  const [current, setCurrent] = useState(0);
  const [commentVideo, setCommentVideo] = useState(null);
  const [comments, setComments] = useState(INITIAL_COMMENTS);
  const startY = useRef(null);
  const containerRef = useRef(null);

  const goNext = useCallback(() => setCurrent(c => Math.min(c + 1, videos.length - 1)), [videos.length]);
  const goPrev = useCallback(() => setCurrent(c => Math.max(c - 1, 0)), []);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const onWheel = e => { e.preventDefault(); if (e.deltaY > 30) goNext(); else if (e.deltaY < -30) goPrev(); };
    el.addEventListener("wheel", onWheel, { passive: false });
    return () => el.removeEventListener("wheel", onWheel);
  }, [goNext, goPrev]);

  const addComment = (videoId, text) => {
    setComments(prev => ({
      ...prev,
      [videoId]: [...(prev[videoId] || []), { id: Date.now(), userId: currentUser.id, text, likes: 0, time: "الآن" }]
    }));
  };

  return (
    <div ref={containerRef} style={{ height: "100%", position: "relative", overflow: "hidden" }}
      onTouchStart={e => { startY.current = e.touches[0].clientY; }}
      onTouchEnd={e => { const dy = startY.current - e.changedTouches[0].clientY; if (dy > 50) goNext(); else if (dy < -50) goPrev(); }}>

      {videos.map((v, i) => {
        const u = users.find(x => x.id === v.userId) || users[0];
        return (
          <div key={v.id} style={{ position: "absolute", inset: 0, transform: `translateY(${(i - current) * 100}%)`, transition: "transform 0.38s cubic-bezier(0.4,0,0.2,1)" }}>
            <VideoCard video={v} user={u} isActive={i === current} onComment={setCommentVideo} onProfile={onProfile}
              currentUserId={currentUser.id} onLike={onLike} onSave={onSave} likedIds={likedIds} savedIds={savedIds} />
          </div>
        );
      })}

      {/* Dots */}
      <div style={{ position: "absolute", right: 6, top: "50%", transform: "translateY(-50%)", display: "flex", flexDirection: "column", gap: 5, zIndex: 20 }}>
        {videos.map((_, i) => <div key={i} style={{ width: i === current ? 5 : 4, height: i === current ? 18 : 5, borderRadius: 3, background: i === current ? "#fe2c55" : "rgba(255,255,255,0.3)", transition: "all 0.3s" }} />)}
      </div>

      {commentVideo && (
        <CommentSheet video={commentVideo} users={users} currentUser={currentUser} comments={comments}
          onClose={() => setCommentVideo(null)} onAddComment={addComment} />
      )}
    </div>
  );
}

// ─── Search ───────────────────────────────────────────────────────────────────
function SearchPage({ videos, users, onProfile, onVideoSelect }) {
  const [query, setQuery] = useState("");
  const [tab, setTab] = useState("users");

  const filteredUsers = users.filter(u => u.username.includes(query) || u.name.includes(query));
  const filteredVideos = videos.filter(v => v.desc.includes(query) || v.hashtags.some(h => h.includes(query)));
  const hashtags = [...new Set(videos.flatMap(v => v.hashtags))].filter(h => h.includes(query));

  return (
    <div style={{ height: "100%", background: "#000", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <div style={{ padding: "50px 16px 12px" }}>
        <div style={{ background: "rgba(255,255,255,0.07)", borderRadius: 12, display: "flex", alignItems: "center", gap: 10, padding: "10px 16px" }}>
          <Icon d={Icons.search} size={18} stroke="#666" />
          <input value={query} onChange={e => setQuery(e.target.value)} placeholder="بحث عن مستخدمين، فيديوهات، هاشتاقات..."
            style={{ flex: 1, background: "none", border: "none", outline: "none", color: "white", fontSize: 14, fontFamily: "system-ui", direction: "rtl" }} />
        </div>
        <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
          {["users", "videos", "hashtags"].map(t => (
            <button key={t} onClick={() => setTab(t)} style={{ border: "none", borderRadius: 20, padding: "6px 16px", cursor: "pointer", fontFamily: "system-ui", fontSize: 13, fontWeight: 600, background: tab === t ? "#fe2c55" : "rgba(255,255,255,0.08)", color: "white" }}>
              {t === "users" ? "مستخدمون" : t === "videos" ? "فيديوهات" : "هاشتاقات"}
            </button>
          ))}
        </div>
      </div>

      <div style={{ flex: 1, overflowY: "auto", padding: "0 16px 80px" }}>
        {tab === "users" && filteredUsers.map(u => (
          <div key={u.id} onClick={() => onProfile(u)} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.05)", cursor: "pointer" }}>
            <Avatar user={u} size={48} />
            <div style={{ flex: 1 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <span style={{ color: "white", fontWeight: 700, fontSize: 15, fontFamily: "system-ui" }}>{u.name}</span>
                {u.verified && <Icon d={Icons.verified} size={14} stroke="#20d5ec" />}
              </div>
              <div style={{ color: "#666", fontSize: 13, fontFamily: "system-ui" }}>@{u.username} · {fmt(u.followers)} متابع</div>
            </div>
          </div>
        ))}

        {tab === "videos" && filteredVideos.map(v => {
          const u = users.find(x => x.id === v.userId) || users[0];
          return (
            <div key={v.id} onClick={() => onVideoSelect(v)} style={{ display: "flex", gap: 12, padding: "12px 0", borderBottom: "1px solid rgba(255,255,255,0.05)", cursor: "pointer" }}>
              <div style={{ width: 64, height: 80, borderRadius: 8, background: `linear-gradient(160deg, ${v.color[0]}, ${v.color[1]})`, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 30, flexShrink: 0 }}>
                {v.emoji}
              </div>
              <div style={{ flex: 1 }}>
                <div style={{ color: "white", fontSize: 14, fontFamily: "system-ui", marginBottom: 4 }}>{v.desc}</div>
                <div style={{ color: "#666", fontSize: 12, fontFamily: "system-ui" }}>@{u.username}</div>
                <div style={{ display: "flex", gap: 12, marginTop: 6 }}>
                  <span style={{ color: "#aaa", fontSize: 12 }}>❤️ {fmt(v.likes)}</span>
                  <span style={{ color: "#aaa", fontSize: 12 }}>👁 {fmt(v.views)}</span>
                </div>
              </div>
            </div>
          );
        })}

        {tab === "hashtags" && hashtags.map(h => (
          <div key={h} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 0", borderBottom: "1px solid rgba(255,255,255,0.05)", cursor: "pointer" }}>
            <div style={{ width: 44, height: 44, borderRadius: 12, background: "rgba(254,44,85,0.15)", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "#fe2c55", fontSize: 18, fontWeight: 700 }}>#</span>
            </div>
            <div>
              <div style={{ color: "white", fontWeight: 600, fontSize: 15, fontFamily: "system-ui" }}>{h}</div>
              <div style={{ color: "#666", fontSize: 13 }}>{videos.filter(v => v.hashtags.includes(h)).length} فيديو</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Trending ─────────────────────────────────────────────────────────────────
function TrendingPage({ videos, users, onVideoSelect }) {
  const trending = videos.filter(v => v.trending).sort((a, b) => b.views - a.views);

  return (
    <div style={{ height: "100%", background: "#000", overflowY: "auto" }}>
      <div style={{ padding: "50px 16px 12px" }}>
        <div style={{ color: "white", fontSize: 22, fontWeight: 800, fontFamily: "system-ui", marginBottom: 4 }}>🔥 الأكثر مشاهدة</div>
        <div style={{ color: "#666", fontSize: 14, fontFamily: "system-ui" }}>أفضل المقاطع اليوم</div>
      </div>

      <div style={{ padding: "0 16px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, paddingBottom: 80 }}>
        {trending.map((v, i) => {
          const u = users.find(x => x.id === v.userId) || users[0];
          return (
            <div key={v.id} onClick={() => onVideoSelect(v)} style={{ borderRadius: 12, overflow: "hidden", cursor: "pointer", position: "relative", background: `linear-gradient(160deg, ${v.color[0]}, ${v.color[1]})`, aspectRatio: "9/16", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 10 }}>
              {i === 0 && <div style={{ position: "absolute", top: 10, right: 10, background: "#fe2c55", borderRadius: 10, padding: "2px 8px", fontSize: 11, fontWeight: 700, color: "white", fontFamily: "system-ui" }}>#1</div>}
              <div style={{ fontSize: 50, textAlign: "center", marginTop: 20 }}>{v.emoji}</div>
              <div>
                <div style={{ color: "white", fontSize: 12, fontFamily: "system-ui", marginBottom: 4, lineHeight: 1.3 }}>{v.desc.slice(0, 40)}...</div>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 11 }}>@{u.username}</span>
                  <span style={{ color: "rgba(255,255,255,0.7)", fontSize: 11 }}>👁 {fmt(v.views)}</span>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Notifications ────────────────────────────────────────────────────────────
function NotificationsPage({ notifications, users }) {
  const msgs = { like: "أعجب بفيديوك", follow: "بدأ بمتابعتك", comment: "علّق على فيديوك" };
  const icons = { like: "❤️", follow: "👤", comment: "💬" };

  return (
    <div style={{ height: "100%", background: "#000", overflowY: "auto" }}>
      <div style={{ padding: "50px 16px 12px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ color: "white", fontSize: 22, fontWeight: 800, fontFamily: "system-ui" }}>الإشعارات</div>
      </div>
      <div style={{ padding: "8px 0 80px" }}>
        {notifications.map(n => {
          const u = users.find(x => x.id === n.userId) || users[0];
          return (
            <div key={n.id} style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 16px", background: n.read ? "transparent" : "rgba(254,44,85,0.05)", borderBottom: "1px solid rgba(255,255,255,0.04)" }}>
              <div style={{ position: "relative" }}>
                <Avatar user={u} size={44} />
                <div style={{ position: "absolute", bottom: -2, right: -2, fontSize: 14 }}>{icons[n.type]}</div>
              </div>
              <div style={{ flex: 1 }}>
                <span style={{ color: "white", fontWeight: 600, fontSize: 14, fontFamily: "system-ui" }}>@{u.username} </span>
                <span style={{ color: "#aaa", fontSize: 14, fontFamily: "system-ui" }}>{msgs[n.type]}</span>
                {n.text && <div style={{ color: "#666", fontSize: 13, marginTop: 3, fontFamily: "system-ui" }}>"{n.text}"</div>}
              </div>
              <span style={{ color: "#555", fontSize: 12, fontFamily: "system-ui" }}>{n.time}</span>
              {!n.read && <div style={{ width: 8, height: 8, borderRadius: "50%", background: "#fe2c55" }} />}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Profile ──────────────────────────────────────────────────────────────────
function ProfilePage({ user, videos, currentUserId, followingIds, onFollow, onBack, onEditProfile }) {
  const [activeTab, setActiveTab] = useState("videos");
  const userVideos = videos.filter(v => v.userId === user.id);
  const isOwn = user.id === currentUserId;
  const isFollowing = followingIds.has(user.id);

  return (
    <div style={{ height: "100%", background: "#000", overflowY: "auto" }}>
      <div style={{ position: "sticky", top: 0, zIndex: 10, background: "#000", padding: "50px 16px 12px", display: "flex", alignItems: "center", gap: 16, borderBottom: "1px solid rgba(255,255,255,0.06)" }}>
        {onBack && <div onClick={onBack} style={{ cursor: "pointer" }}><Icon d={Icons.back} size={22} stroke="white" /></div>}
        <span style={{ color: "white", fontWeight: 700, fontSize: 17, fontFamily: "system-ui" }}>@{user.username}</span>
        {user.verified && <Icon d={Icons.verified} size={16} stroke="#20d5ec" />}
      </div>

      <div style={{ padding: "20px 16px" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16, marginBottom: 16 }}>
          <Avatar user={user} size={72} />
          <div style={{ flex: 1 }}>
            <div style={{ color: "white", fontWeight: 800, fontSize: 18, fontFamily: "system-ui" }}>{user.name}</div>
            <div style={{ display: "flex", gap: 20, marginTop: 8 }}>
              {[["فيديو", userVideos.length], ["متابِع", fmt(user.followers)], ["متابَع", fmt(user.following)]].map(([label, val]) => (
                <div key={label} style={{ textAlign: "center" }}>
                  <div style={{ color: "white", fontWeight: 700, fontSize: 16, fontFamily: "system-ui" }}>{val}</div>
                  <div style={{ color: "#666", fontSize: 12, fontFamily: "system-ui" }}>{label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {user.bio && <div style={{ color: "#ccc", fontSize: 14, fontFamily: "system-ui", marginBottom: 16, lineHeight: 1.5 }}>{user.bio}</div>}

        {isOwn ? (
          <button onClick={onEditProfile} style={{ width: "100%", background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.15)", borderRadius: 8, padding: "10px 0", color: "white", fontWeight: 600, fontSize: 14, cursor: "pointer", fontFamily: "system-ui" }}>
            تعديل الملف الشخصي
          </button>
        ) : (
          <div style={{ display: "flex", gap: 10 }}>
            <button onClick={() => onFollow(user.id)} style={{ flex: 1, background: isFollowing ? "transparent" : "#fe2c55", border: isFollowing ? "1px solid rgba(255,255,255,0.2)" : "none", borderRadius: 8, padding: "10px 0", color: "white", fontWeight: 700, fontSize: 14, cursor: "pointer", fontFamily: "system-ui" }}>
              {isFollowing ? "تتابعه" : "متابعة"}
            </button>
            <button style={{ flex: 1, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 8, padding: "10px 0", color: "white", fontWeight: 600, fontSize: 14, cursor: "pointer", fontFamily: "system-ui" }}>
              رسالة
            </button>
          </div>
        )}
      </div>

      <div style={{ display: "flex", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        {["videos", "saved"].map(t => (
          <div key={t} onClick={() => setActiveTab(t)} style={{ flex: 1, textAlign: "center", padding: "12px 0", color: activeTab === t ? "white" : "#555", fontWeight: 600, fontSize: 14, cursor: "pointer", fontFamily: "system-ui", borderBottom: activeTab === t ? "2px solid white" : "2px solid transparent" }}>
            {t === "videos" ? "🎬 الفيديوهات" : "🔖 محفوظة"}
          </div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 2, padding: "2px 0 80px" }}>
        {userVideos.map(v => (
          <div key={v.id} style={{ aspectRatio: "9/16", background: `linear-gradient(160deg, ${v.color[0]}, ${v.color[1]})`, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", position: "relative", cursor: "pointer" }}>
            <span style={{ fontSize: 32 }}>{v.emoji}</span>
            <div style={{ position: "absolute", bottom: 6, left: 6, display: "flex", alignItems: "center", gap: 3 }}>
              <Icon d={Icons.eye} size={11} stroke="white" />
              <span style={{ color: "white", fontSize: 10, fontWeight: 600 }}>{fmt(v.views)}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Upload ───────────────────────────────────────────────────────────────────
function UploadPage({ currentUser, onUpload }) {
  const [desc, setDesc] = useState("");
  const [hashtags, setHashtags] = useState("");
  const [emoji, setEmoji] = useState("🎬");
  const emojis = ["🎬", "🌊", "💃", "🍲", "💻", "🏜️", "🎵", "🌺", "🤸", "🎭", "🎨", "🏔️", "🌙", "⚡"];

  const submit = () => {
    if (!desc) return;
    const tags = hashtags.split(" ").filter(h => h.startsWith("#"));
    onUpload({ desc, hashtags: tags.length ? tags : ["#فيديو"], emoji });
    setDesc(""); setHashtags(""); setEmoji("🎬");
  };

  return (
    <div style={{ height: "100%", background: "#000", overflowY: "auto" }}>
      <div style={{ padding: "50px 16px 20px", borderBottom: "1px solid rgba(255,255,255,0.08)" }}>
        <div style={{ color: "white", fontSize: 22, fontWeight: 800, fontFamily: "system-ui" }}>نشر فيديو</div>
      </div>

      <div style={{ padding: "20px 16px", display: "flex", flexDirection: "column", gap: 20 }}>
        {/* Emoji picker */}
        <div>
          <div style={{ color: "#aaa", fontSize: 13, fontFamily: "system-ui", marginBottom: 10 }}>اختر إيموجي الفيديو</div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
            {emojis.map(e => (
              <div key={e} onClick={() => setEmoji(e)} style={{ width: 44, height: 44, borderRadius: 10, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 24, cursor: "pointer", background: emoji === e ? "rgba(254,44,85,0.2)" : "rgba(255,255,255,0.06)", border: emoji === e ? "2px solid #fe2c55" : "2px solid transparent", transition: "all 0.15s" }}>
                {e}
              </div>
            ))}
          </div>
        </div>

        {/* Preview */}
        <div style={{ borderRadius: 16, overflow: "hidden", height: 200, background: "linear-gradient(160deg, #1a1a2e, #302b63)", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 80 }}>
          {emoji}
        </div>

        {/* Upload button */}
        <div style={{ border: "2px dashed rgba(255,255,255,0.15)", borderRadius: 12, padding: "20px 0", display: "flex", flexDirection: "column", alignItems: "center", gap: 8, cursor: "pointer" }}>
          <Icon d={Icons.upload} size={28} stroke="#fe2c55" />
          <span style={{ color: "#aaa", fontSize: 14, fontFamily: "system-ui" }}>اضغط لرفع فيديو</span>
          <span style={{ color: "#555", fontSize: 12, fontFamily: "system-ui" }}>MP4, MOV حتى 100MB</span>
        </div>

        {/* Caption */}
        <div>
          <div style={{ color: "#aaa", fontSize: 13, fontFamily: "system-ui", marginBottom: 8 }}>وصف الفيديو</div>
          <textarea value={desc} onChange={e => setDesc(e.target.value)} placeholder="أضف وصفاً للفيديو..." rows={3}
            style={{ width: "100%", background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.1)", borderRadius: 10, padding: 14, color: "white", fontSize: 14, fontFamily: "system-ui", direction: "rtl", outline: "none", resize: "none", boxSizing: "border-box" }} />
        </div>

        {/* Hashtags */}
        <div>
          <div style={{ color: "#aaa", fontSize: 13, fontFamily: "system-ui", marginBottom: 8 }}>الهاشتاقات</div>
          <input value={hashtags} onChange={e => setHashtags(e.target.value)} placeholder="#الجزائر #طبيعة #سياحة"
            style={{ ...inputStyle, width: "100%", boxSizing: "border-box" }} />
        </div>

        <button onClick={submit} style={{ background: desc ? "#fe2c55" : "#333", border: "none", borderRadius: 12, padding: "16px 0", color: "white", fontWeight: 700, fontSize: 16, cursor: desc ? "pointer" : "default", fontFamily: "system-ui", transition: "background 0.2s" }}>
          نشر الآن 🚀
        </button>
      </div>
    </div>
  );
}

// ─── Bottom Nav ───────────────────────────────────────────────────────────────
function BottomNav({ tab, setTab, unreadCount }) {
  const tabs = [
    { id: "feed", icon: Icons.home, label: "الرئيسية" },
    { id: "search", icon: Icons.search, label: "بحث" },
    { id: "upload", isAdd: true },
    { id: "trending", icon: Icons.trending, label: "الأكثر" },
    { id: "notif", icon: Icons.bell, label: "إشعارات", badge: unreadCount },
  ];

  return (
    <div style={{ position: "absolute", bottom: 0, left: 0, right: 0, zIndex: 40, background: "rgba(0,0,0,0.92)", backdropFilter: "blur(16px)", borderTop: "1px solid rgba(255,255,255,0.08)", paddingBottom: 8 }}>
      <div style={{ display: "flex", justifyContent: "space-around", alignItems: "center", paddingTop: 8 }}>
        {tabs.map(t => t.isAdd ? (
          <div key="upload" onClick={() => setTab("upload")} style={{ display: "flex", alignItems: "center", gap: 0, cursor: "pointer" }}>
            <div style={{ width: 36, height: 28, background: "#fe2c55", borderRadius: "6px 0 0 6px", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <span style={{ color: "white", fontSize: 20, fontWeight: 300, lineHeight: 1 }}>+</span>
            </div>
            <div style={{ width: 14, height: 28, background: "#20d5ec", borderRadius: "0 6px 6px 0" }} />
          </div>
        ) : (
          <div key={t.id} onClick={() => setTab(t.id)} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, cursor: "pointer", position: "relative" }}>
            <Icon d={t.icon} size={22} stroke={tab === t.id ? "white" : "#555"} fill={tab === t.id && t.id === "feed" ? "white" : "none"} />
            <span style={{ fontSize: 9, color: tab === t.id ? "white" : "#555", fontFamily: "system-ui", fontWeight: 600 }}>{t.label}</span>
            {t.badge > 0 && <div style={{ position: "absolute", top: -3, right: -3, width: 16, height: 16, borderRadius: "50%", background: "#fe2c55", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 9, color: "white", fontWeight: 700 }}>{t.badge}</div>}
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Main App ─────────────────────────────────────────────────────────────────
export default function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [tab, setTab] = useState("feed");
  const [users, setUsers] = useState(INITIAL_USERS);
  const [videos, setVideos] = useState(INITIAL_VIDEOS);
  const [notifications, setNotifications] = useState(INITIAL_NOTIFICATIONS);
  const [likedIds, setLikedIds] = useState(new Set());
  const [savedIds, setSavedIds] = useState(new Set());
  const [followingIds, setFollowingIds] = useState(new Set());
  const [profileUser, setProfileUser] = useState(null);

  const unreadCount = notifications.filter(n => !n.read).length;

  const onLike = (videoId) => {
    setLikedIds(prev => { const s = new Set(prev); s.has(videoId) ? s.delete(videoId) : s.add(videoId); return s; });
  };
  const onSave = (videoId) => {
    setSavedIds(prev => { const s = new Set(prev); s.has(videoId) ? s.delete(videoId) : s.add(videoId); return s; });
  };
  const onFollow = (userId) => {
    setFollowingIds(prev => { const s = new Set(prev); s.has(userId) ? s.delete(userId) : s.add(userId); return s; });
  };
  const onUpload = ({ desc, hashtags, emoji }) => {
    const newVideo = {
      id: Date.now(), userId: currentUser.id, emoji, desc,
      hashtags, song: "Original Sound", likes: 0, comments: 0,
      shares: 0, saves: 0, views: 0, trending: false,
      color: ["#1a1a2e", "#302b63"],
    };
    setVideos(prev => [newVideo, ...prev]);
    setTab("feed");
  };

  if (!currentUser) return (
    <div style={{ width: "100%", maxWidth: 390, height: "100dvh", maxHeight: 844, margin: "0 auto", background: "#000", borderRadius: 24, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.8)" }}>
      <AuthScreen onAuth={setCurrentUser} />
    </div>
  );

  const renderPage = () => {
    if (profileUser) return (
      <ProfilePage user={profileUser} videos={videos} currentUserId={currentUser.id}
        followingIds={followingIds} onFollow={onFollow} onBack={() => setProfileUser(null)} onEditProfile={() => {}} />
    );
    switch (tab) {
      case "feed": return <Feed videos={videos} users={users} currentUser={currentUser} likedIds={likedIds} savedIds={savedIds} onLike={onLike} onSave={onSave} onProfile={u => { setProfileUser(u); }} />;
      case "search": return <SearchPage videos={videos} users={users} onProfile={u => setProfileUser(u)} onVideoSelect={() => setTab("feed")} />;
      case "trending": return <TrendingPage videos={videos} users={users} onVideoSelect={() => setTab("feed")} />;
      case "notif": return <NotificationsPage notifications={notifications} users={users} />;
      case "upload": return <UploadPage currentUser={currentUser} onUpload={onUpload} />;
      default: return null;
    }
  };

  return (
    <div style={{ width: "100%", maxWidth: 390, height: "100dvh", maxHeight: 844, margin: "0 auto", background: "#000", borderRadius: 24, overflow: "hidden", boxShadow: "0 30px 80px rgba(0,0,0,0.8)", position: "relative" }}>
      {/* Top bar for non-feed tabs */}
      {tab !== "feed" && !profileUser && (
        <div style={{ position: "absolute", top: 0, left: 0, right: 0, zIndex: 30, height: 48, background: "rgba(0,0,0,0.95)", display: "flex", alignItems: "center", justifyContent: "flex-end", padding: "0 16px", paddingTop: 8 }}>
          <div onClick={() => { setTab("notif"); setProfileUser(null); }} style={{ position: "relative", cursor: "pointer" }}>
            <Avatar user={currentUser} size={30} />
          </div>
        </div>
      )}

      <div style={{ height: "100%", paddingBottom: profileUser ? 0 : 56 }}>
        {renderPage()}
      </div>

      {!profileUser && <BottomNav tab={tab} setTab={t => { setTab(t); setProfileUser(null); }} unreadCount={unreadCount} />}
    </div>
  );
}
