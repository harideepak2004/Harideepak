import { useState } from 'react'
import { caseStudies } from '../data.js'
import { Heading } from './Layout.jsx'

/* ── Diagram building blocks ── */
function Node({ x, y, w, h, title, sub, variant = '' }) {
  const cx = x + w / 2
  const ty = sub ? y + h / 2 - 3 : y + h / 2 + 4
  return (
    <g>
      <rect className={`d-box ${variant}`} x={x} y={y} width={w} height={h} rx="8" />
      <text className="d-t" x={cx} y={ty} textAnchor="middle">{title}</text>
      {sub && <text className="d-s" x={cx} y={ty + 16} textAnchor="middle">{sub}</text>}
    </g>
  )
}
const Arrow = ({ d, id }) => <path className="d-ln flow" d={d} markerEnd={`url(#${id})`} />
const Line = ({ d }) => <path className="d-ln" d={d} />
const Marker = ({ id }) => (
  <defs>
    <marker id={id} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="6" markerHeight="6" orient="auto">
      <path d="M0 0L8 4L0 8z" className="d-arr" />
    </marker>
  </defs>
)

function SuperAgentDiagram() {
  const m = 'a1'
  return (
    <svg viewBox="0 0 440 340" role="img" aria-label="Architecture: a React web app talks to a Django core with teams, roles and approvals, which delegates to an Orchestrator Agent in FastAPI that coordinates email, messaging and eight more domain agents on an LLM">
      <Marker id={m} />
      <Node x={70} y={16} w={140} h={44} title="Web App · Telegram" sub="React · Telegram bot" />
      <Node x={230} y={16} w={140} h={44} title="Approvals" sub="role-based policies" variant="ext" />
      <Arrow id={m} d="M140 60V94" /><Arrow id={m} d="M300 60V94" />
      <Node x={50} y={98} w={340} h={50} title="Django · DRF Core" sub="teams & roles · approvals · Business Hub · CRM" />
      <Arrow id={m} d="M220 148V182" />
      <Node x={50} y={186} w={340} h={50} title="Orchestrator Agent" sub="FastAPI · built on the Base Agent" variant="hi" />
      <Line d="M220 236V254M64 254H376" />
      {[64, 168, 272, 376].map((x) => <Arrow key={x} id={m} d={`M${x} 254V270`} />)}
      <Node x={16} y={274} w={96} h={52} title="Email Ops" sub="Gmail OAuth" />
      <Node x={120} y={274} w={96} h={52} title="Messaging" sub="WA · TG · Slack" />
      <Node x={224} y={274} w={96} h={52} title="+10 agents" sub="CRM · finance" />
      <Node x={328} y={274} w={96} h={52} title="LLM" sub="Groq · Claude" variant="ext" />
    </svg>
  )
}

function AuraDiagram() {
  const m = 'a2'
  return (
    <svg viewBox="0 0 440 340" role="img" aria-label="Architecture: a React dashboard calls a Django REST API, which runs booking, patient and inventory, Stripe billing and AI assistant modules on PostgreSQL">
      <Marker id={m} />
      <Node x={120} y={16} w={200} h={44} title="React Dashboard" sub="Netlify · JWT login" />
      <Arrow id={m} d="M220 60V94" />
      <Node x={50} y={98} w={340} h={50} title="Django 5 · DRF API" sub="multi-tenant · REST + JWT" variant="hi" />
      <Line d="M220 148V166M64 166H376" />
      {[64, 168, 272, 376].map((x) => <Arrow key={x} id={m} d={`M${x} 166V184`} />)}
      <Node x={16} y={188} w={96} h={52} title="Booking" sub="overlap checks" />
      <Node x={120} y={188} w={96} h={52} title="Patients" sub="+ inventory" />
      <Node x={224} y={188} w={96} h={52} title="Stripe" sub="EUR billing" variant="ext" />
      <Node x={328} y={188} w={96} h={52} title="AI Assistant" sub="Groq · guarded" variant="ext" />
      <Line d="M64 240V258H376V240M168 240V258M272 240V258" />
      <Arrow id={m} d="M220 258V280" />
      <Node x={120} y={284} w={200} h={44} title="PostgreSQL" sub="Render" variant="db" />
    </svg>
  )
}

function MarketingDiagram() {
  const m = 'a3'
  return (
    <svg viewBox="0 0 440 340" role="img" aria-label="Architecture: a React dashboard and a daily scheduler drive the agent API on Render, which uses Claude Haiku to write content, stores posts and media in Supabase, gets videos from a video PC, and publishes approved content to social media">
      <Marker id={m} />
      <Node x={70} y={16} w={140} h={44} title="React Dashboard" sub="Vite · TypeScript" />
      <Node x={230} y={16} w={140} h={44} title="Scheduler" sub="1 post a day" variant="ext" />
      <Arrow id={m} d="M140 60V94" /><Arrow id={m} d="M300 60V94" />
      <Node x={50} y={98} w={340} h={50} title="Agent API · Render" sub="content engine · review queue · approvals" variant="hi" />
      <Line d="M220 148V166M64 166H376" />
      {[64, 168, 272, 376].map((x) => <Arrow key={x} id={m} d={`M${x} 166V184`} />)}
      <Node x={16} y={188} w={96} h={52} title="Claude Haiku" sub="writes posts" variant="ext" />
      <Node x={120} y={188} w={96} h={52} title="Supabase" sub="DB · media" variant="db" />
      <Node x={224} y={188} w={96} h={52} title="Video PC" sub="voice-over" variant="ext" />
      <Node x={328} y={188} w={96} h={52} title="Approval" sub="human check" />
      <Arrow id={m} d="M376 240V280" />
      <Node x={250} y={284} w={174} h={44} title="Social media" sub="IG · LinkedIn · FB" variant="ext" />
    </svg>
  )
}

