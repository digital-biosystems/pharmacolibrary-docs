<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Anti-SARS-CoV-2 immunoglobulin&quot;}]"></div>

# Anti-SARS-CoV-2 immunoglobulin

- **generic name:** Anti-SARS-CoV-2 immunoglobulin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16360](https://go.drugbank.com/drugs/DB16360) · **PubChem:** none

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
| 2026-12-14 06:20 | 6:07 | 0/0/0 | 0/0/0 | 0/0/0 | 156,753/5,763 | einfracz / qwen3.8-27b | 8 | 6/2 | 8/0 | 0 |

## Coverage

- **PubMed hits:** 34 matched, 23 returned
- **screened:** 8  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Billi_2024 | irrelevant | 0 | 0 | The paper is a clinical case series reporting clinical outcomes and immune status, not a pharmacokinetic study with quantitative disposition parameters. |
| popPK | Fletcher_1997 | irrelevant | 0 | 0 | The study reports pharmacokinetics for HIV immunoglobulin (HIVIG), not anti_sars_cov_2_immunoglobulin. |
| popPK | Giménez-Orenga_2022 | irrelevant | 0 | 0 | The study investigates the correlation between HERV-W ENV antigenemia and anti-SARS-CoV-2 immunoglobulin levels (serology) in post-COVID-19 patients, not the pharmacokinetic disposition parameters (CL, V, etc.) of the drug. |
| popPK | Jalil_2021 | irrelevant | 0 | 0 | The paper is a case report on the immunogenicity (antibody response) of a SARS-CoV-2 mRNA vaccine in a patient with immunodeficiency, not a pharmacokinetic study of anti-SARS-CoV-2 immunoglobulin therapy. |
| popPK | Jiang_2020 | irrelevant | 0 | 0 | The study characterizes the kinetics of antibody seroconversion (immune response) in patients, not the pharmacokinetic disposition parameters (CL, V, etc.) of exogenous anti-SARS-CoV-2 immunoglobulin. |
| popPK | Kimber_2023 | irrelevant | 0 | 0 | The paper is a systematic review of clinical outcomes (mortality, clinical status) for hyperimmune immunoglobulin in COVID-19 and does not report any pharmacokinetic parameters. |
| popPK | Kramer_2022 | irrelevant | 0 | 0 | The paper is a systematic review of JAK inhibitors for COVID-19 treatment and does not contain pharmacokinetic data for anti_sars_cov_2_immunoglobulin. |
| popPK | Lambert_1997 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of hyperimmune anti-HIV immunoglobulin, not anti_sars_cov_2_immunoglobulin. |
| popPK | Mathur_2025 | irrelevant | 0 | 0 | The paper is a clinical case report describing the treatment of a patient with monoclonal antibodies and convalescent plasma, but it does not report any quantitative pharmacokinetic parameters (CL, V, t1/2, etc.) for anti_sars_cov_2_immunoglobulin. |
| popPK | Naranbhai_2022 | irrelevant | 0 | 0 | The study measures immunogenicity (antibody titers and neutralization) of SARS-CoV-2 vaccines, not the pharmacokinetic disposition parameters (CL, V, t1/2) of the drug anti_sars_cov_2_immunoglobulin. |
| popPK | Piechotta_2021 | irrelevant | 0 | 0 | This is a systematic review of clinical outcomes (mortality, clinical improvement) for convalescent plasma and hyperimmune immunoglobulin, not a pharmacokinetic study reporting quantitative disposition parameters. |
| popPK | Sibbel_2022 | irrelevant | 0 | 0 | The study reports vaccine effectiveness and immunogenicity (antibody presence), not pharmacokinetic parameters for anti-SARS-CoV-2 immunoglobulin. |
| popPK | Stiehm_2000 | irrelevant | 0 | 0 | The study reports pharmacokinetics for HIV hyperimmune immunoglobulin (HIVIG), not anti_sars_cov_2_immunoglobulin. |
| popPK | Turman_2021 | irrelevant | 0 | 0 | The study focuses on the clearance of HIV virus by antibodies in mice, not the pharmacokinetics of anti_sars_cov_2_immunoglobulin. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The paper is an immunogenicity and safety study of inactivated SARS-CoV-2 vaccines (WIBP-CorV and BBIBP-CorV), not a pharmacokinetic study of anti-SARS-CoV-2 immunoglobulin. |
| popPK | Zubarioglu_2022 | irrelevant | 0 | 0 | The study measures immunogenicity (antibody titers) in response to a vaccine, not the pharmacokinetic disposition parameters (CL, V, etc.) of the drug anti_sars_cov_2_immunoglobulin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Banti_sars_cov_2_immunoglobulin%5D&amp;body=Drug%3A%20anti_sars_cov_2_immunoglobulin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_anti_sars_cov_2_immunoglobulin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
