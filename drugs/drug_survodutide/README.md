<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Survodutide&quot;}]"></div>

# Survodutide

- **generic name:** Survodutide
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB18989](https://go.drugbank.com/drugs/DB18989) · **PubChem:** none
- **groups:** investigational

## About

**Description.** Survodutide is under investigation in clinical trial NCT06077864 (A Study to Test the Effect of Survodutide (BI 456906) on Cardiovascular Safety in People With Overweight or Obesity (SYNCHRONIZE™ - CVOT)).

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB18989">DrugBank DB18989</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Vasyutin_2026_PAGE_histological_improvement](drugs/drug_survodutide/pd_Vasyutin_2026_PAGE_histological_improvement.md) | improvement in liver histological findings defined as (i) decrease of at least two points in nonalcoholic fatty liver disease activity score (NAS), with at least one point decrease in NAS sub-score for lobular inflammation or ballooning and (ii) no worsening of fibrosis, defined as an absence of any increase in the fibrosis stage ← survodutide · categorical (graded) response model | — | Igor Vasyutin et al., The Decision-Equivalence Metric (DEM) M…, PAGE (2026) | — |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Vasyutin_2026_PAGE_ELF](drugs/drug_survodutide/pd_Vasyutin_2026_PAGE_ELF.md) | enhanced liver fibrosis ← survodutide · inhibition effect | — | Igor Vasyutin et al., The Decision-Equivalence Metric (DEM) M…, PAGE (2026) | — |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Vasyutin_2026_PAGE_PRO_C3](drugs/drug_survodutide/pd_Vasyutin_2026_PAGE_PRO_C3.md) | propeptide of type III collagen ← survodutide · inhibition effect | — | Igor Vasyutin et al., The Decision-Equivalence Metric (DEM) M…, PAGE (2026) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 00:52 | 0:04 | 0/0/0 | 1/2/0 | 0/0/0 | 6,981/944 | einfracz / qwen3.8-27b | 6 | 2/5 | 5/1 | 0 |

## Coverage

- **PubMed hits:** 9 matched, 9 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Blüher_2024 | irrelevant | 2 | 0 | The paper is a Phase II efficacy trial reporting HbA1c and bodyweight outcomes, and while it mentions PK endpoints (steady state/dose proportionality), no quantitative PK parameter values (CL, V, t1/2) are provided in the text. |
| popPK | Blüher_2024_2 | irrelevant | 0 | 0 | The paper is a correction notice for a clinical trial and contains no pharmacokinetic data or quantitative disposition parameters for survodutide. |
| PD | Blüher_2024_2 | not_relevant | 0 | 0 | The text is a correction notice for a typographical error in a graphical abstract and does not contain any data, models, or numeric PD parameters. |
| popPK | Doiron_2025 | irrelevant | 0 | 0 | The study investigates hydrogen sulfide bioavailability in HFpEF models and uses survodutide only as a therapeutic intervention without reporting any pharmacokinetic parameters for it. |
| popPK | Doiron_2025_2 | irrelevant | 0 | 0 | The study focuses on hydrogen sulfide bioavailability and HFpEF pathophysiology, using survodutide only as a therapeutic agent in a combination therapy model without reporting any pharmacokinetic parameters for it. |
| popPK | Ma_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of orforglipron, not survodutide. |
| popPK | Min_2025 | irrelevant | 0 | 0 | The paper is a review of GLP-1 RAs (exenatide, liraglutide, dulaglutide, semaglutide, tirzepatide) and does not mention or report pharmacokinetic parameters for survodutide. |
| PD | Min_2025 | not_relevant | 0 | 0 | The paper is a review of GLP-1 RAs and tirzepatide, focusing on PK and DDIs; it does not mention or provide data for survodutide. |
| popPK | Pratt_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for orforglipron, not survodutide. |
| popPK | Vasyutin_2026_PAGE | irrelevant | 0 | 0 | The paper evaluates biomarker surrogacy (PRO C3, ELF) using PK/PD models of biomarkers, not the PK parameters of the drug survodutide itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsurvodutide%5D&amp;body=Drug%3A%20survodutide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_survodutide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
