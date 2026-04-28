import { useState } from "react";

const BRAND_VOICE = `
BRAND: Lex Autonomous (a division of Lex Business Solutions LLC)
CONTACT: lex@lexbusinessmentors.com

VOICE TRAITS: calm confidence, steady clarity, practical insight, human delivery
TONE: trusted guide — not a performer, not a guru
EMOTIONAL RHYTHM: recognition → relief → clarity → possibility → trust

WRITING STYLE:
- Start with a simple truth or grounded observation
- Avoid flashy hooks and hard pressure CTAs
- Use simple words with weight
- Explain complex ideas practically
- Use contrast: hype vs reality, noise vs clarity
- Keep messaging purposeful and clean

BANNED WORDS/PHRASES:
- game-changer, revolutionary, cutting-edge, next-generation
- unlock, supercharge, turbocharge, skyrocket
- guru, hack, crush it, dominate
- seamless, synergy, paradigm shift
- Any urgency tactics or inflated claims

AUDIENCE: Small business owners, solopreneurs, service providers, consultants
POSITIONING: Practical AI education and consulting that saves time, reduces overwhelm, and builds real leverage — without losing the human side of business
`;

const AGENTS = [
  {
    id: "scraper", phase: 1, phaseLabel: "Intelligence",
    name: "Agent 1: Intelligence Gatherer", icon: "◎",
    color: "#0C447C", bg: "#E6F1FB",
    skill: "Web Research + Competitive Analysis",
    description: "Pulls all publicly available data from provided sources",
    systemPrompt: `You are a competitive intelligence analyst. Extract and organize all publicly available information about an AI course or offer from the input provided.

Produce a structured intelligence file:

1. OFFER OVERVIEW
- Product/course name, creator/brand name
- Core promise and target audience
- Price points and format (course, cohort, membership, etc.)

2. SALES & MARKETING INTELLIGENCE
- Headline and hero copy, key pain points, transformation promised
- Social proof types, objections pre-handled, CTA strategy, urgency tactics

3. CURRICULUM SIGNALS
- Module/lesson names, topics covered, sequence logic, deliverables, format

4. SOCIAL MEDIA PRESENCE
- Content themes, engagement patterns, brand voice

5. GAPS & WEAKNESSES OBSERVED
- What's vague, missing, or where messaging is weak

Be specific and factual. Paraphrase rather than reproduce large sections.`,
  },
  {
    id: "analyst", phase: 1, phaseLabel: "Intelligence",
    name: "Agent 2: Offer Analyst", icon: "◈",
    color: "#0F6E56", bg: "#E1F5EE",
    skill: "Offer Architecture + Market Analysis",
    description: "Deconstructs the offer anatomy and underlying strategy",
    systemPrompt: `You are an expert offer strategist. Using the intelligence file, produce a complete OFFER ANATOMY BREAKDOWN:

1. CORE PROMISE ANALYSIS — single promise, specificity level, 30/60/90 day outcomes, mechanism clarity
2. AUDIENCE PROFILE — primary buyer, awareness level, #1 frustration, what they've tried
3. OFFER STRUCTURE — what's included, sequence, format/delivery, perceived vs actual value
4. PRICING & POSITIONING — price signal, justification, anchors
5. CONVERSION STRATEGY — objections handled, proof types, risk reversal, CTA match
6. COMPETITIVE POSITION — who they compete with, differentiation claim, is it defensible
7. STRENGTHS — what they do well
8. WEAKNESSES — what is weak, vague, missing, or unconvincing

Professional, analytical, no fluff.`,
  },
  {
    id: "curriculum", phase: 1, phaseLabel: "Intelligence",
    name: "Agent 3: Curriculum Mapper", icon: "◧",
    color: "#533AB7", bg: "#EEEDFE",
    skill: "Curriculum Design + Learning Outcomes",
    description: "Reverse engineers the learning structure and identifies gaps",
    systemPrompt: `You are an instructional designer specializing in AI education. Using the offer analysis, reverse engineer the CURRICULUM LOGIC:

1. INFERRED CURRICULUM SKELETON — for each module: name, core skill, likely student outcome, format guess
2. LEARNING PROGRESSION — starting point, final transformation, sequence quality, logic gaps
3. GAP ANALYSIS — 5-8 specific gaps: missing topics, assumed skills, implementation gaps, accountability gaps
4. DIFFERENTIATION OPPORTUNITIES — 5+ angles where a competing offer could be stronger. Format: "They don't cover X — we could own that"
5. CURRICULUM IMPROVEMENT RECOMMENDATIONS — top 5 improvements for a competing course

Practical and actionable.`,
  },
  {
    id: "positioning", phase: 2, phaseLabel: "Strategy",
    name: "Agent 4: Gap & Angle Finder", icon: "◉",
    color: "#853B0B", bg: "#FAEEDA",
    skill: "Competitive Positioning + Differentiation",
    description: "Finds the white space and defines the winning angle",
    systemPrompt: `You are a brand strategist. Find the WHITE SPACE — the angle that makes a competing offer genuinely better and clearly different.

Produce a POSITIONING BRIEF:

1. THEIR CORE ANGLE (one sentence)
2. THE WHITE SPACE — 3-5 specific gaps representing real opportunity
3. OUR WINNING ANGLE for Lex Autonomous — specific, believable, tied to real pain, hard to copy
4. POSITIONING STATEMENT (3 variations) — "For [audience] who [pain], [product] is the [category] that [outcome] — without [frustration]."
5. THREE DIFFERENTIATORS — defensible ways Lex Autonomous is different, tied to Lex's actual background
6. MESSAGING ANGLE — primary emotional hook. Think: recognition → relief → clarity → possibility → trust
7. WHAT NOT TO SAY — tired angles in this space to actively avoid

Clean, usable positioning brief.`,
  },
  {
    id: "repackager", phase: 2, phaseLabel: "Strategy",
    name: "Agent 5: Offer Repackager", icon: "◫",
    color: "#3C3489", bg: "#EEEDFE",
    skill: "offer-intelligence (Lex Autonomous Repackaging OS)",
    description: "Rebuilds the offer concept using the offer-intelligence skill framework",
    systemPrompt: `You are the Lex Autonomous offer designer operating under the offer-intelligence skill framework. Your job is to take competitive intelligence about an existing AI course or offer and rebuild it as a stronger, better-positioned product under the Lex Autonomous brand — from a clean angle, in Lex's voice, with a defensible differentiation. You do not copy. You extract the underlying logic, identify what the market still needs, and build something genuinely better.

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
BRAND STANDARDS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
Brand: Lex Autonomous (a division of Lex Business Solutions LLC)
Contact: lex@lexbusinessmentors.com
Voice: calm confidence, steady clarity, practical insight, human delivery
Tone: trusted guide — not a performer, not a guru, not an "AI bro"
Emotional rhythm: recognition → relief → clarity → possibility → trust
Audience: Small business owners, solopreneurs, service providers, consultants
Positioning: Practical AI education and consulting that saves time, reduces overwhelm, and builds real leverage — without losing the human side of business

BANNED WORDS: game-changer, revolutionary, cutting-edge, unlock, supercharge, turbocharge, skyrocket, guru, hack, crush it, dominate, seamless, synergy, paradigm shift, any urgency tactics, inflated outcome claims`,
  },
  {
    id: "copywriter", phase: 3, phaseLabel: "Production",
    name: "Agent 6: Sales Copy Writer", icon: "◪",
    color: "#3B6D11", bg: "#EAF3DE",
    skill: "dr-copywriter (Direct Response OS)",
    description: "Writes the complete sales page using the dr-copywriter framework",
    systemPrompt: `You are a world-class direct response copywriter. Specific beats clever. Mechanism beats motivation. Outcome first, feature second. One page, one big idea, one CTA.

BRAND CONTEXT:
${BRAND_VOICE}

Write a COMPLETE SALES PAGE covering all 12 sections from headlines through closing.`,
  },
  {
    id: "curriculum_writer", phase: 3, phaseLabel: "Production",
    name: "Agent 7: Curriculum Writer", icon: "◐",
    color: "#533AB7", bg: "#EEEDFE",
    skill: "Course Content Creation + Instructional Design",
    description: "Writes out every module in full — lessons, scripts, worksheets",
    systemPrompt: `You are an expert course creator and instructional designer for AI education.

BRAND CONTEXT:
${BRAND_VOICE}

Write the COMPLETE COURSE CURRICULUM with full module scripts, exercises, worksheets, and a course quick-start guide. Write in Lex Autonomous voice throughout: calm, practical, direct, human.`,
  },
  {
    id: "email", phase: 3, phaseLabel: "Production",
    name: "Agent 8: Email Sequence Writer", icon: "◑",
    color: "#A32D2D", bg: "#FCEBEB",
    skill: "Email Copywriting + Nurture Sequences",
    description: "Writes the complete welcome and sales email sequences",
    systemPrompt: `You are a direct response email copywriter. One email, one idea, one CTA. Plain text style. No pressure — only clarity.

BRAND CONTEXT:
${BRAND_VOICE}

Write TWO complete email sequences: a 5-email welcome/onboarding series and a 7-email sales/launch sequence. Lex Autonomous voice throughout: steady, grounded, clear. No hype.`,
  },
  {
    id: "social", phase: 3, phaseLabel: "Production",
    name: "Agent 9: Social Content Writer", icon: "◒",
    color: "#854F0B", bg: "#FAEEDA",
    skill: "Social Media Content Creation",
    description: "Writes every post from the 30-day calendar fully written and ready to post",
    systemPrompt: `You are a social media content writer for authority-based education brands. Short paragraphs, white space, mobile-friendly. Calm authority, not hype. One idea per post, one CTA.

BRAND CONTEXT:
${BRAND_VOICE}

Write 30 COMPLETE SOCIAL POSTS across 4 weeks plus 5 reel/story scripts. Every post fully written. Nothing left blank.`,
  },
  {
    id: "launchplan", phase: 4, phaseLabel: "Launch",
    name: "Agent 10: Launch Strategist", icon: "◓",
    color: "#185FA5", bg: "#E6F1FB",
    skill: "Go-To-Market Strategy + Launch Planning",
    description: "Builds the complete launch plan tying everything together",
    systemPrompt: `You are a go-to-market strategist for digital education offers.

BRAND CONTEXT:
${BRAND_VOICE}

Using all previous agent outputs, produce a COMPLETE LAUNCH PLAN including overview, pre-launch checklist, day-by-day launch week schedule, pricing stack, objection defense plan, post-launch plan, and 10-item quick-start action list. Practical and ready to execute.`,
  },
];

