<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;LetibotulinumtoxinA&quot;}]"></div>

# LetibotulinumtoxinA

- **generic name:** LetibotulinumtoxinA
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16820](https://go.drugbank.com/drugs/DB16820) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Botulinum_toxin">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Ojardias_2022_MAS](drugs/drug_letibotulinumtoxina/pd_Ojardias_2022_MAS.md) | change in MAS score from baseline ← letibotulinumtoxinA · delayed effect through transit (transduction) compartments | — | Ojardias E et al., Time course response after single injec…, Annals of physical and reha… (2022) | [10.1016/j.rehab.2021.101579](https://doi.org/10.1016/j.rehab.2021.101579) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 01:56 | 1:31 | 0/0/0 | 1/0/0 | 0/0/0 | 38,995/3,931 | einfracz / qwen3.8-27b | 1 | 1/0 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 16 matched, 9 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Rahman_2026.pdf` | Rahman E et al., Challenging Interchangeability: Dynamic…, Aesthetic plastic surgery (2026) | pd | 4 | [10.1007/s00266-026-05700-x](https://doi.org/10.1007/s00266-026-05700-x) | [41709018](https://www.ncbi.nlm.nih.gov/pubmed/41709018) | metadata signals extractable PD data (pharmacodynamicmodel) |

<sub>queue written 2026-12-13 01:56 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Choi_2026 | irrelevant | 0 | 0 | The study analyzes manufacturing characteristics and biological potency (LD50) of commercial BoNT/A formulations, but does not report pharmacokinetic disposition parameters for letibotulinumtoxinA. |
| popPK | Ojardias_2022 | irrelevant | 1 | 0 | The study is a pharmacodynamic meta-analysis of botulinum toxin effect on muscle spasticity (using MAS scores) rather than a pharmacokinetic study reporting disposition parameters (CL, V, ka) for letibotulinumtoxina. |
| popPK | Rahman_2026 | irrelevant | 0 | 0 | The study is a pharmacodynamic dose-response simulation and does not report quantitative pharmacokinetic disposition parameters (CL, V, t1/2) for letibotulinumtoxinA. |
| popPK | Rahman_2026_2 | irrelevant | 0 | 0 | The study is a computational simulation of pharmacodynamic effects (onset, duration, immunogenicity) and does not report quantitative pharmacokinetic disposition parameters (CL, V, etc.) for letibotulinumtoxinA. |
| popPK | unknown_2017 | irrelevant | 0 | 0 | no_text gate: only 20 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bletibotulinumtoxina%5D&amp;body=Drug%3A%20letibotulinumtoxina%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_letibotulinumtoxina%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
