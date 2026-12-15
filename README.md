# RepoPilot

**A local-first repository health checker that turns common open-source maintenance signals into an actionable report.**

RepoPilot inspects the structure of a local project and checks for eight practical repository hygiene signals: project documentation, an open-source licence, automated tests, continuous integration, contribution guidance, ignore rules, a security policy, and examples or documentation.

It produces a weighted score, a letter grade, and specific next steps. RepoPilot is intentionally transparent and lightweight: the current version checks for expected files and directories only. It does **not** judge whether source code is correct or secure.

## Why RepoPilot?

A project can be useful and still be difficult for new contributors to understand or maintain. RepoPilot gives maintainers a fast checklist of common signals that help visitors understand how a project is installed, tested, secured, and improved.

## Features

- Eight deterministic repository-structure checks.
- Weighted health score from 0 to 100, with grades A–D.
- Human-readable Markdown report.
- JSON output for scripts and automation.
- Local-first operation: no source files are uploaded and no network calls are made.
- Automated tests and a GitHub Actions workflow.

## Requirements

- Python 3.10 or newer.

## Install from source

```bash
git clone https://github.com/flotheunissen/open-source-ai-project.git
cd open-source-ai-project
python -m venv .venv
source .venv/bin/activate  # Windows: .venv\\Scripts\\activate
python -m pip install -e ".[dev]"
```

## Quick start

Analyze the current directory:

```bash
repopilot .
```

Analyze a different project and save a Markdown report:

```bash
repopilot /path/to/project --output report.md
```

Generate JSON for another tool to consume:

```bash
repopilot . --json --output report.json
```

Run the test suite:

```bash
pytest
```

Run lint checks:

```bash
ruff check .
```

## What is measured?

| Check | Weight | What RepoPilot looks for |
|---|---:|---|
| Project documentation | 15 | A README file |
| Open-source licence | 15 | A recognised licence filename |
| Automated tests | 20 | A `tests/` directory or basic test configuration |
| Continuous integration | 15 | A `.github/workflows/` directory |
| Contribution guide | 10 | `CONTRIBUTING.md` |
| Ignore rules | 10 | `.gitignore` |
| Security policy | 5 | `SECURITY.md` |
| Examples or docs | 10 | An `examples/` or `docs/` directory |

See [docs/SCORING.md](docs/SCORING.md) for the scoring model and its limitations.

## Privacy

RepoPilot currently inspects directory and file names only. It does not read source-code contents, contact GitHub, or transmit repository data. The report is generated on the machine where the command is run.

## Limitations

The score is a lightweight maintenance checklist, not a quality certificate. A file may exist without containing useful guidance, and the presence of tests does not prove that the tests are comprehensive. RepoPilot does not currently perform static analysis, dependency auditing, secret scanning, or vulnerability detection.

## Roadmap

- [ ] Optional GitHub API integration for public repository metadata.
- [ ] Configurable checks for different languages and project types.
- [ ] HTML report output.
- [ ] Baseline comparison between report runs.
- [ ] Extensible interface for community-maintained checks.

## Contributing

Issues and pull requests are welcome. Please read [CONTRIBUTING.md](CONTRIBUTING.md), add tests for behavior changes, and run the test and lint commands before submitting a pull request.

## License

MIT. See [LICENSE](LICENSE).
