<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01X&quot;,&quot;href&quot;:&quot;atc/L01X.md&quot;},{&quot;label&quot;:&quot;axicabtagene ciloleucel&quot;}]"></div>

# axicabtagene ciloleucel

- **generic name:** axicabtagene ciloleucel
- **ATC codes:** `L01XL03`, `L01XX70`
- **DrugBank:** [DB13915](https://go.drugbank.com/drugs/DB13915) · **PubChem:** none
- **groups:** approved, investigational

## About

Axicabtagene ciloleucel is an antineoplastic cell therapy that treats follicular lymphoma and diffuse large B-cell lymphoma. It is authorised in the European Union.

<small>⚠️ **Unverified** — written by `qwen3.8-27b` from general knowledge (no Wikidata entry found) and the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [McLaughlin_2026_PAGE_SPD](drugs/drug_axicabtagene_ciloleucel/pd_McLaughlin_2026_PAGE_SPD.md) | sum of the product of diameters ← axicabtagene_ciloleucel · disease-progression model | — | Anna Mc Laughlin et al., A MECHANISM-BASED PARSIMONIOUS CAR-T CE…, PAGE (2026) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=axicabtagene_ciloleucel).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: CD19 (car t-cell therapy).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-06 23:36 | 0:07 | 0/0/0 | 1/0/0 | 0/0/0 | 8,066/1,402 | einfracz / qwen3.8-27b | 6 | 0/4 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 11 matched, 11 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `McLaughlin_2026_PAGE.pdf` | Anna Mc Laughlin et al., A MECHANISM-BASED PARSIMONIOUS CAR-T CE…, PAGE (2026) | popPK | 10 |  |  | The paper describes a population PK model for axicabtagene ciloleucel, but no specific numeric parameter values (CL, V, etc.) are present in the provided evidence. |

<sub>queue written 2026-12-06 23:36 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Altrock_2026 | irrelevant | 1 | 0 | The text is an editorial summary of a PK/PD modeling study but contains no quantitative pharmacokinetic parameter values (CL, V, etc.) for axicabtagene ciloleucel. |
| popPK | Chartier_2024 | relevant | 10 | 2 | The paper describes a population cellular kinetic model for axicabtagene_ciloleucel, but the specific numeric parameter values (e.g., growth rates, clearance) are not present in the provided abstract text. |
| popPK | Elsawy_2022 | irrelevant | 0 | 0 | The paper reports patient-reported outcomes (quality of life) for axicabtagene ciloleucel, not pharmacokinetic parameters. |
| popPK | McLaughlin_2026_PAGE | relevant | 10 | 2 | The paper describes a population PK model for axicabtagene ciloleucel, but no specific numeric parameter values (CL, V, etc.) are present in the provided evidence. |
| popPK | Pomeroy_2026 | relevant | 8 | 0 | The paper describes a population PK/PD model for axicabtagene ciloleucel, but the specific numeric parameter values are not present in the provided evidence. |
| popPK | Scordo_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters (AUC) for the lymphodepleting chemotherapy agent fludarabine, not for the subject drug axicabtagene_ciloleucel. |
| popPK | Sánchez-Salinas_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for fludarabine (the lymphodepleting chemotherapy), not for axicabtagene_ciloleucel. |
| popPK | Varela-González-Aller_2025 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for fludarabine (the lymphodepleting agent), not for axicabtagene_ciloleucel, which is only a covariate/comparator in the model. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Baxicabtagene_ciloleucel%5D&amp;body=Drug%3A%20axicabtagene_ciloleucel%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_axicabtagene_ciloleucel%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
