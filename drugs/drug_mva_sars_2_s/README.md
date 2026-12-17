<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;MVA-SARS-2-S&quot;}]"></div>

# MVA-SARS-2-S

- **generic name:** MVA-SARS-2-S
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16432](https://go.drugbank.com/drugs/DB16432) · **PubChem:** none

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
| 2026-12-14 09:05 | 8:03 | 0/0/0 | 0/0/0 | 0/0/0 | 170,901/4,045 | einfracz / qwen3.8-27b | 9 | 5/4 | 9/0 | 0 |

## Coverage

- **PubMed hits:** 8 matched, 14 returned
- **screened:** 9  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Di_2021 | irrelevant | 0 | 0 | The paper is a bibliometric analysis of mass cytometry publications and contains no pharmacokinetic data for mva_sars_2_s. |
| popPK | Do_2023 | irrelevant | 0 | 0 | The paper is an immunology study investigating the immune response to an MVA-SARS-2-S vaccine in mice, not a pharmacokinetic study of the drug mva_sars_2_s. |
| popPK | EFSA_2023 | irrelevant | 0 | 0 | The paper is a risk assessment of N-nitrosamines in food and does not contain pharmacokinetic data for mva_sars_2_s. |
| popPK | Fathi_2026 | irrelevant | 0 | 0 | The paper is a Phase 1 clinical trial evaluating the safety and immunogenicity of a vaccine, not a pharmacokinetic study, and contains no PK parameters. |
| popPK | Grewe_2024 | irrelevant | 0 | 0 | The paper is a systems vaccinology study analyzing immune responses (transcriptomics, flow cytometry) to MVA-SARS-2-S vaccines, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Kalodimou_2023 | irrelevant | 0 | 0 | The paper is an immunogenicity study of a vaccine in mice and does not report pharmacokinetic parameters for the drug mva_sars_2_s. |
| popPK | Mayer_2024 | irrelevant | 0 | 0 | The paper reports immunogenicity data (antibody and T-cell responses) for a vaccine, not pharmacokinetic parameters (CL, V, etc.) for the drug. |
| popPK | Meyer_2022 | irrelevant | 0 | 0 | The paper describes the immunogenicity and protective efficacy of MVA-SARS-2-S as a vaccine candidate, not its pharmacokinetic disposition parameters (CL, V, etc.). |
| popPK | Peluso_2026 | irrelevant | 0 | 0 | The paper describes an HIV immunotherapy trial involving bNAbs and vaccines, and does not report pharmacokinetic parameters for the drug mva_sars_2_s. |
| popPK | Piechotta_2021 | irrelevant | 0 | 0 | The paper is a systematic review of convalescent plasma for COVID-19 and does not report pharmacokinetic parameters for mva_sars_2_s. |
| popPK | Tscherne_2021 | irrelevant | 0 | 0 | The paper describes the immunogenicity and protective efficacy of a vaccine candidate (MVA-SARS-2-S) in mice, reporting immune parameters (antibody titers, T-cell counts) rather than pharmacokinetic disposition parameters (CL, V, ka) for the drug. |
| popPK | unknown_2023 | irrelevant | 0 | 0 | no_text gate: only 16 chars of text extracted (&lt; 400) |
| popPK | unknown_2024 | irrelevant | 0 | 0 | no_text gate: only 52 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmva_sars_2_s%5D&amp;body=Drug%3A%20mva_sars_2_s%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_mva_sars_2_s%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