function PropertyDiagram() {
  const m = 'a4'
  return (
    <svg viewBox="0 0 440 340" role="img" aria-label="Architecture: inspectors use a React web app, and vendors and owners use private links; all talk to a FastAPI API that runs AI inspection analysis on Claude, purchase approvals, vendor messages by email and WhatsApp, and delivery tracking, on PostgreSQL">
      <Marker id={m} />
      <Node x={70} y={16} w={140} h={44} title="Team Web App" sub="React · works offline" />
      <Node x={230} y={16} w={140} h={44} title="Vendor · Owner" sub="private links" variant="ext" />
      <Arrow id={m} d="M140 60V94" /><Arrow id={m} d="M300 60V94" />
      <Node x={50} y={98} w={340} h={50} title="FastAPI · Readiness API" sub="inspections · findings · purchasing · reminders" variant="hi" />
      <Line d="M220 148V166M64 166H376" />
      {[64, 168, 272, 376].map((x) => <Arrow key={x} id={m} d={`M${x} 166V184`} />)}
      <Node x={16} y={188} w={96} h={52} title="AI Analysis" sub="Claude vision" variant="ext" />
      <Node x={120} y={188} w={96} h={52} title="Approvals" sub="team sign-off" />
      <Node x={224} y={188} w={96} h={52} title="Vendors" sub="email · WhatsApp" variant="ext" />
      <Node x={328} y={188} w={96} h={52} title="Tracking" sub="to installed" />
      <Line d="M64 240V258H376V240M168 240V258M272 240V258" />
      <Arrow id={m} d="M220 258V280" />
      <Node x={120} y={284} w={200} h={44} title="PostgreSQL" sub="Render · Alembic" variant="db" />
    </svg>
  )
}

const diagrams = { superAgent: SuperAgentDiagram, property: PropertyDiagram, aura: AuraDiagram, marketing: MarketingDiagram }

function Roster({ tiers }) {
  return (
    <div className="roster">
      {tiers.map((t) => (
        <div className="tier-block" key={t.tier}>
          <p className="tier"><span>{t.tier}</span>{t.name}</p>
          <div className="r-grid">
            {t.agents.map((a) => (
              <div className={`agent${t.core ? ' core' : ''}`} key={a.name}>
                <div><p className="a-n">{a.name}</p><p className="a-d">{a.area}</p></div>
                {a.status && <span className="a-tag">{a.status}</span>}
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

const Check = () => (
  <svg className="pc-check" viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
)

function CaseStudy({ c, featured }) {
  const Diagram = diagrams[c.diagram]
  const [view, setView] = useState(c.screenshot ? 'shot' : 'arch')
  const [open, setOpen] = useState(false)
  const agentCount = c.roster?.reduce((n, t) => n + t.agents.length, 0)
  return (
    <article className={`pc reveal${featured ? ' pc-featured' : ''}`}>
      <div className={`pc-media${view === 'arch' ? ' is-arch' : ''}`}>
        {c.screenshot && (
          <div className="pc-switch" role="tablist" aria-label="Preview">
            <button role="tab" aria-selected={view === 'shot'} className={view === 'shot' ? 'on' : ''} onClick={() => setView('shot')}>Preview</button>
            <button role="tab" aria-selected={view === 'arch'} className={view === 'arch' ? 'on' : ''} onClick={() => setView('arch')}>Architecture</button>
          </div>
        )}
        {view === 'shot'
          ? <img src={c.screenshot} alt={`${c.title} screenshot`} loading="lazy" />
          : Diagram && <Diagram />}
      </div>
      <div className="pc-body">
        <p className="pc-kind">{c.kind}<span>{c.org}</span></p>
        <h3 className="pc-title">{c.title}</h3>
        <p className="pc-sum">{c.summary}</p>
        <ul className="pc-points">
          {c.points.map((p) => (
            <li key={p.title}><Check /><span><strong>{p.title}.</strong> {p.text}</span></li>
          ))}
        </ul>
        <div className="pc-tags">{c.tags.map((t) => <span key={t}>{t}</span>)}</div>
        <div className="pc-actions">
          {c.demo && <a href={c.demo} target="_blank" rel="noopener" className="pc-btn">Live demo <span aria-hidden="true">↗</span></a>}
          {c.roster && (
            <button className="pc-more" aria-expanded={open} onClick={() => setOpen(!open)}>
              {open ? 'Hide agents' : `See all ${agentCount} agents`}
            </button>
          )}
        </div>
      </div>
      {c.roster && open && <Roster tiers={c.roster} />}
    </article>
  )
}

export default function Work() {
  const [first, ...rest] = caseStudies
  return (
    <section id="work">
      <Heading label="Featured Work">Selected <em>projects</em></Heading>
      <CaseStudy c={first} featured />
      <div className="pc-grid">
        {rest.map((c) => <CaseStudy c={c} key={c.title} />)}
      </div>
    </section>
  )
}
