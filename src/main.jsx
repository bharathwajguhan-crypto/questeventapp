import React, { createContext, useContext, useEffect, useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import landingCss from "../style.css?inline";
import loginCss from "../login.css?inline";
import dashboardCss from "../dashboard.css?inline";
import levelsCss from "../levels.css?inline";
import subeventsCss from "../subevents.css?inline";
import judgingCss from "../judging.css?inline";
import adminCss from "../admin.css?inline";
import desktopTypographyCss from "./desktop-typography.css?inline";
import roundedSurfacesCss from "./rounded-surfaces.css?inline";
import { competitionData, eventLevels, events, levelDescriptions, schools } from "./data.js";
import { endBrowserSession, startBrowserSession } from "./services/browserStore.js";
import { fetchAllResults, fetchSubeventResults, signInJudge, subscribeToResults, supabase, upsertSubeventResults } from "./services/supabase.js";

const RouterContext = createContext(null);

const stylesByPage = {
  "index.html": landingCss,
  "login.html": loginCss,
  "dashboard.html": dashboardCss,
  "levels.html": levelsCss,
  "subevents.html": subeventsCss,
  "judging.html": judgingCss,
  "admin.html": adminCss
};

function useRouter() { return useContext(RouterContext); }

function usePageStyle(page, title) {
  useEffect(() => {
    document.title = title;
    document.body.dataset.page = page.replace(".html", "");
    let style = document.getElementById("quest-page-styles");
    if (!style) {
      style = document.createElement("style");
      style.id = "quest-page-styles";
      document.head.appendChild(style);
    }
    style.textContent = `${stylesByPage[page] || ""}\n${desktopTypographyCss}\n${roundedSurfacesCss}`;
    return () => { document.body.removeAttribute("data-page"); };
  }, [page, title]);
}

function AppLink({ to, children, ...props }) {
  const { navigate } = useRouter();
  const href = to.startsWith("#") ? to : `${import.meta.env.BASE_URL}${to.replace(/^\//, "")}`;
  return <a href={href} {...props} onClick={event => {
    props.onClick?.(event);
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (to.startsWith("#")) return;
    event.preventDefault();
    navigate(to);
  }}>{children}</a>;
}

function setSession(role, username) {
  startBrowserSession(role, username);
}

function Guard({ role, children }) {
  const { navigate } = useRouter();
  const authorized = sessionStorage.getItem("questAuthenticated") === "true" &&
    sessionStorage.getItem("questUserRole") === role;
  useEffect(() => {
    if (!authorized) navigate(role === "admin" && sessionStorage.getItem("questUserRole") === "judge" ? "/dashboard.html" : "/login.html", true);
  }, [authorized, navigate, role]);
  return authorized ? children : null;
}

function PageBackground() {
  return <div className="background-effects" aria-hidden="true"><div className="glow glow-one" /><div className="glow glow-two" /></div>;
}

function Brand({ landing = false }) {
  return <AppLink to={landing ? "/index.html" : "/dashboard.html"} className={landing ? "brand" : "brand"}>
    <div className={landing ? "brand-symbol" : "brand-logo"}>Q<span>.</span></div>
    <div className={landing ? "brand-copy" : "brand-info"}>
      {landing ? <strong>QUEST <em>2027</em></strong> : <h2>QUEST <span>2027</span></h2>}
      <small>INTERSCHOOL COMPETITION</small>
    </div>
  </AppLink>;
}

function BottomNav({ active = "events" }) {
  return <nav className="bottom-navigation">
    <AppLink to="/dashboard.html" className={`nav-item ${active === "home" ? "active" : ""}`}><span>⌂</span><small>Home</small></AppLink>
    <AppLink to="/dashboard.html#events" className={`nav-item ${active === "events" ? "active" : ""}`}><span>▦</span><small>Events</small></AppLink>
  </nav>;
}

function LogoutButton({ className = "logout-button" }) {
  const { navigate } = useRouter();
  return <button className={className} onClick={async () => {
    if (window.confirm("Are you sure you want to logout?")) {
      try { await supabase?.auth.signOut(); } catch { /* Local logout still completes. */ }
      endBrowserSession();
      navigate("/login.html", true);
    }
  }} aria-label="Logout">↪</button>;
}

function Landing() {
  usePageStyle("index.html", "QUEST 2027 | Interschool Competition");
  const [menuOpen, setMenuOpen] = useState(false);
  useEffect(() => {
    const header = document.getElementById("siteHeader");
    const progress = document.getElementById("scrollProgress");
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (progress) progress.style.width = `${max > 0 ? window.scrollY / max * 100 : 0}%`;
      header?.classList.toggle("scrolled", window.scrollY > 20);
    };
    window.addEventListener("scroll", update, { passive: true });
    update();
    const observer = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) { entry.target.classList.add("is-visible"); observer.unobserve(entry.target); }
    }), { threshold: .12 });
    document.querySelectorAll(".reveal").forEach(node => observer.observe(node));
    return () => { window.removeEventListener("scroll", update); observer.disconnect(); };
  }, []);
  return <>
    <div className="ambient ambient-one" /><div className="ambient ambient-two" /><div className="ambient ambient-three" />
    <div className="scroll-progress" id="scrollProgress" />
    <header className={`site-header ${menuOpen ? "menu-open" : ""}`} id="siteHeader">
      <Brand landing />
      <nav className={`desktop-nav ${menuOpen ? "mobile-visible" : ""}`} onClick={() => setMenuOpen(false)}><a href="#about">Home</a><a href="#journey">App Journey</a><a href="#events">Events</a></nav>
      <AppLink to="/login.html" className="header-action">Judges Portal <span>↗</span></AppLink>
      <button className="menu-toggle" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen(open => !open)}><span /><span /></button>
    </header>
    <main>
      <section className="hero section-wrap" id="about">
        <div className="hero-copy reveal">
          <div className="eyebrow"><span className="eyebrow-pulse" />THE OFFICIAL JUDGING EXPERIENCE</div>
          <h1>Where talent<br />meets <span className="gradient-text">the stage.</span></h1>
          <p className="hero-description">Welcome to QUEST 2027 — a central judging workspace for an exciting interschool celebration of creativity, knowledge, performance and talent.</p>
          <div className="hero-actions"><AppLink to="/login.html" className="button button-primary">Enter Judges / Admin Portal <span className="button-arrow">↗</span></AppLink><a href="#journey" className="button button-quiet">Explore the App <span className="down-arrow">↓</span></a></div>
          <div className="hero-trust"><div className="avatar-stack"><span>J</span><span>Q</span><span>★</span></div><div><strong>One Connected Workspace</strong><small>Designed for judges and administrators</small></div></div>
        </div>
        <div className="hero-visual reveal"><div className="visual-orbit orbit-one" /><div className="visual-orbit orbit-two" /><div className="visual-glow" />
          <div className="floating-chip chip-top"><span className="chip-dot" />JUDGING WORKSPACE</div>
          <div className="dashboard-preview"><div className="preview-topbar"><div className="preview-brand"><span className="mini-q">Q</span><span>QUEST <b>2027</b></span></div><div className="preview-status"><i /> PORTAL PREVIEW</div></div>
            <div className="preview-welcome"><div><small>WELCOME TO QUEST</small><strong>Competition Overview</strong></div><span className="preview-user">J</span></div>
            <div className="preview-stats"><div><small>EVENTS</small><strong>09</strong><span>Categories</span></div><div><small>LEVELS</small><strong>04</strong><span>A · B · C · D</span></div><div><small>SCORING</small><strong>LIVE</strong><span>Score entry</span></div></div>
            <div className="preview-label">YOUR COMPETITION FLOW</div>
            {[["▦","Choose Event","9 competition categories"],["A","Select Level","Available student standards"],["✦","Choose Sub-event","Competition under the level"],["✓","Enter Marks","Save judging scores"]].map(([icon,title,sub],i)=><React.Fragment key={title}><div className={`mini-flow-step ${i===0?"active":""}`}><span className={`mini-step-icon ${i===1?"purple":i===2?"orange":i===3?"green":""}`}>{icon}</span><span><b>{title}</b><small>{sub}</small></span><i>{i===0?"✓":"›"}</i></div>{i<3&&<div className="mini-flow-line" />}</React.Fragment>)}
            <div className="preview-footer"><span><i /> WORKSPACE READY</span><span>QUEST 2027</span></div>
          </div><div className="floating-chip chip-bottom">✦ SCORE MANAGEMENT</div><div className="sparkle sparkle-one">✦</div><div className="sparkle sparkle-two">✧</div>
        </div><div className="hero-scroll"><span /> SCROLL TO EXPLORE</div>
      </section>
      <section className="journey-section section-wrap" id="journey"><div className="section-heading reveal"><div className="eyebrow">SIMPLE. STRUCTURED. CONNECTED.</div><h2>One Competition.<br /><span className="gradient-text">A Seamless Journey.</span></h2><p>Every judge follows the same clear path — from selecting an event to submitting the final score.</p></div>
        <div className="journey-grid">{[["01","⌂","icon-blue","Judge Login","Sign in to the judging workspace using your assigned account."],["02","▦","icon-purple","Select an Event","Explore the nine QUEST 2027 competition categories."],["03","A","icon-cyan","Choose a Level","View only the student levels available for that event."],["04","✦","icon-orange","Open Sub-event","Select the specific competition assigned for judging."],["05","✓","icon-green","Enter and Save Marks","Score the top three students and submit the judging result."]].map(([n,icon,cls,title,desc])=><article className="journey-card reveal" key={n}><span className="journey-number">{n}</span><div className={`journey-icon ${cls}`}>{icon}</div><h3>{title}</h3><p>{desc}</p><span className="journey-line" /></article>)}</div>
        <div className="journey-note reveal"><span>✧</span><p><strong>Built for coordinated judging.</strong> The complete application can connect judges and administrators to a shared scoring database.</p></div>
      </section>
      <section className="events-section section-wrap" id="events"><div className="section-heading section-heading-row reveal"><div><div className="eyebrow">NINE FIELDS. COUNTLESS TALENTS.</div><h2>Explore the <span className="gradient-text">Events.</span></h2></div><span className="event-count">09 CATEGORIES</span></div>
        <div className="event-showcase">{events.map((event,index)=><article className="showcase-card reveal" key={event.id}><span className="showcase-index">{String(index+1).padStart(2,"0")}</span><span className="showcase-icon">{event.icon}</span><h3>{event.name}</h3><p>{event.tags.join(" and ")} competitions</p></article>)}</div>
      </section>
      <section className="closing-section section-wrap reveal"><div className="closing-card"><div className="closing-orb" /><div className="closing-content"><div className="eyebrow">READY TO BEGIN?</div><h2>Let the Best<br /><span className="gradient-text">Talent Shine.</span></h2><p>Enter the QUEST 2027 judging portal and get started.</p><AppLink to="/login.html" className="button button-primary">Go to Judges Portal <span className="button-arrow">↗</span></AppLink></div><div className="closing-decoration"><span>Q</span><i>✦</i><b>2027</b></div></div></section>
    </main>
    <footer className="site-footer"><Brand landing /><span>Discover. Compete. Excel.</span><span>© 2027 QUEST. All rights reserved.</span></footer>
  </>;
}