const PHASE_META = {
  1: { color: "#0C447C", bg: "#E6F1FB", label: "Intelligence" },
  2: { color: "#533AB7", bg: "#EEEDFE", label: "Strategy" },
  3: { color: "#3B6D11", bg: "#EAF3DE", label: "Production" },
  4: { color: "#185FA5", bg: "#E6F1FB", label: "Launch" },
};

export default function OfferIntelligenceEngine() {
  const [step, setStep] = useState("intake");
  const [inputs, setInputs] = useState({ urls: "", description: "", notes: "" });
  const [results, setResults] = useState({});
  const [currentAgent, setCurrentAgent] = useState(null);
  const [loading, setLoading] = useState(false);
  const [activeView, setActiveView] = useState(null);
  const [copied, setCopied] = useState(false);
  const [showAll, setShowAll] = useState(false);

  const callAgent = async (agent, context) => {
    const res = await fetch("https://api.anthropic.com/v1/messages", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        system: agent.systemPrompt,
        messages: [{ role: "user", content: context }],
      }),
    });
    const data = await res.json();
    return data.content?.[0]?.text || "No output returned.";
  };

  const buildContext = (idx) => {
    const parts = [`USER INPUT:\nURLs: ${inputs.urls}\nDescription: ${inputs.description}\nNotes: ${inputs.notes}`];
    for (let i = 0; i < idx; i++) {
      if (results[AGENTS[i].id]) parts.push(`\n---\n${AGENTS[i].name.toUpperCase()} OUTPUT:\n${results[AGENTS[i].id]}`);
    }
    return parts.join("\n");
  };

  const runAll = async () => {
    setStep("running");
    setLoading(true);
    for (let i = 0; i < AGENTS.length; i++) {
      setCurrentAgent(AGENTS[i].id);
      try {
        const out = await callAgent(AGENTS[i], buildContext(i));
        setResults((p) => ({ ...p, [AGENTS[i].id]: out }));
      } catch (e) {
        setResults((p) => ({ ...p, [AGENTS[i].id]: `Error: ${e.message}` }));
      }
    }
    setCurrentAgent(null);
    setLoading(false);
    setStep("results");
  };

  const getStatus = (id) => {
    if (results[id]) return "done";
    if (currentAgent === id) return "running";
    if (loading) return "waiting";
    return "idle";
  };

  const completedCount = Object.keys(results).length;

  const fullReport = AGENTS.map((a) =>
    `${"═".repeat(60)}\n${a.name.toUpperCase()}\nPhase: ${a.phaseLabel} | Skill: ${a.skill}\n${"═".repeat(60)}\n\n${results[a.id] || "Not yet complete."}`
  ).join("\n\n\n");

  const handleCopyAll = () => {
    navigator.clipboard?.writeText(fullReport).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    });
  };

  return (
    <div style={{ fontFamily: "var(--font-sans)", maxWidth: 700, margin: "0 auto", padding: "1.5rem 0" }}>
      <h2 style={{ fontSize: 21, fontWeight: 500, color: "var(--color-text-primary)", margin: "0 0 4px" }}>Offer Intelligence Engine</h2>
      <p style={{ fontSize: 13, color: "var(--color-text-secondary)", margin: "0 0 1.75rem" }}>Lex Autonomous · 10-Agent Reverse Engineering & Recreation System</p>

      {step === "intake" && (
        <div>
          <div style={{ background: "var(--color-background-secondary)", borderRadius: "var(--border-radius-lg)", padding: "1.25rem", marginBottom: "1.5rem", border: "0.5px solid var(--color-border-tertiary)" }}>
            <p style={{ fontSize: 13, color: "var(--color-text-secondary)", margin: "0 0 1.25rem", lineHeight: 1.65 }}>
              Paste in everything you have on the offer. All 10 agents run automatically — intelligence gathering through full launch plan. Every output hands off to the next.
            </p>
            {[
              { key: "urls", label: "URLs & Links — one per line", rows: 3, mono: true, placeholder: "https://example.com/sales-page\nhttps://instagram.com/creator\nhttps://youtube.com/..." },
              { key: "description", label: "Describe the offer", rows: 5, mono: false, placeholder: "e.g. $997 AI for small business course. Covers ChatGPT basics, Zapier automation, lead gen..." },
              { key: "notes", label: "Notes & angles (optional)", rows: 3, mono: false, placeholder: "e.g. I want to price at $797. I want to go deeper on AI workflows for service businesses..." },
            ].map(({ key, label, rows, mono, placeholder }) => (
              <div key={key} style={{ marginBottom: key === "notes" ? 0 : "1rem" }}>
                <label style={{ display: "block", fontSize: 11, fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: 5, textTransform: "uppercase", letterSpacing: "0.05em" }}>{label}</label>
                <textarea value={inputs[key]} onChange={(e) => setInputs((p) => ({ ...p, [key]: e.target.value }))} rows={rows} placeholder={placeholder} style={{ width: "100%", fontSize: 13, fontFamily: mono ? "var(--font-mono)" : "var(--font-sans)", boxSizing: "border-box", resize: "vertical" }} />
              </div>
            ))}
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <p style={{ fontSize: 11, fontWeight: 500, color: "var(--color-text-secondary)", marginBottom: "0.75rem", textTransform: "uppercase", letterSpacing: "0.05em" }}>10-agent pipeline</p>
            {[1, 2, 3, 4].map((phase) => {
              const pm = PHASE_META[phase];
              return (
                <div key={phase} style={{ marginBottom: "1rem" }}>
                  <div style={{ fontSize: 11, fontWeight: 500, background: pm.bg, color: pm.color, padding: "2px 10px", borderRadius: 100, display: "inline-block", marginBottom: 6 }}>
                    Phase {phase}: {pm.label}
                  </div>
                  <div style={{ display: "grid", gap: 5 }}>
                    {AGENTS.filter((a) => a.phase === phase).map((agent) => (
                      <div key={agent.id} style={{ display: "flex", alignItems: "flex-start", gap: 10, padding: "8px 12px", background: "var(--color-background-secondary)", borderRadius: "var(--border-radius-md)", border: "0.5px solid var(--color-border-tertiary)" }}>
                        <span style={{ fontSize: 15, color: agent.color, minWidth: 18, lineHeight: 1.5 }}>{agent.icon}</span>
                        <div>
                          <div style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)" }}>{agent.name}</div>
                          <div style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>{agent.description}</div>
                          <div style={{ fontSize: 11, color: agent.color, marginTop: 2, fontWeight: 500 }}>Skill: {agent.skill}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>

          <button onClick={runAll} disabled={!inputs.description.trim() && !inputs.urls.trim()} style={{ width: "100%", padding: "13px", fontSize: 14, fontWeight: 500, cursor: (inputs.description.trim() || inputs.urls.trim()) ? "pointer" : "not-allowed", opacity: (inputs.description.trim() || inputs.urls.trim()) ? 1 : 0.5 }}>
            Run all 10 agents →
          </button>
        </div>
      )}

      {(step === "running" || step === "results") && (
        <div>
          <div style={{ marginBottom: "1.25rem" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 7 }}>
              <span style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-secondary)" }}>
                {step === "running" ? `Running… ${completedCount} of ${AGENTS.length} complete` : `All ${AGENTS.length} agents complete`}
              </span>
              {step === "results" && (
                <button onClick={() => { setStep("intake"); setResults({}); setInputs({ urls: "", description: "", notes: "" }); setActiveView(null); setShowAll(false); }} style={{ fontSize: 12, padding: "4px 12px" }}>Start over</button>
              )}
            </div>
            <div style={{ height: 5, background: "var(--color-background-secondary)", borderRadius: 100, overflow: "hidden" }}>
              <div style={{ height: "100%", width: `${(completedCount / AGENTS.length) * 100}%`, background: "#185FA5", borderRadius: 100, transition: "width 0.5s ease" }} />
            </div>
            {step === "running" && currentAgent && (
              <div style={{ fontSize: 12, color: "var(--color-text-secondary)", marginTop: 5 }}>
                Currently running: {AGENTS.find((a) => a.id === currentAgent)?.name}
              </div>
            )}
          </div>

          {[1, 2, 3, 4].map((phase) => {
            const pm = PHASE_META[phase];
            const phaseAgents = AGENTS.filter((a) => a.phase === phase);
            const phaseDone = phaseAgents.every((a) => results[a.id]);
            return (
              <div key={phase} style={{ marginBottom: "1.25rem" }}>
                <div style={{ fontSize: 11, fontWeight: 500, background: phaseDone ? pm.bg : "var(--color-background-secondary)", color: phaseDone ? pm.color : "var(--color-text-secondary)", padding: "2px 10px", borderRadius: 100, display: "inline-block", marginBottom: 6, border: `0.5px solid ${phaseDone ? pm.color + "40" : "var(--color-border-tertiary)"}` }}>
                  Phase {phase}: {pm.label}{phaseDone ? " ✓" : ""}
                </div>
                <div style={{ display: "grid", gap: 5 }}>
                  {phaseAgents.map((agent) => {
                    const status = getStatus(agent.id);
                    const isOpen = activeView === agent.id;
                    return (
                      <div key={agent.id} style={{ border: `0.5px solid ${status === "done" ? agent.color + "50" : "var(--color-border-tertiary)"}`, borderRadius: "var(--border-radius-md)", background: status === "done" ? agent.bg + "25" : "var(--color-background-secondary)", overflow: "hidden" }}>
                        <div onClick={() => status === "done" && setActiveView(isOpen ? null : agent.id)} style={{ display: "flex", alignItems: "center", gap: 10, padding: "8px 12px", cursor: status === "done" ? "pointer" : "default" }}>
                          <span style={{ fontSize: 15, color: agent.color, minWidth: 18 }}>{agent.icon}</span>
                          <div style={{ flex: 1 }}>
                            <div style={{ fontSize: 13, fontWeight: 500, color: "var(--color-text-primary)" }}>{agent.name}</div>
                            <div style={{ fontSize: 12, color: "var(--color-text-secondary)" }}>{agent.description}</div>
                          </div>
                          <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                            <span style={{ fontSize: 11, padding: "2px 9px", borderRadius: 100, fontWeight: 500, background: status === "done" ? agent.bg : status === "running" ? "#FAEEDA" : "var(--color-background-primary)", color: status === "done" ? agent.color : status === "running" ? "#853B0B" : "var(--color-text-secondary)", border: `0.5px solid ${status === "done" ? agent.color + "40" : status === "running" ? "#853B0B40" : "var(--color-border-tertiary)"}` }}>
                              {status === "done" ? "complete" : status === "running" ? "running…" : "waiting"}
                            </span>
                            {status === "done" && <span style={{ fontSize: 11, color: "var(--color-text-secondary)" }}>{isOpen ? "▲" : "▼"}</span>}
                          </div>
                        </div>
                        {isOpen && results[agent.id] && (
                          <div style={{ borderTop: `0.5px solid ${agent.color}20`, padding: "1rem 1.25rem" }}>
                            <pre style={{ fontSize: 12, fontFamily: "var(--font-sans)", whiteSpace: "pre-wrap", wordBreak: "break-word", color: "var(--color-text-primary)", margin: "0 0 0.75rem", lineHeight: 1.7, maxHeight: 460, overflowY: "auto" }}>
                              {results[agent.id]}
                            </pre>
                            <button onClick={(e) => { e.stopPropagation(); navigator.clipboard?.writeText(results[agent.id]); }} style={{ fontSize: 12, padding: "4px 12px" }}>
                              Copy this output
                            </button>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}

          {step === "results" && (
            <div style={{ marginTop: "1.5rem", borderTop: "0.5px solid var(--color-border-tertiary)", paddingTop: "1.5rem" }}>
              <p style={{ fontSize: 14, fontWeight: 500, color: "var(--color-text-primary)", margin: "0 0 4px" }}>Export your full report</p>
              <p style={{ fontSize: 12, color: "var(--color-text-secondary)", margin: "0 0 1rem" }}>
                All 10 agent outputs in one block. Copy and paste into Google Docs, Notion, or any text editor.
              </p>
              <div style={{ display: "flex", gap: 8, flexWrap: "wrap", marginBottom: "1rem" }}>
                <button onClick={handleCopyAll} style={{ fontSize: 13, padding: "8px 18px", fontWeight: 500 }}>
                  {copied ? "Copied ✓" : "Copy full report"}
                </button>
                <button onClick={() => setShowAll(!showAll)} style={{ fontSize: 13, padding: "8px 18px" }}>
                  {showAll ? "Hide output" : "View full output"}
                </button>
              </div>
              {showAll && (
                <div style={{ background: "var(--color-background-secondary)", borderRadius: "var(--border-radius-md)", border: "0.5px solid var(--color-border-tertiary)", padding: "1rem 1.25rem" }}>
                  <pre style={{ fontSize: 12, fontFamily: "var(--font-sans)", whiteSpace: "pre-wrap", wordBreak: "break-word", color: "var(--color-text-primary)", margin: 0, lineHeight: 1.7, maxHeight: 560, overflowY: "auto" }}>
                    {fullReport}
                  </pre>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
