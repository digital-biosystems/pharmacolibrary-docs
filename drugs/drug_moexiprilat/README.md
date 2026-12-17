<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Moexiprilat&quot;}]"></div>

# Moexiprilat

- **generic name:** Moexiprilat
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14210](https://go.drugbank.com/drugs/DB14210) · **PubChem:** none
- **molar mass:** 470.5149 g/mol (C25H30N2O7) — DrugBank

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Cawello_2002_ACE_inhibition](drugs/drug_moexiprilat/pd_Cawello_2002_ACE_inhibition.md) | ACE inhibition ← moexiprilat · direct sigmoid Emax (Hill) effect | — | Cawello W et al., Moexipril shows a long duration of acti…, International journal of cl… (2002) | [10.5414/cpp40009](https://doi.org/10.5414/cpp40009) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 18:12 | 1:39 | 0/0/0 | 1/0/0 | 0/0/0 | 21,565/2,145 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 7 matched, 7 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Cawello_2002.pdf` | Cawello W et al., Moexipril shows a long duration of acti…, International journal of cl… (2002) | popPK | 9 | [10.5414/cpp40009](https://doi.org/10.5414/cpp40009) | [11837383](https://pubmed.ncbi.nlm.nih.gov/11837383) | The study reports quantitative PK parameters (t1/2, Cmax, AUC ratios, tmax) for moexiprilat in humans, but specific clearance (CL) and volume (V) values are not explicitly listed in the provided text. |

<sub>queue written 2026-12-15 18:12 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Cawello_2002 | relevant | 9 | 4 | The study reports quantitative PK parameters (t1/2, Cmax, AUC ratios, tmax) for moexiprilat in humans, but specific clearance (CL) and volume (V) values are not explicitly listed in the provided text. |
| popPK | Edling_1995 | irrelevant | 0 | 0 | The study focuses on pharmacodynamics (ACE inhibition, blood pressure, angiotensin levels) and does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for moexiprilat. |
| popPK | Friehe_1997 | irrelevant | 0 | 0 | The paper reports pharmacodynamic (blood pressure) and toxicological data, but does not provide quantitative pharmacokinetic parameters (CL, V, ka, etc.) for moexiprilat. |
| popPK | Song_2002 | irrelevant | 1 | 0 | The paper is a review that discusses moexipril qualitatively but does not provide specific quantitative pharmacokinetic parameter values (CL, V, etc.) in the provided text. |
| popPK | Van_1993 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of warfarin in the presence of moexipril, not the pharmacokinetic parameters of moexipril itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmoexiprilat%5D&amp;body=Drug%3A%20moexiprilat%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_moexiprilat%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
