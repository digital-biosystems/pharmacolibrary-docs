<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;BI-836880&quot;}]"></div>

# BI-836880

- **generic name:** BI-836880
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB17484](https://go.drugbank.com/drugs/DB17484) · **PubChem:** none

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Keller_2024_reference](drugs/drug_bi_836880/Bi836880_Keller2024_reference.md) | — | 1-compartment (no model) | 0 | Keller S et al., Comprehensive biomarker and modeling ap…, Journal of translational me… (2024) | [10.1186/s12967-024-05612-x](https://doi.org/10.1186/s12967-024-05612-x) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Keller_2024_Ang_2](drugs/drug_bi_836880/pd_Keller_2024_Ang_2.md) | free Ang-2 biomarker turnover ← BI 836880 | — | Keller S et al., Comprehensive biomarker and modeling ap…, Journal of translational me… (2024) | [10.1186/s12967-024-05612-x](https://doi.org/10.1186/s12967-024-05612-x) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Le_2022_Ang_2](drugs/drug_bi_836880/pd_Le_2022_Ang_2.md) | Ang-2 biomarker turnover ← BI 836880 | — | Le Tourneau C et al., Two phase I studies of BI 836880, a vas…, ESMO open (2022) | [10.1016/j.esmoop.2022.100576](https://doi.org/10.1016/j.esmoop.2022.100576) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 12:29 | 6:55 | 0/1/0 | 2/0/0 | 0/0/0 | 167,787/11,935 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 8 matched, 8 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Keller_2024 | irrelevant | 2 | 0 | The paper focuses on pharmacodynamic biomarkers and DCE-MRI, explicitly stating that PK data are published elsewhere and not the topic of this manuscript, with no quantitative PK parameters (CL, V, etc.) provided in the evidence. |
| popPK | Le_2022 | relevant | 9 | 2 | The paper describes a population PK model for BI 836880, but the specific numeric parameter values (CL, V, etc.) are not present in the provided text, likely residing in supplementary materials or figures. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbi_836880%5D&amp;body=Drug%3A%20bi_836880%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_bi_836880%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-13 12:27 UTC</sub>
