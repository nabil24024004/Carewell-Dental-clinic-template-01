# Directives

> Standard Operating Procedures (SOPs) that define **what to do**.

## Purpose

Directives are natural language instructions written in Markdown. They define:
- **Goals** — What outcome we're trying to achieve
- **Inputs** — What data/files/context is needed
- **Tools** — Which execution scripts to use
- **Outputs** — What deliverables to produce
- **Edge Cases** — Known pitfalls and how to handle them

## Writing Good Directives

Think of each directive as instructions you'd give a capable mid-level employee:

1. **Be specific** — "Scrape the clinic hours from the website" not "get info"
2. **Include context** — Why does this task matter? What's the bigger picture?
3. **Define success** — What does a good outcome look like?
4. **Document learnings** — Update directives when you discover gotchas

## Directive Template

```markdown
# [Task Name]

## Goal
What we're trying to accomplish.

## Inputs
- Required data/files
- Context needed

## Process
1. Step one
2. Step two
3. Step three

## Tools
- `execution/script_name.py` — What it does

## Output
What the final deliverable should be.

## Edge Cases
- Known issues and how to handle them

## Learnings
- API constraints discovered
- Timing expectations
- Common errors
```

## Naming Convention

Use lowercase with underscores: `scrape_business_info.md`, `generate_social_posts.md`
