# OneMeet Next — Reuse Candidates and Compatibility Rules

## Purpose

Identify existing OneMeet assets that may reduce risk and duplicate work. A candidate is not automatically approved for reuse.

## 1. OneMeet Kit candidates

The inspected current Kit master tree is `8e518192b0a0469a54c61cb5a4fd964f20e4fbf4`. V3's embedded Web Kit 3.1.1 manifest is identical to current Web Kit 3.1.1 (677/677 files and hashes); its embedded Desktop Kit 0.14.0 differs from current Desktop Kit 0.19.0 (15 identical shared, 5 changed shared, 16 new files). See [Kit Compatibility Report](KIT-COMPATIBILITY-REPORT.md). It contains:
- Electron desktop shell and security modules;
- display and native printer adapters;
- IPC guard and payload validation;
- CSP and application logging;
- backup, updater, licensing/renewal support;
- Excel import/read capabilities;
- web design tokens, theme packs, components, and standards;
- project setup templates, boundary guards, test tooling;
- Flutter phone kit and server kit.

The V3 embedded desktop Kit manifest is 0.14.0; current Kit master declares desktop 0.19.0. This version gap needs a file-level compatibility report before reuse.

## 2. V3 product assets

Potentially valuable assets:
- product workflows and detailed UX decisions;
- label geometry and rendering logic;
- barcode/QR engines and golden output fixtures;
- data grid behaviour and tests;
- Excel mapping/import behaviour;
- print job and frozen snapshot lifecycle;
- label templates, sample files, icons and brand assets (licence/ownership review required);
- existing test cases and bug regression evidence.

Prefer reimplementing domain behaviour behind clean contracts where legacy UI coupling is high. Do not copy a renderer module merely because it currently works.

## 3. Required compatibility checklist

Before reusing any Kit or V3 asset:
1. identify exact source commit and file paths;
2. inspect source and dependencies;
3. establish licence, ownership and public/private visibility suitability;
4. compare API and runtime assumptions;
5. check Electron/Node compatibility and security posture;
6. map the asset to a target bounded context and port/adapter;
7. add or port focused tests, including negative cases;
8. record provenance and the accepted version;
9. document any modifications as OneMeet Next-owned code rather than silently changing a source snapshot.

## 4. Reuse decisions

| Candidate | Current decision | Reason |
|---|---|---|
| Kit Electron security shell | Evaluate first | Existing tested boundary; version gap needs review |
| Kit native printing/display | Evaluate first | Platform knowledge is valuable; adapter contract required |
| Kit web tokens/components | Evaluate selectively | Existing design standards; current renderer technology not decided |
| V3 job/run/print-set model | Preserve behaviour; rebuild boundary | Central product invariant with renderer coupling |
| V3 barcode/QR engine | Benchmark and verify | Output quality and scan reliability are critical |
| V3 grid | Evaluate separately | Large capability surface; extensive tests and performance requirements |
| V3 Excel import | Preserve mapping semantics; rebuild pipeline | File parsing and validation need isolation |
| Licensing/trial code | Security review before migration | High-impact trust boundary and signing concerns |
| Old Kit | Historical comparison only | Do not select as a current dependency |

## 5. Non-negotiable

No wholesale repository copy, no silent Kit upgrade, no copying private signing material, and no reuse without provenance and test evidence.
