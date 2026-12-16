<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;TOL2&quot;}]"></div>

# TOL2

- **generic name:** TOL2
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB17918](https://go.drugbank.com/drugs/DB17918) · **PubChem:** none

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
| 2026-12-13 00:23 | 5:27 | 0/0/0 | 0/0/0 | 0/0/0 | 202,257/6,693 | einfracz / qwen3.8-27b | 5 | 0/5 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 127 matched, 36 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Gonzalez_2013.pdf` | Gonzalez N et al., Influence of the MBC/MIC ratio on the a…, The Journal of antimicrobia… (2013) | pd | 4 | [10.1093/jac/dkt185](https://doi.org/10.1093/jac/dkt185) | [23674766](https://www.ncbi.nlm.nih.gov/pubmed/23674766) | metadata signals extractable PD data (pharmacodynamicmodel) |

<sub>queue written 2026-12-13 00:22 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Amaliah_2025 | irrelevant | 0 | 0 | The paper is a review on ternary solid dispersions and does not report specific pharmacokinetic parameters for the drug tol2. |
| popPK | Bachmann_2024 | irrelevant | 0 | 0 | The paper describes a methodological enhancement for optimal dosing algorithms in NONMEM and does not report specific pharmacokinetic parameters for the drug tol2. |
| popPK | Bachmann_2024_2 | irrelevant | 0 | 0 | The paper describes a method for optimal drug dosing (OptiDose) in NONMEM and does not report specific pharmacokinetic parameters for the drug tol2. |
| popPK | Bauer_2025 | irrelevant | 0 | 0 | The paper is a methodological tutorial on delay modeling techniques in NONMEM and does not report specific pharmacokinetic parameters for tol2. |
| popPK | Benítez-Cano_2026 | irrelevant | 0 | 0 | The study focuses on ceftolozane/tazobactam and ceftazidime/avibactam, not tol2. |
| popPK | Bokor_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetic modeling of procalcitonin (a biomarker) in neonates, not the drug tol2. |
| popPK | Chen_2024 | irrelevant | 0 | 0 | The study focuses on a new algorithm (RPEM) using a voriconazole model, which is a different drug, and provides no data for tol2. |
| popPK | Cojutti_2025 | irrelevant | 0 | 0 | The paper studies ceftolozane/tazobactam, not tol2 (toleptol/tolbutamide/etc.), so the drug subject is incorrect. |
| popPK | Elhefnawy_2023 | irrelevant | 0 | 0 | The paper describes a predictive model for recurrent ischemic stroke risk and does not involve the drug tol2 or any pharmacokinetic parameters. |
| popPK | Franken_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of guanabenz, not tol2. |
| popPK | Gonzalez_2013 | irrelevant | 0 | 0 | The paper concerns pharmacodynamics of vancomycin and linezolid, not the pharmacokinetics of tol2; 'TOL-2' refers to a bacterial strain ID, not the drug tol2. |
| popPK | Healy_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for tramadol and its metabolite M1, not for the target drug tol2. |
| popPK | Herdman_2022 | irrelevant | 0 | 0 | The paper investigates the structure-activity relationships of bismuth phosphinate complexes for antibacterial activity and cytotoxicity, not the pharmacokinetics of the drug tol2 (or toluene). |
| popPK | Huh_2024 | irrelevant | 0 | 0 | The study focuses on ritlecitinib exposure-response modeling for efficacy, not the pharmacokinetics of tol2. |
| popPK | Liu_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of florfenicol, while toltrazuril is used only as a co-administered coccidiostat/comparator and its own PK parameters are not reported. |
| popPK | Nguyen_2025 | irrelevant | 0 | 0 | The study is an in silico molecular docking study of aaptamines for neurodegenerative diseases, and tolcapone (TOL) is only mentioned as a reference compound, not the subject of the pharmacokinetic analysis. |
| popPK | Ooi_2020 | irrelevant | 0 | 0 | no_text gate: only 93 chars of text extracted (&lt; 400) |
| popPK | Oostenbrink_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Anti-T-lymphocyte globulin (ATLG), not tol2. |
| popPK | Osborne_2025 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for lidocaine, not tol2. |
| popPK | Ouassaf_2026 | irrelevant | 0 | 0 | The paper describes a machine learning framework for drug-drug interaction prediction and does not report population pharmacokinetic parameters or disposition data for the specific drug tol2. |
| popPK | Pai_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ceftolozane and tazobactam, not tol2. |
| popPK | Rognås_2025 | irrelevant | 0 | 0 | The study focuses on the drug bitopertin, not tol2 (tolvaptan), and does not report PK parameters for the target drug. |
| popPK | Schoemaker_2019 | irrelevant | 0 | 0 | The paper is a methodological benchmarking of software algorithms (nlmixr) using simulation data and does not report specific pharmacokinetic parameters for the drug tol2. |
| popPK | Sharif_2022 | irrelevant | 0 | 0 | This is a methodological paper describing numerical solutions for ODEs using a generic Michaelis-Menten model, with no data for tol2. |
| popPK | Tatipalli_2021 | irrelevant | 0 | 0 | The paper concerns spironolactone and its metabolite canrenone, not tol2. |
| popPK | Tsamandouras_2024 | irrelevant | 0 | 0 | The paper focuses on the exposure-response modeling of brepocitinib, not the pharmacokinetics of the subject drug tol2. |
| popPK | Vellinga_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of remimazolam and its interaction with remifentanil, not the subject drug tol2. |
| popPK | Wojciechowski_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for ritlecitinib, not for tol2. |
| popPK | Wojciechowski_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for Factor IX (a blood coagulation factor) resulting from gene therapy, not for the drug tol2. |
| popPK | Wu_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for paracetamol, not the subject drug tol2. |
| popPK | Wu_2025 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of paracetamol and its metabolites, not tol2. |
| popPK | Yamada_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of favipiravir and its effect on uric acid, not the drug tol2 (which is not a recognized standard drug name in this context, likely a placeholder or error, but definitely not the subject). |
| popPK | Yu_2026 | irrelevant | 0 | 0 | The study analyzes dexamethasone pharmacokinetics in horses, not the drug tol2. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btol2%5D&amp;body=Drug%3A%20tol2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tol2%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
