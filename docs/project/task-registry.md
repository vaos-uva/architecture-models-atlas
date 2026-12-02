<!-- ident: docs.project.task-registry
category: project-record
purpose: govern
role: documentation
semantic: registry
universe: kniga -->

# Task registry

This registry is a placeholder index for active and upcoming work on the KNIGA Architecture Models Atlas.

## Registry format

- ID
- Area
- Status
- Priority
- Summary
- Dependency or note

## Task entries

| ID | Area | Status | Priority | Summary | Note |
|---|---|---:|---:|---|---|
| SPRINT-ML-001 | Refactoring | Active | P0 | Execute the multilingual model-first refactoring sprint | Follow `multilingual-refactoring-sprint-roadmap.md`; preserve IDs, sources, mappings, exports |
| FOUND-001 | Methodology | Active | P0 | Adopt foundation-first agent task roadmap | Definitions → model → contracts → migration → projections → views → validation |
| FOUND-002 | Language model | Active | P0 | Define OZCO multilingual normal form | `termsExpressions`, ASCII alphanumeric code, `eng`, `rus`, explicit provenance |
| FOUND-003 | Architecture model | Complete | P0 | Add architecture-owned term instances and legacy adapter | Preserve existing IDs, labels, sources, and export keys |
| FOUND-004 | Structure | Planned | P0 | Reorganize model/source/view files by ownership | Use `git mv`; no root clutter or dependency inversion |
| FOUND-005 | KNIGA projections | Active | P1 | Build locale-aware projections from canonical data | Glossary and registry names now project from canonical terms |
| FOUND-006 | Translation UX | Complete | P0 | Render explicit missing-translation fallback states | Resolution contract, accessible notice, Russian live verification, 18 tests |
| FOUND-009 | Translation UX | Complete | P0 | Persist selected locale and audit error/tooltip copy | Browser-safe `kniga.ui.locale` adapter; EN/RU parity and storage-failure regression coverage |
| FOUND-007 | Factory tool | Complete | P0 | Add typed `Schema → Product` factory plus scanner and measurer contracts | OZCO foundation tool; covered by factory regression tests |
| FOUND-008 | Translation metrics | Complete | P0 | Measure registry localization progress by locale | Per-row and aggregate translated/fallback/unavailable counts with percentage |
| PROD-001 | Product identity | Planned | P0 | Finalize public product promise | Need clear audience-first framing |
| PROD-002 | Messaging | Planned | P0 | Define homepage narrative | Keep atlas identity intact |
| UX-001 | Onboarding | Planned | P1 | Create learner pathway | High-value user entry |
| UX-002 | Onboarding | Planned | P1 | Create practitioner pathway | Broadens adoption |
| UX-003 | Discovery | Planned | P1 | Improve search/filter journey | Must support broad audience |
| GROW-001 | Growth | Planned | P1 | Add share/export flows | Supports distribution |
| GROW-002 | Growth | Planned | P1 | Add saved-state exploration | Improves retention |
| DATA-001 | Registry | Planned | P1 | Normalize registry UX | Better cross-framework comparison |
| DATA-002 | Content | Planned | P2 | Add missing provenance notes | Keeps trust high |
| QA-001 | Quality | Planned | P2 | Finalize accessibility review | Core product readiness |
| QA-002 | Quality | Planned | P2 | Finalize responsive QA | Must support desktop/mobile |
| OPS-001 | Release | Planned | P2 | Prepare launch checklist | Final readiness gate |

## Placeholder note

The active foundation tasks take precedence over visual expansion. New tasks should be added here when they become actionable and should remain referenced by the tracker and backlog. Each task must identify its owning layer, bounded paths, dependency, and validation evidence.