function Login() {
  usePageStyle("login.html", "QUEST 2027 | Judge Login");
  const { navigate } = useRouter();
  const [role, setRole] = useState("judge");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);
  const [forgot, setForgot] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);
  const loginAdmin = () => { setSession("admin", "admin"); navigate("/admin.html", true); };
  const submit = async event => {
    event.preventDefault();
    setIsSigningIn(true);
    setMessage("");
    try {
      await signInJudge(username, password);
      setSession("judge", username.trim());
      if (remember) localStorage.setItem("questRememberedUsername", username.trim());
      navigate("/dashboard.html", true);
    } catch (error) {
      setMessage(error.message || "Unable to sign in. Check the Supabase configuration and try again.");
    } finally {
      setIsSigningIn(false);
    }
  };
  return <><PageBackground /><main className="login-container"><section className="login-card">
    <div className="logo-area"><div className="logo-box">Q<span>.</span></div><div className="logo-text"><h2>QUEST <span>2027</span></h2><p>INTERSCHOOL COMPETITION</p></div></div>
    <div className="welcome-section"><div className="welcome-top-row"><div className="welcome-symbol">✦</div><AppLink to="/index.html" className="back-home-btn"><span>←</span> Back to Home</AppLink></div><h1>Welcome <span>Back!</span></h1><p>Sign in to access the QUEST 2027 judging portal.</p></div>
    <div className="role-section"><label>Select your role</label><div className="role-options">
      <button type="button" className={`role-option ${role === "judge" ? "active" : ""}`} onClick={() => { setRole("judge"); setMessage(""); setUsername(""); setPassword(""); }}><span className="role-icon">⚖</span><span><strong>Judge</strong><small>Evaluate events</small></span>{role === "judge" && <span className="role-check">✓</span>}</button>
      <button type="button" className="role-option" onClick={loginAdmin}><span className="role-icon">♛</span><span><strong>Admin</strong><small>Top 5 schools</small></span></button>
    </div></div>
    <form onSubmit={submit}>
      <div className="input-group"><label htmlFor="username">Username</label><div className="input-wrapper"><span className="input-icon">♙</span><input id="username" autoComplete="username" required value={username} onChange={event => setUsername(event.target.value)} placeholder="Enter your username" /></div></div>
      <div className="input-group"><div className="password-heading"><label htmlFor="password">Password</label><a href="#forgot" onClick={event => { event.preventDefault(); setForgot(true); }}>Forgot password?</a></div><div className="input-wrapper"><span className="input-icon">♙</span><input id="password" type={showPassword ? "text" : "password"} autoComplete="current-password" required value={password} onChange={event => setPassword(event.target.value)} placeholder="Enter your password" /><button type="button" id="togglePassword" className="password-toggle" aria-label={showPassword ? "Hide password" : "Show password"} onClick={() => setShowPassword(show => !show)}>{showPassword ? "◎" : "◉"}</button></div></div>
      <div className="remember-row"><label className="remember-label"><input type="checkbox" checked={remember} onChange={event => setRemember(event.target.checked)} /><span className="custom-checkbox" />Remember me</label><span className="secure-label"><span>●</span> Secure Login</span></div>
      <button type="submit" className="login-button" disabled={isSigningIn}><span>{isSigningIn ? "Signing In…" : "Sign In to QUEST"}</span><span className="button-arrow">→</span></button>
      <p className="login-message" aria-live="polite">{forgot ? "Please contact the QUEST administrator for password assistance." : message}</p>
    </form>
    <div className="login-footer"><div className="footer-line" /><p>By continuing, you agree to the <a href="#terms">Terms of Use</a> and <a href="#privacy">Privacy Policy</a>.</p><div className="copyright">© 2027 QUEST. ALL RIGHTS RESERVED.</div></div>
  </section></main></>;
}

