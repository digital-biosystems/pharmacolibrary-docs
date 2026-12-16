<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;AUNP-12&quot;}]"></div>

# AUNP-12

- **generic name:** AUNP-12
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15771](https://go.drugbank.com/drugs/DB15771) · **PubChem:** none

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
| 2026-12-13 12:21 | 6:26 | 0/0/0 | 0/0/0 | 0/0/0 | 108,328/3,944 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 35 matched, 27 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Leitner_2026.pdf` | Leitner J et al., Evaluation of small molecule PD-1/PD-L1…, Biochemical pharmacology (2026) | pd | 4 | [10.1016/j.bcp.2026.117871](https://doi.org/10.1016/j.bcp.2026.117871) | [41802682](https://www.ncbi.nlm.nih.gov/pubmed/41802682) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-13 12:21 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdallah_2026 | irrelevant | 0 | 0 | The paper is a review on biogenic nanoparticles for antibiotic resistance and does not report pharmacokinetic parameters for the drug aunp_12. |
| popPK | Broni_2026 | irrelevant | 0 | 0 | The paper is a review on nanomedicine for photodynamic therapy in colorectal cancer and does not report pharmacokinetic parameters for the drug aunp_12. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | The paper describes mechanistic modeling of nanoparticle protein corona formation, not the pharmacokinetics of the drug aunp_12. |
| popPK | Cheng_2018 | irrelevant | 0 | 0 | The study focuses on gold nanoparticles (AuNPs), not the drug aunp_12. |
| popPK | Cheng_2020 | irrelevant | 0 | 0 | The paper is a meta-analysis of nanoparticle delivery to tumors and does not report pharmacokinetic parameters for the specific drug aunp_12. |
| popPK | Chou_2022 | irrelevant | 0 | 0 | The study focuses on gold nanoparticles (AuNPs), not the drug aunp_12. |
| popPK | Deshmukh_2027 | irrelevant | 0 | 0 | The paper is a review of electrospun nanofibers for biomedical applications and does not contain pharmacokinetic data for aunp_12. |
| popPK | Files_2022 | irrelevant | 0 | 0 | The paper is a review of nanomaterial-based vaccines for bacterial pathogens and does not contain pharmacokinetic data for aunp_12. |
| popPK | Futane_2023 | irrelevant | 0 | 0 | The paper is a review on aptamer-based biosensors for point-of-care diagnosis and contains no pharmacokinetic data for aunp_12. |
| popPK | Gangneux_2019 | irrelevant | 0 | 0 | no_text gate: only 297 chars of text extracted (&lt; 400) |
| popPK | Ghorbanizamani_2026 | irrelevant | 0 | 0 | The paper is a review of upconversion nanoparticles for biomedical applications and does not report pharmacokinetic parameters for the drug aunp_12. |
| popPK | Kızılkurtlu_2026 | irrelevant | 0 | 0 | The paper is a review on wearable biosensors and does not contain pharmacokinetic data for aunp_12. |
| popPK | Leitner_2026 | irrelevant | 0 | 0 | The paper is a pharmacodynamic study evaluating the efficacy of small molecule PD-1/PD-L1 inhibitors in a T cell reporter system, not a pharmacokinetic study reporting disposition parameters for aunp_12. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper is a review on natural polysaccharide hydrogels for colorectal cancer and does not report pharmacokinetic parameters for aunp_12. |
| popPK | Mohanty_2026 | irrelevant | 0 | 0 | The paper is a general review of nanomedicine for cancer therapy and does not report any pharmacokinetic parameters for the specific drug aunp_12. |
| popPK | Muteeb_2025 | irrelevant | 0 | 0 | The paper is a review on nanotechnology for delivering natural products in hepatocellular carcinoma and does not report pharmacokinetic parameters for the specific drug aunp_12. |
| popPK | Parrot_2026 | irrelevant | 0 | 0 | The paper is a review of nanoparticle pharmacokinetic modeling frameworks and does not report quantitative PK parameters for the specific drug aunp_12. |
| popPK | Segneanu_2026 | irrelevant | 0 | 0 | The paper is a review of plant-derived nanocarriers and does not report pharmacokinetic parameters for the specific drug aunp_12. |
| popPK | Shao_2021 | irrelevant | 0 | 0 | The paper is a bibliometric review of electrochemical sensors for tea components and does not contain any pharmacokinetic data for aunp_12. |
| popPK | Yayehrad_2021 | irrelevant | 0 | 0 | The paper is a review of nanotechnology for COVID-19 and does not contain pharmacokinetic data for aunp_12. |
| popPK | Zhou_2024 | irrelevant | 2 | 0 | The study focuses on PET imaging and biodistribution of a radiotracer, reporting uptake ratios and qualitative clearance rather than quantitative compartmental PK parameters (CL, V, ka). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Baunp_12%5D&amp;body=Drug%3A%20aunp_12%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_aunp_12%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
