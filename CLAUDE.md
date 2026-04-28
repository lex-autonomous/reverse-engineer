# CLAUDE.md — Reverse Engineer Project

> This file lives at the root of the reverse-engineer project folder.
> Claude reads it automatically at the start of every session.

---

## What This Project Is

This is the **Offer Intelligence Engine** — a 10-agent AI system built for Lex Autonomous that reverse engineers any AI course or offer and rebuilds a superior version under the Lex Autonomous brand.

The core file is `OfferIntelligenceEngine.jsx` — a React artifact that calls the Anthropic API and runs all 10 agents in sequence, automatically handing off each output to the next agent.

**Built in:** Claude.ai artifact (React/JSX)
**API:** Anthropic /v1/messages endpoint
**Model:** claude-sonnet-4-20250514

---

## Project File Structure

```
reverse-engineer/
├── CLAUDE.md                      ← this file
├── OfferIntelligenceEngine.jsx    ← the main 10-agent artifact
└── README.md
```

---

## The 10-Agent Pipeline

Every agent runs automatically and hands off to the next. Do not change the order.

### Phase 1 — Intelligence (Agents 1–3)

**Agent 1: Intelligence Gatherer** (`id: scraper`)
- Input: URLs, social links, typed description of the offer
- Output: Raw intelligence file — offer overview, sales intelligence, curriculum signals, social presence, gaps
- Skill: Web Research + Competitive Analysis

**Agent 2: Offer Analyst** (`id: analyst`)
- Input: Agent 1 output
- Output: Full offer anatomy breakdown — promise, audience, structure, pricing, conversion strategy, strengths, weaknesses
- Skill: Offer Architecture + Market Analysis

**Agent 3: Curriculum Mapper** (`id: curriculum`)
- Input: Agent 2 output
- Output: Curriculum skeleton, learning progression, gap analysis, differentiation opportunities
- Skill: Curriculum Design + Learning Outcomes

### Phase 2 — Strategy (Agents 4–5)

**Agent 4: Gap & Angle Finder** (`id: positioning`)
- Input: Agents 1–3 outputs
- Output: Positioning brief — their angle, white space, our winning angle, positioning statements, differentiators
- Skill: Competitive Positioning + Differentiation

**Agent 5: Offer Repackager** (`id: repackager`)
- Input: Agents 1–4 outputs
- Output: Complete new offer concept — name, tagline, core promise, mechanism name, structure, curriculum, pricing, summary
- Skill: offer-intelligence (Lex Autonomous Repackaging OS)
- Note: This agent runs the full offer-intelligence SKILL.md framework

### Phase 3 — Production (Agents 6–9)

**Agent 6: Sales Copy Writer** (`id: copywriter`)
- Input: All previous outputs
- Output: Complete sales page — 12 sections from headlines through closing
- Skill: dr-copywriter (Direct Response OS)

**Agent 7: Curriculum Writer** (`id: curriculum_writer`)
- Input: All previous outputs
- Output: Every module written in full — scripts, exercises, worksheets, quick-start guide
- Skill: Course Content Creation + Instructional Design

**Agent 8: Email Sequence Writer** (`id: email`)
- Input: All previous outputs
- Output: 5-email welcome series + 7-email sales sequence, fully written
- Skill: Email Copywriting + Nurture Sequences

**Agent 9: Social Content Writer** (`id: social`)
- Input: All previous outputs
- Output: 30 fully written posts + 5 reel/story scripts
- Skill: Social Media Content Creation

### Phase 4 — Launch (Agent 10)

**Agent 10: Launch Strategist** (`id: launchplan`)
- Input: All previous outputs
- Output: Complete launch plan — checklist, day-by-day schedule, pricing stack, objection playbook, post-launch plan, 10-item action list
- Skill: Go-To-Market Strategy + Launch Planning

---

## Brand Standards (Applied by All Agents)

**Brand:** Lex Autonomous (a division of Lex Business Solutions LLC)
**Contact:** lex@lexbusinessmentors.com

**Voice:** calm confidence, steady clarity, practical insight, human delivery
**Tone:** trusted guide — not a performer, not a guru, not an "AI bro"
**Emotional rhythm:** recognition → relief → clarity → possibility → trust

**Banned words — never use in any output:**
game-changer, revolutionary, cutting-edge, next-generation, unlock, supercharge,
turbocharge, skyrocket, guru, hack, crush it, dominate, seamless, synergy,
paradigm shift, any urgency tactics, inflated outcome claims

---

## How the Artifact Works Technically

Each agent call goes to the Anthropic API:

```javascript
fetch("https://api.anthropic.com/v1/messages", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    model: "claude-sonnet-4-20250514",
    max_tokens: 1000,
    system: agent.systemPrompt,
    messages: [{ role: "user", content: context }],
  }),
});
```

Context is cumulative — each agent receives all previous agent outputs before producing its own. This is handled by `buildContext(idx)` which concatenates all prior results.

The `max_tokens: 1000` setting limits output length per agent. Increase this if agents are cutting off mid-output.

---

## Slash Commands for This Project

### `/add-agent`
Design a new agent to add to the pipeline. Specify: what it does, what phase it belongs in, what input it needs, what output it produces, and what skill it uses.

### `/update-agent`
Modify an existing agent's system prompt. Specify which agent by ID and what needs to change.

### `/debug-agent`
Troubleshoot an agent that is returning errors or weak output. Provide the agent ID and the error or output sample.

### `/extend-pipeline`
Plan how to extend the system beyond the current 10 agents — for example, adding a landing page builder, a video script writer, or an ad copy generator.

### `/brand-check`
Review any agent output for brand voice violations, banned words, or off-brand tone.

### `/handoff`
End-of-session summary — what was changed, what is still open, what the next session needs to know.

---

## Common Pitfalls

**Agents cutting off mid-output**
The `max_tokens: 1000` limit is conservative. For agents that produce long outputs (Agent 7 curriculum, Agent 9 social posts), increase to 2000 or 4000.

**Context getting too long**
With 10 agents all passing context forward, the final agents receive very large inputs. If Agent 10 behaves oddly, check whether the context is exceeding model limits. Solution: summarize earlier outputs rather than passing them verbatim.

**API errors**
Each agent call is wrapped in try/catch. If an agent errors, the system marks it as failed and continues. Check the error message displayed in the agent card for details.

**Output quality drops in later agents**
Usually means earlier agent outputs were thin. The system is only as good as what Agent 1 gathered. More input detail = better output across all 10 agents.

---

## What to Work On Next

When extending or improving this system, prioritize in this order:

1. Increase `max_tokens` on Agents 7, 8, and 9 — these produce the most content and hit limits fastest
2. Add a progress save feature — currently results are lost if the page refreshes
3. Add individual agent re-run buttons — so you can re-run one agent without restarting the whole pipeline
4. Build an Agent 11: Landing Page Builder that takes Agent 6 copy and produces deployable HTML
5. Add web search capability to Agent 1 so it can pull live data from URLs instead of relying on pasted descriptions

---

## Session Startup Protocol

When opening a Claude Code session in this folder:

1. Read this file completely
2. Open `OfferIntelligenceEngine.jsx` to understand the current state of the code
3. Ask what needs to be changed or extended before touching anything
4. Use `/plan` before making any structural changes to the agent pipeline
5. Test changes on a single agent before touching the full pipeline

---

*Project: Offer Intelligence Engine*
*Brand: Lex Autonomous | lex@lexbusinessmentors.com*
*Last updated: April 2026*
