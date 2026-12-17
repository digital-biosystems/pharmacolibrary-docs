<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Tangerine peel&quot;}]"></div>

# Tangerine peel

- **generic name:** Tangerine peel
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14316](https://go.drugbank.com/drugs/DB14316) · **PubChem:** none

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
| 2026-12-14 11:42 | 10:00 | 0/0/0 | 0/0/0 | 0/0/0 | 280,917/5,399 | einfracz / qwen3.8-27b | 10 | 5/5 | 10/0 | 0 |

## Coverage

- **PubMed hits:** 26 matched, 30 returned
- **screened:** 9  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Feng_2009.pdf` | Feng HP et al., [Determination of the eliminating ratio…, Zhong yao cai = Zhongyaocai… (2009) | pd | 4 |  | [19873737](https://www.ncbi.nlm.nih.gov/pubmed/19873737) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-14 11:42 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Broni_2026 | irrelevant | 0 | 0 | The paper is a review on nanomedicine for colorectal cancer where tangerine peel is only mentioned as a phytochemical source for synthesizing gold nanoparticles, not as a subject drug for pharmacokinetic analysis. |
| popPK | Feng_2009 | irrelevant | 0 | 0 | The study is an in-vitro antioxidant assay measuring hydroxyl radical scavenging activity, not a pharmacokinetic study. |
| popPK | Islam_2022 | irrelevant | 0 | 0 | The paper is a review on immune system measures against coronavirus and does not contain any pharmacokinetic data for tangerine peel. |
| popPK | Jia_2023 | irrelevant | 0 | 0 | The paper is a review of pharmacological mechanisms of Traditional Chinese Medicines on gastric mucosal injury and does not report pharmacokinetic parameters for tangerine peel. |
| popPK | Li_2008 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of hesperidin and hesperetin (flavonoids), not the drug tangerine_peel. |
| popPK | Li_2013 | irrelevant | 0 | 0 | The study investigates the in vitro antioxidant activity and DNA damage protection of Citri reticulatae pericarpium, reporting no pharmacokinetic parameters. |
| popPK | Lima_2026 | irrelevant | 0 | 0 | The study is a food science analysis of cheese stability using tangerine peel as an ingredient, not a pharmacokinetic study. |
| popPK | Liu_2024 | irrelevant | 0 | 0 | The study focuses on the in vitro antiviral activity of Citrus depressa extracts against SARS-CoV-2 spike protein and does not report any pharmacokinetic parameters for tangerine peel. |
| popPK | Nakahigashi_2024 | irrelevant | 2 | 0 | The study reports only qualitative detection of hesperidin (5-20 ng/mL) without deriving quantitative pharmacokinetic parameters (CL, V, ka) or a compartmental model. |
| popPK | Peng_2022 | irrelevant | 0 | 0 | The paper is a food science study on the formulation and anti-obesity effects of a citrus-based jelly, containing no pharmacokinetic parameters for tangerine peel. |
| popPK | Shi_2026 | irrelevant | 0 | 0 | The paper is a network pharmacology and molecular docking study of a traditional Chinese medicine formula (Qingzao Decoction) for IgA vasculitis, containing no pharmacokinetic data for tangerine peel. |
| popPK | Su_2025 | irrelevant | 0 | 0 | The study investigates the in vitro mechanism of action of Hesperetin on bladder cancer cells and does not report pharmacokinetic parameters for tangerine_peel. |
| popPK | Sun_2023 | irrelevant | 0 | 0 | The paper focuses on the identification and quantification of stachydrine and synephrine in Citrus herbs, not the pharmacokinetics of tangerine peel. |
| popPK | Tan_2025 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the efficacy of a tangerine peel enzyme drink on lipid levels and metabolomics, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Tang_2018 | irrelevant | 2 | 0 | The study focuses on a combination of Chenpi (tangerine peel) and Banxia, and the provided evidence contains no specific quantitative PK parameters (CL, V, ka) for tangerine peel alone. |
| PGx | Wang_2026 | not_relevant | 0 | 0 | The paper investigates the pharmacological mechanism of a herbal formula in mice and does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Wu_2025 | irrelevant | 0 | 0 | The paper is an in silico network pharmacology and ADMET prediction study of a fermented beverage (FH03FS) and does not report experimental pharmacokinetic parameters for tangerine peel. |
| popPK | Yang_2022 | irrelevant | 0 | 0 | The study is a metabolomics and in vitro bioactivity analysis of tangerine peel storage, not a pharmacokinetic study, and reports no disposition parameters. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The study is a chemical profiling and quality control analysis of Citrus reticulata peel, not a pharmacokinetic study, and contains no disposition parameters. |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of a multi-herb formula (SIP) on cell survival and apoptosis, not a pharmacokinetic study of tangerine peel. |
| popPK | Zhang_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of omeprazole (the subject drug) in the presence of Citri Reticulatae Pericarpium (tangerine peel) as a co-administered agent, not the pharmacokinetics of tangerine peel itself. |
| popPK | Zhang_2024 | irrelevant | 0 | 0 | The paper is a systematic review of Citri Reticulatae Pericarpium (Chen Pi), which is a different botanical source than tangerine peel, and it does not report original quantitative PK parameters for tangerine peel. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The paper investigates the antiviral activity of Qi pi pill (QPP) against influenza virus, not the pharmacokinetics of tangerine peel. |
| popPK | Zou_2022 | irrelevant | 0 | 0 | The paper is a review of Citri Reticulatae Pericarpium (Chenpi) for cardiovascular diseases and does not report quantitative pharmacokinetic parameters for tangerine peel. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btangerine_peel%5D&amp;body=Drug%3A%20tangerine_peel%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tangerine_peel%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
