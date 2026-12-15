# Scoring model

RepoPilot checks for eight repository-maintenance signals. Each check has a fixed weight and earns either its full weight or zero points when the expected file or directory is detected.

| Signal | Weight |
|---|---:|
| Project documentation | 15 |
| Open-source license | 15 |
| Automated tests | 20 |
| Continuous integration | 15 |
| Contribution guide | 10 |
| Ignore rules | 10 |
| Security policy | 5 |
| Examples or docs | 10 |
| **Total** | **100** |

The score is a lightweight hygiene indicator. It does not evaluate code correctness, vulnerability severity, maintainer responsiveness, popularity, or project impact. A passing check means only that the expected path exists.