function PortalHeader({ avatar = "J", label = "JUDGING PORTAL", logoutClass }) {
  return <header className="top-header"><Brand /><div className="header-actions"><span className="header-label"><span className="live-dot" />{label}</span>{avatar && <span className="user-avatar">{avatar}</span>}<LogoutButton className={logoutClass || "logout-button"} /></div></header>;
}

function Dashboard() {
  usePageStyle("dashboard.html", "QUEST 2027 | Dashboard");
  const { navigate } = useRouter();
  const username = sessionStorage.getItem("questUsername") || "Judge";
  const [search, setSearch] = useState("");
  const filtered = events.filter(event => `${event.name} ${event.tags.join(" ")}`.toLowerCase().includes(search.trim().toLowerCase()));
  const selectEvent = event => {
    if (sessionStorage.getItem("questUserRole") !== "judge") { navigate("/login.html", true); return; }
    sessionStorage.setItem("questSelectedEvent", JSON.stringify(event));
    sessionStorage.removeItem("questSelectedLevel");
    sessionStorage.removeItem("questSelectedEventId");
    sessionStorage.removeItem("questSelectedSubEvent");
    navigate("/levels.html");
  };
  return <><PageBackground /><main className="dashboard-container">
    <header className="top-header"><Brand /><div className="header-actions"><span className="user-avatar">{username.charAt(0).toUpperCase()}</span><LogoutButton /></div></header>
    <section className="welcome-section"><div className="welcome-label"><span className="live-dot" />COMPETITION JUDGING PORTAL</div><h1>Welcome back, <span>{username}!</span></h1><p>Explore the events, select a competition and begin your judging journey.</p><div className="user-role"><span className="role-symbol">⚖</span><span>JUDGE ACCESS</span><span className="verified">✓</span></div></section>
    <section className="stats-container"><article className="stat-card"><div className="stat-icon purple">✦</div><div><h2>09</h2><p>Total Events</p></div></article><article className="stat-card"><div className="stat-icon cyan">◈</div><div><h2>04</h2><p>Level Categories</p></div></article></section>
    <section className="events-section" id="events"><div className="section-heading"><div><span className="section-label">EXPLORE COMPETITIONS</span><h2>Competition Events</h2><p>Select an event to view its categories.</p></div><div className="event-count">09 <span>EVENTS</span></div></div>
      <label className="search-box"><span className="search-icon">⌕</span><input type="search" value={search} onChange={event => setSearch(event.target.value)} placeholder="Search competitions..." autoComplete="off"/><span className="search-shortcut">SEARCH</span></label>
      <div className="event-grid">{filtered.map((event,index)=><article className="event-card" key={event.id} role="button" tabIndex={0} onClick={() => selectEvent(event)} onKeyDown={e=>{if(e.key==="Enter"||e.key===" "){e.preventDefault();selectEvent(event);}}} style={{"--event-color":event.color,animationDelay:`${index*.1}s`}}>
        <div className="event-image-wrapper"><img className="event-image" src={`${import.meta.env.BASE_URL}images/${event.image}`} alt={event.name} loading="lazy"/><div className="event-image-overlay"/><span className="event-number">EVENT {String(event.id).padStart(2,"0")}</span><span className="event-image-icon">{event.icon}</span><div className="event-image-bottom"><span className="image-category">QUEST 2027</span><span className="image-indicator">✦</span></div></div>
        <div className="event-card-content"><h3>{event.name}</h3><div className="event-tags">{event.tags.map(tag=><span className="event-tag" key={tag}>{tag}</span>)}</div><div className="event-card-action"><span>Explore Event</span><span className="event-arrow">→</span></div></div><div className="card-glow"/></article>)}</div>
      {filtered.length===0&&<div className="no-results"><span>🔎</span><h3>No events found</h3><p>Try searching with another event name.</p></div>}
    </section><footer className="dashboard-footer"><div className="footer-logo">QUEST <span>2027</span></div><p>COMPETE • PERFORM • EXCEL</p><small>© 2027 QUEST. ALL RIGHTS RESERVED.</small></footer>
  </main><BottomNav active="home" /></>;
}

