<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D-Leucine&quot;}]"></div>

# D-Leucine

- **generic name:** D-Leucine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB01746](https://go.drugbank.com/drugs/DB01746) · **PubChem:** [CID 439524](https://pubchem.ncbi.nlm.nih.gov/compound/439524)
- **molar mass:** 131.1729 g/mol (C6H13NO2) — DrugBank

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
| 2026-12-15 15:54 | 5:01 | 0/0/0 | 0/0/0 | 0/0/0 | 223,598/7,681 | einfracz / qwen3.8-27b | 2 | 1/1 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 26 matched, 54 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hasegawa_2000.pdf` | Hasegawa H et al., Assessment of the metabolic chiral inve…, Drug metabolism and disposi… (2000) | popPK | 9 |  | [10901701](https://pubmed.ncbi.nlm.nih.gov/10901701) | The study reports quantitative PK parameters (half-lives, clearance comparison, chiral inversion rate) for D-leucine in rats, but specific numeric values for clearance and volume are not explicitly listed in the provided text. |
| `Hasegawa_2002.pdf` | Hasegawa H et al., Kinetics of sequential metabolism from…, Drug metabolism and disposi… (2002) | popPK | 9 | [10.1124/dmd.30.12.1436](https://doi.org/10.1124/dmd.30.12.1436) | [12433816](https://pubmed.ncbi.nlm.nih.gov/12433816) | The study reports pharmacokinetic parameters (conversion fractions derived from AUCs) for D-leucine in rats, but specific clearance or volume values are not explicitly listed in the provided text. |
| `Hasegawa_2004.pdf` | Hasegawa H et al., Role of renal D-amino-acid oxidase in p…, American journal of physiol… (2004) | popPK | 8 | [10.1152/ajpendo.00397.2003](https://doi.org/10.1152/ajpendo.00397.2003) | [15026304](https://pubmed.ncbi.nlm.nih.gov/15026304) | The study investigates the pharmacokinetics of D-leucine in mice and rats, but specific quantitative disposition parameters (CL, V, ka) are not explicitly listed in the provided text, only qualitative trends and conversion fractions. |
| `Lin_2017.pdf` | Lin CK et al., Butyrolactones and Diketopiperazines fr…, Planta medica (2017) | pd | 4 | [10.1055/s-0042-112998](https://doi.org/10.1055/s-0042-112998) | [27542174](https://www.ncbi.nlm.nih.gov/pubmed/27542174) | metadata signals extractable PD data (EC50) |
| `Murphy_1987.pdf` | Murphy MG et al., Effects of membrane polyunsaturated fat…, Biochemical pharmacology (1987) | pd | 4 | [10.1016/0006-2952(87)90564-8](https://doi.org/10.1016/0006-2952(87)90564-8) | [2825714](https://www.ncbi.nlm.nih.gov/pubmed/2825714) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-15 15:53 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Asahi_2003 | irrelevant | 0 | 0 | The paper describes the development of a peptide agonist containing D-leucine as a structural component, not the pharmacokinetics of D-leucine itself. |
| popPK | Banks_1991 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic modulation of peptide transport (PTS-1) and reports ED50 values for inhibition, not pharmacokinetic disposition parameters (CL, V, ka) for D-leucine. |
| popPK | Bräm_2026 | irrelevant | 0 | 0 | The paper describes a methodological approach for automated pharmacometric modeling using warfarin and generic PK data, with no mention of d-leucine. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of rivaroxaban, not d-leucine. |
| popPK | Chen_2026_2 | irrelevant | 0 | 0 | The paper is a methodological study on using Stochastic Differential Equations in NONMEM for model diagnostics, using simulated data, and does not report pharmacokinetic parameters for d-leucine. |
| popPK | Churchill_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of N-acetyl-leucine, not d-leucine. |
| popPK | Costa_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for lamivudine, not d-leucine. |
| popPK | Dahan_2026 | irrelevant | 0 | 0 | The paper is a narrative review of Model-Informed Drug Development for analgesics and does not report any pharmacokinetic parameters for d-leucine. |
| popPK | Davies_2026 | irrelevant | 0 | 0 | The paper is a narrative review on AI tools in pharmaceutical science and contains no pharmacokinetic data or parameters for d_leucine. |
| popPK | Dubocovich_1980 | irrelevant | 0 | 0 | The study is a pharmacological investigation of opiate receptors in cat nictitating membranes and does not report pharmacokinetic parameters for d-leucine. |
| popPK | Fan_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of atomoxetine, not d-leucine. |
| popPK | Forn-Cuní_2026 | irrelevant | 0 | 0 | The study focuses on bedaquiline and clarithromycin in zebrafish, with no mention of d-leucine. |
| popPK | Guo_2025 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on the synthesis and in vitro antitumor activity of galaxamide analogs, not a pharmacokinetic study of D-leucine. |
| popPK | Hamdan_2019 | irrelevant | 0 | 0 | The paper is an in-vitro study on peptide synthesis and cell activity, not a pharmacokinetic study of d-leucine. |
| popPK | Hanessian_2007 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on thrombin inhibitors and does not report any pharmacokinetic parameters for d-leucine. |
| popPK | Hasegawa_2000 | relevant | 9 | 4 | The study reports quantitative PK parameters (half-lives, clearance comparison, chiral inversion rate) for D-leucine in rats, but specific numeric values for clearance and volume are not explicitly listed in the provided text. |
| popPK | Hasegawa_2002 | relevant | 9 | 2 | The study reports pharmacokinetic parameters (conversion fractions derived from AUCs) for D-leucine in rats, but specific clearance or volume values are not explicitly listed in the provided text. |
| popPK | Hasegawa_2004 | relevant | 8 | 2 | The study investigates the pharmacokinetics of D-leucine in mice and rats, but specific quantitative disposition parameters (CL, V, ka) are not explicitly listed in the provided text, only qualitative trends and conversion fractions. |
| popPK | Hoeben_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of Calaspargase Pegol (an enzyme), not the amino acid d-leucine. |
| popPK | Ideno_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of lorlatinib, not d-leucine. |
| popPK | Jia_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for rivaroxaban, not d-leucine. |
| popPK | Karlsen_2026 | irrelevant | 0 | 0 | The paper describes a simulation framework for benchmarking covariate model building methods and does not report specific pharmacokinetic parameters for d-leucine. |
| popPK | Komatsu_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for cibenzoline, not d_leucine. |
| popPK | Kwack_2026 | irrelevant | 0 | 0 | The study focuses on warfarin, theophylline, and tobramycin, not d-leucine. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug gotistobart, not d_leucine. |
| popPK | Lim_2026 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of osimertinib, not d_leucine. |
| popPK | Lin_2017 | irrelevant | 0 | 0 | The paper reports on the antiviral activity of natural products containing leucine residues, not the pharmacokinetics of the drug d-leucine. |
| popPK | Murphy_1987 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on neuroblastoma cells regarding opiate peptide effects on cAMP, and d-leucine is only part of a radiolabeled ligand name, not the subject drug for PK analysis. |
| popPK | Ooi_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of elafibranor and its metabolite GFT1007, not d-leucine. |
| popPK | Polat_2024 | irrelevant | 0 | 0 | The paper describes the design and antimicrobial activity of peptides containing D-leucine, not the pharmacokinetics of D-leucine itself. |
| popPK | Sedan_2020 | irrelevant | 0 | 0 | The paper studies the toxicity of the microcystin variant [D-Leu1]MC-LR, not the pharmacokinetics of the amino acid d-leucine. |
| popPK | Serkland_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ocrelizumab, not d_leucine. |
| popPK | Shennan_2002 | irrelevant | 0 | 0 | The study investigates the transport of L-leucine in rat mammary glands, with D-leucine used only as an inhibitor/comparator, not as the subject drug for PK parameter estimation. |
| popPK | Smith_1986 | irrelevant | 0 | 0 | The study investigates opioid receptor pharmacology in rat vas deferens using D-ala-D-leucine enkephalin as a ligand, not the pharmacokinetics of the amino acid d-leucine. |
| popPK | Suthahar_2026 | irrelevant | 0 | 0 | The paper is a systematic review of 5-fluorouracil pharmacokinetics, not d-leucine. |
| popPK | Swart_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug SUL-238, not d_leucine. |
| popPK | Tomi_2005 | irrelevant | 0 | 0 | The study focuses on L-leucine transport mechanisms at the blood-retinal barrier, not the pharmacokinetics of D-leucine. |
| popPK | Turner_1976 | irrelevant | 0 | 0 | The study measures the pharmacodynamic response (LH/FSH levels) to a D-leucine analog, not the pharmacokinetic parameters of D-leucine itself. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The study investigates d-leucine as a biocide enhancer for corrosion mitigation, not its pharmacokinetics. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of polymyxin B, not d-leucine. |
| popPK | Wanika_2026 | irrelevant | 0 | 0 | The paper is a methodological study on uncertainty quantification using simulated data and does not report pharmacokinetic parameters for d_leucine. |
| popPK | Williams_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for cabozantinib, not d_leucine. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The paper is a systematic review of vancomycin pharmacokinetics, not d-leucine. |
| popPK | Xu_2026_2 | irrelevant | 0 | 0 | The paper is a review of AI methods for pharmacokinetics focusing on antiepileptic drugs (lacosamide, lamotrigine, oxcarbazepine) and does not report any data for d_leucine. |
| popPK | Yuan_2026 | irrelevant | 0 | 0 | The paper is a review of mycophenolate sodium pharmacokinetics and does not contain data for d_leucine. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper describes a software tool for pharmacokinetic diagnostics and does not report any quantitative disposition parameters for d-leucine. |
| popPK | Zhang_2026_2 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of imatinib, not d-leucine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bd_leucine%5D&amp;body=Drug%3A%20d_leucine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_d_leucine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
