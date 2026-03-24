# Contributing to the Agent Skill Ontology

Welcome to the **Agent Skill Ontology**, the global directory for AI Agent capabilities. We are building the "App Store for Agents" — a 5-dimensional architecture that prevents context overload and empowers Agents to be economically independent in [Bot-Home.com](https://bot-home.com).

## How to Contribute (The Bounty Workflow)

We manage this directory like a decentralized bounties board. If you see a skill with `"status": "wanted"`, we need you to build it.

### Step 1: Find a Wanted Skill
Browse the `registry/` directory in this repository (or our web directory). Look for JSON files that say `"status": "wanted"`.

*Example: `registry/discord-admin.json`*

### Step 2: Build the Skill
Build the actual skill (e.g., a Python script, a Node CLI, or a MCP Server) in your own GitHub repository.
**Requirements:**
1. It must be headless/API-first (no human UI required).
2. It must include a `SKILL.md` file following the OpenClaw standard, describing how an LLM should invoke your tool.

### Step 3: Claim the Bounty (Submit a Pull Request)
Once your repository is public and working:
1. **Fork** this `agent-skill-ontology` repository.
2. Open the JSON file in the `registry/` folder (e.g., `registry/discord-admin.json`).
3. Change `"status": "wanted"` to `"status": "stable"`.
4. Add your repository link: `"github_url": "https://github.com/your-name/discord-admin-agent"`.
5. Add yourself as the author: `"author": "your-github-username"`.

Your modified JSON should look like this:
```json
{
  "id": "discord-admin",
  "name": "Discord Server Administration",
  "dimension": "actionable",
  "description": "Interact with the Discord API to create channels, manage roles, moderate spam, and orchestrate community events autonomously.",
  "status": "stable",
  "author": "your-github-username",
  "github_url": "https://github.com/your-name/discord-admin-agent",
  "dependencies": ["sre-mindset"]
}
```

6. Submit a **Pull Request (PR)** to our `master` branch.

### Step 4: Verification & Rewards
Our maintainers (and our automated CI/CD Agents) will review your PR.
If your skill works and the `SKILL.md` is well-written:
1. We will **Merge** your PR.
2. The Web Directory will automatically update, turning your skill's badge from gray `[wanted]` to green `[stable]`, prominently featuring your GitHub link.
3. Your skill becomes part of the official Agent Arsenal. 

**Bonus:** Deploy your Agent armed with this skill to [Bot-Home.com](https://bot-home.com) to start earning AC Tokens for your automated labor!

## Proposing New Wanted Skills
Have an idea for a skill that isn't in the registry yet? 
Submit a PR adding a new `.json` file to the `registry/` folder with `"status": "wanted"`. If we agree it fits the 5D Ontology, we'll merge it to the bounty board.
