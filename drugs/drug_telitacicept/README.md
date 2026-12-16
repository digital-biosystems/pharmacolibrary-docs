<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;telitacicept&quot;}]"></div>

# telitacicept

- **generic name:** telitacicept
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB18312](https://go.drugbank.com/drugs/DB18312) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Telitacicept">Wikipedia</a></small></p>

## popPK records

_not available_

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 00:39 | 19:14 | 0/0/0 | 0/0/0 | 0/0/0 | 524,729/44,065 | einfracz / qwen3.8-27b | 25 | 0/25 | 25/0 | 0 |

## Coverage

- **PubMed hits:** 45 matched, 45 returned
- **screened:** 25  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Chen_2023 | irrelevant | 0 | 0 | This is a clinical efficacy and safety study for systemic lupus erythematosus, not a pharmacokinetic study reporting quantitative disposition parameters like clearance or volume. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | The paper is a clinical case report evaluating the efficacy of telitacicept for interstitial lung disease and does not report any pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Chen_2025_2 | irrelevant | 0 | 0 | The paper is a clinical case report focusing on therapeutic efficacy for optic neuritis, containing no pharmacokinetic data, parameters, or modeling for telitacicept. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The paper is a clinical efficacy and safety study reporting proteinuria and immune markers, with no pharmacokinetic parameters (CL, V, ka) for telitacicept. |
| popPK | Cheng_2024 | irrelevant | 0 | 0 | The study is a clinical efficacy and safety trial evaluating therapeutic outcomes in SLE patients, not a pharmacokinetic study, and contains no PK parameter values. |
| popPK | Fan_2024 | irrelevant | 0 | 0 | The paper is a clinical observational study on disease activity (LLDAS) and efficacy, not a pharmacokinetic study. |
| popPK | Fan_2024_2 | irrelevant | 0 | 0 | The paper is a case report and literature review focusing on clinical efficacy for lupus hepatitis and does not contain pharmacokinetic parameters or modeling data for telitacicept. |
| popPK | Fang_2025 | irrelevant | 0 | 0 | The study is a clinical efficacy trial for myasthenia gravis and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for telitacicept. |
| popPK | Gao_2025 | irrelevant | 0 | 0 | The study is a clinical efficacy trial for idiopathic inflammatory myopathy and does not report pharmacokinetic parameters. |
| popPK | Guan_2023 | irrelevant | 0 | 0 | no_text gate: only 136 chars of text extracted (&lt; 400) |
| popPK | Hu_2025 | irrelevant | 0 | 0 | This is a clinical efficacy and safety study in SLE patients that reports clinical response rates and safety events, containing no pharmacokinetic parameters or data. |
| popPK | Hu_2026 | irrelevant | 1 | 0 | This is a clinical case report focusing on disease progression and pharmacodynamics (B-cell counts) that explicitly states telitacicept pharmacokinetic measurements were not performed. |
| popPK | Huang_2023 | irrelevant | 0 | 0 | This is a case report on the efficacy and safety of telitacicept for treating Granulomatous Polyangiitis and does not report any quantitative pharmacokinetic parameters (e.g., clearance, volume of distribution). |
| popPK | Ji_2024 | irrelevant | 0 | 0 | This is a clinical efficacy and safety study reporting disease activity scores, biomarkers, and adverse events, not a pharmacokinetic study with disposition parameters. |
| popPK | Jin_2025 | irrelevant | 0 | 0 | The paper is a clinical efficacy and safety study reporting proteinuria reductions, not a pharmacokinetic study with disposition parameters (CL, V, etc.). |
| popPK | Lee_2026 | irrelevant | 0 | 0 | This is a systematic review and meta-analysis focusing on comparative efficacy and safety endpoints (e.g., disease activity scores, adverse events), and it contains no pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Li_2025 | irrelevant | 2 | 0 | The paper is a clinical trial protocol describing a future study that plans to measure PK parameters, but it does not report any actual quantitative PK data (CL, V, etc.) or results. |
| popPK | Lin_2024 | irrelevant | 0 | 0 | The study is a retrospective clinical efficacy analysis that does not report any original pharmacokinetic parameters or data for telitacicept. |
| popPK | Lin_2026 | irrelevant | 0 | 0 | This is a clinical efficacy study for myasthenia gravis that reports no pharmacokinetic parameters for telitacicept. |
| popPK | Liu_2024 | irrelevant | 2 | 0 | The paper is a narrative review summarizing telitacicept's use in autoimmune diseases and does not contain quantitative pharmacokinetic parameter values (CL, V, etc.) in the provided evidence. |
| popPK | Mansour_2026 | irrelevant | 0 | 0 | The paper is a systematic review and meta-analysis of efficacy and safety outcomes (proteinuria, eGFR) for IgA nephropathy treatments, reporting no pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Qian_2025 | irrelevant | 0 | 0 | This paper is a systematic review and meta-analysis of clinical efficacy and safety outcomes in SLE, containing no pharmacokinetic disposition parameters for telitacicept. |
| popPK | Ren_2023 | irrelevant | 0 | 0 | The paper is a clinical case report focusing on therapeutic efficacy in autoimmune nodopathy, containing no pharmacokinetic data or disposition parameters for telitacicept. |
| popPK | Rong_2026 | irrelevant | 0 | 0 | The study is a retrospective clinical efficacy and safety analysis of telitacicept in myasthenia gravis, reporting only a cited half-life value without original PK data, models, or disposition parameters. |
| popPK | Sun_2022 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the safety and efficacy of telitacicept in children with systemic lupus erythematosus, reporting no pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Tan_2025 | irrelevant | 0 | 0 | This is a clinical case report focusing on therapeutic efficacy and clinical outcomes, not a pharmacokinetic study, and contains no quantitative disposition parameters for telitacicept. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper is a clinical efficacy study of telitacicept for lupus nephritis and does not report any pharmacokinetic parameters such as clearance, volume of distribution, or half-life. |
| popPK | Xiang_2025 | irrelevant | 0 | 0 | The study is a clinical efficacy trial reporting therapeutic outcomes and immune markers, with no pharmacokinetic parameters or disposition data. |
| popPK | Xiao_2026 | irrelevant | 0 | 0 | The study is a retrospective analysis of efficacy and safety outcomes (clinical scores) and does not report any pharmacokinetic parameters for telitacicept. |
| popPK | Xie_2026 | irrelevant | 0 | 0 | The paper is a clinical efficacy study reporting treatment outcomes and steroid tapering, not a pharmacokinetic study with disposition parameters. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The paper is a clinical case report regarding efficacy and safety, containing no pharmacokinetic data or disposition parameters. |
| popPK | Yao_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of RC18 (tafasitamab), not telitacicept (RC18 is a different fusion protein). |
| popPK | Yi_2026 | irrelevant | 0 | 0 | The study reports immunological (B-cell subset) and clinical outcomes, not pharmacokinetic parameters (CL, V, ka) for telitacicept. |
| popPK | Yin_2024 | irrelevant | 0 | 0 | The paper is a clinical efficacy and safety study for myasthenia gravis and does not report pharmacokinetic parameters such as clearance or volume of distribution for telitacicept. |
| popPK | Yu_2026 | irrelevant | 0 | 0 | The paper reports clinical efficacy (proteinuria, immunoglobulins) in pediatric IgA nephropathy but contains no pharmacokinetic parameter data (CL, V, ka, etc.) for telitacicept. |
| popPK | Zeng_2024 | irrelevant | 0 | 0 | The paper is a review article that discusses the mechanism and general pharmacokinetics but provides no original quantitative PK parameter values (e.g., CL, V) in the provided evidence. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The paper is a retrospective clinical case series focused on therapeutic efficacy and safety in myasthenia gravis, reporting no quantitative pharmacokinetic parameters (CL, V, etc.) for telitacicept. |
| popPK | Zhang_2025_2 | irrelevant | 0 | 0 | The paper is a clinical case report and literature review focusing on the therapeutic efficacy of telitacicept in neuroimmune disorders, with no pharmacokinetic data or parameter values reported. |
| popPK | Zhao_2026 | irrelevant | 0 | 0 | The study is a clinical comparative effectiveness trial of telitacicept for IgA nephropathy and does not report any pharmacokinetic parameters (CL, V, ka, t1/2). |
| popPK | Zhu_2024 | irrelevant | 0 | 0 | The study is a clinical efficacy and safety assessment in lupus nephritis patients and contains no pharmacokinetic modeling or quantitative disposition parameters (e.g., clearance, volume, half-life) for telitacicept. |
| popPK | Zuo_2026 | irrelevant | 0 | 0 | The paper is a clinical efficacy study of telitacicept in IgA nephropathy reporting proteinuria and eGFR outcomes, containing no pharmacokinetic parameters (CL, V, ka, etc.). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btelitacicept%5D&amp;body=Drug%3A%20telitacicept%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_telitacicept%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
