# Sharing RepoPilot

RepoPilot is an early-stage open-source project. These drafts are intended to invite genuine testing and feedback. Edit them to match your own experience before posting, and follow each community's self-promotion rules.

Project repository: https://github.com/flotheunissen/open-source-ai-project
Project website: https://flotheunissen.github.io/open-source-ai-project/

## Reddit draft

**Title:** I made a small local-first tool to check common open-source repository hygiene signals — feedback welcome

**Body:**

RepoPilot is an early-stage Python CLI that checks for eight common project-maintenance signals: a README, licence, tests, CI workflow, contribution guide, gitignore file, security policy, and examples or docs.

It produces a transparent weighted score and a list of practical next steps. It currently checks file and directory names only; it is not a code-quality or security scanner, and it does not upload source files.

I'm looking for honest feedback on whether these checks are useful, what is missing, and how the scoring should improve.

- Source: https://github.com/flotheunissen/open-source-ai-project
- Browser demo: https://flotheunissen.github.io/open-source-ai-project/

This is an early MVP, so bug reports and constructive criticism are especially welcome.

## Hacker News / Show HN draft

**Title:** Show HN: RepoPilot – a local-first checklist for repository maintenance

**Body:**

RepoPilot is a small Python CLI and browser demo for checking common repository-maintenance signals. It looks for documentation, a licence, tests, CI, contribution guidance, ignore rules, a security policy, and examples/docs. Each signal has an explicit weight, and the output includes actionable next steps.

The current implementation is intentionally conservative: it inspects expected paths and names only. It does not inspect source-code contents, perform vulnerability analysis, or send repository data to a service.

I'd appreciate feedback on the checks, scoring model, and what would make this useful in a real maintainer workflow.

Source: https://github.com/flotheunissen/open-source-ai-project/

## DEV Community article outline

**Title:** A tiny local-first checklist for healthier open-source repositories

1. Explain the problem: useful repositories can still be hard for newcomers to evaluate.
2. Introduce the eight checks and their published weights.
3. Show installation and a sample CLI report.
4. Explain the privacy boundary and current limitations.
5. Ask readers which checks are missing or misleading.
6. Link the source and contribution guide.

## Before posting

- Try the tool on at least two repositories you own or have permission to inspect.
- Verify the instructions work on your operating system.
- Replace any sample output with real output from your own tests.
- Disclose that the project is an early MVP and state what assistance/tools were used if a community asks.
- Do not ask for stars, fake usage, or empty pull requests. Ask for feedback and useful contributions.
- Read the rules for self-promotion in each community; some prefer a weekly showcase thread.
