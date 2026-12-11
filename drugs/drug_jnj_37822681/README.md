<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;JNJ-37822681&quot;}]"></div>

# JNJ-37822681

- **generic name:** JNJ-37822681
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12579](https://go.drugbank.com/drugs/DB12579) · **PubChem:** [CID 16058752](https://pubchem.ncbi.nlm.nih.gov/compound/16058752)
- **molar mass:** 372.343 g/mol (C17H17F5N4) — DrugBank
- **groups:** investigational

## About

**Description.** JNJ-37822681 has been used in trials studying the treatment of Schizophrenia.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB12579">DrugBank DB12579</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Hoeben_2011_PAGE_D2_occupancy](drugs/drug_jnj_37822681/pd_Hoeben_2011_PAGE_D2_occupancy.md) | D2 occupancy in striatum ← JNJ-37822681 · direct sigmoid Emax (Hill) effect | — | Eef Hoeben et al., Population pharmacokinetic analysis of…, PAGE (2011) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=jnj_37822681).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: DRD2 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 02:23 | 0:04 | 0/0/0 | 1/0/0 | 0/0/0 | 6,328/639 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 11 matched, 11 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hoeben_2011_PAGE.pdf` | Eef Hoeben et al., Population pharmacokinetic analysis of…, PAGE (2011) | popPK | 9 |  |  | The paper describes a population PK study for JNJ-37822681 in humans, but the abstract only provides qualitative descriptions of the model and covariates without listing specific numeric parameter values (CL, V, etc.). |

<sub>queue written 2026-12-08 02:23 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Hoeben_2011_PAGE | relevant | 9 | 0 | The paper describes a population PK study for JNJ-37822681 in humans, but the abstract only provides qualitative descriptions of the model and covariates without listing specific numeric parameter values (CL, V, etc.). |
| popPK | Petersson_2012_PAGE | irrelevant | 2 | 0 | JNJ-37822681 is one of seven comparator compounds used to validate a pharmacodynamic model of prolactin elevation, and no specific quantitative PK parameter values are reported in the text. |
| popPK | Reddy_2012_PAGE | irrelevant | 0 | 0 | JNJ-37822681 is used in a PK-PD modeling study for D2 receptor occupancy, but no specific quantitative PK parameters (CL, V, ka) are reported in the evidence, and the primary focus is on the PD link rather than population PK estimation for this specific compound. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bjnj_37822681%5D&amp;body=Drug%3A%20jnj_37822681%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_jnj_37822681%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
