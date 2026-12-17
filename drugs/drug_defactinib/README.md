<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Defactinib&quot;}]"></div>

# Defactinib

- **generic name:** Defactinib
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12282](https://go.drugbank.com/drugs/DB12282) · **PubChem:** [CID 25117126](https://pubchem.ncbi.nlm.nih.gov/compound/25117126)
- **molar mass:** 510.5 g/mol (C20H21F3N8O3S) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Defactinib">Wikipedia</a></small></p>

## popPK records

_not available_

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=defactinib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `UGT1A1` inhibitor | not captured |
| metabolism | small intestine | `UGT1A1` inhibitor | not captured |

<sub>Actors without a tissue in the table: PTK2 (inhibitor), PTK2B (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-17 03:13 | 1:05 | 0/0/0 | 0/0/0 | 0/0/0 | 1,834/140 | einfracz / qwen4.0-35b | 6 | 1/5 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 17 matched, 17 returned
- **screened:** 6  ·  **relevant:** 2
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hallur_2018.pdf` | Hallur G et al., LC-ESI-MS/MS determination of defactini…, Journal of pharmaceutical a… (2018) | popPK | 5 | [10.1016/j.jpba.2017.11.022](https://doi.org/10.1016/j.jpba.2017.11.022) | [29145097](https://pubmed.ncbi.nlm.nih.gov/29145097) | The paper describes a bioanalytical method applied to a PK study in mice, but no quantitative PK parameter values (CL, V, t½, AUC, etc.) are present in the provided evidence. |
| `Jones_2015.pdf` | Jones SF et al., A phase I study of VS-6063, a second-ge…, Investigational new drugs (2015) | popPK | 5 | [10.1007/s10637-015-0282-y](https://doi.org/10.1007/s10637-015-0282-y) | [26334219](https://pubmed.ncbi.nlm.nih.gov/26334219) | This is a phase I PK study of defactinib in humans with single-dose and steady-state PK assessments, but no numeric PK parameter values (CL, V, t1/2, Cmax, AUC) are present in the provided evidence — they are likely in tables/figures not included. |
| `Praveen_2026.pdf` | Praveen K et al., Simultaneous Estimation of Avutometinib…, Biomedical chromatography :… (2026) | popPK | 5 | [10.1002/bmc.70580](https://doi.org/10.1002/bmc.70580) | [42517868](https://pubmed.ncbi.nlm.nih.gov/42517868) | The study is a rat PK study of defactinib after oral administration, but no numeric PK parameter values (CL, V, t½, AUC, Cmax, etc.) are present in the provided evidence — they likely reside in tables or figures not included here. |

<sub>queue written 2026-12-17 03:13 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Cai_2026 | irrelevant | 0 | 0 | Defactinib is only used as a reference/comparator compound; the study focuses on novel derivatives (DF4) with no PK parameters reported for defactinib. |
| popPK | Del_2026 | irrelevant | 2 | 1 | This is a tissue-penetration/window-of-opportunity study reporting spot drug concentrations in tumor and brain tissue, not population-PK or compartmental disposition parameters (no CL, V, Q, ka, or half-life); no PK model is fitted. |
| popPK | Geisler_2025 | irrelevant | 0 | 0 | This is an in-vitro cytotoxicity study of FAK inhibitors on pancreatic cancer cell lines; no pharmacokinetic parameters or disposition data for defactinib are reported. |
| popPK | Guo_2023 | irrelevant | 0 | 0 | This is a molecular docking and dynamics study of defactinib's binding to FAK; no pharmacokinetic parameters or disposition data are reported. |
| popPK | Hallur_2018 | irrelevant | 5 | 1 | The paper describes a bioanalytical method applied to a PK study in mice, but no quantitative PK parameter values (CL, V, t½, AUC, etc.) are present in the provided evidence. |
| popPK | Ijad_2026 | irrelevant | 1 | 0 | This is a preclinical efficacy study of defactinib/VS-4718 combined with avutometinib in meningioma xenografts; only spot plasma/tumor concentrations and Kp ratios are reported, with no compartmental PK or population-PK parameters for defactinib. |
| popPK | Jones_2015 | relevant | 5 | 1 | This is a phase I PK study of defactinib in humans with single-dose and steady-state PK assessments, but no numeric PK parameter values (CL, V, t1/2, Cmax, AUC) are present in the provided evidence — they are likely in tables/figures not included. |
| PGx | Ning_2026 | not_relevant | 3 | 2 | The paper examines TP53 genotype-dependent differences in combination efficacy (synergy/antagonism) of defactinib with MDM2 inhibitors in mesothelioma cell lines, but does not report a pharmacogenomic effect on a defined PK or PD parameter (e.g., IC50 shift, AUC, Cmax) of defactinib itself; defactinib's growth inhibition and FAK dephosphorylation were genotype-independent. |
| popPK | Praveen_2026 | relevant | 5 | 1 | The study is a rat PK study of defactinib after oral administration, but no numeric PK parameter values (CL, V, t½, AUC, Cmax, etc.) are present in the provided evidence — they likely reside in tables or figures not included here. |
| popPK | Sbrana_2023 | irrelevant | 0 | 0 | This is a mechanistic/efficacy study of defactinib in CLL (in vitro viability and in vivo mouse model); no pharmacokinetic parameters (CL, V, Q, ka, half-life) are reported for defactinib or any metabolite. |
| PGx | Zauderer_2024 | not_relevant | 1 | 0 | This is a clinical efficacy trial of defactinib in NF2-altered tumors; it reports ORR/PFS/toxicity outcomes, not a pharmacogenomic effect on a PK or PD parameter (no gene-variant-driven change in AUC, Cmax, clearance, or PD biomarker quantified). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdefactinib%5D&amp;body=Drug%3A%20defactinib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_defactinib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