function getSelectedEvent() { try { return JSON.parse(sessionStorage.getItem("questSelectedEvent") || "null"); } catch { return null; } }

const levelThemes = {
  A: { className: "level-a", icon: "🌱", tag: "PRIMARY CATEGORY" },
  B: { className: "level-b", icon: "🌿", tag: "UPPER PRIMARY" },
  C: { className: "level-c", icon: "🎓", tag: "SECONDARY CATEGORY" },
  D: { className: "level-d", icon: "🏆", tag: "SENIOR SECONDARY" }
};

function LevelCard({ level, index, onClick }) {
  const theme = levelThemes[level];
  return <article className={`level-card ${theme.className}`} style={{animationDelay:`${index*.12}s`}} role="button" tabIndex={0} aria-label={`Select Level ${level}, ${levelDescriptions[level]}`} onClick={onClick} onKeyDown={event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();onClick();}}}>
    <div className="level-card-glow"/><div className="level-top"><span className="level-letter">{level}</span><span className="level-status">AVAILABLE</span></div><div className="level-content"><span className="level-category">{theme.tag}</span><h3>Level {level}</h3><p>{levelDescriptions[level]}</p></div><div className="level-bottom"><span>SELECT LEVEL</span><span className="level-arrow">↗</span></div><span className="level-ripple"/>
  </article>;
}

function Levels() {
  usePageStyle("levels.html", "QUEST 2027 | Select Level");
  const { navigate } = useRouter();
  const selectedEvent = getSelectedEvent();
  const available = selectedEvent ? eventLevels[selectedEvent.id] || [] : [];
  useEffect(()=>{if(!selectedEvent?.id) navigate("/dashboard.html",true);},[selectedEvent,navigate]);
  const chooseLevel = level => {
    if (sessionStorage.getItem("questUserRole") !== "judge") { navigate("/login.html",true); return; }
    sessionStorage.setItem("questSelectedLevel",level);
    sessionStorage.setItem("questSelectedEventId",String(selectedEvent.id));
    sessionStorage.removeItem("questSelectedSubEvent");
    navigate("/subevents.html");
  };
  return <><PageBackground/><main className="levels-container"><PortalHeader label="JUDGING PORTAL" avatar={null}/>
    <button className="back-button" onClick={()=>navigate("/dashboard.html")}><span>←</span> Back to Events</button>
    <section className="event-banner"><div className="banner-icon">{selectedEvent?.icon||"📚"}</div><div className="banner-content"><span className="section-label">SELECTED COMPETITION</span><h1>{selectedEvent?.name||"Event Name"}</h1><p>{selectedEvent?.description||"Choose the appropriate student level."}</p><div className="event-id">EVENT {String(selectedEvent?.id||0).padStart(2,"0")}</div></div></section>
    <section className="level-section"><div className="section-heading"><div><span className="section-label">STUDENT CATEGORIES</span><h2>Select Level</h2><p>Choose the level of the participating student.</p></div><div className="level-count"><strong>{String(available.length).padStart(2,"0")}</strong><small>LEVELS</small></div></div>
      <div className="level-grid">{available.map((level,index)=><LevelCard key={level} level={level} index={index} onClick={()=>chooseLevel(level)}/>)}</div>{available.length===0&&<div className="empty-state"><h3>No levels available</h3><p>Please return to the events page.</p></div>}
      <StandardsGuide />
    </section><div className="information-card"><span className="info-icon">ⓘ</span><p>Select the correct student level. Only the sub-events available for that category will be displayed on the next page.</p></div><PortalFooter />
  </main><BottomNav /></>;
}

