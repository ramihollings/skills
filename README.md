# Mr. Technology Skills Registry

> Public agent skills for the mr.technology ecosystem — built with the open SKILL.md standard.

## Available Skills

### 🏗️ agentic-pro-design
**311-component UI generation skill** — Generates production-ready frontend code (HTML-Tailwind, Bootstrap, React, WordPress, Shopify, Webflow) from natural language requests.

- 311 components catalogued across 7 ecosystems
- Anti-pattern enforcement built in
- Brand token system for consistent styling
- Outputs to `/workspace/ui-outputs/`

**Install:**
```bash
npx skills add ramihollings/skills/agentic-pro-design
```

**Or with OpenClaw:**
```
/skills add ramihollings/skills/agentic-pro-design
```

## Adding Skills

This repo follows the SKILL.md standard. Each skill lives in:
```
.agents/skills/{skill-name}/
├── SKILL.md          ← Required: skill definition + state machine
├── metadata/         ← Optional: component catalogs, anti-patterns
├── references/       ← Optional: design tokens, guides
├── templates/        ← Optional: code templates
├── components/       ← Optional: reusable UI components
└── sections/         ← Optional: page section templates
```

## About Mr. Technology

Mr. Technology is an AI agent infrastructure platform providing:
- **Blueprint Store** — Curated skill bundles at [mr.technology/blueprints](/blueprints)
- **Security Audits** — Every skill scanned with gitleaks, semgrep, and trivy before publishing
- **MCP Registry** — Native tool discovery at [mr.technology/api/mcp](/api/mcp)
- **Find Skills** — Natural language skill search at [mr.technology/find-skills](/find-skills)

## License

MIT — use freely in any agentic system.
