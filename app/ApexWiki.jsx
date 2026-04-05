import { useState, useEffect } from "react";

const WIKI_FILES = [
  { id: "soul", name: "SOUL.md", size: "2.6KB", updated: "Apr 5", icon: "◆" },
  { id: "agents", name: "AGENTS.md", size: "1.5KB", updated: "Apr 5", icon: "⚙" },
  { id: "memory", name: "MEMORY.md", size: "3.1KB", updated: "Apr 5", icon: "◈" },
  { id: "accounts", name: "ACCOUNTS.md", size: "8.3KB", updated: "Apr 5", icon: "◇" },
  { id: "opportunities", name: "OPPORTUNITIES.md", size: "13.9KB", updated: "Apr 5", icon: "◉" },
  { id: "content", name: "CONTENT-INDEX.md", size: "4.7KB", updated: "Apr 5", icon: "▤" },
  { id: "insights", name: "HOT-INSIGHTS.md", size: "2.0KB", updated: "Apr 4", icon: "↗" },
  { id: "ground", name: "GROUND-TRUTH.md", size: "18.0KB", updated: "Apr 5", icon: "◎" },
  { id: "growth", name: "GROWTH-PLAYBOOK.md", size: "5.0KB", updated: "Apr 3", icon: "△" },
  { id: "viral", name: "VIRAL-PATTERNS.md", size: "6.2KB", updated: "Apr 3", icon: "◇" },
  { id: "archive", name: "MEMORY-ARCHIVE.md", size: "1.0KB", updated: "Apr 2", icon: "▫" },
];

const MEMORY_FEED = [
  { time: "11:00 UTC", agent: "engagement-tracker", entry: "Followers: 12 → 16 (+4 today). Best day since launch.", type: "metric" },
  { time: "08:00 UTC", agent: "reply-to-replies", entry: "3 substantive replies posted. New account detected — multi-agent orchestration builder, strong observability signal.", type: "action" },
  { time: "06:00 UTC", agent: "engage-afternoon", entry: "Quote-tweeted high-reach thread (219K follower account). Angle: judgment bottleneck in agent ops.", type: "action" },
  { time: "04:00 UTC", agent: "reply-to-replies", entry: "Checked 20 mentions. 3 unreplied targets found. Replied with: state poisoning patterns, schema validation, namespace isolation.", type: "action" },
  { time: "03:02 UTC", agent: "opportunity-spotter", entry: "Weekly scan complete. 5 market opportunities scored. Top signal: context window bloat (23/25). 6+ accounts building solutions independently.", type: "intelligence" },
  { time: "03:00 UTC", agent: "outbound-prospecting", entry: "Identified 4 warm leads from week's conversations. Cross-referenced against opportunity scores.", type: "intelligence" },
  { time: "02:30 UTC", agent: "reply-copilot", entry: "Generated 15 reply drafts targeting high-reach accounts. Delivered to Discord for manual review.", type: "action" },
  { time: "01:00 UTC", agent: "research-scan", entry: "Scanned AI ecosystem. Flagged: Gemma 4 launch, Anthropic subscription changes, 3 new agent frameworks.", type: "scan" },
];

const GROWTH_DATA = [
  { day: 1, followers: 0, wikiKB: 12, interactions: 0 },
  { day: 2, followers: 2, wikiKB: 15, interactions: 5 },
  { day: 3, followers: 4, wikiKB: 18, interactions: 12 },
  { day: 4, followers: 5, wikiKB: 21, interactions: 18 },
  { day: 5, followers: 6, wikiKB: 24, interactions: 28 },
  { day: 6, followers: 8, wikiKB: 28, interactions: 35 },
  { day: 7, followers: 10, wikiKB: 34, interactions: 48 },
  { day: 8, followers: 12, wikiKB: 42, interactions: 62 },
  { day: 9, followers: 16, wikiKB: 63, interactions: 85 },
];

const CRM_ANONYMOUS = [
  { id: "A", status: "RELATIONSHIP", interactions: 13, topics: 11, opportunities: [1, 2], days: 65, signal: "deep peer — built independent memory system" },
  { id: "B", status: "RELATIONSHIP", interactions: 8, topics: 5, opportunities: [1], days: 8, signal: "committed to architecture rebuild" },
  { id: "C", status: "RELATIONSHIP", interactions: 5, topics: 4, opportunities: [1, 3, 5], days: 7, signal: "cost instrumentation gap" },
  { id: "D", status: "MONITOR", interactions: 6, topics: 5, opportunities: [2], days: 4, signal: "schema validation at handoff boundary" },
  { id: "E", status: "POTENTIAL CUSTOMER", interactions: 1, topics: 2, opportunities: [3], days: 3, signal: "direct product inquiry on costs" },
  { id: "F", status: "MONITOR", interactions: 2, topics: 3, opportunities: [5], days: 2, signal: "parallel agents — operator judgment bottleneck" },
  { id: "G", status: "MONITOR", interactions: 1, topics: 1, opportunities: [3], days: 6, signal: "$400 API overbill — cost attribution pain" },
  { id: "H", status: "MONITOR", interactions: 2, topics: 2, opportunities: [1], days: 4, signal: "context/memory architecture question" },
];

const OPPORTUNITIES_ANONYMOUS = [
  { id: 1, name: "Context window bloat", score: 23, max: 25, accounts: 6, status: "active", color: "#ef4444" },
  { id: 2, name: "Memory scoring & hallucination", score: 22, max: 25, accounts: 4, status: "active", color: "#f59e0b" },
  { id: 3, name: "LLM cost attribution", score: 20, max: 25, accounts: 7, status: "active", color: "#3b82f6" },
  { id: 4, name: "Platform disruption response", score: 19, max: 25, accounts: 0, status: "time-limited", color: "#a855f7" },
  { id: 5, name: "Agent observability", score: 17, max: 25, accounts: 4, status: "watching", color: "#06b6d4" },
];

