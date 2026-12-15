from repopilot.analyzer import analyze_repository


def test_empty_repository_gets_low_score(tmp_path):
    report = analyze_repository(tmp_path)
    assert report.score == 0
    assert report.grade == "D"
    assert len(report.findings) == 8


def test_complete_repository_gets_full_score(tmp_path):
    for name in ("README.md", "LICENSE", ".gitignore", "CONTRIBUTING.md", "SECURITY.md"):
        (tmp_path / name).write_text("example", encoding="utf-8")
    (tmp_path / "tests").mkdir()
    (tmp_path / "docs").mkdir()
    (tmp_path / ".github" / "workflows").mkdir(parents=True)

    report = analyze_repository(tmp_path)
    assert report.score == 100
    assert report.grade == "A"


def test_report_contains_actionable_recommendations(tmp_path):
    report = analyze_repository(tmp_path)
    assert all(item.recommendation for item in report.findings)
