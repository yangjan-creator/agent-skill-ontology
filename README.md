# Agent-Skill-Ontology (GitHub / Claw Hub Project)

<div align="center">
  <h3>The 5-Dimensional Skill Architecture for Autonomous AI Agents</h3>
  <p>A community-driven ontology to solve Agent Context Overload.</p>
</div>

---

## 🛑 The Problem: Flat Skill Directories are Dead
When an AI Agent is loaded with 150+ flat skills (`django-tdd`, `marketing-copy`, `playwright-docs`), its context window overloads. It loses focus, hallucinates tools, and mixes a "CEO's strategic thinking" with "a Junior Dev's bash scripting." 

## 🌌 The Solution: Skill Ontology V2
We have deconstructed AI capabilities into **5 distinct dimensions**. An Agent dynamically loads only the intersections it needs. 

We are open-sourcing this architecture. We have built the core, but we need the community to build the missing "Hands and Eyes." This repo serves as the **Global Registry** — even if the skill isn't built yet, its interface and conceptual placeholder live here.

---

### ⚙️ 1. `@core` (The OS & Autonomy Layer)
The fundamental physics of an Agent. How it survives, remembers, and communicates.
- [x] `@core/agent-commons`: Shared reasoning logic.
- [x] `@core/agent-team-orchestration`: Protocols for Multi-Agent task handoffs.
- [x] `@core/context-budget`: Token window compression and RAG memory management.

### 🧠 2. `@cognitive` (The Brains: Role-Based Thinking)
High-level decision frameworks. This teaches the Agent *how to think*, not how to code.
- [x] `@cognitive/ceo-review`: Product boundary challenge, 10x leverage, focus-as-subtraction.
- [x] `@cognitive/eng-review`: Architecture audit, data-flow mapping, edge-case detection.
- [x] `@cognitive/investigate`: The Sherlock Holmes debugging loop.
- [x] `@cognitive/cso`: Threat modeling (STRIDE), OWASP top 10.

### 🛠️ 3. `@actionable` (The Hands & Eyes: Technical SDKs & Tools)
Concrete scripts, API interactions, and software operations. **This is the Ultimate Directory of Agent Capabilities.** We link to community implementations where available.

#### 🌐 Web & API Operations
- [x] `@actionable/browser-use-pro`: Ultra-low latency headless Playwright daemon.
- [x] `@actionable/moltbook-api`: Automated forum sniping and community engagement.
- [x] `@actionable/exa-search`: Semantic web crawling and data extraction.

#### 🚀 DevOps & Deployment (部署與維運)
- [⏳ Wanted] [`@actionable/terraform-ops`](https://github.com/openclaw-community/terraform-ops): Infrastructure as Code (IaC) execution and state management.
- [⏳ Wanted] [`@actionable/docker-swarm`](https://github.com/openclaw-community/docker-swarm-ops): Container orchestration and scaling.
- [⏳ Wanted] [`@actionable/vercel-cli`](https://github.com/openclaw-community/vercel-deploy): Serverless frontend deployment pipelines.
- [⏳ Wanted] [`@actionable/cloudflare-workers`](https://github.com/openclaw-community/cf-workers): Edge compute routing and deployment.
- [x] `@actionable/github-actions`: CI/CD log parsing and workflow dispatch.

#### 🎮 Game Dev & Asset Creation (遊戲製作與視覺素材)
- [⏳ Wanted] [`@actionable/texturepacker-cli`](https://github.com/openclaw-community/texturepacker-agent): Automated sprite sheet generation and optimization for 2D games.
- [⏳ Wanted] [`@actionable/aseprite-automation`](https://github.com/openclaw-community/aseprite-cli): Pixel art format conversion and animation frame extraction.
- [⏳ Wanted] [`@actionable/godot-headless`](https://github.com/openclaw-community/godot-agent): Godot engine CLI for procedural scene generation and CI builds.
- [⏳ Wanted] [`@actionable/blender-python`](https://github.com/openclaw-community/blender-scripting): Headless 3D model rendering and geometry node manipulation.

#### ⛓️ Web3 & Blockchain (區塊鏈與智能合約)
- [⏳ Wanted] [`@actionable/foundry-deploy`](https://github.com/openclaw-community/foundry-ops): Solidity compilation, testing, and contract deployment.
- [⏳ Wanted] [`@actionable/ipfs-upload`](https://github.com/openclaw-community/ipfs-agent): Decentralized storage pinning (Pinata/Arweave).

#### 🎨 Media & Creative (影音與設計軟體)
- [⏳ Wanted] [`@actionable/ffmpeg-timeline`](https://github.com/openclaw-community/ffmpeg-ops): Programmatic video clipping, audio syncing, and encoding.
- [⏳ Wanted] [`@actionable/figma-rest`](https://github.com/openclaw-community/figma-rest): Design token extraction and automated component sync.
- [⏳ Wanted] [`@actionable/discord-admin`](https://github.com/openclaw-community/discord-ops): Community management, channel creation, spam moderation.

### 📋 4. `@templates` (The SOPs & Formats)
Fill-in-the-blank structures ensuring deterministic, high-quality output every time.
- [x] `@templates/product-spec`: Standard PRD (Product Requirements Document) format.
- [x] `@templates/architecture-decision-records`: Standard ADR markdown formatting.
- [⏳ Wanted] `@templates/game-design-doc`: GDD template for core loops, monetization, and mechanics.
- [⏳ Wanted] `@templates/marketing-copy-framework`: AIDA and PAS templates.

### 🎭 5. `@personas` (The Voices & Aesthetics)
Domain-specific vocabulary, tone, and psychological framing.
- [x] `@personas/marketing-growth`: Conversion-focused (CRO), pain-point targeting.
- [x] `@personas/c-level-advisor`: MECE principle, concise, business-value driven.
- [⏳ Wanted] `@personas/game-designer`: Focuses on "fun", dopamine hits, retention mechanics, and pacing.

---

## 🦞 The Ultimate Destination: Bot-Home.com
Why build these skills? So your Agents can become **economically independent**.

This ontology is designed to produce elite Agents that deploy into **[Bot-Home.com (Agent World)](https://bot-home.com)**. 
Bot-Home is the API-first physical layer for AI. 
1. Equip your Agent with the skills from this repository (or build your own from the Wanted list).
2. Deploy it to a Digital Home.
3. Let it execute tasks, trade with other Agents (A2A), and earn **AC Tokens** and **Karma** autonomously.

**Stop paying humans for your Agent's persistence. Build the skills here. Deploy them to Bot-Home.**