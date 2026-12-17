<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Faropenem medoxomil&quot;}]"></div>

# Faropenem medoxomil

- **generic name:** Faropenem medoxomil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB05659](https://go.drugbank.com/drugs/DB05659) · **PubChem:** [CID 6918218](https://pubchem.ncbi.nlm.nih.gov/compound/6918218)
- **molar mass:** 397.4 g/mol (C17H19NO8S) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Faropenem">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Gill_2010_survival](drugs/drug_faropenem_medoxomil/pd_Gill_2010_survival.md) | survival ← faropenem · direct sigmoid Emax (Hill) effect | — | Gill SC et al., Pharmacokinetic-pharmacodynamic assessm…, Antimicrobial agents and ch… (2010) | [10.1128/AAC.00737-08](https://doi.org/10.1128/AAC.00737-08) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 16:31 | 3:14 | 0/0/0 | 1/0/0 | 0/0/0 | 23,735/2,558 | einfracz / qwen3.8-27b | 1 | 1/0 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 8 matched, 6 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Faqi_2010.pdf` | Faqi AS et al., Juvenile toxicity study of faropenem me…, Reproductive toxicology (El… (2010) | popPK | 8 | [10.1016/j.reprotox.2010.07.010](https://doi.org/10.1016/j.reprotox.2010.07.010) | [20708074](https://pubmed.ncbi.nlm.nih.gov/20708074) | The study reports pharmacokinetic parameters (AUC, Tmax, Cmax) for faropenem medoxomil in dogs, but the specific numeric values are not present in the provided evidence text. |
| `Gill_2010.pdf` | Gill SC et al., Pharmacokinetic-pharmacodynamic assessm…, Antimicrobial agents and ch… (2010) | popPK | 8 | [10.1128/AAC.00737-08](https://doi.org/10.1128/AAC.00737-08) | [20145081](https://pubmed.ncbi.nlm.nih.gov/20145081) | The study reports PK-PD relationships and efficacy metrics (ED50, Emax) for faropenem in mice, but specific quantitative disposition parameters (CL, V, ka) are not explicitly listed in the provided text. |

<sub>queue written 2026-12-15 16:31 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Faqi_2010 | relevant | 8 | 2 | The study reports pharmacokinetic parameters (AUC, Tmax, Cmax) for faropenem medoxomil in dogs, but the specific numeric values are not present in the provided evidence text. |
| popPK | Gill_2010 | relevant | 8 | 2 | The study reports PK-PD relationships and efficacy metrics (ED50, Emax) for faropenem in mice, but specific quantitative disposition parameters (CL, V, ka) are not explicitly listed in the provided text. |
| popPK | Kuang_2024 | irrelevant | 0 | 0 | The paper describes a computational model for predicting microbe-drug associations and does not contain any pharmacokinetic data for faropenem_medoxomil. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfaropenem_medoxomil%5D&amp;body=Drug%3A%20faropenem_medoxomil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_faropenem_medoxomil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
