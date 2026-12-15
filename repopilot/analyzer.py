"""Repository structure checks and actionable health recommendations."""
from __future__ import annotations

from collections.abc import Iterable
from dataclasses import asdict, dataclass
from pathlib import Path


@dataclass(frozen=True)
class Finding:
    key: str
    title: str
    status: str
    points: int
    max_points: int
    detail: str
    recommendation: str


@dataclass(frozen=True)
class Report:
    path: str
    score: int
    grade: str
    findings: tuple[Finding, ...]

    def to_dict(self) -> dict:
        return {
            "path": self.path,
            "score": self.score,
            "grade": self.grade,
            "findings": [asdict(item) for item in self.findings],
        }


def _has_any(root: Path, names: Iterable[str]) -> bool:
    return any((root / name).exists() for name in names)


def analyze_repository(path: str | Path) -> Report:
    """Analyze common repository hygiene signals without uploading any files."""
    root = Path(path).expanduser().resolve()
    if not root.exists() or not root.is_dir():
        raise ValueError(f"Not a directory: {root}")

    checks = [
        ("readme", "Project documentation", _has_any(root, ("README.md", "README.rst", "README")),
         15, "A README explains the project to first-time visitors.",
         "Add a README with purpose, installation, quick start, and examples."),
        ("license", "Open-source license", _has_any(root, ("LICENSE", "LICENSE.md", "LICENSE.txt")),
         15, "A license clarifies how others may use and contribute to the project.",
         "Choose a license that matches your intentions, such as MIT or Apache-2.0."),
        ("tests", "Automated tests", (root / "tests").is_dir() or _has_any(root, ("test", "pytest.ini")),
         20, "Tests help prevent regressions as the project evolves.",
         "Add a tests/ directory and cover the most important user-facing behavior."),
        ("ci", "Continuous integration", (root / ".github" / "workflows").is_dir(),
         15, "A CI workflow can run checks automatically on every change.",
         "Add a GitHub Actions workflow for tests and linting."),
        ("contributing", "Contribution guide", _has_any(root, ("CONTRIBUTING.md",)),
         10, "Contribution guidance makes collaboration easier.",
         "Explain how to report bugs, propose changes, and run checks locally."),
        ("gitignore", "Ignore rules", _has_any(root, (".gitignore",)),
         10, "Ignore rules keep generated files and local secrets out of version control.",
         "Add a .gitignore for your language, tooling, and local environment."),
        ("security", "Security policy", _has_any(root, ("SECURITY.md",)),
         5, "A security policy tells users how to report vulnerabilities responsibly.",
         "Add SECURITY.md with a private vulnerability reporting process."),
        ("examples", "Examples or usage docs", _has_any(root, ("examples", "docs")),
         10, "Examples help users understand how to apply the project.",
         "Add a small example or docs/ page showing a real use case."),
    ]

    findings = []
    score = 0
    for key, title, passed, weight, detail, recommendation in checks:
        points = weight if passed else 0
        score += points
        findings.append(Finding(
            key=key,
            title=title,
            status="pass" if passed else "needs-attention",
            points=points,
            max_points=weight,
            detail=detail if passed else f"Not detected. {detail}",
            recommendation="" if passed else recommendation,
        ))

    grade = "A" if score >= 90 else "B" if score >= 75 else "C" if score >= 55 else "D"
    return Report(str(root), score, grade, tuple(findings))