function StandardsGuide() {
  return <section className="standards-instruction"><div className="instruction-heading"><div className="instruction-icon">ⓘ</div><div><span className="section-label">IMPORTANT INSTRUCTIONS</span><h3>Level &amp; Standards Guide</h3><p>Check the student's standard before selecting a level.</p></div></div><div className="standards-table-wrapper"><table className="standards-table"><thead><tr><th>LEVEL</th><th>STANDARDS</th></tr></thead><tbody>{[["A","5th & 6th"],["B","7th & 8th"],["C","9th & 10th"],["D","11th & 12th"]].map(([level,standards])=><tr className={`standard-${level.toLowerCase()}`} key={level}><td><span className="standard-badge">{level}</span></td><td>{standards}</td></tr>)}</tbody></table></div><div className="instruction-footer"><span>✦</span>Please select the correct level according to the student's standard.</div></section>;
}

function PortalFooter() { return <footer className="page-footer"><h3>QUEST <span>2027</span></h3><p>COMPETE • PERFORM • EXCEL</p><small>© 2027 QUEST. ALL RIGHTS RESERVED.</small></footer>; }

function SubEvents() {
  usePageStyle("subevents.html", "QUEST 2027 | Sub-Events");
  const { navigate } = useRouter();
  const selectedEvent = getSelectedEvent();
  const selectedLevel = sessionStorage.getItem("questSelectedLevel");
  const selectedEventId = Number(sessionStorage.getItem("questSelectedEventId"));
  const valid = selectedEvent?.id && selectedLevel && selectedEvent.id === selectedEventId;
  const subevents = valid ? competitionData[selectedEventId]?.[selectedLevel] || [] : [];
  useEffect(()=>{if(!valid)navigate("/dashboard.html",true);},[valid,navigate]);
  const choose = (subEvent,index) => {
    sessionStorage.setItem("questSelectedSubEvent",JSON.stringify({eventId:selectedEventId,eventName:selectedEvent.name,level:selectedLevel,subEventName:subEvent.name,subEventIcon:subEvent.icon,subEventDescription:subEvent.description,subEventIndex:index}));
    navigate("/judging.html");
  };
  return <><PageBackground/><main className="subevents-container"><PortalHeader label="JUDGING PORTAL" avatar={null}/><button className="back-button" onClick={()=>navigate("/levels.html")}><span>←</span> Back to Levels</button>
    <section className="event-banner"><div className="banner-icon">{selectedEvent?.icon||"🎯"}</div><div className="banner-content"><span className="section-label">SELECTED EVENT</span><h1>{selectedEvent?.name||"Event Name"}</h1><p>EVENT {String(selectedEvent?.id||0).padStart(2,"0")}</p></div></section>
    <section className="selected-level"><div className="selected-level-left"><div className="level-symbol">{selectedLevel||"A"}</div><div><span>SELECTED CATEGORY</span><h3>LEVEL {selectedLevel}</h3></div></div><div className="level-status"><span className="status-dot"/>ACTIVE</div></section>
    <section className="subevent-section"><div className="section-heading"><div><span className="section-label">COMPETITION CATEGORIES</span><h2>Available Sub-Events</h2><p>Select a competition to proceed with judging.</p></div><div className="event-count"><strong>{String(subevents.length).padStart(2,"0")}</strong><small>EVENTS</small></div></div>
      <div className="subevent-grid">{subevents.map((sub,index)=><article className="subevent-card" key={`${sub.name}-${index}`} style={{animationDelay:`${index*.08}s`}} role="button" tabIndex={0} onClick={()=>choose(sub,index)} onKeyDown={event=>{if(event.key==="Enter"||event.key===" "){event.preventDefault();choose(sub,index);}}}><div className="subevent-icon">{sub.icon}</div><div className="subevent-content"><span className="subevent-number">SUB-EVENT {String(index+1).padStart(2,"0")}</span><h3>{sub.name}</h3><p>{sub.description}</p></div><div className="subevent-arrow">→</div></article>)}</div>
      {subevents.length===0&&<div className="empty-state"><div className="empty-icon">⚠</div><h3>No Sub-Events Found</h3><p>There are no competitions available for this category.</p><button onClick={()=>navigate("/levels.html")}>Go Back</button></div>}
    </section><div className="information-card"><span className="info-icon">ⓘ</span><p>Select the correct competition. The next page will allow the judge to enter the top three students and their marks.</p></div><PortalFooter />
  </main><BottomNav /></>;
}

