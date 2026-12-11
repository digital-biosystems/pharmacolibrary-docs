<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;ONO-5334&quot;}]"></div>

# ONO-5334

- **generic name:** ONO-5334
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB19206](https://go.drugbank.com/drugs/DB19206) · **PubChem:** none
- **molar mass:** 438.59 g/mol (C21H34N4O4S) — DrugBank
- **groups:** investigational

## About

**Description.** ONO-5334 is under investigation in clinical trial NCT00532337 (Controlled Study of ONO-5334 in Postmenopausal Women With Osteopenia or Osteoporosis).

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB19206">DrugBank DB19206</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Hasegawa_2014_PAGE_BMD](drugs/drug_ono_5334/pd_Hasegawa_2014_PAGE_BMD.md) | bone mineral density ← ONO-5334 · model not identified | — | Chihiro Hasegawa et al., Modeling & simulation of ONO-5334, a ca…, PAGE (2014) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Hasegawa_2014_PAGE_serum_bone_resorption_markers](drugs/drug_ono_5334/pd_Hasegawa_2014_PAGE_serum_bone_resorption_markers.md) | serum bone resorption markers ← ONO-5334 · indirect response — drug inhibits the production of serum bone resorption markers | — | Chihiro Hasegawa et al., Modeling & simulation of ONO-5334, a ca…, PAGE (2014) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=ono_5334).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: CTSK (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 22:37 | 0:09 | 0/0/0 | 2/0/0 | 0/0/0 | 6,243/1,318 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 15 matched, 15 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hasegawa_2014_PAGE.pdf` | Chihiro Hasegawa et al., Modeling & simulation of ONO-5334, a ca…, PAGE (2014) | popPK | 8 |  |  | The paper describes a population PK-PD model for ONO-5334, but the specific numeric parameter values (CL, V, etc.) are not provided in the extracted text or abstract. |

<sub>queue written 2026-12-07 22:36 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Hasegawa_2014_PAGE | relevant | 8 | 0 | The paper describes a population PK-PD model for ONO-5334, but the specific numeric parameter values (CL, V, etc.) are not provided in the extracted text or abstract. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bono_5334%5D&amp;body=Drug%3A%20ono_5334%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ono_5334%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