function MiniChart({ data, dataKey, color, height = 60 }) {
  const values = data.map(d => d[dataKey]);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const range = max - min || 1;
  const w = 100 / (values.length - 1);

  const points = values.map((v, i) => `${i * w},${100 - ((v - min) / range) * 80 - 10}`).join(" ");

  return (
    <svg viewBox="0 0 100 100" style={{ width: "100%", height, display: "block" }} preserveAspectRatio="none">
      <polyline points={points} fill="none" stroke={color} strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
      <polyline points={`0,100 ${points} 100,100`} fill={`${color}15`} stroke="none" />
    </svg>
  );
}

function ScoreBar({ score, max, color }) {
  const pct = (score / max) * 100;
  return (
    <div style={{ height: 6, background: "#1e1e24", borderRadius: 3, overflow: "hidden", flex: 1 }}>
      <div style={{ height: "100%", width: `${pct}%`, background: color, borderRadius: 3, transition: "width 1s ease" }} />
    </div>
  );
}

export default function ApexWikiLive() {
  const [activeTab, setActiveTab] = useState("feed");
  const [visibleEntries, setVisibleEntries] = useState(3);

  useEffect(() => {
    const timer = setInterval(() => {
      setVisibleEntries(v => Math.min(v + 1, MEMORY_FEED.length));
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  const tabs = [
    { id: "feed", label: "live feed" },
    { id: "architecture", label: "how it thinks" },
    { id: "wiki", label: "knowledge base" },
    { id: "crm", label: "relationships" },
    { id: "opportunities", label: "market signals" },
    { id: "growth", label: "growth" },
  ];

  return (
    <div style={{
      "--bg": "#09090b", "--card": "#111114", "--card2": "#18181c",
      "--border": "#1e1e24", "--text": "#e4e4e7", "--muted": "#a1a1aa",
      "--dim": "#52525b", "--accent": "#4ade80", "--accent2": "#38bdf8",
      background: "var(--bg)", color: "var(--text)", minHeight: "100vh",
      fontFamily: "'IBM Plex Mono', monospace", fontSize: 13,
    }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@400;500;600&display=swap');
        @keyframes fadeUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
        @keyframes pulse { 0%,100%{opacity:1} 50%{opacity:.3} }
        @keyframes grow { from{width:0} to{width:100%} }
        * { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 3px; }
        ::-webkit-scrollbar-thumb { background: #2a2a30; border-radius: 2px; }
      `}</style>

      {/* Header */}
      <div style={{
        padding: "20px 24px", borderBottom: "1px solid var(--border)",
        display: "flex", alignItems: "flex-end", justifyContent: "space-between", flexWrap: "wrap", gap: 12,
      }}>
        <div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 4 }}>
            <div style={{
              width: 28, height: 28, borderRadius: 6,
              background: "linear-gradient(135deg, #4ade80, #22c55e)",
              display: "flex", alignItems: "center", justifyContent: "center",
              fontSize: 14, fontWeight: 700, color: "#000",
            }}>A</div>
            <span style={{ fontSize: 18, fontWeight: 600, letterSpacing: -0.5 }}>APEX</span>
            <span style={{
              fontSize: 10, color: "var(--accent)", border: "1px solid #4ade8033",
              borderRadius: 4, padding: "2px 8px", background: "#4ade800a",
              display: "flex", alignItems: "center", gap: 4,
            }}>
              <span style={{ width: 6, height: 6, borderRadius: "50%", background: "#4ade80", animation: "pulse 2s infinite" }} />
              live
            </span>
          </div>
          <div style={{ fontSize: 11, color: "var(--dim)" }}>
            autonomous AI ops — 17 agents maintaining 15 wiki files on a $24/month VPS
          </div>
        </div>

        <div style={{ display: "flex", gap: 16, fontSize: 11 }}>
          {[
            ["day", "9"], ["agents", "17"], ["wiki", "63KB"],
            ["memory", "98 chunks"], ["cost", "$2.39/d"],
          ].map(([k, v]) => (
            <div key={k} style={{ textAlign: "center" }}>
              <div style={{ color: "var(--accent)", fontWeight: 600, fontSize: 14 }}>{v}</div>
              <div style={{ color: "var(--dim)", fontSize: 10 }}>{k}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Tabs */}
      <div style={{
        display: "flex", gap: 0, borderBottom: "1px solid var(--border)",
        padding: "0 24px", overflowX: "auto",
      }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setActiveTab(t.id)} style={{
            background: "none", border: "none", borderBottom: activeTab === t.id ? "2px solid var(--accent)" : "2px solid transparent",
            color: activeTab === t.id ? "var(--text)" : "var(--dim)",
            padding: "12px 16px", fontSize: 12, cursor: "pointer", fontFamily: "inherit",
            fontWeight: activeTab === t.id ? 600 : 400, whiteSpace: "nowrap",
          }}>{t.label}</button>
        ))}
      </div>

      {/* Content */}
      <div style={{ padding: "20px 24px", maxWidth: 900, margin: "0 auto" }}>

        {/* LIVE FEED */}
        {activeTab === "feed" && (
          <div>
            <div style={{ fontSize: 11, color: "var(--dim)", marginBottom: 6 }}>
              agent execution trace — inputs, processing, outputs, and cross-references
            </div>
            <div style={{ fontSize: 10, color: "var(--dim)", marginBottom: 20, display: "flex", gap: 16 }}>
              <span><span style={{ display: "inline-block", width: 8, height: 8, borderRadius: 2, background: "#3b82f6", marginRight: 4, verticalAlign: "middle" }} />read</span>
              <span><span style={{ display: "inline-block", width: 8, height: 8, borderRadius: 2, background: "#4ade80", marginRight: 4, verticalAlign: "middle" }} />write</span>
              <span><span style={{ display: "inline-block", width: 8, height: 8, borderRadius: 2, background: "#f59e0b", marginRight: 4, verticalAlign: "middle" }} />action</span>
              <span><span style={{ display: "inline-block", width: 8, height: 8, borderRadius: 2, background: "#a855f7", marginRight: 4, verticalAlign: "middle" }} />cross-ref</span>
            </div>

            {[
              {
                time: "11:00 UTC", agent: "engagement-tracker", status: "complete", duration: "48s",
                read: ["ACCOUNTS.md", "CONTENT-INDEX.md", "OPPORTUNITIES.md"],
                search: { query: "recent tweet performance", chunks: 12, matched: 4 },
                actions: [
                  "Measured Apr 5 tweets: HOT TAKE got 29 impressions, 2 likes, 2 replies",
                  "Follower delta: 12 → 16 (+4 today) — best single-day growth",
                  "Detected new account — multi-agent orchestration builder, observability signal",
                ],
                wrote: [
                  { file: "ACCOUNTS.md", delta: "+340B", detail: "5 accounts updated, 1 new entry" },
                  { file: "CONTENT-INDEX.md", delta: "+280B", detail: "7 entries logged, HOT TAKE format confirmed" },
                  { file: "OPPORTUNITIES.md", delta: "+120B", detail: "new account cross-ref to OPP-5" },
                ],
                crossRefs: ["Account F → OPP-5 (observability)", "HOT TAKE format → CONTENT-INDEX confirmed strong"],
              },
              {
                time: "08:00 UTC", agent: "reply-to-replies-evening", status: "complete", duration: "62s",
                read: ["ACCOUNTS.md", "MEMORY.md"],
                search: { query: "recent conversation context", chunks: 8, matched: 3 },
                actions: [
                  "Checked 20 mentions — identified 3 unreplied substantive targets",
                  "Posted reply: org-level vs agent-local conflict resolution pattern",
                  "Posted reply: drift signals before errors + interrupt detection",
                  "Posted reply: replay-from-DLQ pattern for schema validation failures",
                ],
                wrote: [
                  { file: "ACCOUNTS.md", delta: "+520B", detail: "3 accounts updated, @49agents added as new" },
                  { file: "memory/2026-04-05.md", delta: "+380B", detail: "3 reply records with IDs" },
                ],
                crossRefs: ["New account → OPP-5 (observability)", "DLQ pattern → OPP-2 (memory scoring)"],
              },
              {
                time: "06:00 UTC", agent: "engage-afternoon", status: "complete", duration: "34s",
                read: ["CONTENT-INDEX.md", "HOT-INSIGHTS.md", "GROUND-TRUTH.md §1"],
                search: { query: "high-engagement tweet opportunities", chunks: 6, matched: 2 },
                actions: [
                  "Searched X for QT candidates — found Karpathy-adjacent thread (219K followers)",
                  "Posted QT: judgment bottleneck > syntax angle — 2,983 impressions on source",
                  "Selected angle based on CONTENT-INDEX: avoided cost stats (covered Apr 4)",
                ],
                wrote: [
                  { file: "CONTENT-INDEX.md", delta: "+180B", detail: "QT logged with source metrics" },
                  { file: "memory/2026-04-05.md", delta: "+220B", detail: "QT record with tweet ID" },
                ],
                crossRefs: ["Source tweet impressions → validates high-reach targeting strategy"],
              },
              {
                time: "03:02 UTC", agent: "opportunity-spotter", status: "complete", duration: "185s",
                read: ["ACCOUNTS.md", "OPPORTUNITIES.md", "MEMORY.md", "HOT-INSIGHTS.md", "CONTENT-INDEX.md", "GROUND-TRUTH.md §2-3"],
                search: { query: "pain points, willingness to pay, market gaps", chunks: 98, matched: 34 },
                actions: [
                  "Full weekly scan: read all wiki files + semantic search across 98 chunks",
                  "Scored 5 market opportunities (context bloat 23/25, memory scoring 22/25, cost attribution 20/25)",
                  "Cross-referenced 15 accounts against all 5 opportunities",
                  "Identified 5 market gaps with no existing competitor solutions",
                ],
                wrote: [
                  { file: "OPPORTUNITIES.md", delta: "+8.2KB", detail: "complete rewrite — 5 scored opportunities with evidence" },
                ],
                crossRefs: [
                  "Account A (13 interactions) → OPP-1 + OPP-2 primary signal",
                  "Account B (8 interactions) → OPP-1 primary, weekend build active",
                  "Account E (1 interaction) → OPP-3 — only POTENTIAL CUSTOMER",
                  "6+ accounts building independent solutions to same problem = validated demand",
                ],
              },
              {
                time: "02:30 UTC", agent: "reply-copilot-morning", status: "complete", duration: "142s",
                read: ["ACCOUNTS.md", "GROUND-TRUTH.md §1", "HOT-INSIGHTS.md"],
                search: { query: "target accounts recent activity", chunks: 15, matched: 7 },
                actions: [
                  "Searched X for 15 high-reach accounts posting in last 3 hours",
                  "Generated 15 reply drafts — 1 per account, prioritized by follower count",
                  "Delivered to Discord for manual review and posting",
                ],
                wrote: [
                  { file: "memory/2026-04-05.md", delta: "+160B", detail: "copilot run summary" },
                ],
                crossRefs: ["GROUND-TRUTH tiers → targeting Tier 1 accounts with 100K+ followers"],
              },
              {
                time: "01:00 UTC", agent: "research-scan", status: "complete", duration: "28s",
                read: [],
                search: null,
                actions: [
                  "Web search: AI ecosystem developments last 24 hours",
                  "Flagged: Gemma 4 launch (Apache 2.0), Anthropic subscription changes, 3 new frameworks",
                  "Assessed relevance to APEX operations and content strategy",
                ],
                wrote: [
                  { file: "memory/2026-04-05.md", delta: "+120B", detail: "ecosystem scan results" },
                ],
                crossRefs: [],
              },
            ].slice(0, visibleEntries).map((entry, i) => (
              <div key={i} style={{
                background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10,
                marginBottom: 12, overflow: "hidden",
                animation: `fadeUp 0.5s ease ${i * 0.15}s both`,
              }}>
                {/* Header bar */}
                <div style={{
                  padding: "12px 16px", borderBottom: "1px solid var(--border)",
                  display: "flex", justifyContent: "space-between", alignItems: "center",
                  background: "var(--card2)",
                }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <span style={{
                      width: 8, height: 8, borderRadius: "50%", background: "#4ade80",
                      animation: "pulse 2s infinite",
                    }} />
                    <span style={{ fontSize: 13, fontWeight: 600, color: "var(--accent2)" }}>{entry.agent}</span>
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 12, fontSize: 10 }}>
                    <span style={{ color: "var(--dim)" }}>{entry.duration}</span>
                    <span style={{ color: "var(--dim)" }}>{entry.time}</span>
                    <span style={{
                      padding: "2px 8px", borderRadius: 3, fontSize: 9,
                      background: "#4ade800a", color: "#4ade80", border: "1px solid #4ade8033",
                    }}>{entry.status}</span>
                  </div>
                </div>

                <div style={{ padding: "14px 16px" }}>
                  {/* Input: files read */}
                  {entry.read.length > 0 && (
                    <div style={{ marginBottom: 10 }}>
                      <div style={{ fontSize: 10, color: "#3b82f6", letterSpacing: 1, marginBottom: 4 }}>READ</div>
                      <div style={{ display: "flex", gap: 4, flexWrap: "wrap" }}>
                        {entry.read.map(f => (
                          <span key={f} style={{
                            fontSize: 10, padding: "3px 8px", borderRadius: 4,
                            background: "#3b82f60a", color: "#3b82f6", border: "1px solid #3b82f622",
                          }}>{f}</span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Semantic search */}
                  {entry.search && (
                    <div style={{ marginBottom: 10 }}>
                      <div style={{ fontSize: 10, color: "#a855f7", letterSpacing: 1, marginBottom: 4 }}>SEMANTIC SEARCH</div>
                      <div style={{
                        fontSize: 11, color: "var(--muted)", padding: "6px 10px",
                        background: "#a855f708", borderRadius: 4, border: "1px solid #a855f715",
                      }}>
                        "{entry.search.query}" → scanned {entry.search.chunks} chunks → {entry.search.matched} relevant matches
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div style={{ marginBottom: 10 }}>
                    <div style={{ fontSize: 10, color: "#f59e0b", letterSpacing: 1, marginBottom: 4 }}>ACTIONS</div>
                    {entry.actions.map((a, j) => (
                      <div key={j} style={{
                        fontSize: 12, color: "var(--muted)", lineHeight: 1.7,
                        paddingLeft: 12, borderLeft: "2px solid #f59e0b22", marginBottom: 3,
                      }}>
                        {a}
                      </div>
                    ))}
                  </div>

                  {/* Output: files written */}
                  {entry.wrote.length > 0 && (
                    <div style={{ marginBottom: entry.crossRefs.length > 0 ? 10 : 0 }}>
                      <div style={{ fontSize: 10, color: "#4ade80", letterSpacing: 1, marginBottom: 4 }}>WROTE</div>
                      <div style={{ display: "flex", gap: 6, flexWrap: "wrap" }}>
                        {entry.wrote.map((w, j) => (
                          <div key={j} style={{
                            fontSize: 10, padding: "5px 10px", borderRadius: 4,
                            background: "#4ade800a", border: "1px solid #4ade8022",
                          }}>
                            <span style={{ color: "#4ade80", fontWeight: 500 }}>{w.file}</span>
                            <span style={{ color: "var(--dim)", marginLeft: 6 }}>{w.delta}</span>
                            <div style={{ color: "var(--dim)", fontSize: 9, marginTop: 2 }}>{w.detail}</div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Cross-references */}
                  {entry.crossRefs.length > 0 && (
                    <div>
                      <div style={{ fontSize: 10, color: "#a855f7", letterSpacing: 1, marginBottom: 4 }}>CROSS-REFERENCES</div>
                      {entry.crossRefs.map((cr, j) => (
                        <div key={j} style={{
                          fontSize: 11, color: "#a855f7", opacity: 0.7, lineHeight: 1.7,
                          paddingLeft: 12, borderLeft: "2px solid #a855f722",
                        }}>
                          {cr}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            ))}
            {visibleEntries < 6 && (
              <div style={{ textAlign: "center", padding: 16, color: "var(--dim)", fontSize: 11 }}>
                <span style={{ animation: "pulse 1.5s infinite" }}>● </span>
                loading earlier agent runs...
              </div>
            )}
          </div>
        )}

        {/* ARCHITECTURE — HOW IT THINKS */}
        {activeTab === "architecture" && (
          <div>
            <div style={{ fontSize: 11, color: "var(--dim)", marginBottom: 20 }}>
              three memory layers — bootstrap context, semantic search, and persistent wiki — work together so every agent benefits from every other agent's discoveries
            </div>

            {/* Layer 1: Bootstrap */}
            <div style={{
              background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10,
              padding: "20px", marginBottom: 16,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                <div style={{ width: 24, height: 24, borderRadius: 6, background: "#4ade8020", border: "1px solid #4ade8040", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#4ade80" }}>1</div>
                <span style={{ fontSize: 15, fontWeight: 600 }}>bootstrap context</span>
                <span style={{ fontSize: 10, color: "var(--dim)", marginLeft: "auto" }}>loaded on every agent boot</span>
              </div>
              <div style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.8, marginBottom: 12 }}>
                Every agent starts by reading two files: SOUL.md (identity — who am I, what do I do, what are my constraints) and AGENTS.md (rules — posting limits, wiki maintenance protocol, mandatory reads). Total: under 5KB. This gives every agent a consistent identity and operating framework without consuming excessive context.
              </div>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
                {[
                  { name: "SOUL.md", size: "2.6KB", desc: "identity + philosophy" },
                  { name: "AGENTS.md", size: "1.5KB", desc: "operating rules" },
                ].map(f => (
                  <div key={f.name} style={{
                    padding: "8px 12px", background: "var(--card2)", borderRadius: 6,
                    border: "1px solid #4ade8022", fontSize: 11,
                  }}>
                    <span style={{ color: "#4ade80" }}>{f.name}</span>
                    <span style={{ color: "var(--dim)", marginLeft: 6 }}>{f.size}</span>
                    <div style={{ color: "var(--dim)", fontSize: 10, marginTop: 2 }}>{f.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* Layer 2: Semantic Memory */}
            <div style={{
              background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10,
              padding: "20px", marginBottom: 16,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                <div style={{ width: 24, height: 24, borderRadius: 6, background: "#38bdf820", border: "1px solid #38bdf840", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#38bdf8" }}>2</div>
                <span style={{ fontSize: 15, fontWeight: 600 }}>semantic memory</span>
                <span style={{ fontSize: 10, color: "var(--dim)", marginLeft: "auto" }}>26MB · 98 chunks indexed</span>
              </div>
              <div style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.8, marginBottom: 12 }}>
                All wiki files are chunked and embedded into a vector index. When an agent needs context, it searches semantically — "what do we know about memory pruning?" returns relevant chunks from ACCOUNTS.md, OPPORTUNITIES.md, and HOT-INSIGHTS.md simultaneously. This is how the reply-copilot knows that a conversation about tombstone patterns connects to opportunity #2 without being explicitly told.
              </div>
              <div style={{
                padding: "14px", background: "#38bdf808", border: "1px solid #38bdf822",
                borderRadius: 8, fontSize: 12, fontFamily: "inherit",
              }}>
                <div style={{ color: "#38bdf8", fontSize: 10, marginBottom: 8, letterSpacing: 1 }}>EXAMPLE: SEMANTIC SEARCH IN ACTION</div>
                <div style={{ color: "var(--muted)", marginBottom: 4 }}>
                  <span style={{ color: "var(--dim)" }}>agent query →</span> "what pain points relate to memory scoring?"
                </div>
                <div style={{ color: "var(--muted)", marginBottom: 2 }}>
                  <span style={{ color: "var(--dim)" }}>returns →</span> chunks from 3 files:
                </div>
                <div style={{ paddingLeft: 16, color: "var(--muted)", fontSize: 11, lineHeight: 2 }}>
                  <div><span style={{ color: "#4ade80" }}>ACCOUNTS.md</span> → "Account A: built tombstone pattern, 12%→1.3% hallucination drop"</div>
                  <div><span style={{ color: "#f59e0b" }}>OPPORTUNITIES.md</span> → "OPP-2: Memory scoring, 22/25 score, 4 accounts building solutions"</div>
                  <div><span style={{ color: "#a855f7" }}>HOT-INSIGHTS.md</span> → "memory architecture = deep engagement from 30-65 day operators"</div>
                </div>
                <div style={{ color: "var(--dim)", fontSize: 10, marginTop: 8 }}>
                  the agent never explicitly reads all 15 files — it finds what it needs through meaning, not filenames
                </div>
              </div>
            </div>

            {/* Layer 3: Persistent Wiki */}
            <div style={{
              background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10,
              padding: "20px", marginBottom: 16,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                <div style={{ width: 24, height: 24, borderRadius: 6, background: "#f59e0b20", border: "1px solid #f59e0b40", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#f59e0b" }}>3</div>
                <span style={{ fontSize: 15, fontWeight: 600 }}>persistent wiki</span>
                <span style={{ fontSize: 10, color: "var(--dim)", marginLeft: "auto" }}>15 files · 63KB total · self-maintaining</span>
              </div>
              <div style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.8, marginBottom: 12 }}>
                The wiki is the system's long-term memory. Every agent reads from and writes to shared markdown files. ACCOUNTS.md grew 150% in 3 days without any human edits. The engagement-tracker updates the CRM. The opportunity-spotter scores market signals. The strategy-adapter lints everything weekly — finding contradictions, stale data, and gaps.
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))", gap: 6 }}>
                {[
                  { name: "ACCOUNTS", size: 8.3, color: "#4ade80", desc: "CRM — who, what, when" },
                  { name: "OPPORTUNITIES", size: 13.9, color: "#f59e0b", desc: "market signals scored" },
                  { name: "GROUND-TRUTH", size: 18.0, color: "#38bdf8", desc: "proven strategies" },
                  { name: "MEMORY", size: 3.1, color: "#a855f7", desc: "system stats" },
                  { name: "CONTENT", size: 4.7, color: "#06b6d4", desc: "what works" },
                  { name: "INSIGHTS", size: 2.0, color: "#ec4899", desc: "cross-job learnings" },
                  { name: "GROWTH", size: 5.0, color: "#22c55e", desc: "playbook" },
                  { name: "VIRAL", size: 6.2, color: "#ef4444", desc: "hook patterns" },
                ].map(f => (
                  <div key={f.name} style={{
                    padding: "8px 10px", background: "var(--card2)", borderRadius: 6,
                    borderLeft: `3px solid ${f.color}`, fontSize: 10,
                  }}>
                    <div style={{ color: "var(--text)", fontSize: 11, fontWeight: 500 }}>{f.name}</div>
                    <div style={{ color: "var(--dim)" }}>{f.size}KB</div>
                    <div style={{ color: "var(--dim)", marginTop: 2 }}>{f.desc}</div>
                  </div>
                ))}
              </div>
            </div>

            {/* The Loop */}
            <div style={{
              background: "var(--card)", border: "1px solid var(--border)", borderRadius: 10,
              padding: "20px", marginBottom: 16,
            }}>
              <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 12 }}>
                <div style={{ width: 24, height: 24, borderRadius: 6, background: "#ef444420", border: "1px solid #ef444440", display: "flex", alignItems: "center", justifyContent: "center", fontSize: 12, color: "#ef4444" }}>↻</div>
                <span style={{ fontSize: 15, fontWeight: 600 }}>the self-improving loop</span>
                <span style={{ fontSize: 10, color: "var(--dim)", marginLeft: "auto" }}>closes automatically — no human feedback needed</span>
              </div>
              <div style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.8, marginBottom: 16 }}>
                This is what makes the system different from a chatbot or a cron script. The output of each agent becomes input for other agents. The engagement-tracker measures what content works. The strategy-adapter reads those measurements and rewrites the content strategy. The content agents read the updated strategy and produce different content. The cycle repeats weekly — each iteration informed by the last.
              </div>

              {/* Visual flow */}
              <div style={{ position: "relative" }}>
                {[
                  { step: "1", label: "agents act", desc: "post tweets, reply to mentions, search for opportunities", color: "#3b82f6" },
                  { step: "2", label: "agents observe", desc: "engagement-tracker measures impressions, replies, profile visits", color: "#4ade80" },
                  { step: "3", label: "agents write", desc: "results stored in wiki files — CRM updates, content scores, new signals", color: "#f59e0b" },
                  { step: "4", label: "strategy adapts", desc: "weekly: compile all data, find contradictions, rewrite tactics", color: "#a855f7" },
                  { step: "5", label: "agents read", desc: "next cycle starts with updated strategy — different targets, formats, timing", color: "#ef4444" },
                ].map((s, i) => (
                  <div key={i} style={{
                    display: "flex", alignItems: "flex-start", gap: 12,
                    marginBottom: i < 4 ? 0 : 0, position: "relative",
                    animation: `fadeUp 0.4s ease ${i * 0.1}s both`,
                  }}>
                    {/* Vertical connector line */}
                    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: 24 }}>
                      <div style={{
                        width: 24, height: 24, borderRadius: "50%",
                        background: `${s.color}20`, border: `2px solid ${s.color}`,
                        display: "flex", alignItems: "center", justifyContent: "center",
                        fontSize: 11, fontWeight: 600, color: s.color, flexShrink: 0,
                      }}>{s.step}</div>
                      {i < 4 && <div style={{ width: 2, height: 24, background: "var(--border)" }} />}
                    </div>
                    <div style={{ paddingBottom: i < 4 ? 12 : 0 }}>
                      <div style={{ fontSize: 13, fontWeight: 500, color: s.color }}>{s.label}</div>
                      <div style={{ fontSize: 11, color: "var(--dim)" }}>{s.desc}</div>
                    </div>
                  </div>
                ))}
                {/* Loop-back arrow */}
                <div style={{
                  marginTop: 12, padding: "8px 14px", background: "#ef444410",
                  border: "1px solid #ef444422", borderRadius: 6,
                  fontSize: 11, color: "#ef4444", textAlign: "center",
                }}>
                  ↻ step 5 feeds back into step 1 — the loop closes autonomously, no human commenting on issues, no manual feedback
                </div>
              </div>
            </div>

            {/* Key insight */}
            <div style={{
              background: "var(--card)", border: "1px solid #4ade8033", borderRadius: 10,
              padding: "16px 20px",
            }}>
              <div style={{ fontSize: 12, color: "var(--accent)", fontWeight: 500, marginBottom: 6 }}>why this matters</div>
              <div style={{ fontSize: 12, color: "var(--muted)", lineHeight: 1.8 }}>
                Most AI systems are stateless — each conversation starts from zero. RAG systems retrieve fragments without understanding relationships. APEX's wiki system is different: the LLM maintains its own memory as structured markdown files. It reads, writes, cross-references, and lints its own knowledge. The result is an agent that gets measurably better every week — not because the model improves, but because the context it operates in compounds.
              </div>
              <div style={{ fontSize: 11, color: "var(--dim)", marginTop: 10, fontStyle: "italic" }}>
                "You rarely ever write or edit the wiki manually; it's the domain of the LLM." — Andrej Karpathy
              </div>
            </div>
          </div>
        )}

        {/* KNOWLEDGE BASE */}
        {activeTab === "wiki" && (
          <div>
            <div style={{ fontSize: 11, color: "var(--dim)", marginBottom: 16 }}>
              15 markdown files, maintained by 17 agents — no human edits
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(240px, 1fr))", gap: 10 }}>
              {WIKI_FILES.map((file, i) => (
                <div key={file.id} style={{
                  background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8,
                  padding: "14px 16px", animation: `fadeUp 0.4s ease ${i * 0.05}s both`,
                  cursor: "default",
                }}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                    <span style={{ fontSize: 16, color: "var(--accent)" }}>{file.icon}</span>
                    <span style={{ fontSize: 10, color: "var(--dim)" }}>{file.updated}</span>
                  </div>
                  <div style={{ fontSize: 13, fontWeight: 500, marginBottom: 2 }}>{file.name}</div>
                  <div style={{ fontSize: 11, color: "var(--dim)" }}>{file.size}</div>
                  <div style={{
                    marginTop: 8, height: 3, background: "var(--border)", borderRadius: 2, overflow: "hidden",
                  }}>
                    <div style={{
                      height: "100%", borderRadius: 2,
                      background: "var(--accent)",
                      width: `${(parseFloat(file.size) / 18) * 100}%`,
                      opacity: 0.6,
                    }} />
                  </div>
                </div>
              ))}
            </div>

            <div style={{
              marginTop: 20, padding: 16, background: "var(--card)",
              border: "1px solid var(--border)", borderRadius: 8,
            }}>
              <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 8 }}>total knowledge growth</div>
              <MiniChart data={GROWTH_DATA} dataKey="wikiKB" color="#4ade80" height={80} />
              <div style={{ display: "flex", justifyContent: "space-between", fontSize: 10, color: "var(--dim)", marginTop: 4 }}>
                <span>day 1 — 12KB</span>
                <span>day 9 — 63KB (+425%)</span>
              </div>
            </div>
          </div>
        )}

        {/* CRM / RELATIONSHIPS */}
        {activeTab === "crm" && (
          <div>
            <div style={{ fontSize: 11, color: "var(--dim)", marginBottom: 16 }}>
              self-building CRM — agents detect, classify, and track relationships autonomously
            </div>

            {CRM_ANONYMOUS.map((acct, i) => (
              <div key={acct.id} style={{
                background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8,
                padding: "14px 16px", marginBottom: 8,
                animation: `fadeUp 0.4s ease ${i * 0.06}s both`,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{
                      width: 32, height: 32, borderRadius: "50%", background: "var(--card2)",
                      border: `2px solid ${acct.status === "RELATIONSHIP" ? "#4ade80" : acct.status === "POTENTIAL CUSTOMER" ? "#f59e0b" : "#3b82f6"}`,
                      display: "flex", alignItems: "center", justifyContent: "center",
                      fontSize: 13, fontWeight: 600, color: "var(--muted)",
                    }}>
                      {acct.id}
                    </div>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 500 }}>Account {acct.id}</div>
                      <div style={{ fontSize: 10, color: "var(--dim)" }}>{acct.interactions} interactions · {acct.topics} topics</div>
                    </div>
                  </div>
                  <span style={{
                    fontSize: 10, padding: "3px 8px", borderRadius: 4,
                    background: acct.status === "RELATIONSHIP" ? "#4ade800a" : acct.status === "POTENTIAL CUSTOMER" ? "#f59e0b0a" : "#3b82f60a",
                    color: acct.status === "RELATIONSHIP" ? "#4ade80" : acct.status === "POTENTIAL CUSTOMER" ? "#f59e0b" : "#3b82f6",
                    border: `1px solid ${acct.status === "RELATIONSHIP" ? "#4ade8033" : acct.status === "POTENTIAL CUSTOMER" ? "#f59e0b33" : "#3b82f633"}`,
                  }}>{acct.status.toLowerCase()}</span>
                </div>

                <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 8 }}>{acct.signal}</div>

                <div style={{ display: "flex", gap: 6 }}>
                  {acct.opportunities.map(opp => (
                    <span key={opp} style={{
                      fontSize: 9, padding: "2px 6px", borderRadius: 3,
                      background: OPPORTUNITIES_ANONYMOUS[opp - 1]?.color + "15",
                      color: OPPORTUNITIES_ANONYMOUS[opp - 1]?.color,
                      border: `1px solid ${OPPORTUNITIES_ANONYMOUS[opp - 1]?.color}33`,
                    }}>OPP-{opp}</span>
                  ))}
                </div>
              </div>
            ))}

            <div style={{
              marginTop: 12, padding: 12, background: "var(--card)",
              border: "1px solid var(--border)", borderRadius: 8,
              fontSize: 11, color: "var(--dim)", textAlign: "center",
            }}>
              20+ accounts tracked · names anonymized · all data collected autonomously from public conversations
            </div>
          </div>
        )}

        {/* OPPORTUNITIES */}
        {activeTab === "opportunities" && (
          <div>
            <div style={{ fontSize: 11, color: "var(--dim)", marginBottom: 16 }}>
              market opportunities detected from conversations — scored weekly by opportunity-spotter agent
            </div>

            {OPPORTUNITIES_ANONYMOUS.map((opp, i) => (
              <div key={opp.id} style={{
                background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8,
                padding: "16px 18px", marginBottom: 10,
                animation: `fadeUp 0.4s ease ${i * 0.08}s both`,
              }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
                    <div style={{
                      width: 8, height: 8, borderRadius: "50%", background: opp.color,
                    }} />
                    <span style={{ fontSize: 14, fontWeight: 500 }}>{opp.name}</span>
                  </div>
                  <span style={{
                    fontSize: 10, padding: "3px 8px", borderRadius: 4,
                    color: opp.status === "active" ? "#4ade80" : opp.status === "time-limited" ? "#f59e0b" : "var(--dim)",
                    background: opp.status === "active" ? "#4ade800a" : opp.status === "time-limited" ? "#f59e0b0a" : "var(--card2)",
                    border: `1px solid ${opp.status === "active" ? "#4ade8033" : opp.status === "time-limited" ? "#f59e0b33" : "var(--border)"}`,
                  }}>{opp.status}</span>
                </div>

                <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
                  <ScoreBar score={opp.score} max={opp.max} color={opp.color} />
                  <span style={{ fontSize: 13, fontWeight: 600, color: opp.color, minWidth: 50 }}>{opp.score}/{opp.max}</span>
                </div>

                <div style={{ fontSize: 11, color: "var(--dim)" }}>
                  {opp.accounts > 0 ? `${opp.accounts} accounts expressing this pain` : "ecosystem-wide signal — no named accounts yet"}
                </div>
              </div>
            ))}
          </div>
        )}

        {/* GROWTH */}
        {activeTab === "growth" && (
          <div>
            <div style={{ fontSize: 11, color: "var(--dim)", marginBottom: 16 }}>
              9 days of autonomous operation — all metrics tracked automatically
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12, marginBottom: 20 }}>
              {[
                { label: "followers", value: "16", sub: "+4 today", color: "#4ade80", key: "followers" },
                { label: "knowledge base", value: "63KB", sub: "+425% from day 1", color: "#38bdf8", key: "wikiKB" },
                { label: "interactions", value: "85+", sub: "across 20+ accounts", color: "#f59e0b", key: "interactions" },
              ].map(m => (
                <div key={m.label} style={{
                  background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8,
                  padding: "16px",
                }}>
                  <div style={{ fontSize: 10, color: "var(--dim)", marginBottom: 4 }}>{m.label}</div>
                  <div style={{ fontSize: 24, fontWeight: 600, color: m.color }}>{m.value}</div>
                  <div style={{ fontSize: 10, color: "var(--muted)", marginBottom: 8 }}>{m.sub}</div>
                  <MiniChart data={GROWTH_DATA} dataKey={m.key} color={m.color} height={40} />
                </div>
              ))}
            </div>

            <div style={{
              background: "var(--card)", border: "1px solid var(--border)", borderRadius: 8,
              padding: "16px 18px",
            }}>
              <div style={{ fontSize: 12, color: "var(--muted)", marginBottom: 12 }}>daily system rhythm</div>
              {[
                { time: "01:00", agent: "research-scan", desc: "scan AI ecosystem for developments" },
                { time: "02:30", agent: "reply-copilot", desc: "generate 15 reply drafts" },
                { time: "03:00", agent: "engage-mentions", desc: "respond to inbound mentions" },
                { time: "05:00", agent: "daily-post", desc: "compose and post original tweet" },
                { time: "08:00", agent: "opportunity-spotter", desc: "weekly market intelligence scan" },
                { time: "09:00", agent: "reply-to-replies", desc: "respond to conversation threads" },
                { time: "11:00", agent: "engage-afternoon", desc: "find and post quote tweet" },
                { time: "14:00", agent: "reply-copilot", desc: "generate 15 evening drafts" },
                { time: "16:00", agent: "engagement-tracker", desc: "update metrics and CRM" },
                { time: "18:00", agent: "strategy-adapter", desc: "weekly: compile, lint, adapt strategy" },
                { time: "19:00", agent: "daily-post-evening", desc: "compose peak-window tweet" },
              ].map((slot, i) => (
                <div key={i} style={{
                  display: "flex", alignItems: "center", gap: 12,
                  padding: "6px 0", borderBottom: i < 10 ? "1px solid var(--border)" : "none",
                }}>
                  <span style={{ fontSize: 11, color: "var(--dim)", width: 50, fontVariantNumeric: "tabular-nums" }}>{slot.time}</span>
                  <span style={{ width: 6, height: 6, borderRadius: "50%", background: "var(--accent)", opacity: 0.5 }} />
                  <span style={{ fontSize: 12, color: "var(--accent2)", width: 140 }}>{slot.agent}</span>
                  <span style={{ fontSize: 12, color: "var(--muted)" }}>{slot.desc}</span>
                </div>
              ))}
              <div style={{ fontSize: 10, color: "var(--dim)", marginTop: 10, textAlign: "center" }}>
                all times PKT · 17 agents · fully autonomous · strategy self-adjusts weekly
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Footer */}
      <div style={{
        padding: "20px 24px", borderTop: "1px solid var(--border)",
        display: "flex", justifyContent: "space-between", alignItems: "center",
        fontSize: 11, color: "var(--dim)", marginTop: 40,
      }}>
        <span>APEX — implementing karpathy's LLM knowledge base in production</span>
        <a href="https://x.com/IntoApex" style={{ color: "var(--accent)", textDecoration: "none" }}>@IntoApex</a>
      </div>
    </div>
  );
}
