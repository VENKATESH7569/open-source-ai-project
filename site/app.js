(() => {
  const weights = [
    {key:"readme", title:"Project documentation", weight:15, paths:["README.md","README.rst","README"] , recommendation:"Add a README with purpose, installation, quick start, and examples."},
    {key:"license", title:"Open-source license", weight:15, paths:["LICENSE","LICENSE.md","LICENSE.txt"], recommendation:"Add a licence that clearly explains how others may use and contribute to the project."},
    {key:"tests", title:"Automated tests", weight:20, paths:["tests/","test/","pytest.ini"], recommendation:"Add tests for the most important user-facing behavior."},
    {key:"ci", title:"Continuous integration", weight:15, paths:[".github/workflows/"], recommendation:"Add a GitHub Actions workflow for tests and linting."},
    {key:"contributing", title:"Contribution guide", weight:10, paths:["CONTRIBUTING.md"], recommendation:"Explain how to report bugs, propose changes, and run checks locally."},
    {key:"gitignore", title:"Ignore rules", weight:10, paths:[".gitignore"], recommendation:"Add ignore rules for generated files and local environments."},
    {key:"security", title:"Security policy", weight:5, paths:["SECURITY.md"], recommendation:"Add a security policy with a private vulnerability reporting process."},
    {key:"examples", title:"Examples or usage docs", weight:10, paths:["examples/","docs/"], recommendation:"Add a small example or documentation page showing a real use case."}
  ];
  const $ = (id) => document.getElementById(id);
  const input = $("folder-input");
  const reportPanel = $("report-panel");
  let currentReport = null;

  function normalize(paths) {
    return paths.map(p => p.replace(/\\/g,"/").replace(/^\.\//,"").toLowerCase());
  }
  function includesAny(paths, needles) {
    return needles.some(needle => paths.some(path => path === needle.toLowerCase() || path.endsWith("/"+needle.toLowerCase()) || path.includes(needle.toLowerCase())));
  }
  function analyze(paths, label) {
    const names = normalize(paths);
    const results = weights.map(check => {
      const passed = includesAny(names, check.paths);
      return {...check, passed, points: passed ? check.weight : 0};
    });
    const score = results.reduce((sum, item) => sum + item.points, 0);
    const grade = score >= 90 ? "A" : score >= 75 ? "B" : score >= 55 ? "C" : "D";
    return {label, score, grade, results};
  }
  function render(report) {
    currentReport = report;
    const rows = report.results.map(item => {
      const status = item.passed ? '<span class="good">✓</span>' : '<span class="bad">!</span>';
      const recommendation = item.passed ? "" : '<small>↳ ' + escapeHtml(item.recommendation) + '</small>';
      return '<div class="report-item">' + status + '<span>' + escapeHtml(item.title) + '</span><b>' + item.points + '/' + item.weight + '</b>' + recommendation + '</div>';
    }).join("");
    reportPanel.innerHTML = '<div class="report-head"><div><small>REPOSITORY HEALTH REPORT</small><div style="font-size:12px;font-weight:700;margin-top:4px">' + escapeHtml(report.label) + '</div></div><div class="report-score">' + report.score + '<span> / 100 · ' + report.grade + '</span></div></div><div class="report-list">' + rows + '</div><div class="report-actions"><button type="button" id="download-report">Download Markdown report</button><button type="button" id="download-json">Download JSON</button></div>';
    $("download-report").addEventListener("click", downloadMarkdown);
    $("download-json").addEventListener("click", downloadJson);
  }
  function escapeHtml(value) {
    return String(value).replace(/[&<>"']/g, char => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[char]));
  }
  function saveFile(name, content, type) {
    const blob = new Blob([content], {type});
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url; link.download = name; link.click();
    URL.revokeObjectURL(url);
  }
  function downloadMarkdown() {
    if (!currentReport) return;
    const lines = ["# RepoPilot repository health report","", "- **Project:** " + currentReport.label,"- **Health score:** **" + currentReport.score + "/100** (Grade " + currentReport.grade + ")","","| Check | Result | Score |","|---|---:|---:|"];
    currentReport.results.forEach(x => lines.push("| " + x.title + " | " + (x.passed ? "PASS" : "TODO") + " | " + x.points + "/" + x.weight + " |"));
    const todo = currentReport.results.filter(x => !x.passed);
    if (todo.length) { lines.push("","## Recommended next steps",""); todo.forEach(x => lines.push("- **" + x.title + ":** " + x.recommendation)); }
    lines.push("","_Generated locally by RepoPilot browser demo. Only file paths were inspected; no files were uploaded._","");
    saveFile("repopilot-report.md", lines.join("\n"), "text/markdown");
  }
  function downloadJson() {
    if (!currentReport) return;
    saveFile("repopilot-report.json", JSON.stringify({project:currentReport.label,score:currentReport.score,grade:currentReport.grade,checks:currentReport.results.map(x=>({key:x.key,title:x.title,passed:x.passed,points:x.points,max_points:x.weight,recommendation:x.passed ? null : x.recommendation}))},null,2), "application/json");
  }

  input.addEventListener("change", () => {
    const files = Array.from(input.files || []);
    if (!files.length) return;
    const paths = files.map(file => file.webkitRelativePath || file.name);
    const first = paths[0].split("/")[0] || "Selected project";
    render(analyze(paths, first));
  });

  $("example-button").addEventListener("click", () => {
    const sample = ["sample-project/README.md","sample-project/LICENSE","sample-project/repopilot.py","sample-project/tests/test_core.py","sample-project/.github/workflows/ci.yml","sample-project/.gitignore","sample-project/src/module.py","sample-project/pyproject.toml"];
    render(analyze(sample, "sample-project · illustrative example"));
  });

  $("copy-command").addEventListener("click", async () => {
    const commands = 'git clone https://github.com/flotheunissen/open-source-ai-project.git\ncd open-source-ai-project\npython -m venv .venv\nsource .venv/bin/activate\npython -m pip install -e ".[dev]"\nrepopilot .';
    const button = $("copy-command");
    try { await navigator.clipboard.writeText(commands); button.textContent = "Copied ✓"; }
    catch { button.textContent = "Copy unavailable"; }
    setTimeout(() => { button.textContent = "Copy commands"; }, 1800);
  });
})();