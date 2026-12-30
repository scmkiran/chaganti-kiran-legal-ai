import { useEffect, useState } from "react";
import {
  Scale, LayoutDashboard, Search, FilePenLine, FolderKanban,
  Users, Files, CalendarDays, Settings, ShieldCheck, ArrowUpRight
} from "lucide-react";

const modules = [
  { icon: Search, title: "Legal Research", detail: "Research Indian statutes and judgments with source verification.", status: "Planned" },
  { icon: FilePenLine, title: "Legal Drafting", detail: "Prepare first drafts of notices, petitions, applications and agreements.", status: "Planned" },
  { icon: FolderKanban, title: "Cases & Matters", detail: "Organise matters, stages, hearing dates and next actions.", status: "Planned" },
  { icon: Users, title: "Client Management", detail: "Maintain client profiles and matter relationships securely.", status: "Planned" },
  { icon: Files, title: "Document Workspace", detail: "Manage local documents, searchable text and document versions.", status: "Planned" },
  { icon: CalendarDays, title: "Calendar & Tasks", detail: "Track limitation reminders, hearings and office tasks.", status: "Planned" },
];

export default function App() {
  const [apiStatus, setApiStatus] = useState("Checking API…");

  useEffect(() => {
    fetch(`${import.meta.env.VITE_API_BASE_URL || "http://127.0.0.1:8000"}/health`)
      .then((response) => {
        if (!response.ok) throw new Error("API unavailable");
        return response.json();
      })
      .then((data) => setApiStatus(data.status === "ok" ? "API connected" : "API response received"))
      .catch(() => setApiStatus("API not connected"));
  }, []);

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark"><Scale size={22} /></span><div><strong>Chaganti Kiran</strong><small>LEGAL AI WORKSPACE</small></div></div>
        <div className="nav-label">WORKSPACE</div>
        <a className="nav-item active"><LayoutDashboard size={18} /> Dashboard</a>
        <a className="nav-item"><Search size={18} /> Legal Research</a>
        <a className="nav-item"><FilePenLine size={18} /> Drafting</a>
        <a className="nav-item"><FolderKanban size={18} /> Cases & Matters</a>
        <a className="nav-item"><Users size={18} /> Clients</a>
        <a className="nav-item"><Files size={18} /> Documents</a>
        <a className="nav-item"><CalendarDays size={18} /> Calendar & Tasks</a>
        <div className="sidebar-bottom"><a className="nav-item"><Settings size={18} /> Settings</a><div className="privacy-note"><ShieldCheck size={17}/><span>Local-first design<br/><b>Privacy by design</b></span></div></div>
      </aside>

      <main className="main-content">
        <header className="topbar"><div><span className="eyebrow">YOUR LEGAL PRACTICE, ORGANISED</span><h1>Workspace overview</h1></div><div className="api-pill"><span className="status-dot" />{apiStatus}</div></header>
        <section className="welcome-panel"><div><span className="eyebrow light">INDIAN LEGAL PRACTICE ASSISTANT</span><h2>Welcome to your legal workspace.</h2><p>Research, draft and organise your legal work from one private workspace.</p></div><div className="welcome-icon"><Scale size={62} strokeWidth={1.1}/></div></section>
        <div className="section-heading"><div><span className="eyebrow">YOUR TOOLS</span><h2>Practice modules</h2></div><span className="muted">Initial development scaffold</span></div>
        <section className="module-grid">{modules.map(({icon: Icon, title, detail, status}) => <article className="module-card" key={title}><div className="module-icon"><Icon size={21}/></div><div className="module-title"><h3>{title}</h3><span className="tag">{status}</span></div><p>{detail}</p><span className="card-foot">Coming in a later milestone <ArrowUpRight size={15}/></span></article>)}</section>
        <footer><ShieldCheck size={16}/> AI-generated legal material must be verified by an advocate against current authoritative sources before use.</footer>
      </main>
    </div>
  );
}
