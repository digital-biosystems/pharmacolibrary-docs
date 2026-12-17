<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Sapitinib&quot;}]"></div>

# Sapitinib

- **generic name:** Sapitinib
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12183](https://go.drugbank.com/drugs/DB12183) · **PubChem:** [CID 11488320](https://pubchem.ncbi.nlm.nih.gov/compound/11488320)
- **molar mass:** 473.93 g/mol (C23H25ClFN5O3) — DrugBank

## popPK records

_not available_

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=sapitinib).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: EGFR (inhibitor), ERBB2 (inhibitor), ERBB3 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 17:59 | 5:05 | 0/0/0 | 0/0/0 | 0/0/0 | 130,385/2,720 | einfracz / qwen3.8-27b | 5 | 4/1 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 17 matched, 15 returned
- **screened:** 5  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Attwa_2023 | irrelevant | 2 | 8 | The study reports in vitro intrinsic clearance and half-life in human liver microsomes, which are mechanistic/metabolic parameters rather than in vivo population pharmacokinetic parameters (CL, V, Q, ka). |
| popPK | Cronise_2019 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of drug efficacy in canine cell lines and does not report pharmacokinetic parameters for sapitinib. |
| popPK | Ferraro_2023 | irrelevant | 0 | 0 | The paper describes a machine learning model for predicting drug sensitivity in cancer cell lines and does not report pharmacokinetic parameters for sapitinib. |
| PGx | Gao_2020 | not_relevant | 0 | 0 | The study investigates the reversal of drug resistance by sapitinib in cell lines, not the effect of a human gene variant on sapitinib's PK or PD parameters. |
| popPK | Puvanenthiran_2016 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic/cytotoxicity assay on cell lines, not a pharmacokinetic study reporting disposition parameters for sapitinib. |
| popPK | Scheipl_2016 | irrelevant | 0 | 0 | The paper is an in-vitro and in-vivo efficacy study of sapitinib in chordoma models, reporting EC50 and tumor growth data, but it does not contain any pharmacokinetic parameters (CL, V, ka, etc.). |
| PGx | Singla_2020 | not_relevant | 0 | 0 | The text is a general review of HER2 TKIs and their mechanism of action in overcoming resistance, containing no specific pharmacogenomic data or PK/PD parameter changes for sapitinib. |
| PGx | Wang_2025 | not_relevant | 2 | 1 | The paper mentions sapitinib in the context of predicted chemotherapeutic efficacy based on risk stratification, but does not report specific pharmacogenomic effects on PK or PD parameters. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The paper is a bioinformatics study on lung cancer prognosis and drug sensitivity prediction, not a pharmacokinetic study of sapitinib. |
| popPK | Zhao_2025 | irrelevant | 0 | 0 | The paper is a bioinformatics study on rectal adenocarcinoma prognosis that uses sapitinib only as a drug in a sensitivity analysis (IC50 prediction), not as a subject of pharmacokinetic study. |
| popPK | Zhao_2026 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic analysis of HER2 variants and drug response (cell viability AUC), not a pharmacokinetic study reporting disposition parameters like clearance or volume for sapitinib. |
| PGx | Zhao_2026 | not_relevant | 2 | 5 | The paper reports an association between HER2 variant phosphorylation levels and sapitinib drug response (AUC ratio), but it does not report a pharmacogenomic effect based on a specific gene variant/genotype/phenotype on a PK or PD parameter. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsapitinib%5D&amp;body=Drug%3A%20sapitinib%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_sapitinib%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
