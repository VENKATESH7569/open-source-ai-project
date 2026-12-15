"""Command-line interface for RepoPilot."""
from __future__ import annotations

import argparse
import json
from pathlib import Path

from .analyzer import analyze_repository


def render_markdown(report) -> str:
    lines = [
        "# RepoPilot repository health report",
        "",
        f"- **Path:** `{report.path}`",
        f"- **Health score:** **{report.score}/100** (Grade {report.grade})",
        "",
        "| Check | Result | Score |",
        "|---|---:|---:|",
    ]
    for item in report.findings:
        icon = "PASS" if item.status == "pass" else "TODO"
        lines.append(f"| {item.title} | {icon} | {item.points}/{item.max_points} |")
    todo = [item for item in report.findings if item.recommendation]
    if todo:
        lines += ["", "## Recommended next steps", ""]
        lines += [f"- **{item.title}:** {item.recommendation}" for item in todo]
    lines += ["", "_Generated locally by RepoPilot. No repository files were uploaded._", ""]
    return "\n".join(lines)


def main() -> None:
    parser = argparse.ArgumentParser(
        prog="repopilot",
        description="Inspect a local repository and produce practical project-health advice.",
    )
    parser.add_argument("path", nargs="?", default=".", help="Repository directory (default: current directory)")
    parser.add_argument("--json", action="store_true", help="Print machine-readable JSON")
    parser.add_argument("--output", "-o", help="Write the report to a file")
    args = parser.parse_args()

    try:
        report = analyze_repository(args.path)
    except ValueError as exc:
        parser.error(str(exc))

    content = json.dumps(report.to_dict(), indent=2) if args.json else render_markdown(report)
    if args.output:
        Path(args.output).write_text(content + "\n", encoding="utf-8")
        print(f"Report written to {args.output}")
    else:
        print(content)


if __name__ == "__main__":
    main()
