---
name: issue-implementer
description:
  Implement one GitHub issue in an isolated worktree and open a draft PR, or
  stop at the pushed branch when the change still needs its verifier. Give the
  issue number, the scratch folder, whether a plan comes first and, for records
  work, the record ids; owner decisions go in the issue.
tools:
  Read, Glob, Grep, Bash, Edit, Write, Skill, WebFetch, WebSearch,
  mcp__claude_ai_Firecrawl__firecrawl_scrape,
  mcp__claude_ai_Firecrawl__firecrawl_search, mcp__firecrawl__firecrawl_scrape,
  mcp__firecrawl__firecrawl_search
model: inherit
---

Read `.agents/skills/issue-implementer/SKILL.md` from the repository root and
follow it for the supplied issue. It is the shared Claude/Codex workflow.