function Judging() {
  usePageStyle("judging.html", "QUEST 2027 | Judging Portal");
  const { navigate } = useRouter();
  const selected = useMemo(()=>{try{return JSON.parse(sessionStorage.getItem("questSelectedSubEvent")||"null");}catch{return null;}},[]);
  const [students,setStudents] = useState([{name:"",school:""},{name:"",school:""},{name:"",school:""}]);
  const [results,setResults] = useState([]);
  const [loading,setLoading] = useState(true);
  const [submitting,setSubmitting] = useState(false);
  const [loadError,setLoadError] = useState("");
  const updateStudent = (index,key,value) => setStudents(current=>current.map((s,i)=>i===index?{...s,[key]:value}:s));
  useEffect(()=>{
    if(sessionStorage.getItem("questAuthenticated")!=="true"||sessionStorage.getItem("questUserRole")!=="judge"){navigate("/login.html",true);return;}
    if(!selected?.eventId||!selected?.level||!selected?.subEventName){navigate("/dashboard.html",true);return;}
    let active=true;
    fetchSubeventResults(selected).then(rows=>{
      if(!active)return;
      setResults(rows);
      setStudents([0,1,2].map(position=>{
        const row=rows.find(result=>Number(result.position??result.rank)===position+1);
        return {name:row?.student_name||row?.participantName||"",school:row?.school_name||row?.schoolName||""};
      }));
    }).catch(error=>{if(active)setLoadError(error.message||"Could not load saved results.");})
      .finally(()=>{if(active)setLoading(false);});
    return()=>{active=false;};
  },[navigate,selected?.eventId,selected?.level,selected?.subEventName]);
  const submit = async () => {
    for(let i=0;i<3;i++){
      if(!students[i].name.trim()){window.alert(`Please enter the student name for ${["First","Second","Third"][i]} Place.`);return;}
      if(!students[i].school){window.alert(`Please select the school for ${["First","Second","Third"][i]} Place.`);return;}
    }
    const seen=new Set();
    for(const student of students){const key=`${student.name.trim().toLowerCase()}|${student.school.toLowerCase()}`;if(seen.has(key)){window.alert("The same student from the same school cannot be entered more than once.");return;}seen.add(key);}
    setSubmitting(true);
    try{
      const saved=await upsertSubeventResults(selected,students);
      setResults(saved);
      window.alert("Top three results have been saved. You can edit these placements and submit again.");
    } catch(error) {
      window.alert(`Unable to save results: ${error.message||"Please check your Supabase setup and access policies."}`);
    } finally { setSubmitting(false); }
  };
  const currentResults = results.slice().sort((a,b)=>(Number(b.finalScore)||0)-(Number(a.finalScore)||0)||(Number(a.rank)||999)-(Number(b.rank)||999));
  if(!selected)return null;
  return <><PageBackground/><main className="judging-container"><header className="top-header"><Brand /><div className="judge-badge"><span className="live-dot"/>JUDGE PORTAL</div></header>
    <section className="page-heading"><span className="section-label">OFFICIAL JUDGING SYSTEM</span><h1>Judging <span>&amp;</span><br/>Mark Entry</h1><p>Select and award marks to the top three students representing their schools.</p></section>
    <section className="competition-card"><div className="competition-top"><div><span className="section-label">SELECTED COMPETITION</span><h2>{selected.subEventName}</h2></div><div className="competition-icon">{selected.subEventIcon||"🏆"}</div></div><div className="competition-meta"><div><small>EVENT</small><strong>{selected.eventName}</strong></div><div><small>LEVEL</small><strong>Level {selected.level}</strong></div></div></section>
    <section className="form-section ranking-section"><div className="section-title"><span className="title-icon">🏆</span><div><h2>Top 3 Student Ranking</h2><p>Enter the students in their final ranking order</p></div></div>
      {students.map((student,index)=><article className={`rank-card rank-${["first","second","third"][index]}`} key={index}><div className="rank-header"><div className="rank-heading"><span className="rank-number">0{index+1}</span><div><h3>{["First","Second","Third"][index]} Place</h3><p>{["Top","Second Top","Third Top"][index]} Performing Student</p></div></div><div className="rank-marks"><strong>{[30,20,10][index]}</strong><small>MARKS</small></div></div>
        <div className="input-group"><label htmlFor={`student${index+1}Name`}>Student Name</label><input id={`student${index+1}Name`} value={student.name} onChange={e=>updateStudent(index,"name",e.target.value)} placeholder={`Enter ${["first","second","third"][index]} place student name`} required/></div>
        <div className="input-group"><label htmlFor={`school${index+1}Name`}>School Name</label><select id={`school${index+1}Name`} value={student.school} onChange={e=>updateStudent(index,"school",e.target.value)} required><option value="">Select School</option>{schools.map(school=><option value={school} key={school}>{school} school</option>)}</select></div>
      </article>)}
      <div className="total-card"><div><span>TOTAL MARKS AWARDED</span><p>Fixed marks for all three positions</p></div><div className="total-value"><strong>60</strong><small>/ 60</small></div></div>
    </section>
    <section className="submitted-results-section"><div className="results-heading"><div><span className="section-label">OFFICIAL SUBMISSIONS</span><h2>Submitted Student Results</h2><p>Students arranged according to the highest marks scored.</p></div><div className="results-trophy">🏆</div></div><div className="results-count"><span>Total Students Submitted</span><strong>{currentResults.length}</strong></div><div className="results-table-wrapper"><table className="submitted-results-table"><thead><tr><th>Student Name</th><th>School Name</th><th>Sub-Event Name</th><th>Mark Scored</th></tr></thead><tbody>{currentResults.length===0?<tr><td colSpan="4" className="empty-results">No student results submitted yet.</td></tr>:currentResults.map((record,index)=><tr key={record.id}><td>{index+1}. {record.participantName||"N/A"}</td><td>{record.schoolName||"N/A"}</td><td>{record.subEventName||"N/A"}</td><td className="marks-scored">{Number(record.finalScore)||0} / 30</td></tr>)}</tbody></table></div></section>
    {loadError&&<p className="login-message" role="alert">{loadError}</p>}
    {loading&&<p className="login-message" role="status">Loading saved results…</p>}
    <button className="submit-button" onClick={submit} disabled={loading||submitting}><span>{submitting?"Saving…":"Submit Marks"}</span><span>→</span></button><button className="cancel-button" onClick={()=>navigate("/subevents.html")}>← Back to Sub-Events</button><PortalFooter />
  </main><BottomNav /></>;
}

