<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;MVC-COV1901&quot;}]"></div>

# MVC-COV1901

- **generic name:** MVC-COV1901
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15854](https://go.drugbank.com/drugs/DB15854) · **PubChem:** none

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
| 2026-12-14 02:55 | 14:39 | 0/0/0 | 0/0/0 | 0/0/0 | 436,738/11,326 | einfracz / qwen3.8-27b | 24 | 13/11 | 24/0 | 0 |

## Coverage

- **PubMed hits:** 36 matched, 49 returned
- **screened:** 24  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alexandre_2022 | irrelevant | 0 | 0 | The paper focuses on viral dynamics and immunological correlates of protection in non-human primates, not the pharmacokinetics of mvc_cov1901. |
| popPK | Bartsch_2021 | irrelevant | 0 | 0 | The paper investigates immunological responses (antibody binding and Fc-effector activity) to COVID-19 vaccines, not the pharmacokinetics of mvc_cov1901. |
| popPK | Bartsch_2022 | irrelevant | 0 | 0 | The paper investigates immunological responses (antibody binding and Fc activity) to SARS-CoV-2 vaccines, not the pharmacokinetics of mvc_cov1901. |
| popPK | Chen_2022 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating the immunogenicity (antibody titers, T-cell responses) and safety of the MVC-COV1901 vaccine, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Chen_2022_2 | irrelevant | 0 | 0 | The paper is an immunogenicity and safety study of SARS-CoV-2 vaccines, not a pharmacokinetic study, and reports no PK parameters for mvc_cov1901. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | The paper is an immunological study correlating Traditional Chinese Medicine constitutions with immune responses (cytokines, antibodies) to COVID-19 vaccines, and does not report any pharmacokinetic parameters (CL, V, etc.) for MVC-COV1901. |
| popPK | Chen_2025_2 | irrelevant | 0 | 0 | The study focuses on mRNA-1273, not mvc_cov1901, and does not report PK parameters for the target drug. |
| popPK | Cheng_2022 | irrelevant | 0 | 0 | The paper reports immunogenicity (antibody titers) and safety data for the MVC-COV1901 vaccine, not pharmacokinetic parameters. |
| popPK | Cheng_2022_2 | irrelevant | 0 | 0 | The paper reports immunogenicity (antibody titers) and safety data for the MVC-COV1901 vaccine, not pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Chiu_2022 | irrelevant | 0 | 0 | The paper reports immunogenicity data (antibody titers, T-cell responses) for a vaccine, not pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Chuang_2022 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating the immunogenicity and safety of the MVC-COV1901 vaccine, reporting antibody titers and adverse events, but it does not contain any pharmacokinetic parameters (e.g., clearance, volume, half-life) for the drug. |
| popPK | Dangi_2023 | irrelevant | 0 | 0 | The paper focuses on immunology and antibody responses to mRNA vaccines, not the pharmacokinetics of mvc_cov1901. |
| popPK | Estephan_2023 | irrelevant | 0 | 0 | The paper is a clinical trial reporting safety and immunogenicity (antibody titers, T-cell responses) of a vaccine, not pharmacokinetic parameters (CL, V, ka) for the drug. |
| popPK | Estephan_2023_2 | irrelevant | 0 | 0 | The paper is a benefit-risk assessment review of a vaccine (MVC-COV1901) focusing on immunogenicity and safety, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Estrada_2022 | irrelevant | 0 | 0 | The paper reports immunogenicity data (neutralizing antibody titers) for a vaccine, not pharmacokinetic parameters (CL, V, etc.). |
| popPK | Ghanem_2024 | irrelevant | 0 | 0 | The paper is a review of immunogenicity (neutralization titers) of SARS-CoV-2 vaccines in children, not a pharmacokinetic study, and contains no PK parameters for mvc_cov1901. |
| popPK | Goody_2026 | irrelevant | 0 | 0 | The study focuses on mRNA vaccines (mRNA-1273, mRNA-1647) and does not report pharmacokinetic parameters for mvc_cov1901. |
| popPK | Hsieh_2021 | irrelevant | 0 | 0 | The paper reports safety and immunogenicity (antibody titers) of a vaccine, not pharmacokinetic disposition parameters (CL, V, etc.). |
| popPK | Hsieh_2021_2 | irrelevant | 0 | 0 | The paper reports immunogenicity (antibody titers) and safety data for a vaccine, not pharmacokinetic parameters (CL, V, etc.). |
| popPK | Hsieh_2022 | irrelevant | 0 | 0 | The study reports immunogenicity (antibody titers and half-life) and safety, but does not report pharmacokinetic parameters (CL, V, ka) for the vaccine antigen. |
| popPK | Huang_2023 | irrelevant | 0 | 0 | The paper reports immunogenicity (antibody titers) and safety data for a vaccine, not pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Kent_2026 | irrelevant | 0 | 0 | The study analyzes mRNA-LNP vaccines (mRNA-1273, BNT162b2, RBD), not the drug mvc_cov1901. |
| popPK | Lee_2025 | irrelevant | 0 | 0 | The study reports immunogenicity data (antibody titers, T-cell responses) for a vaccine, not pharmacokinetic parameters (CL, V, ka) for the drug mvc_cov1901. |
| popPK | Lien_2021 | irrelevant | 0 | 0 | The paper is a preclinical immunogenicity and efficacy study in hamsters, reporting antibody titers and viral load, but contains no pharmacokinetic parameters (CL, V, ka, etc.) for mvc_cov1901. |
| popPK | Lien_2022 | irrelevant | 0 | 0 | The paper reports immunogenicity (neutralizing antibody titers) data, not pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Lien_2023 | irrelevant | 0 | 0 | The paper is a Phase I clinical trial evaluating the safety and immunogenicity (antibody titers) of the MVC-COV1901 vaccine, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Lin_2022 | irrelevant | 0 | 0 | The paper is an immunogenicity and efficacy study in hamsters, not a pharmacokinetic study, and reports no disposition parameters (CL, V, etc.) for MVC-COV1901. |
| PGx | Lin_2022 | not_relevant | 0 | 0 | The paper reports on vaccine immunogenicity and protection in a hamster model, not on pharmacogenomic effects on PK/PD parameters. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | The paper reports safety and immunogenicity (antibody titers) of the MVC-COV1901 vaccine, not pharmacokinetic parameters. |
| popPK | Milligan_2023 | irrelevant | 0 | 0 | The paper is an immunogenicity and challenge study in rhesus macaques, not a pharmacokinetic study, and does not report any PK parameters for mvc_cov1901. |
| popPK | Mukhopadhyay_2020 | irrelevant | 0 | 0 | The paper is a systematic review of SARS-CoV-2 vaccine immunogenicity in non-human primates and does not report pharmacokinetic parameters for mvc_cov1901. |
| popPK | Ogata_2022 | irrelevant | 0 | 0 | The study measures SARS-CoV-2 antigen levels in plasma following mRNA-1273 vaccination, not the pharmacokinetics of mvc_cov1901. |
| popPK | Sheng_2024 | irrelevant | 0 | 0 | The paper is a review of the immunogenicity and safety of the MVC-COV1901 vaccine, reporting antibody titers and adverse events, but it does not contain any pharmacokinetic parameters (CL, V, ka, etc.) for the drug. |
| popPK | Subasic_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of PEGylated liposomal doxorubicin (PLD) and Pegasys in rats, not mvc_cov1901. |
| popPK | Sun_2025 | irrelevant | 0 | 0 | The paper is a case series regarding wart clearance after vaccination and contains no pharmacokinetic data for mvc_cov1901. |
| popPK | Torales_2023 | irrelevant | 0 | 0 | The paper is a Phase 3 clinical trial evaluating the safety and immunogenicity (antibody titers) of the MVC-COV1901 vaccine, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Tsai_2025 | irrelevant | 0 | 0 | The study reports immunogenicity (antibody titers) of the MVC-COV1901 vaccine, not pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Tseng_2025 | irrelevant | 0 | 0 | The study evaluates immunogenicity and safety of a vaccine, not pharmacokinetic parameters. |
| popPK | Viana_2021 | irrelevant | 0 | 0 | The paper is a review of immune responses to nanomedicines and does not report pharmacokinetic parameters for mvc_cov1901. |
| popPK | Waits_2022 | irrelevant | 0 | 0 | The paper reports safety and immunogenicity (antibody titers) of the MVC-COV1901 vaccine, not pharmacokinetic parameters (CL, V, ka, etc.). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmvc_cov1901%5D&amp;body=Drug%3A%20mvc_cov1901%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_mvc_cov1901%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
