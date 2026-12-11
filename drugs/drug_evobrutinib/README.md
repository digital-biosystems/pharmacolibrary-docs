<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Evobrutinib&quot;}]"></div>

# Evobrutinib

- **generic name:** Evobrutinib
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15170](https://go.drugbank.com/drugs/DB15170) · **PubChem:** none
- **molar mass:** 429.524 g/mol (C25H27N5O2) — DrugBank
- **groups:** investigational

## About

**Description.** Evobrutinib is under investigation in clinical trial NCT03934502 (Effect of Meal Composition and Timing on Evobrutinib Bioavailability).

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB15170">DrugBank DB15170</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| evobrutinib | parent | 429.524 | C25H27N5O2 | DrugBank | — | Papasouliotis_2022 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states target</sub> | [Papasouliotis_2022_nlmixr2lib](drugs/drug_evobrutinib/Evobrutinib_Papasouliotis2022_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Papasouliotis (2022) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> | [Papasouliotis_2021_PAGE_ARR](drugs/drug_evobrutinib/pd_Papasouliotis_2021_PAGE_ARR.md) | annualized relapse rate (ARR) at Week 48 ← evobrutinib AUC0-24,SS · inhibition effect | — | Orestis Papasouliotis et al., Phase III dose selection for evobrutini…, PAGE (2021) | — |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Papasouliotis_2021_PAGE_T1_Gd_lesions](drugs/drug_evobrutinib/pd_Papasouliotis_2021_PAGE_T1_Gd_lesions.md) | total number of gadolinium-enhancing (Gd+) lesions identified on T1-weighted magnetic resonance imaging (MRI) at Weeks 12 to 24 ← evobrutinib AUC0-24,SS · inhibition effect | — | Orestis Papasouliotis et al., Phase III dose selection for evobrutini…, PAGE (2021) | — |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Papasouliotis_2021_PAGE_T2_lesions](drugs/drug_evobrutinib/pd_Papasouliotis_2021_PAGE_T2_lesions.md) | total number of new or enlarging T2 lesions at Weeks 12 to 24 ← evobrutinib AUC0-24,SS · inhibition effect | — | Orestis Papasouliotis et al., Phase III dose selection for evobrutini…, PAGE (2021) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=evobrutinib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: BTK (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 12:03 | 0:17 | 1/0/0 | 0/3/0 | 0/0/0 | 7,927/2,193 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 17 matched, 17 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Papasouliotis_2021_PAGE | irrelevant | 2 | 0 | The paper describes an exposure-response analysis and PK model update but does not report specific numeric parameter values (CL, V, ka, etc.) for evobrutinib in the provided text; it references a previous population PK model [3] without restating the values. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bevobrutinib%5D&amp;body=Drug%3A%20evobrutinib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_evobrutinib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