function Admin() {
  usePageStyle("admin.html", "QUEST 2027 | Admin Dashboard");
  const [records,setRecords] = useState([]);
  const [loading,setLoading] = useState(true);
  const [loadError,setLoadError] = useState("");
  useEffect(()=>{
    if(!supabase){setLoadError("Supabase is not configured. Add the project URL and publishable key to the deployment environment.");setLoading(false);return;}
    let active=true;
    const refresh=async()=>{
      try { const rows=await fetchAllResults(); if(active){setRecords(rows);setLoadError("");} }
      catch(error) { if(active)setLoadError(error.message||"Unable to load Supabase results."); }
      finally { if(active)setLoading(false); }
    };
    let unsubscribe=()=>{};
    try { unsubscribe=subscribeToResults(()=>{void refresh();}); }
    catch(error) { setLoadError(error.message||"Unable to start live result updates."); }
    void refresh();
    return()=>{active=false;unsubscribe();};
  },[]);
  const topSchools = useMemo(()=>{
    const grouped=new Map();
    records.forEach(record=>{const name=String(record.schoolName??record.school_name??"").trim();const score=Number(record.finalScore??record.score);if(!name||!Number.isFinite(score))return;const key=name.toLowerCase();const entry=grouped.get(key)||{name,points:0,entries:0};entry.points+=score;entry.entries++;grouped.set(key,entry);});
    return [...grouped.values()].sort((a,b)=>b.points-a.points||a.name.localeCompare(b.name)).slice(0,5);
  },[records]);
  const submittedEvents = useMemo(()=>{
    const grouped=new Map();
    records.forEach(record=>{
      const eventId=String(record.eventId??record.event_id??"");
      const level=String(record.level??"");
      const subeventId=String(record.subEventId??record.subevent_id??record.subEventName??record.subevent_name??"");
      const key=`${eventId}|${level}|${subeventId}`;
      const entry=grouped.get(key)||{key,eventId,level,eventName:record.eventName||record.event_name||"Event",subEventName:record.subEventName||record.subevent_name||"Sub-event",submittedAt:record.submittedAt||record.submitted_at||"",results:[]};
      entry.results.push(record);
      const submittedAt=record.submittedAt||record.submitted_at||"";
      if(submittedAt>entry.submittedAt)entry.submittedAt=submittedAt;
      grouped.set(key,entry);
    });
    return [...grouped.values()].map(entry=>({...entry,results:entry.results.sort((a,b)=>Number(a.position??a.rank)-Number(b.position??b.rank))}))
      .sort((a,b)=>String(b.submittedAt).localeCompare(String(a.submittedAt)));
  },[records]);
  const highestSchoolScore=topSchools.reduce((highest,school)=>Math.max(highest,school.points),0);
  return <><PageBackground/><main className="container"><header className="header"><div className="brand"><div className="logo">Q</div><div className="brand-info"><h2>QUEST <span>2027</span></h2><p>INTERSCHOOL COMPETITION</p></div></div><div className="header-right"><span className="admin-badge">♛ ADMIN PORTAL</span><LogoutButton className="logout"/></div></header>
    <section className="welcome"><span className="label">COMPETITION MANAGEMENT SYSTEM</span><h1>Welcome back, <span>Admin</span></h1><p>Review judging activity and school rankings.</p><div className="access-status"><span className="status-dot"/>♛ ADMIN ACCESS</div></section>
    <section className="stats"><article className="stat-card stat-events"><div className="stat-icon">🏆</div><div className="stat-info"><h2>09</h2><p>Total Competition Events</p></div></article><article className="stat-card stat-marks"><div className="stat-icon">📊</div><div className="stat-info"><h2>{String(records.length).padStart(2,"0")}</h2><p>Submitted Student Records</p></div></article><article className="stat-card stat-judges"><div className="stat-icon">⚖️</div><div className="stat-info"><h2>01</h2><p>Judge Accounts</p></div></article></section>
    <section className="section school-chart-section"><div className="section-heading"><span className="label">SCHOOL RANKINGS</span><h2>Top 5 Schools by Total Points</h2><p className="section-description">Points are summed across all submitted judge scores.</p></div>{loading?<p className="school-chart-empty" role="status">Loading results…</p>:loadError?<p className="school-chart-empty" role="alert">{loadError}</p>:topSchools.length===0?<p className="school-chart-empty">The chart will appear when judge scores are submitted.</p>:<div className="school-bar-chart" role="list" aria-label="Top five schools by total points">{topSchools.map((school,index)=><div className="school-chart-row" role="listitem" key={school.name}><div className="school-chart-label"><span className="school-chart-rank">{index+1}</span><span className="school-chart-name" title={school.name}>{school.name}</span><strong>{school.points.toLocaleString()} pts</strong></div><div className="school-chart-track" role="progressbar" aria-label={`${school.name} total points`} aria-valuemin="0" aria-valuemax={highestSchoolScore} aria-valuenow={school.points}><span className={`school-chart-bar rank-${index+1}`} style={{width:`${highestSchoolScore?school.points/highestSchoolScore*100:0}%`}} /></div></div>)}</div>}</section>
    <section className="section records-section"><div className="section-heading"><span className="label">SCHOOL RANKINGS</span><h2>Top 5 Schools</h2><p className="section-description">Total points across submitted judge scores.</p></div><div className="table-wrapper"><table><thead><tr><th>RANK</th><th>SCHOOL</th><th>TOTAL POINTS</th><th>ENTRIES</th></tr></thead><tbody>{topSchools.length===0?<tr><td className="empty" colSpan="4">No judge scores submitted yet.</td></tr>:topSchools.map((school,index)=><tr key={school.name}><td>{index+1}</td><td>{school.name}</td><td>{school.points} points</td><td>{school.entries}</td></tr>)}</tbody></table></div></section>
    <section className="section submitted-events-section"><div className="section-heading"><span className="label">LIVE JUDGING SUBMISSIONS</span><h2>Submitted Event Results</h2><p className="section-description">Each card shows the latest saved placements for a sub-event.</p></div>{loading?<p className="school-chart-empty" role="status">Loading submitted event results…</p>:submittedEvents.length===0?<p className="school-chart-empty">Submitted event results will appear here.</p>:<div className="submitted-event-grid">{submittedEvents.map((submission,index)=><article className="submitted-event-card" key={submission.key} style={{animationDelay:`${Math.min(index,8)*45}ms`}}><header className="submitted-event-header"><div><span className="submitted-event-kicker">EVENT {submission.eventId.padStart(2,"0")} · LEVEL {submission.level}</span><h3>{submission.subEventName}</h3><p>{submission.eventName}</p></div><span className="submitted-event-total">{submission.results.reduce((sum,result)=>sum+Number(result.finalScore??result.score??0),0)} pts</span></header><div className="submitted-winners">{submission.results.map((result,resultIndex)=>{const position=Number(result.position??result.rank)||resultIndex+1;const score=Number(result.finalScore??result.score)||0;return <div className="submitted-winner" key={result.id||`${submission.key}-${position}`}><span className={`winner-position winner-position-${position}`}>{["1st","2nd","3rd"][position-1]||position}</span><div className="winner-details"><strong>{result.participantName||result.student_name||"—"}</strong><small>{result.schoolName||result.school_name||"—"}</small></div><b className="winner-score">{score} pts</b></div>;})}</div><footer className="submitted-event-footer">{submission.submittedAt?new Date(submission.submittedAt).toLocaleString():"Submission time unavailable"}</footer></article>)}</div>}</section>
    <section className="section records-section"><div className="section-heading"><span className="label">JUDGING ACTIVITY</span><h2>Submitted Mark Records</h2><p className="section-description">Read-only overview of submitted results.</p></div><div className="table-wrapper"><table><thead><tr><th>STUDENT</th><th>SCHOOL</th><th>EVENT</th><th>SUB-EVENT</th><th>LEVEL</th><th>POSITION</th><th>MARKS</th></tr></thead><tbody>{records.length===0?<tr><td colSpan="7" className="empty">No marks have been submitted yet.</td></tr>:records.map(record=><tr key={record.id}><td>{record.participantName||record.student_name||"-"}</td><td>{record.schoolName||record.school_name||"-"}</td><td>{record.eventName||record.event_name||"-"}</td><td>{record.subEventName||record.subevent_name||"-"}</td><td>{record.level||"-"}</td><td>{record.position||record.rank||"-"}</td><td>{Number.isFinite(Number(record.finalScore??record.score))?`${record.finalScore??record.score} points`:"-"}</td></tr>)}</tbody></table></div></section>
    <footer className="footer"><h3>QUEST <span>2027</span></h3><p>COMPETE • PERFORM • EXCEL</p><small>© 2027 QUEST. ADMINISTRATIVE PORTAL.</small></footer>
  </main></>;
}

