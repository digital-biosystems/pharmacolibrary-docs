<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;BMS-986020&quot;}]"></div>

# BMS-986020

- **generic name:** BMS-986020
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14948](https://go.drugbank.com/drugs/DB14948) · **PubChem:** none
- **molar mass:** 482.536 g/mol (C29H26N2O5) — DrugBank

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Ruzza_2023_Ca2_mobilization](drugs/drug_bms_986020/pd_Ruzza_2023_Ca2_mobilization.md) | LPA concentration–response curve (calcium mobilization) in CHOLPA1 cells in the absence and presence of BMS-986020 (antagonism) ← BMS-986020 · direct sigmoid Emax (Hill) effect | — | Ruzza C et al., Frontiers in pharmacology (2023) | [10.3389/fphar.2023.1267414](https://doi.org/10.3389/fphar.2023.1267414) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Ruzza_2023_Ca2_mobilization_2](drugs/drug_bms_986020/pd_Ruzza_2023_Ca2_mobilization_2.md) | LPA concentration–response curve (calcium mobilization) in CHOLPA2 cells in the absence and presence of BMS-986020 (antagonism) ← BMS-986020 · direct sigmoid Emax (Hill) effect | — | Ruzza C et al., Frontiers in pharmacology (2023) | [10.3389/fphar.2023.1267414](https://doi.org/10.3389/fphar.2023.1267414) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Ruzza_2023_DMR](drugs/drug_bms_986020/pd_Ruzza_2023_DMR.md) | Dynamic mass redistribution response to BMS-986020 in CHOLPA1 cells (inverse agonism, peak picometer modification) ← BMS-986020 · direct sigmoid Emax (Hill) effect | — | Ruzza C et al., Frontiers in pharmacology (2023) | [10.3389/fphar.2023.1267414](https://doi.org/10.3389/fphar.2023.1267414) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Ruzza_2023_DMR_2](drugs/drug_bms_986020/pd_Ruzza_2023_DMR_2.md) | LPA concentration–response curve (DMR) in CHOLPA1 cells in the absence and presence of BMS-986020 (antagonism) ← BMS-986020 · direct sigmoid Emax (Hill) effect | — | Ruzza C et al., Frontiers in pharmacology (2023) | [10.3389/fphar.2023.1267414](https://doi.org/10.3389/fphar.2023.1267414) |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=bms_986020).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `SLCO1B1` inhibitor, `SLCO1B3` inhibitor | not captured |
| excretion | kidney | `ABCC4` inhibitor | not captured |
| excretion | liver | `ABCB11` inhibitor, `ABCC4` inhibitor | not captured |

<sub>Actors without a tissue in the table: LPAR1 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 09:32 | 5:33 | 0/0/0 | 4/0/0 | 0/0/0 | 49,834/3,250 | einfracz / kimi-k3.1-pro | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 6 matched, 6 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Cheng_2021 | irrelevant | 1 | 0 | The paper focuses on BMS-986278, with BMS-986020 mentioned only as the starting clinical compound for SAR studies, and no quantitative PK parameters for BMS-986020 are provided. |
| popPK | Gill_2022 | irrelevant | 1 | 0 | Mechanistic in-vitro hepatobiliary toxicity study with transporter IC50 values only; no quantitative PK disposition parameters for BMS-986020 are reported. |
| popPK | Ruzza_2023 | irrelevant | 0 | 0 | In vitro pharmacodynamic characterization of LPA receptor antagonists in CHO cells; no pharmacokinetic or disposition parameters for BMS-986020 are reported. |
| popPK | Swaminathan_2023 | irrelevant | 0 | 0 | This is an external-control-arm efficacy analysis of FVC outcomes in IPF, with no pharmacokinetic or disposition parameters for BMS-986020. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbms_986020%5D&amp;body=Drug%3A%20bms_986020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_bms_986020%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
