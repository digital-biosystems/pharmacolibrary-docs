<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Sutezolid&quot;}]"></div>

# Sutezolid

- **generic name:** Sutezolid
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11905](https://go.drugbank.com/drugs/DB11905) · **PubChem:** [CID 465951](https://pubchem.ncbi.nlm.nih.gov/compound/465951)
- **molar mass:** 353.41 g/mol (C16H20FN3O3S) — DrugBank
- **groups:** investigational

## About

**Description.** Sutezolid has been used in trials studying the treatment of Tuberculosis.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB11905">DrugBank DB11905</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Heinrich_2025_time_to_positivity](drugs/drug_sutezolid/pd_Heinrich_2025_time_to_positivity.md) | mycobacterial load ← sutezolid · direct linear effect | — | Heinrich N et al., Sutezolid in combination with bedaquili…, The Lancet. Infectious dise… (2025) | [10.1016/S1473-3099(25)00213-0](https://doi.org/10.1016/S1473-3099(25)00213-0) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Koele_2023_PAGE_TTP](drugs/drug_sutezolid/pd_Koele_2023_PAGE_TTP.md) | time-to-positivity ← sutezolid · direct linear effect | — | Simon E Koele et al., Population pharmacokinetics of sutezoli…, PAGE (2023) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 09:32 | 0:11 | 0/0/0 | 2/0/0 | 0/0/0 | 8,797/1,893 | einfracz / qwen3.8-27b | 2 | 1/1 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 11 matched, 11 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Koele_2023_PAGE.pdf` | Simon E Koele et al., Population pharmacokinetics of sutezoli…, PAGE (2023) | popPK | 10 |  |  | The paper describes a population PK model for sutezolid, but specific quantitative parameter estimates (CL, V, ka, etc.) are not listed in the provided text, likely residing in the full article or supplementary material. |

<sub>queue written 2026-12-07 09:32 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alsultan_2017 | irrelevant | 3 | 0 | The paper reports population PK parameters for AZD-5847, not sutezolid, which is used only as a comparator in simulations. |
| popPK | Boaretti_2026_PAGE | relevant | 8 | 0 | The paper models the pharmacokinetics of sutezolid in rabbits using a PBPK model and reports estimated parameters (clearance, absorption rate), but the specific numeric values are not present in the provided text (likely in tables/figures). |
| popPK | Fochesato_2023_PAGE | relevant | 9 | 2 | The paper describes a PBPK model for sutezolid in rabbits and mentions benchmarking with PK measurements, but specific quantitative parameter values (CL, V, etc.) for sutezolid are not explicitly listed in the provided text. |
| popPK | Heinrich_2025 | irrelevant | 4 | 2 | This is a dose-finding clinical trial reporting standard PK exposure metrics (AUC, Cmax) rather than quantitative compartmental parameters (CL, V, ka) or a population PK model. |
| popPK | Karpiuk_2017 | irrelevant | 0 | 0 | The paper is a review of new oxazolidinone agents in clinical trials and does not report original quantitative pharmacokinetic parameter values for sutezolid. |
| popPK | Kim_2020 | relevant | 8 | 1 | The study models sutezolid PK in non-human primates but the specific numeric parameter values are not present in the provided text, likely residing in figures or supplementary material. |
| popPK | Koele_2023_PAGE | relevant | 10 | 2 | The paper describes a population PK model for sutezolid, but specific quantitative parameter estimates (CL, V, ka, etc.) are not listed in the provided text, likely residing in the full article or supplementary material. |
| popPK | Koele_2025 | irrelevant | 0 | 0 | This is a pharmacodynamic study analyzing QTc prolongation, not a pharmacokinetic study reporting disposition parameters for sutezolid. |
| popPK | Patel_2024_PAGE | relevant | 4 | 0 | The paper describes a population PK model for sutezolid in humans and mice/rabbits, but no specific quantitative parameter values (CL, V, ka, etc.) are present in the provided text. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper is a review of TB chemotherapy progress that mentions Sutezolid as a new agent but provides no quantitative pharmacokinetic parameters. |
| popPK | Zhu_2014 | relevant | 8 | 2 | The study is a population PK/PD analysis for sutezolid in humans, but the specific PK parameter values (CL, V, etc.) are not explicitly listed in the provided abstract text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsutezolid%5D&amp;body=Drug%3A%20sutezolid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_sutezolid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
