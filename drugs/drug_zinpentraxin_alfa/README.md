<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Zinpentraxin alfa&quot;}]"></div>

# Zinpentraxin alfa

- **generic name:** Zinpentraxin alfa
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14852](https://go.drugbank.com/drugs/DB14852) · **PubChem:** none

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 23:44 | 2:44 | 0/0/0 | 0/0/0 | 0/0/0 | 33,993/1,494 | einfracz / qwen3.8-27b | 2 | 1/1 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 9 matched, 9 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Mai_2024.pdf` | Mai TH et al., Comparative Pharmacokinetics and Safety…, Clinical pharmacology in dr… (2024) | popPK | 10 | [10.1002/cpdd.1403](https://doi.org/10.1002/cpdd.1403) | [38651245](https://pubmed.ncbi.nlm.nih.gov/38651245) | The paper is a PK study of zinpentraxin alfa in humans, but the provided evidence contains only qualitative descriptions (bioequivalence, higher exposure) without specific numeric parameter values (CL, V, t1/2, etc.). |

<sub>queue written 2026-12-13 23:44 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Dillingh_2013 | irrelevant | 0 | 0 | The study investigates PRM-151 (Pentraxin-2/SAP), not zinpentraxin_alfa. |
| popPK | Mai_2024 | relevant | 10 | 0 | The paper is a PK study of zinpentraxin alfa in humans, but the provided evidence contains only qualitative descriptions (bioequivalence, higher exposure) without specific numeric parameter values (CL, V, t1/2, etc.). |
| popPK | Richeldi_2024 | irrelevant | 0 | 0 | The paper is a Phase III clinical trial reporting efficacy (FVC decline) and safety outcomes, not pharmacokinetic parameters (CL, V, t1/2) for zinpentraxin alfa. |
| popPK | Verstovsek_2023 | irrelevant | 2 | 0 | The paper is a clinical efficacy trial for zinpentraxin alfa that mentions pharmacokinetics as a secondary endpoint, but the actual PK results are explicitly stated to be in the Online Supplementary Appendix, which is not provided in the evidence. |
| popPK | Xu_2018 | irrelevant | 0 | 0 | The study focuses on PRM-151 (Pentraxin-2), not zinpentraxin_alfa, and does not report quantitative PK parameters for the target drug. |
| popPK | van_2016 | irrelevant | 2 | 0 | The paper studies PRM-151 (recombinant human pentraxin-2), which is a different drug from zinpentraxin_alfa, and no quantitative PK parameters for zinpentraxin_alfa are provided. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bzinpentraxin_alfa%5D&amp;body=Drug%3A%20zinpentraxin_alfa%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_zinpentraxin_alfa%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
