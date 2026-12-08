<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A10B&quot;,&quot;href&quot;:&quot;atc/A10B.md&quot;},{&quot;label&quot;:&quot;enavogliflozin&quot;}]"></div>

# enavogliflozin

- **generic name:** enavogliflozin
- **ATC codes:** `A10BK09`
- **DrugBank:** [DB18970](https://go.drugbank.com/drugs/DB18970) · **PubChem:** none
- **molar mass:** 446.92 g/mol (C24H27ClO6) — DrugBank
- **groups:** investigational

## About

Enavogliflozin is a sodium-glucose co-transporter 2 inhibitor developed to treat diabetes and obesity. It is currently approved for use in South Korea and Ecuador, while applications are pending in several other countries.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q123598885](https://www.wikidata.org/wiki/Q123598885), [Wikipedia](https://en.wikipedia.org/wiki/Enavogliflozin?oldid=1365108491) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Yang_2026_PAGE_4_HbA1c](drugs/drug_enavogliflozin/pd_Yang_2026_PAGE_4_HbA1c.md) | change in HbA1c from baseline ← enavogliflozin · direct Emax (saturable) effect | — | Eunsol Yang et al., INTEGRATED POPULATION PHARMACOKINETIC-P…, PAGE (2026) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Yang_2026_PAGE_4_UGE24h](drugs/drug_enavogliflozin/pd_Yang_2026_PAGE_4_UGE24h.md) | change in UGE over 24 hours from baseline ← enavogliflozin · direct sigmoid Emax (Hill) effect | — | Eunsol Yang et al., INTEGRATED POPULATION PHARMACOKINETIC-P…, PAGE (2026) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 02:19 | 0:00 | 0/0/0 | 2/0/0 | 0/0/0 | 1,383/85 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 9 matched, 11 returned
- **screened:** 3  ·  **relevant:** 3
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Kim_2025_PAGE_2.pdf` | Yoonjin Kim et al., Pharmacokinetic Modeling of Enavogliflo…, PAGE (2025) | popPK | 10 |  |  | The paper is a population pharmacokinetic study of enavogliflozin, but specific numeric parameter values (CL, V, etc.) are not provided in the text or tables within the evidence, likely residing in supplementary material or figures not included. |

<sub>queue written 2026-12-07 02:19 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PD | Jang_2024 | not_relevant | 3 | 2 | The paper reports PK parameters and mentions that retinal concentrations remained above the IC50, but it does not provide the numeric value of the IC50 or any concentration-effect curve/relationship for enavogliflozin. |
| popPK | Jeong_2024 | relevant | 8 | 2 | The study reports PK parameters (AUC, Cmax) for enavogliflozin in humans, but specific numeric values are not present in the provided text, only qualitative trends and correlations. |
| PD | Jeong_2024 | not_relevant | 3 | 2 | The paper reports correlations between renal function (CrCL) and PD endpoints (UGE) but does not provide a concentration-effect or dose-response model with numeric PD parameters (e.g., Emax, EC50) for enavogliflozin. |
| popPK | Kang_2025 | relevant | 9 | 4 | The study reports a PBPK model for enavogliflozin with specific half-life and Tmax values for rat tissues, but lacks explicit clearance (CL) or volume (V) parameters. |
| popPK | Kim_2023 | relevant | 8 | 2 | The paper describes a PBPK model for enavogliflozin, but the specific quantitative parameter values (CL, V, etc.) are not present in the provided abstract text. |
| popPK | Kim_2025_PAGE_2 | relevant | 10 | 0 | The paper is a population pharmacokinetic study of enavogliflozin, but specific numeric parameter values (CL, V, etc.) are not provided in the text or tables within the evidence, likely residing in supplementary material or figures not included. |
| popPK | Kim_2026 | irrelevant | 2 | 0 | The study is a bioequivalence comparison reporting only geometric mean ratios (GMRs) and confidence intervals, without providing absolute quantitative disposition parameters (CL, V, t1/2) or a compartmental model for enavogliflozin. |
| popPK | Lee_2026 | irrelevant | 2 | 0 | The study reports bioequivalence ratios (GMR) for Cmax and AUC but does not provide absolute quantitative disposition parameters (CL, V, ka, t1/2) or a compartmental model. |
| popPK | Yang_2026_PAGE_4 | relevant | 10 | 2 | This is a population PK analysis of enavogliflozin in humans, but the specific numeric parameter values (CL, V, etc.) are not listed in the text, only qualitative model descriptions. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Benavogliflozin%5D&amp;body=Drug%3A%20enavogliflozin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_enavogliflozin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
