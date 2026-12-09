<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01F&quot;,&quot;href&quot;:&quot;atc/L01F.md&quot;},{&quot;label&quot;:&quot;zolbetuximab&quot;}]"></div>

# zolbetuximab

- **generic name:** zolbetuximab
- **ATC codes:** `L01FX31`
- **DrugBank:** [DB15118](https://go.drugbank.com/drugs/DB15118) · **PubChem:** none
- **groups:** approved, investigational

## About

Zolbetuximab is a monoclonal antibody used to treat gastric cancer. It is given as an intravenous injection. The medication is authorized in the European Union and is approved in Japan and the United States.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q17107865](https://www.wikidata.org/wiki/Q17107865), [Wikipedia](https://en.wikipedia.org/wiki/Zolbetuximab?oldid=1364100092) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="96" viewBox="0 0 560 96" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="74" stroke="#ddd"/><text x="190.0" y="88" font-size="10" text-anchor="middle">0.01</text><line x1="540.0" y1="18" x2="540.0" y2="74" stroke="#ddd"/><text x="540.0" y="88" font-size="10" text-anchor="middle">0.1</text><text x="184" y="34.0" font-size="11" text-anchor="end">Yang_2025 · CL</text><circle cx="213.9" cy="30.0" r="4" fill="#ef6c00"><title>Yang_2025 · CL: 0.0117 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Yang_2025 · CL</text><circle cx="213.9" cy="46.0" r="4" fill="#ef6c00"><title>Yang_2025 · CL: 0.0117 L/h</title></circle><text x="184" y="66.0" font-size="11" text-anchor="end">Yamada_2025_2 · CL</text><circle cx="344.3" cy="62.0" r="4" fill="#ef6c00"><title>Yamada_2025_2 · CL: 0.0276 L/h</title></circle></svg><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="112" viewBox="0 0 560 112" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="90" stroke="#ddd"/><text x="190.0" y="104" font-size="10" text-anchor="middle">1</text><line x1="540.0" y1="18" x2="540.0" y2="90" stroke="#ddd"/><text x="540.0" y="104" font-size="10" text-anchor="middle">10</text><text x="184" y="34.0" font-size="11" text-anchor="end">Yamada_2025_2 · V</text><circle cx="450.0" cy="30.0" r="4" fill="#ef6c00"><title>Yamada_2025_2 · V: 5.53 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Yang_2025 · V</text><circle cx="450.0" cy="46.0" r="4" fill="#ef6c00"><title>Yang_2025 · V: 5.53 L</title></circle><text x="184" y="66.0" font-size="11" text-anchor="end">Yang_2025 · V</text><circle cx="450.0" cy="62.0" r="4" fill="#ef6c00"><title>Yang_2025 · V: 5.53 L</title></circle><text x="184" y="82.0" font-size="11" text-anchor="end">Yamada_2025_2 · V1</text><circle cx="364.1" cy="78.0" r="4" fill="#ef6c00"><title>Yamada_2025_2 · V1: 3.144 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: nonlinear topology</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: time-varying parameters: CL (cl)</sub> | [Yamada_2025_2_nlmixr2lib](drugs/drug_zolbetuximab/Zolbetuximab_Yamada2025v2_nlmixr2lib.md) | — | nonlinear / manual (no model) | 4 | Yamada A et al., Population PK and Exposure-Response Ana…, Clinical and translational… (2025) | [10.1111/cts.70280](https://doi.org/10.1111/cts.70280) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: disposition incomplete — only volume extracted — the engineer needs clearance/e…</sub> | [↳ reference](drugs/drug_zolbetuximab/Zolbetuximab_Yamada2025v2_reference.md) | — | 1-compartment (no model) | 1 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q19 — no SI value to build from</sub> | [Yang_2025_first_dose_800_mg_m2](drugs/drug_zolbetuximab/Zolbetuximab_Yang2025_first_dose_800_mg_m2.md) | — | 1-compartment (no model) | 6 | Yang J et al., Clinical Pharmacology Profile of the Cl…, Clinical pharmacokinetics (2025) | [10.1007/s40262-025-01552-x](https://doi.org/10.1007/s40262-025-01552-x) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q19 — no SI value to build from</sub> | [↳ steady_state_600_mg_m2_q3w](drugs/drug_zolbetuximab/Zolbetuximab_Yang2025_steady_state_600_mg_m2_q3w.md) | — | 1-compartment (no model) | 6 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Yamada_2025_2_GITX](drugs/drug_zolbetuximab/pd_Yamada_2025_2_GITX.md) | combined gastrointestinal toxicity (nausea, vomiting, and abdominal pain) grade ≥ 3 ← zolbetuximab · categorical (graded) response model | — | Yamada A et al., Population PK and Exposure-Response Ana…, Clinical and translational… (2025) | [10.1111/cts.70280](https://doi.org/10.1111/cts.70280) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Yamada_2025_2_IRR](drugs/drug_zolbetuximab/pd_Yamada_2025_2_IRR.md) | infusion-related reactions ← zolbetuximab · categorical (graded) response model | — | Yamada A et al., Population PK and Exposure-Response Ana…, Clinical and translational… (2025) | [10.1111/cts.70280](https://doi.org/10.1111/cts.70280) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Yamada_2025_2_OS](drugs/drug_zolbetuximab/pd_Yamada_2025_2_OS.md) | overall survival ← zolbetuximab · time-to-event model | — | Yamada A et al., Population PK and Exposure-Response Ana…, Clinical and translational… (2025) | [10.1111/cts.70280](https://doi.org/10.1111/cts.70280) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Yamada_2025_2_PFS](drugs/drug_zolbetuximab/pd_Yamada_2025_2_PFS.md) | progression-free survival ← zolbetuximab · time-to-event model | — | Yamada A et al., Population PK and Exposure-Response Ana…, Clinical and translational… (2025) | [10.1111/cts.70280](https://doi.org/10.1111/cts.70280) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Yamada_2025_2_nausea_and_vomiting_grade_3](drugs/drug_zolbetuximab/pd_Yamada_2025_2_nausea_and_vomiting_grade_3.md) | nausea and vomiting grade ≥ 3 ← zolbetuximab · categorical (graded) response model | — | Yamada A et al., Population PK and Exposure-Response Ana…, Clinical and translational… (2025) | [10.1111/cts.70280](https://doi.org/10.1111/cts.70280) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=zolbetuximab).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: CLDN18 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-07 22:22 | 3:10 | 4/0/0 | 5/0/0 | 0/0/0 | 75,691/4,426 | ollama / qwen3.8:27b-mtp-q8_0 | 4 | 0/4 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 5 matched, 5 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 4  ·  extracted 0  ·  needs review 4  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Lordick_2021 | irrelevant | 0 | 0 | The paper reports patient-reported outcomes (quality of life) from the FAST trial and does not contain any pharmacokinetic parameters or models for zolbetuximab. |
| popPK | Yamada_2025 | irrelevant | 0 | 0 | The study models the pharmacokinetics of 5-FU and oxaliplatin to assess drug-drug interactions, not the pharmacokinetic parameters of zolbetuximab itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bzolbetuximab%5D&amp;body=Drug%3A%20zolbetuximab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_zolbetuximab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 22:20 UTC</sub>
