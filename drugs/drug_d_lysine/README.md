<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D-Lysine&quot;}]"></div>

# D-Lysine

- **generic name:** D-Lysine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB03252](https://go.drugbank.com/drugs/DB03252) · **PubChem:** [CID 57449](https://pubchem.ncbi.nlm.nih.gov/compound/57449)
- **molar mass:** 146.1876 g/mol (C6H14N2O2) — DrugBank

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
| 2026-12-15 14:09 | 7:37 | 0/0/0 | 0/0/0 | 0/0/0 | 274,195/10,193 | einfracz / qwen3.8-27b | 3 | 1/2 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 42 matched, 70 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `De_1998.pdf` | De Jong M et al., Pre-clinical comparison of [DTPA0] octr…, International journal of ca… (1998) | pd | 4 | [10.1002/(sici)1097-0215(19980130)75:3&lt;406::aid-ijc14&gt;3.0.co;2-6](https://doi.org/10.1002/(sici)1097-0215(19980130)75:3<406::aid-ijc14>3.0.co;2-6) | [9455802](https://www.ncbi.nlm.nih.gov/pubmed/9455802) | metadata signals extractable PD data (IC50) |
| `Huang_1992.pdf` | Huang W et al., Norepinephrine stimulates immunoreactiv…, Endocrinology (1992) | pd | 4 | [10.1210/endo.130.4.1312457](https://doi.org/10.1210/endo.130.4.1312457) | [1312457](https://www.ncbi.nlm.nih.gov/pubmed/1312457) | metadata signals extractable PD data (Emax) |
| `Lee_2020.pdf` | Lee SC et al., Development of a receptor-based inhibit…, International journal of bi… (2020) | pd | 4 | [10.1016/j.ijbiomac.2020.06.264](https://doi.org/10.1016/j.ijbiomac.2020.06.264) | [32619663](https://www.ncbi.nlm.nih.gov/pubmed/32619663) | metadata signals extractable PD data (IC50) |
| `Medley_1992.pdf` | Medley QG et al., Dictyostelium myosin II heavy-chain kin…, Biochimica et biophysica ac… (1992) | pd | 4 | [10.1016/0167-4889(92)90003-t](https://doi.org/10.1016/0167-4889(92)90003-t) | [1336402](https://www.ncbi.nlm.nih.gov/pubmed/1336402) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 14:09 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdullah_2026 | irrelevant | 0 | 0 | The paper is a review of piRNAs in cancer and contains no pharmacokinetic data for d_lysine. |
| popPK | Al-Abdulraheem_2026 | irrelevant | 0 | 0 | The paper focuses on drug repositioning for pulmonary fibrosis using ouabain and helenalin, with no mention of d_lysine. |
| popPK | Alves_2026 | irrelevant | 0 | 0 | The paper investigates CB2 cannabinoid receptor antibodies for neuropathy in mice and does not involve d_lysine or its pharmacokinetics. |
| popPK | Augustin_2026 | irrelevant | 0 | 0 | The paper describes a TCR-like T cell bispecific antibody (MAGE-A4-TCB) and its safety assessment, not the pharmacokinetics of d_lysine. |
| popPK | Behr_1997 | irrelevant | 0 | 0 | The study focuses on radiation dosimetry and nephrotoxicity of radiolabeled antibodies in mice, using D-lysine only as a protective agent without reporting its pharmacokinetic parameters. |
| popPK | Behr_1998 | irrelevant | 0 | 0 | The study focuses on radio-immunotherapy efficacy and toxicity in mice, using D-lysine only as a co-administered agent to inhibit renal accretion, without reporting PK parameters for D-lysine. |
| popPK | Braun_2026 | irrelevant | 0 | 0 | The paper describes a materials science study on lactate-triggered hydrogel formation in tumor spheroids and contains no pharmacokinetic data for d-lysine. |
| popPK | Brighton_1992 | irrelevant | 0 | 0 | The paper is a cell biology study on integrin receptors in rat bone cells and does not report pharmacokinetic parameters for d-lysine. |
| popPK | Brooks_2026 | irrelevant | 0 | 0 | The paper describes an in vitro liver-on-a-chip model and does not report pharmacokinetic parameters for d_lysine. |
| popPK | Buhl_2026 | irrelevant | 0 | 0 | The paper focuses on CAR T cell therapy and proteomics for rhabdoid tumors, containing no pharmacokinetic data for d_lysine. |
| popPK | Bulmahn_2020 | irrelevant | 0 | 0 | The paper focuses on a docetaxel-loaded nanoformulation for prostate cancer, and d-lysine is only mentioned as a coating material for nanoparticles, not as a subject drug for pharmacokinetic analysis. |
| PGx | Chao_2013 | not_relevant | 0 | 0 | The paper discusses cell culture conditions for stem cells and mentions poly-d-lysine as a coating agent, not as a drug subject to pharmacogenomic analysis. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The paper focuses on the mechanism of action of MYST acetyltransferase inhibitors in cell lines and does not report pharmacokinetic parameters for d_lysine. |
| popPK | Christodoulides_1990 | irrelevant | 0 | 0 | The paper describes an assay for TPA potency using poly-D-lysine as a stimulator, not a pharmacokinetic study of d-lysine. |
| PGx | Coulter_2024 | not_relevant | 0 | 0 | The paper describes a drug delivery system for zidovudine and does not report any pharmacogenomic effects on PK/PD parameters. |
| popPK | De_1998 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of radiolabeled octreotide analogs, and D-lysine is only used as a co-administered agent to block renal uptake, not as the subject drug. |
| popPK | De_2026 | irrelevant | 0 | 0 | The paper describes the development of a nanobody-based immunotracer for CD69 imaging in mice and does not report pharmacokinetic parameters for d_lysine. |
| popPK | DiMaio_1982 | irrelevant | 0 | 0 | The paper is an in-vitro pharmacological study of cyclic enkephalin analogues, not a pharmacokinetic study of d_lysine. |
| popPK | Dodd_1986 | irrelevant | 0 | 0 | The paper describes the biochemical characterization of a protein (t-PA B-chain) and does not report pharmacokinetic parameters for d-lysine. |
| popPK | Dolgusheva_2026 | irrelevant | 0 | 0 | The paper describes a computational pipeline for aptamer design and does not contain any pharmacokinetic data for d_lysine. |
| popPK | EFSA_2026 | irrelevant | 0 | 0 | The paper is a regulatory update on the Qualified Presumption of Safety (QPS) for microorganisms and contains no pharmacokinetic data for d_lysine. |
| popPK | Ekrami_1993 | irrelevant | 0 | 0 | The study focuses on the chemopreventive efficacy and biodistribution of a protein conjugate (BBI) in mice, not the pharmacokinetic parameters of d-lysine. |
| popPK | Guo_2011 | irrelevant | 0 | 0 | The study focuses on the synthesis and imaging properties of a radiolabeled GnRH peptide where D-lysine is a structural component, not a drug subject to pharmacokinetic analysis. |
| popPK | Hassoun_2007 | irrelevant | 0 | 0 | The paper describes a neuronal migration assay in mice and does not report pharmacokinetic parameters for d-lysine. |
| popPK | Huang_1992 | irrelevant | 0 | 0 | The paper studies the secretion of atrial natriuretic peptide (ANP) from rat hypothalamic neurons and does not involve the drug d_lysine or its pharmacokinetics. |
| popPK | Huang_2019 | irrelevant | 0 | 0 | The study focuses on the synthesis and imaging properties of a radiolabeled peptide tracer ([18F]FP-d-Lys6-GnRH), not the pharmacokinetics of d-lysine itself. |
| popPK | Jeske_2009 | irrelevant | 0 | 0 | The paper investigates the mechanism of TRPV1 receptor translocation in sensory neurons and does not report any pharmacokinetic parameters for d_lysine. |
| popPK | Jiang_2026 | irrelevant | 0 | 0 | The paper studies the antimicrobial activity of D-β-casein 197, not the pharmacokinetics of d_lysine. |
| popPK | Kamande_2019 | irrelevant | 0 | 0 | The paper is a neuroscience study on microfluidic devices and neuronal maturation using poly-D-lysine as a surface coating, not a pharmacokinetic study of the drug d_lysine. |
| popPK | Kamimura_2015 | irrelevant | 0 | 0 | The paper describes a cell migration assay platform using poly-d-lysine as a surface coating, not a pharmacokinetic study of d-lysine. |
| popPK | Keller_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of BI 836880, not d_lysine. |
| popPK | Lagache_2026 | irrelevant | 0 | 0 | The paper focuses on spatial proteomics and breast cancer therapy guidance, containing no pharmacokinetic data for d_lysine. |
| popPK | Lambkin_2003 | irrelevant | 0 | 0 | The paper focuses on the use of a D-Lysine scaffold as a ligand for targeted vaccine delivery, not on the pharmacokinetic disposition of D-Lysine itself. |
| popPK | Lee_2020 | irrelevant | 0 | 0 | The paper describes the development of a peptide-based antitoxin for anthrax and does not report pharmacokinetic parameters for d-lysine. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper describes the discovery of a TRPV1 pentapeptide inhibitor and its anti-allergic efficacy, containing no pharmacokinetic data for d-lysine. |
| PGx | Maliszewska-Olejniczak_2018 | not_relevant | 0 | 0 | The paper describes a 3D cell culture model for renal carcinoma and does not report pharmacogenomic effects on the PK or PD of d_lysine. |
| popPK | Medley_1992 | irrelevant | 0 | 0 | The paper is an in-vitro biochemical study on enzyme kinetics (myosin kinase) using poly-L-lysine as an inhibitor, not a pharmacokinetic study of d-lysine. |
| popPK | Mitra_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ziftomenib, not d_lysine. |
| popPK | Noor_2026 | irrelevant | 0 | 0 | The paper describes a general method for analyzing cellular protein dynamics in yeast and does not study the pharmacokinetics of d_lysine. |
| popPK | Nordmeier_2022 | irrelevant | 0 | 0 | The study is an in vitro pharmacodynamic assay of U-47700 and its metabolites, not a pharmacokinetic study of d_lysine. |
| popPK | Phan_2026 | irrelevant | 0 | 0 | The paper focuses on the mechanism of action and efficacy of CMTM6 inhibitors (GIC-001/GIC-005) in cancer models and does not report pharmacokinetic parameters for d_lysine. |
| popPK | Riss_1988 | irrelevant | 0 | 0 | The paper describes a cell culture assay for IGF-I and uses poly-D-lysine only as a coating agent, not as a pharmacokinetic subject. |
| popPK | Rodehutscord_1997 | irrelevant | 0 | 0 | The study is a nutritional dose-response experiment in rainbow trout measuring growth and protein deposition, not a pharmacokinetic study reporting disposition parameters for d-lysine. |
| popPK | Schubert_2026 | irrelevant | 0 | 0 | The paper describes a bioreporter for antibiotic discovery and does not contain any pharmacokinetic data for d_lysine. |
| popPK | Schwegler_2026 | irrelevant | 0 | 0 | The paper focuses on protein surface dynamics and chemically induced dimerization using fluorinated ligands, with no mention of d_lysine or pharmacokinetic parameters. |
| popPK | Scribner_2010 | irrelevant | 0 | 0 | The paper describes the synthesis and anti-HCV biological activity of cyclosporin A analogs, not the pharmacokinetics of d-lysine. |
| popPK | Sobral_2026 | irrelevant | 0 | 0 | The paper focuses on the design and in vitro binding of PSMA-targeted radioconjugates for prostate cancer, not the pharmacokinetics of d-lysine. |
| popPK | Song_2026 | irrelevant | 0 | 0 | The paper studies the pharmacology of deschloroclozapine (DCZ) in songbirds, not the pharmacokinetics of d_lysine. |
| popPK | Sukhram_2026 | irrelevant | 0 | 0 | The paper is a scoping review on ketamine in diabetes and does not report pharmacokinetic parameters for d_lysine. |
| popPK | Sun_2026 | irrelevant | 0 | 0 | The paper describes a poly(D-lysine) based nanomaterial for cancer therapy, not the pharmacokinetics of the drug d_lysine. |
| popPK | Sun_2026_2 | irrelevant | 0 | 0 | The paper describes an analytical method for quantifying PEG impurities in peptide drugs and does not involve d_lysine or pharmacokinetic modeling. |
| popPK | Sušjan-Leite_2026 | irrelevant | 0 | 0 | The paper is a review of small activating RNAs (saRNAs) and contains no pharmacokinetic data for d_lysine. |
| popPK | T_2026 | irrelevant | 0 | 0 | The paper is an in silico study on SaFtsZ inhibitors and contains no pharmacokinetic data for d_lysine. |
| PGx | Thakur_2026 | not_relevant | 0 | 0 | The paper reviews the molecular evolution of FAP-targeted radiopharmaceuticals and does not report pharmacogenomic effects on the PK/PD of d_lysine. |
| popPK | Walther_1987 | irrelevant | 2 | 0 | The study reports mass balance data (percentages of dose excreted/retained) rather than quantitative pharmacokinetic parameters like clearance, volume of distribution, or half-life. |
| popPK | Wan_2026 | irrelevant | 0 | 0 | The study focuses on the mechanistic anti-metastatic effects of calycosin in hepatocellular carcinoma and does not report pharmacokinetic parameters for d_lysine. |
| popPK | Wang_2023 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro anticancer evaluation of gemcitabine prodrugs, not the pharmacokinetics of d-lysine. |
| popPK | Wu_2026 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics (channel inhibition) and stability of a peptide modified with D-lysine, not the pharmacokinetics of D-lysine itself. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for polymyxin B, not d_lysine. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper is a mechanistic study on oral squamous cell carcinoma and does not report pharmacokinetic parameters for d_lysine. |
| popPK | van_2007 | irrelevant | 0 | 0 | The study focuses on tissue engineering and vascularization using DNA coatings, not the pharmacokinetics of d_lysine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bd_lysine%5D&amp;body=Drug%3A%20d_lysine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_d_lysine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