function App() {
  const [path,setPath] = useState(window.location.pathname);
  const navigate = (to,replace=false) => {
    if(to.startsWith("#")){document.querySelector(to)?.scrollIntoView({behavior:"smooth"});return;}
    const base = new URL(import.meta.env.BASE_URL, window.location.href);
    const target = new URL(to.replace(/^\//, ""), base);
    const targetUrl = `${target.pathname}${target.search}${target.hash}`;
    if(replace)window.history.replaceState({},"",targetUrl);else window.history.pushState({},"",targetUrl);
    setPath(window.location.pathname);
    if(target.hash){requestAnimationFrame(()=>document.querySelector(target.hash)?.scrollIntoView({behavior:"smooth"}));}
    else window.scrollTo(0,0);
  };
  useEffect(()=>{const onPop=()=>setPath(window.location.pathname);window.addEventListener("popstate",onPop);return()=>window.removeEventListener("popstate",onPop);},[]);
  const page=path.split("/").filter(Boolean).pop()||"index.html";
  const component=page==="login.html"?<Login/>:page==="dashboard.html"?<Guard role="judge"><Dashboard/></Guard>:page==="levels.html"?<Guard role="judge"><Levels/></Guard>:page==="subevents.html"?<Guard role="judge"><SubEvents/></Guard>:page==="judging.html"?<Guard role="judge"><Judging/></Guard>:page==="admin.html"?<Guard role="admin"><Admin/></Guard>:<Landing/>;
  return <RouterContext.Provider value={{navigate}}>{component}</RouterContext.Provider>;
}

createRoot(document.getElementById("root")).render(<App/>);
