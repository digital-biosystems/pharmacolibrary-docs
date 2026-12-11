<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;TBA-7371&quot;}]"></div>

# TBA-7371

- **generic name:** TBA-7371
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16243](https://go.drugbank.com/drugs/DB16243) · **PubChem:** none
- **molar mass:** 355.398 g/mol (C18H21N5O3) — DrugBank
- **groups:** investigational

## About

**Description.** TBA-7371 is under investigation in clinical trial NCT04176250 (Early Bactericidal Activity of TBA-7371 in Pulmonary Tuberculosis).

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB16243">DrugBank DB16243</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Watson_2024_PAGE_CFB_TTP](drugs/drug_tba_7371/pd_Watson_2024_PAGE_CFB_TTP.md) | change from baseline (CFB) in time to positivity (TTP) ← TBA-7371 · direct Emax (saturable) effect | — | Shayne Watson et al., Population PK and PKPD modeling of TBA-…, PAGE (2024) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Watson_2024_PAGE_CFB_log10_CFU](drugs/drug_tba_7371/pd_Watson_2024_PAGE_CFB_log10_CFU.md) | change from baseline (CFB) in log10 colony forming units (CFU) ← TBA-7371 · direct Emax (saturable) effect | — | Shayne Watson et al., Population PK and PKPD modeling of TBA-…, PAGE (2024) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 07:28 | 0:11 | 0/0/0 | 2/0/0 | 0/0/0 | 7,710/2,335 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 2 matched, 2 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Watson_2024_PAGE.pdf` | Shayne Watson et al., Population PK and PKPD modeling of TBA-…, PAGE (2024) | popPK | 10 |  |  | The paper describes a population PK model for tba_7371 in humans but does not list the specific numeric values for CL, V, or Q in the text, only PK/PD EC90 values. |

<sub>queue written 2026-12-07 07:28 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Watson_2024_PAGE | relevant | 10 | 4 | The paper describes a population PK model for tba_7371 in humans but does not list the specific numeric values for CL, V, or Q in the text, only PK/PD EC90 values. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btba_7371%5D&amp;body=Drug%3A%20tba_7371%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tba_7371%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
