<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Rusfertide&quot;}]"></div>

# Rusfertide

- **generic name:** Rusfertide
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB17724](https://go.drugbank.com/drugs/DB17724) · **PubChem:** none

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Modi_2024_2_TSAT](drugs/drug_rusfertide/pd_Modi_2024_2_TSAT.md) | transferrin-iron saturation ← rusfertide · direct linear effect | — | Modi NB et al., Pharmacokinetics and Pharmacodynamics o…, Drugs in R&D (2024) | [10.1007/s40268-024-00497-z](https://doi.org/10.1007/s40268-024-00497-z) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Modi_2024_2_serum_iron](drugs/drug_rusfertide/pd_Modi_2024_2_serum_iron.md) | serum iron ← rusfertide · direct linear effect | — | Modi NB et al., Pharmacokinetics and Pharmacodynamics o…, Drugs in R&D (2024) | [10.1007/s40268-024-00497-z](https://doi.org/10.1007/s40268-024-00497-z) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 21:38 | 2:23 | 0/0/0 | 2/0/0 | 0/0/0 | 68,687/3,817 | einfracz / qwen3.8-27b | 2 | 2/0 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 7 matched, 7 returned
- **screened:** 2  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Modi_2024.pdf` | Modi NB et al., Pharmacokinetics, pharmacodynamics, and…, European journal of haemato… (2024) | popPK | 9 | [10.1111/ejh.14243](https://doi.org/10.1111/ejh.14243) | [38785334](https://pubmed.ncbi.nlm.nih.gov/38785334) | The study reports PK parameters for rusfertide in humans, but the specific numeric values for clearance, volume, and half-life are not provided in the text, only qualitative trends and Cmax/Tmax ranges. |

<sub>queue written 2026-12-13 21:38 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Modi_2024 | relevant | 9 | 2 | The study reports PK parameters for rusfertide in humans, but the specific numeric values for clearance, volume, and half-life are not provided in the text, only qualitative trends and Cmax/Tmax ranges. |
| popPK | Modi_2025 | irrelevant | 2 | 1 | The study is a Thorough QT (TQT) safety assessment that reports only Cmax and Tmax, lacking the quantitative disposition parameters (CL, V, ka, half-life) or compartmental models required for PK extraction. |
| popPK | Modi_2025_2 | relevant | 9 | 4 | The study reports multiple-dose PK parameters (Cmax, AUC, half-life, clearance, volume) for rusfertide in humans, but the specific numeric values for clearance, volume, and half-life are in Table 1 which is not included in the evidence (only Cmax and AUC ratios/means are visible). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brusfertide%5D&amp;body=Drug%3A%20rusfertide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_rusfertide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
