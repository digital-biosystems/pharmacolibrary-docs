<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Protein S human&quot;}]"></div>

# Protein S human

- **generic name:** Protein S human
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB13149](https://go.drugbank.com/drugs/DB13149) · **PubChem:** none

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
| 2026-12-14 17:08 | 52:28 | 0/0/0 | 0/0/0 | 0/0/0 | 1,691,503/47,528 | einfracz / qwen3.8-27b | 51 | 34/17 | 51/0 | 0 |

## Coverage

- **PubMed hits:** 721 matched, 289 returned
- **screened:** 48  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_33 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `DiBartolomeis_1986.pdf` | DiBartolomeis MJ et al., Inhibition of ACTH action on cultured b…, The Journal of biological c… (1986) | pd | 5 |  | [3007456](https://www.ncbi.nlm.nih.gov/pubmed/3007456) | metadata signals extractable PD data (EC50) |
| `Millar_1990.pdf` | Millar JB et al., Arachidonic acid release by bombesin. A…, The Journal of biological c… (1990) | pd | 5 |  | [2174059](https://www.ncbi.nlm.nih.gov/pubmed/2174059) | metadata signals extractable PD data (EC50) |
| `Alotaibi_2024.pdf` | Alotaibi BS et al., Structure-based investigation of pyruva…, International journal of bi… (2024) | pd | 4 | [10.1016/j.ijbiomac.2024.131064](https://doi.org/10.1016/j.ijbiomac.2024.131064) | [38518935](https://www.ncbi.nlm.nih.gov/pubmed/38518935) | metadata signals extractable PD data (IC50) |
| `Barg_1995.pdf` | Barg J et al., Cannabinomimetic behavioral effects of…, European journal of pharmac… (1995) | pd | 4 | [10.1016/0014-2999(95)00487-4](https://doi.org/10.1016/0014-2999(95)00487-4) | [8749028](https://www.ncbi.nlm.nih.gov/pubmed/8749028) | metadata signals extractable PD data (IC50) |
| `Bourova_2003.pdf` | Bourova L et al., delta-Opioid receptors exhibit high eff…, Journal of neurochemistry (2003) | pd | 4 | [10.1046/j.1471-4159.2003.01667.x](https://doi.org/10.1046/j.1471-4159.2003.01667.x) | [12641725](https://www.ncbi.nlm.nih.gov/pubmed/12641725) | metadata signals extractable PD data (EC50) |
| `Ciaraldi_1989.pdf` | Ciaraldi TP et al., Role of guanine nucleotide regulatory p…, The Biochemical journal (1989) | pd | 4 | [10.1042/bj2640389](https://doi.org/10.1042/bj2640389) | [2557836](https://www.ncbi.nlm.nih.gov/pubmed/2557836) | metadata signals extractable PD data (EC50) |
| `Cook_1986.pdf` | Cook NJ et al., Solubilization and functional reconstit…, The Journal of biological c… (1986) | pd | 4 |  | [2430972](https://www.ncbi.nlm.nih.gov/pubmed/2430972) | metadata signals extractable PD data (EC50) |
| `Dickenson_1995.pdf` | Dickenson JM et al., Coupling of an endogenous 5-HT1B-like r…, British journal of pharmaco… (1995) | pd | 4 | [10.1111/j.1476-5381.1995.tb15941.x](https://doi.org/10.1111/j.1476-5381.1995.tb15941.x) | [8680721](https://www.ncbi.nlm.nih.gov/pubmed/8680721) | metadata signals extractable PD data (EC50) |
| `Dubyak_1993.pdf` | Dubyak GR et al., Phospholipase D activity in phagocytic…, The Biochemical journal (1993) | pd | 4 | [10.1042/bj2920121](https://doi.org/10.1042/bj2920121) | [8503838](https://www.ncbi.nlm.nih.gov/pubmed/8503838) | metadata signals extractable PD data (EC50) |
| `Garrison_2014.pdf` | Garrison AR et al., The cyanobacterial lectin scytovirin di…, Antiviral research (2014) | pd | 4 | [10.1016/j.antiviral.2014.09.012](https://doi.org/10.1016/j.antiviral.2014.09.012) | [25265598](https://www.ncbi.nlm.nih.gov/pubmed/25265598) | metadata signals extractable PD data (EC50) |
| `Gerwins_1992.pdf` | Gerwins P et al., Stimulation of adenosine A1 receptors a…, Proceedings of the National… (1992) | pd | 4 | [10.1073/pnas.89.16.7330](https://doi.org/10.1073/pnas.89.16.7330) | [1323831](https://www.ncbi.nlm.nih.gov/pubmed/1323831) | metadata signals extractable PD data (EC50) |
| `Hoenig_1992.pdf` | Hoenig M et al., Na+/Ca2+ exchange in plasma membrane ve…, Cell calcium (1992) | pd | 4 | [10.1016/0143-4160(92)90024-m](https://doi.org/10.1016/0143-4160(92)90024-m) | [1311639](https://www.ncbi.nlm.nih.gov/pubmed/1311639) | metadata signals extractable PD data (IC50) |
| `Jouneaux_1994.pdf` | Jouneaux C et al., Coupling of endothelin B receptors to t…, The Journal of biological c… (1994) | pd | 4 |  | [8294432](https://www.ncbi.nlm.nih.gov/pubmed/8294432) | metadata signals extractable PD data (EC50) |
| `Kan_2025.pdf` | Kan JY et al., Darunavir inhibits dengue virus replica…, Biochemical pharmacology (2025) | pd | 4 | [10.1016/j.bcp.2025.116839](https://doi.org/10.1016/j.bcp.2025.116839) | [40024350](https://www.ncbi.nlm.nih.gov/pubmed/40024350) | metadata signals extractable PD data (EC50) |
| `Kobayashi_2004.pdf` | Kobayashi H et al., A soybean Kunitz trypsin inhibitor supp…, Clinical & experimental met… (2004) | pd | 4 | [10.1023/b:clin.0000024751.73174.c2](https://doi.org/10.1023/b:clin.0000024751.73174.c2) | [15168733](https://www.ncbi.nlm.nih.gov/pubmed/15168733) | metadata signals extractable PD data (IC50) |
| `Limbird_1983.pdf` | Limbird LE et al., 5'-p-Fluorosulfonylbenzoyl guanosine as…, The Journal of biological c… (1983) | pd | 4 |  | [6309799](https://www.ncbi.nlm.nih.gov/pubmed/6309799) | metadata signals extractable PD data (EC50) |
| `Markaverich_2001.pdf` | Markaverich BM et al., Purification and characterization of nu…, Steroids (2001) | pd | 4 | [10.1016/s0039-128x(01)00099-x](https://doi.org/10.1016/s0039-128x(01)00099-x) | [11546559](https://www.ncbi.nlm.nih.gov/pubmed/11546559) | metadata signals extractable PD data (sigmoid) |
| `McKinney_1989.pdf` | McKinney M et al., Biochemical evidence for somatostatin r…, European journal of pharmac… (1989) | pd | 4 | [10.1016/0014-2999(89)90330-0](https://doi.org/10.1016/0014-2999(89)90330-0) | [2568262](https://www.ncbi.nlm.nih.gov/pubmed/2568262) | metadata signals extractable PD data (EC50) |
| `Nabhan_1995.pdf` | Nabhan C et al., The alternatively spliced type II corti…, Biochemical and biophysical… (1995) | pd | 4 | [10.1006/bbrc.1995.2071](https://doi.org/10.1006/bbrc.1995.2071) | [7626087](https://www.ncbi.nlm.nih.gov/pubmed/7626087) | metadata signals extractable PD data (EC50) |
| `Odagaki_1995.pdf` | Odagaki Y et al., 5-HT1A receptor-mediated activation of…, European journal of pharmac… (1995) | pd | 4 | [10.1016/0922-4106(95)90053-5](https://doi.org/10.1016/0922-4106(95)90053-5) | [7774684](https://www.ncbi.nlm.nih.gov/pubmed/7774684) | metadata signals extractable PD data (EC50) |
| `Padfield_1992.pdf` | Padfield PJ et al., A synthetic peptide of the rab3a effect…, Proceedings of the National… (1992) | pd | 4 | [10.1073/pnas.89.5.1656](https://doi.org/10.1073/pnas.89.5.1656) | [1371881](https://www.ncbi.nlm.nih.gov/pubmed/1371881) | metadata signals extractable PD data (EC50) |
| `Padfield_1996.pdf` | Padfield PJ et al., Differential effects of G-protein activ…, The Biochemical journal (1996) | pd | 4 | [10.1042/bj3140123](https://doi.org/10.1042/bj3140123) | [8660272](https://www.ncbi.nlm.nih.gov/pubmed/8660272) | metadata signals extractable PD data (EC50) |
| `Shin_2005.pdf` | Shin OH et al., Evolutionarily conserved multiple C2 do…, The Journal of biological c… (2005) | pd | 4 | [10.1074/jbc.M407305200](https://doi.org/10.1074/jbc.M407305200) | [15528213](https://www.ncbi.nlm.nih.gov/pubmed/15528213) | metadata signals extractable PD data (EC50) |
| `Tsunoda_1994.pdf` | Tsunoda Y et al., A newly cloned phospholipase A2-activat…, Biochemical and biophysical… (1994) | pd | 4 | [10.1006/bbrc.1994.2384](https://doi.org/10.1006/bbrc.1994.2384) | [7524492](https://www.ncbi.nlm.nih.gov/pubmed/7524492) | metadata signals extractable PD data (EC50) |
| `Uhlinger_1993.pdf` | Uhlinger DJ et al., The respiratory burst oxidase of human…, The Journal of biological c… (1993) | pd | 4 |  | [8386165](https://www.ncbi.nlm.nih.gov/pubmed/8386165) | metadata signals extractable PD data (EC50) |
| `Zaidi_1989.pdf` | Zaidi NF et al., Reactive disulfides trigger Ca2+ releas…, The Journal of biological c… (1989) | pd | 4 |  | [2532212](https://www.ncbi.nlm.nih.gov/pubmed/2532212) | metadata signals extractable PD data (IC50) |
| `Zgombick_1989.pdf` | Zgombick JM et al., Pertussis toxin-sensitive guanine nucle…, Molecular pharmacology (1989) | pd | 4 |  | [2495434](https://www.ncbi.nlm.nih.gov/pubmed/2495434) | metadata signals extractable PD data (EC50) |
| `Dai_2014.pdf` | Dai DP et al., CYP2C9 polymorphism analysis in Han Chi…, The pharmacogenomics journal (2014) | pgx | 8 | [10.1038/tpj.2013.2](https://doi.org/10.1038/tpj.2013.2) | [23400009](https://www.ncbi.nlm.nih.gov/pubmed/23400009) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |
| `Rutter_2015.pdf` | Rutter GA et al., SLC30A8 mutations in type 2 diabetes, Diabetologia (2015) | pgx | 8 | [10.1007/s00125-014-3405-7](https://doi.org/10.1007/s00125-014-3405-7) | [25287711](https://www.ncbi.nlm.nih.gov/pubmed/25287711) | metadata signals extractable PGX data (SLC30A8, PK/PD-context) |
| `Rodrigues_2009.pdf` | Rodrigues AC et al., Decreased ABCB1 mRNA expression induced…, European journal of pharmac… (2009) | pgx | 7 | [10.1016/j.ejps.2009.04.006](https://doi.org/10.1016/j.ejps.2009.04.006) | [19394420](https://www.ncbi.nlm.nih.gov/pubmed/19394420) | metadata signals extractable PGX data (ABCB1, PK/PD-context) |
| `Jorgensen_2009.pdf` | Jorgensen AL et al., Genetic and environmental factors deter…, Pharmacogenetics and genomi… (2009) | pgx | 5 | [10.1097/FPC.0b013e3283317ab5](https://doi.org/10.1097/FPC.0b013e3283317ab5) | [19752777](https://www.ncbi.nlm.nih.gov/pubmed/19752777) | metadata signals extractable PGX data (CYP2C9) |
| `Mallina_2021.pdf` | Mallina H et al., Computational validation of ABCB1 gene…, Computers in biology and me… (2021) | pgx | 5 | [10.1016/j.compbiomed.2021.104971](https://doi.org/10.1016/j.compbiomed.2021.104971) | [34735949](https://www.ncbi.nlm.nih.gov/pubmed/34735949) | metadata signals extractable PGX data (ABCB1) |
| `Uoti_2025.pdf` | Uoti A et al., Efflux and uptake of androgen sulfates…, Journal of pharmaceutical s… (2025) | pgx | 5 | [10.1016/j.xphs.2025.103705](https://doi.org/10.1016/j.xphs.2025.103705) | [39993711](https://www.ncbi.nlm.nih.gov/pubmed/39993711) | metadata signals extractable PGX data (ABCC2) |

<sub>queue written 2026-12-14 17:05 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Abdullah_2026 | not_relevant | 0 | 0 | The paper investigates structural changes in a metabolic enzyme (PGM1) due to genetic mutations, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Adham_1993 | irrelevant | 0 | 0 | The paper describes in vitro receptor signaling mechanisms for the 5-HT1F receptor, not the pharmacokinetics of protein_s_human. |
| popPK | Adham_1998 | irrelevant | 0 | 0 | The paper describes functional characterization of a receptor (5-HT7) in cell lines, not the pharmacokinetics of the drug protein_s_human. |
| popPK | Aehnlich_2021 | irrelevant | 0 | 0 | The paper is a review of TAM receptor signaling and cancer immunology, containing no pharmacokinetic data for protein S. |
| popPK | Aghamiri_2022 | irrelevant | 0 | 0 | The paper is a review of Quantitative Systems Pharmacology (QSP) models and does not report specific pharmacokinetic parameters for the drug protein_s_human. |
| popPK | Arimoto_2017 | irrelevant | 0 | 0 | The paper discusses the biochemical role of 8-Nitro-cGMP in autophagy and protein modification, not the pharmacokinetics of protein_s_human. |
| popPK | Atwereboannah_2025 | irrelevant | 0 | 0 | The paper describes a machine learning model for predicting CYP450 inhibitors and does not report pharmacokinetic parameters for protein_s_human. |
| PGx | Bader_2026 | not_relevant | 0 | 0 | The paper investigates the toxicological mechanisms of mycotoxins in cell lines and does not report any pharmacogenomic effects on the PK or PD of protein_s_human. |
| popPK | Baek_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetics for mRNA therapeutics (mRNA-3927, mRNA-3705, mRNA-3210) and their encoded proteins, not for the drug protein_s_human. |
| popPK | Bani-Ahmad_2018 | irrelevant | 0 | 0 | The study investigates oxidative stress markers in platelets of drug addicts and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Barbeta_2025 | irrelevant | 0 | 0 | The study is a pathophysiological analysis of ARDS patients focusing on driving pressure and biomarkers, not a pharmacokinetic study of protein_s_human. |
| popPK | Barth_2018 | irrelevant | 0 | 0 | The paper investigates the immunological function of Protein S in monocytes, not its pharmacokinetic disposition parameters. |
| popPK | Behan_1995 | irrelevant | 0 | 0 | The paper describes the purification, cloning, and biological function of a binding protein (CRF-BP) and its interaction with CRF, but does not report pharmacokinetic parameters (CL, V, etc.) for the drug protein_s_human. |
| popPK | Benzakour_1995 | irrelevant | 0 | 0 | The study investigates receptor binding and mitogenic activity of protein S in vitro, not pharmacokinetic disposition parameters. |
| PGx | Bharathi_2016 | not_relevant | 0 | 0 | The paper describes a yeast-based assay for amyloid-induced oxidative stress and does not report pharmacogenomic effects on the PK or PD of a specific drug. |
| popPK | Bhowmik_2026 | irrelevant | 0 | 0 | The paper is a phytochemical and toxicological study of plant extracts (Azadirachta indica and Coccinia grandis) in zebrafish, not a pharmacokinetic study of the drug protein_s_human. |
| popPK | Borah_2023 | irrelevant | 0 | 0 | The paper is an in-silico molecular docking and dynamics study of plant-based compounds for Alzheimer's disease, not a pharmacokinetic study of protein_s_human. |
| popPK | Bourova_2003 | irrelevant | 0 | 0 | no_text gate: only 102 chars of text extracted (&lt; 400) |
| PGx | Branković_2022 | not_relevant | 0 | 0 | The paper reports in silico docking and ADME predictions for pyrazolone compounds against SARS-CoV-2 proteins, with no mention of human gene variants or pharmacogenomic effects on PK/PD parameters. |
| popPK | Buchholz_2026 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of isothiocyanates on platelets and does not report pharmacokinetic parameters for protein_s_human. |
| PGx | Buitrago_2016 | not_relevant | 0 | 0 | The paper analyzes genetic diversity of a Plasmodium vivax protein for vaccine design, not the effect of human gene variants on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Bussing_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of trastuzumab and its fragments in mice, not the drug protein_s_human. |
| popPK | Ceolotto_1999 | irrelevant | 0 | 0 | The paper studies the kinetics of sodium-proton exchange in red blood cells, not the pharmacokinetics of the drug protein_s_human. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of small-molecule drugs (apixaban, rucaparib) and the designed proteins used to clear them, not the pharmacokinetics of protein_s_human. |
| popPK | Choi_2011 | irrelevant | 0 | 0 | The paper is a mechanistic study on vascular physiology in mice and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Choi_2020 | irrelevant | 0 | 0 | The paper is a review of the transcription factor FOXA2 and its role in lung mucus homeostasis, containing no pharmacokinetic data for protein_s_human. |
| popPK | Chua_2018 | irrelevant | 0 | 0 | The paper describes the immunological mechanism of efferocytosis mediated by Protein S, not the pharmacokinetic disposition parameters of the drug. |
| popPK | Chua_2019 | irrelevant | 0 | 0 | The paper is a review of HIV-1 replication mechanisms involving phosphatidylserine and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Chung_2023 | irrelevant | 0 | 0 | The paper is a review of QSP models for the coagulation cascade and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Ciaraldi_1989 | irrelevant | 0 | 0 | The paper investigates the mechanism of insulin signaling in rat adipocytes and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Cook_1986 | irrelevant | 0 | 0 | The paper describes the solubilization and functional reconstitution of a cGMP-dependent cation channel from bovine rod outer segments, which is a mechanistic/biophysical study unrelated to the pharmacokinetics of the drug protein_s_human. |
| popPK | Crossley_2026 | irrelevant | 0 | 0 | The paper is a review discussing the biological role of PCSK9 in critical illness and does not report any quantitative pharmacokinetic parameters for the drug protein_s_human. |
| PGx | Dai_2014 | not_relevant | 0 | 0 | The paper reports allele frequencies and in vitro catalytic activity of CYP2C9 variants, but does not report in vivo pharmacokinetic or pharmacodynamic parameters for a specific drug. |
| popPK | Daly_2008 | irrelevant | 0 | 0 | The paper describes a statistical method for LC-MS proteomics using a fungal protein mixture, not a pharmacokinetic study of protein_s_human. |
| PGx | Damiani_2024 | not_relevant | 0 | 0 | The paper is a review of ABCG2 in acute myeloid leukemia and does not report pharmacogenomic effects on PK/PD parameters for protein_s_human. |
| popPK | Darragh_2005 | irrelevant | 0 | 0 | The paper discusses amino acid analysis methodology and hydrolysis kinetics, not the pharmacokinetics of protein_s_human. |
| PGx | Das_2024 | not_relevant | 0 | 0 | The paper analyzes structural effects of SNPs on the GSK3β protein itself, not the pharmacokinetic or pharmacodynamic parameters of a drug. |
| popPK | Davis_1989 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of insulin-like growth factor-I (IGF-I), not protein_s_human. |
| popPK | De_1991 | irrelevant | 0 | 0 | The paper describes a mechanistic study of calcium-triggered secretion in rat cells and does not report pharmacokinetic parameters for protein_s_human. |
| PGx | Delrue_2024 | not_relevant | 0 | 0 | The paper is a narrative review of Vitamin D-Binding Protein's role in health and disease, not a study of a specific drug's pharmacokinetics or pharmacodynamics. |
| popPK | DiBartolomeis_1986 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on bovine adrenal cells regarding TCDD and ACTH, containing no pharmacokinetic data for protein_s_human. |
| popPK | Dickenson_1995 | irrelevant | 0 | 0 | no_text gate: only 146 chars of text extracted (&lt; 400) |
| PGx | Douxfils_2020 | not_relevant | 0 | 0 | The paper discusses genetic risk factors for venous thromboembolism in the context of oral contraceptive use, but does not report pharmacogenomic effects on the PK or PD parameters of protein_s_human. |
| popPK | Duarte_2020 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating the efficacy of telmisartan in treating COVID-19, not a pharmacokinetic study of protein_s_human. |
| popPK | Duarte_2021 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating the efficacy of telmisartan in treating COVID-19, not a pharmacokinetic study of protein_s_human. |
| popPK | Dubyak_1993 | irrelevant | 0 | 0 | The paper describes in vitro enzymatic regulation of phospholipase D in cell lines and contains no pharmacokinetic parameters for protein_s_human. |
| popPK | Dunaway_2000 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for enoxaparin, not protein_s_human. |
| PGx | Eckhard_2016 | not_relevant | 0 | 0 | The paper is a review on positional proteomics and protease networks, not a study on pharmacogenomic effects on PK/PD parameters of a specific drug. |
| popPK | El-Gendy_2025 | irrelevant | 0 | 0 | The study is a veterinary pharmacodynamic/toxicology trial in dogs evaluating the efficacy of tiamulin and bromhexine against S. aureus, and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Esmon_2003 | irrelevant | 0 | 0 | The paper is a mechanistic review of the protein C anticoagulant pathway and does not report quantitative pharmacokinetic parameters for protein_s_human. |
| PGx | Estes_1995 | not_relevant | 0 | 0 | The paper investigates transcription factor regulation in fibroblasts under anoxia and does not involve pharmacogenomics or drug PK/PD parameters. |
| PGx | Fessing_1998 | not_relevant | 0 | 0 | The paper characterizes the TPMT gene promoter and transcription factors (Sp1) but does not report pharmacokinetic or pharmacodynamic effects of specific genetic variants on drug metabolism. |
| PGx | Fiddler_2023 | not_relevant | 0 | 0 | The paper investigates the metabolic effects of SHMT2 variants on mitochondrial function and pyruvate kinase activity, not the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Fontana_2019 | irrelevant | 0 | 0 | The paper is an in-vitro enzymatic kinetics and structural biology study of GSNOR, not a pharmacokinetic study of protein_s_human. |
| popPK | Fourgeaud_2016 | irrelevant | 0 | 0 | The paper is a mechanistic study on microglial physiology and TAM receptors in mice, containing no pharmacokinetic data for protein_s_human. |
| popPK | Francis_1990 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of IGF-I in chickens, not the drug protein_s_human. |
| popPK | Fuhrman_1989 | irrelevant | 0 | 0 | The paper describes a calcium-binding protein in *Brugia malayi* microfilariae and is not a pharmacokinetic study of the drug protein_s_human. |
| popPK | Fundora_2022 | irrelevant | 0 | 0 | The study evaluates Galectin-4 as a diagnostic biomarker for intestinal injury, not as a drug subject to pharmacokinetic analysis. |
| PGx | García-Delgado_2025 | not_relevant | 0 | 0 | The paper investigates the antiviral activity of garlic compounds against SARS-CoV-2 and does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Garrison_2014 | irrelevant | 0 | 0 | The study focuses on the antiviral activity of scytovirin against Ebola virus, not the pharmacokinetics of protein_s_human. |
| popPK | Geng_2020 | irrelevant | 0 | 0 | The paper is a review of post-translational modifications of TAM receptor ligands (Gas6 and Protein S) and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Gerwins_1992 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on receptor signaling in smooth muscle cells and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Gierula_2023 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of protein-protein interactions and enzymatic inhibition kinetics (EC50, Kd), not a pharmacokinetic study reporting disposition parameters (CL, V, t1/2) for protein S. |
| popPK | Gill-Sharma_2018 | irrelevant | 0 | 0 | The paper is a mechanistic review of testosterone retention in Sertoli cells and does not report quantitative pharmacokinetic parameters for protein_s_human. |
| PGx | Giofrè_2017 | not_relevant | 0 | 0 | The paper reports a case of hereditary thrombophilia treated with Rivaroxaban but does not report any pharmacogenomic effect of a gene variant on the pharmacokinetic or pharmacodynamic parameters of the drug. |
| popPK | Giroux_2024 | irrelevant | 0 | 0 | The study models the pharmacokinetics/dynamics of 69 endogenous human proteins (e.g., Clusterin, Protein S) in plasma and CSF, not the specific drug protein_s_human. |
| popPK | Gong_2025 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study on the tumor suppressor BATF2 and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Gowans_2004 | irrelevant | 0 | 0 | The paper is a review on dendritic cell vaccination for Hepatitis C virus and does not contain pharmacokinetic data for protein_s_human. |
| popPK | Grahl_2021 | irrelevant | 0 | 0 | The paper is a molecular docking and molecular dynamics study of antiviral drugs binding to SARS-CoV-2 proteins, not a pharmacokinetic study of protein_s_human. |
| PGx | Grebenshchikov_2026 | not_relevant | 0 | 0 | The paper discusses SIRT1 gene variants and their association with metabolic and cardiovascular phenotypes, but does not report pharmacokinetic or pharmacodynamic effects of a specific drug. |
| popPK | Gusovsky_1992 | irrelevant | 0 | 0 | The paper describes in vitro receptor signaling mechanisms for endothelin in cell lines and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Hamuro_2025 | irrelevant | 0 | 0 | The paper is a biophysical study on protein stability and binding affinity (DSC, ITC, HDX-MS) and does not report in vivo pharmacokinetic parameters (CL, V, ka) for protein_s_human. |
| PGx | Hamuro_2025 | not_relevant | 0 | 0 | The paper reports on engineered protein variants (YTE, JAWA, hGHv) to enhance binding affinity and stability, which is a drug design/engineering study, not a pharmacogenomic study of human genetic variation affecting PK/PD. |
| popPK | Hashemzaei_2024 | irrelevant | 0 | 0 | The paper is a review on the mechanism of action and E. coli expression of romiplostim, not a pharmacokinetic study of protein_s_human. |
| popPK | Hermann_2023 | irrelevant | 0 | 0 | The paper is a study protocol for DOACs (apixaban, rivaroxaban, edoxaban) and probe drugs (midazolam, yohimbine) in children, and does not study the drug protein_s_human. |
| PGx | Hildebrand_1980 | not_relevant | 0 | 0 | The paper studies zinc metabolism in Chinese hamster cells, not a pharmacogenomic effect on a PK/PD parameter of a human protein drug. |
| popPK | Hoenig_1992 | irrelevant | 0 | 0 | The paper describes in vitro Na+/Ca2+ exchange in insulinoma vesicles and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Hohorst_1986 | irrelevant | 0 | 0 | The paper focuses on the enzymatic mechanism of cyclophosphamide activation and toxicity, not the pharmacokinetics of protein_s_human. |
| popPK | Horos_2019 | irrelevant | 0 | 0 | The paper describes the molecular mechanism of autophagy regulation by vault RNA and does not contain any pharmacokinetic data for protein_s_human. |
| popPK | Hu_2023 | irrelevant | 0 | 0 | The paper describes the discovery of peptide inhibitors for SARS-CoV-2 spike protein and NRP1, not the pharmacokinetics of the drug protein_s_human. |
| popPK | Huang_2023 | irrelevant | 0 | 0 | The paper describes the mechanism of p62 S-acylation in autophagy and does not report any pharmacokinetic parameters for protein_s_human. |
| popPK | Huang_2026 | irrelevant | 0 | 0 | The paper is a review of protein S-palmitoylation in osteoarticular tissues and does not report pharmacokinetic parameters for the drug protein_s_human. |
| PGx | Huster_2012 | not_relevant | 0 | 0 | The paper investigates the functional properties of ATP7B variants in Wilson disease (a genetic disorder) and does not report on the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Ichida_1983 | irrelevant | 0 | 0 | The paper is a receptor binding study in rat uterus and does not report pharmacokinetic parameters for protein_s_human. |
| PGx | Ikejiri_2010 | not_relevant | 0 | 0 | The paper reports a genetic risk factor for a disease (DVT) and mentions warfarin genes, but does not report a pharmacogenomic effect on the PK or PD parameters of the drug protein_s_human. |
| PGx | Iqbal_2003 | not_relevant | 0 | 0 | The paper discusses risk factors for venous thromboembolism during air travel and does not report pharmacogenomic effects on the PK or PD of a specific drug. |
| popPK | Jeon_2024 | irrelevant | 0 | 0 | The paper is a mechanistic cell biology study on stress granules and protein interactions, not a pharmacokinetic study of protein_s_human. |
| popPK | Jiang_2024 | irrelevant | 0 | 0 | The paper is a Mendelian randomization study investigating the causal association between lipid-lowering drugs and sarcopenia, not a pharmacokinetic study of protein_s_human. |
| popPK | Jouneaux_1994 | irrelevant | 0 | 0 | no_text gate: only 101 chars of text extracted (&lt; 400) |
| PGx | Kacar_2022 | not_relevant | 0 | 0 | The paper describes a genetic variant affecting the pharmacokinetics of an endogenous protein (Protein S), not a drug. |
| PGx | Kaftalli_2023 | not_relevant | 0 | 0 | The paper investigates the pathogenicity of AKR1C1 variants in lipedema using computational biology, not the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Kakizaki_2006 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for probenecid, not protein_s_human. |
| popPK | Kan_2025 | irrelevant | 0 | 0 | no_text gate: only 103 chars of text extracted (&lt; 400) |
| popPK | Kanyicska_1991 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on G-protein signaling in rat pituitary cells, not a pharmacokinetic study of protein_s_human. |
| popPK | Kaushal_2023 | irrelevant | 0 | 0 | The paper is a narrative review on Leishmania surface proteins and host-pathogen interactions, containing no pharmacokinetic data for protein_s_human. |
| popPK | Kazmi_2025 | irrelevant | 0 | 0 | The paper is a review on autophagy and neurotoxic protein clearance in stroke, not a pharmacokinetic study of the specific drug protein_s_human. |
| popPK | Khanal_2022 | irrelevant | 0 | 0 | The study focuses on diosgenin (a phytochemical) and its mechanism of action in breast cancer, not the pharmacokinetics of protein_s_human. |
| popPK | Kim_2021 | irrelevant | 0 | 0 | The paper describes a molecular biology study on APEX1 gene knockout in cell lines, not a pharmacokinetic study of protein_s_human. |
| popPK | Kitagawa_1990 | irrelevant | 0 | 0 | The paper investigates the mechanism of amylase secretion in mouse pancreatic acini and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Kitagawa_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for camostat mesylate (specifically its metabolite GBPA), not for the target drug protein_s_human. |
| PGx | Knoll_1993 | not_relevant | 0 | 0 | The paper describes a bacterial expression system for studying protein N-myristoylation and does not report pharmacogenomic effects on the PK or PD of a human drug. |
| popPK | Kosinsky_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for camostat/FOY-251, not for the target drug protein_s_human. |
| popPK | Kumar_2024 | irrelevant | 0 | 0 | The paper is an in-silico molecular docking and dynamics study targeting furin protease for COVID-19, containing no pharmacokinetic data for protein_s_human. |
| PGx | Lamartinière_2018 | not_relevant | 0 | 0 | The paper investigates the role of ABCA7 in cholesterol and amyloid transport in a murine BBB model, not the pharmacokinetics or pharmacodynamics of a specific drug (protein_s_human). |
| PGx | Larsen_1988 | not_relevant | 0 | 0 | The paper characterizes the functional properties of engineered t-PA mutants in vitro, not the pharmacokinetic or pharmacodynamic effects of genetic variants on a drug in humans. |
| PGx | Laurenzana_1995 | not_relevant | 0 | 0 | The paper focuses on antibody development and protein expression levels in rats, not on the effect of human genetic variants on the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Le_2026 | irrelevant | 0 | 0 | The paper evaluates the antiviral activity of Maraviroc against SARS-CoV-2 in vitro, not the pharmacokinetics of protein_s_human. |
| popPK | Leonard_1990 | irrelevant | 0 | 0 | The paper studies the regulation of type II iodothyronine 5'-deiodinase in glial cells, which is unrelated to the pharmacokinetics of protein_s_human. |
| PGx | Lewis_1992 | not_relevant | 0 | 0 | The paper describes in vitro metabolism of a drug analog by CYP3A but does not report a pharmacogenomic effect (genotype-based variation) on PK or PD parameters in humans. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The paper describes the isolation and anti-Alzheimer's activity of meroterpenoids from Hypericum elodeoides, not the pharmacokinetics of protein_s_human. |
| popPK | Liang_2026 | irrelevant | 0 | 0 | The paper describes the synthesis and biochemical characterization of BMX kinase inhibitors, not the pharmacokinetics of protein_s_human. |
| popPK | Ligresti_2010 | irrelevant | 0 | 0 | The paper investigates anandamide transport mechanisms in HEK-293 cells and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Limbird_1983 | irrelevant | 0 | 0 | The paper describes a biochemical probe for GTP-binding proteins in platelet membranes and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Liu_2021 | irrelevant | 0 | 0 | The study investigates the toxicological mechanism of silica nanoparticles depleting apolipoprotein A-I, not the pharmacokinetic parameters (CL, V, etc.) of protein_s_human. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | The paper describes the synthesis and antiviral activity of betulinic acid derivatives (BA-4) against SARS-CoV-2, not the pharmacokinetics of the drug protein_s_human. |
| PGx | Longo_2025 | not_relevant | 0 | 0 | The paper describes the structural and functional impact of a mutation on the endogenous MMACHC protein, not the pharmacokinetics or pharmacodynamics of an exogenous drug. |
| PGx | Lu_2019 | not_relevant | 2 | 0 | The paper reports in-silico predictions of protein stability and binding energy changes due to genetic variants, but does not report measured pharmacokinetic or pharmacodynamic parameters in humans. |
| PGx | Lu_2026 | not_relevant | 0 | 0 | The paper describes viral genetics and attenuation mechanisms in Newcastle disease virus, not human pharmacogenomics or drug PK/PD parameters. |
| PGx | Mallina_2021 | not_relevant | 2 | 5 | The study reports no statistically significant association between ABCB1 genotypes and tacrolimus pharmacokinetic parameters (C/D ratio). |
| popPK | Manco-Johnson_1994 | irrelevant | 0 | 0 | The study measures plasma concentrations of protein C in sheep to assess coagulation status, not pharmacokinetic parameters (CL, V, ka) for protein_s_human. |
| popPK | Markaverich_2001 | irrelevant | 0 | 0 | The paper describes the purification and characterization of nuclear estrogen binding sites in rat uterus, not the pharmacokinetics of protein_s_human. |
| popPK | Martin_2023 | irrelevant | 0 | 0 | The study focuses on the radiolabeling chemistry and qualitative biodistribution of lanmodulin, not the pharmacokinetics of protein_s_human. |
| popPK | McColl_2009 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study on phagocytosis and does not report any pharmacokinetic parameters for protein S. |
| popPK | McKinney_1989 | irrelevant | 0 | 0 | The paper describes in vitro radioligand binding and functional assays for somatostatin receptors in murine neuroblastoma cells, not the pharmacokinetics of protein_s_human. |
| popPK | Millar_1990 | irrelevant | 0 | 0 | The paper describes in vitro cell signaling mechanisms (arachidonic acid release) in Swiss 3T3 cells and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Molema_2001 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of angiostatin (K1-3), not protein_s_human. |
| PGx | Moliva_2023 | not_relevant | 0 | 0 | The paper reports vaccine efficacy in non-human primates and does not investigate pharmacogenomic effects on PK/PD parameters in humans. |
| PGx | Mori_1997 | not_relevant | 0 | 0 | The study investigates the effect of ascorbic acid deficiency on CYP450 expression in guinea pigs, not the effect of a human gene variant on the PK/PD of a specific drug. |
| popPK | Morizono_2011 | irrelevant | 0 | 0 | The paper describes a viral entry mechanism involving the protein Gas6, not the pharmacokinetics of the drug protein_s_human. |
| popPK | Muir_2024 | irrelevant | 0 | 0 | The paper is a computational modeling study of coagulation kinetics and thrombin generation, not a pharmacokinetic study of protein_s_human. |
| popPK | Munkvad_1993 | irrelevant | 0 | 0 | The paper is a review of fibrinolysis and coagulation pathways, not a pharmacokinetic study of protein_s_human. |
| popPK | Mutumba_2024 | irrelevant | 0 | 0 | The paper is a nutritional intervention study assessing micronutrient status (iron, cobalamin, folate) and hemoglobin in children, not a pharmacokinetic study of protein_s_human. |
| popPK | Myers_2019 | irrelevant | 0 | 0 | The paper is a review of TAM receptors in cancer and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Nabhan_1995 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of corticotropin-releasing factor receptors in cell lines, not a pharmacokinetic study of protein_s_human. |
| popPK | Nandi_2022 | irrelevant | 0 | 0 | The paper focuses on in silico molecular docking and dynamics of SARS-CoV-2 Nsp13 inhibitors, not the pharmacokinetics of protein_s_human. |
| popPK | Ndonwi_2010 | irrelevant | 0 | 0 | The paper is a mechanistic in vitro study on protein-protein interactions (TFPI-alpha and Protein S) and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Nguyen_2013 | irrelevant | 0 | 0 | The paper is a review of TAM receptors and their role in apoptosis and disease, containing no pharmacokinetic data for protein_s_human. |
| popPK | Nourian_2008 | irrelevant | 0 | 0 | The paper is an in-vitro pharmacological study of antipsychotic drugs on alpha1A-adrenoceptors, not a pharmacokinetic study of protein_s_human. |
| PGx | Nukaya_2010 | not_relevant | 0 | 0 | The paper investigates the role of the ARNT protein in AHR-mediated toxicity in mice, not the effect of a human gene variant on the PK/PD of a specific drug. |
| PGx | Nwamba_2014 | not_relevant | 0 | 0 | The paper discusses general protein conformational switches and their theoretical implications for pharmacology, but does not report specific pharmacogenomic effects of gene variants on PK/PD parameters for a specific drug. |
| PGx | Nzabonimpa_2016 | not_relevant | 2 | 1 | The paper is a review of in silico structural approaches for hCES1 variants and does not report experimental pharmacokinetic or pharmacodynamic data for a specific drug. |
| popPK | Odagaki_1995 | irrelevant | 0 | 0 | The paper describes in vitro receptor binding/GTPase activity in rat membranes and does not report pharmacokinetic parameters for protein_s_human. |
| PGx | Oelschlaeger_1994 | not_relevant | 0 | 0 | The paper investigates the invasion mechanisms of E. coli O157:H7 in epithelial cells and does not report any pharmacogenomic effects on the PK or PD of a drug. |
| popPK | Okajima_1985 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of S-benzyl-N-acetylcysteine (a mercapturic acid metabolite), not the drug protein_s_human. |
| popPK | Orsburn_2020 | irrelevant | 0 | 0 | The paper describes an in silico method for identifying diagnostic peptides for SARS-CoV-2 and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Ostrow_2006 | irrelevant | 0 | 0 | The study investigates the pathophysiology of protein-losing enteropathy (measuring fecal alpha-1-antitrypsin clearance) and does not report pharmacokinetic parameters for the drug protein_s_human. |
| popPK | Padfield_1992 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of amylase secretion in rat pancreatic acini and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Padfield_1996 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on platelet secretion and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Paolino_2016 | irrelevant | 0 | 0 | The paper is a review of TAM family receptors in immune function and cancer, containing no pharmacokinetic data for protein_s_human. |
| PGx | Peka_2024 | not_relevant | 0 | 0 | The paper analyzes the structural impact of missense polymorphisms on native proteins in pigs and cows, not the pharmacokinetic or pharmacodynamic effects of a drug on a human protein. |
| PGx | Peng_2015 | not_relevant | 0 | 0 | The study examines the effect of a gene variant on the function of the transporter protein P-glycoprotein itself (ATPase activity, expression), not on the pharmacokinetic or pharmacodynamic parameters of a specific drug (protein_s_human). |
| popPK | Peng_2021 | irrelevant | 0 | 0 | The paper is a clinical case report on the treatment of cerebral venous sinus thrombosis and does not report any pharmacokinetic parameters for protein S. |
| popPK | Phillips_2024 | irrelevant | 0 | 0 | The paper is a neuroimaging and histopathology study of neurodegenerative diseases, not a pharmacokinetic study of protein_s_human. |
| popPK | Pietrantonio_2000 | irrelevant | 0 | 0 | The paper characterizes a leucokinin receptor in a mosquito, which is unrelated to the pharmacokinetics of the drug protein_s_human. |
| popPK | Prehn_1992 | irrelevant | 0 | 0 | The paper is an in-vitro immunology study on TNF-alpha expression in U937 cells and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Pu_2019 | irrelevant | 0 | 0 | The paper describes the biochemical characterization of a bacterial protein complex (DndCDE) and its catalase activity, not the pharmacokinetics of the drug protein_s_human. |
| popPK | Qian_2026 | irrelevant | 0 | 0 | The paper describes a mechanistic study of xenophagy and protein phosphorylation, containing no pharmacokinetic data for protein_s_human. |
| popPK | Qin_2022 | irrelevant | 0 | 0 | The paper describes the development and immunogenicity of an AAV9-based SARS-CoV-2 vaccine in mice, containing no pharmacokinetic data for protein_s_human. |
| PGx | Rasmussen_1999 | not_relevant | 0 | 0 | The paper studies the biological function of TNF receptors in trophoblast cells using recombinant TNF-alpha, not the pharmacokinetics or pharmacodynamics of a specific drug (protein_s_human) modulated by a gene variant. |
| popPK | Raymond_1992 | irrelevant | 0 | 0 | The paper describes in vitro receptor signaling mechanisms in CHO cells and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Reczek_2024 | irrelevant | 0 | 0 | The study investigates the mechanism of metformin action in mice and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Rios_2008 | irrelevant | 0 | 0 | The study investigates the effects of soy isoflavones on coagulation factors, not the pharmacokinetics of protein_s_human. |
| PGx | Rodrigues_2009 | not_relevant | 0 | 0 | The paper investigates the mechanism of atorvastatin-induced ABCB1 downregulation in cell lines, not the effect of a genetic variant on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Roumeliotis_2020 | irrelevant | 0 | 0 | The paper is a clinical case report regarding thrombophilia and dialysis management, containing no pharmacokinetic data for protein_s_human. |
| popPK | Ruan_2024 | irrelevant | 0 | 0 | The paper investigates the mechanism of ozone in treating neuropathic pain in mice and is not a pharmacokinetic study of protein_s_human. |
| popPK | Rudge_1995 | irrelevant | 0 | 0 | The paper describes in vitro signaling mechanisms in testicular cells and does not report pharmacokinetic parameters for protein_s_human. |
| PGx | Rutter_2015 | not_relevant | 0 | 0 | The paper discusses SLC30A8 variants and their effect on insulin secretion and diabetes risk, but does not report pharmacogenomic effects on the PK or PD of a specific drug (protein_s_human). |
| popPK | Saint-Criq_2022 | irrelevant | 0 | 0 | The paper describes a mechanistic study on SLC4A4 transporter function and airway physiology, not the pharmacokinetics of protein_s_human. |
| PGx | Salam_2026 | not_relevant | 0 | 0 | The paper reports in silico screening and molecular dynamics simulations of Epicatechin against EBV LMP1, with no data on human gene variants affecting pharmacokinetics or pharmacodynamics. |
| popPK | Samsioe_1994 | irrelevant | 0 | 0 | The paper is a review of the coagulation effects of contraceptive steroids and does not report quantitative pharmacokinetic parameters for protein_s_human. |
| popPK | Sarode_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of Factor X and FII (components of 4F-PCC) for VKA reversal, not the drug protein_s_human. |
| PGx | Scheffler_2018 | not_relevant | 0 | 0 | The paper investigates the specificity of an ELISA assay for zonulin and its relationship to haptoglobin genotypes, but does not report pharmacokinetic or pharmacodynamic effects of a drug. |
| popPK | Schellenberger_2004 | irrelevant | 0 | 0 | The paper describes the synthesis and binding affinity of a multimodal protein probe (annexin V) and does not report pharmacokinetic parameters for protein_s_human. |
| PGx | Shahatibieke_2026 | not_relevant | 0 | 0 | The paper describes the biophysical properties of a protein (hnRNP A2/B1) and its interaction with DNA, not a pharmacogenomic effect on a drug's PK/PD. |
| popPK | Shakil_2022 | irrelevant | 0 | 0 | The paper is an in-vitro methodological study on the sulforhodamine B assay for anticancer screening and does not report pharmacokinetic parameters for protein_s_human. |
| PGx | Sharma_2024 | not_relevant | 0 | 0 | The paper focuses on predicting SARS-CoV-2 immune escape mutations and antibody neutralization, not on human pharmacogenomics or PK/PD parameters of a drug. |
| popPK | Sharma_2025 | irrelevant | 0 | 0 | The paper focuses on the surface chemistry and hemocompatibility of albumin-coated nanoparticles in the context of uremic metabolites, not the pharmacokinetics of protein_s_human. |
| popPK | Shi_1996 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on G-protein signaling in hippocampal cells and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Shigematsu_1994 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on guanylate cyclase activity in a cell line, not a pharmacokinetic study of protein_s_human. |
| popPK | Shin_2005 | irrelevant | 0 | 0 | The paper describes the structural and biochemical properties of MCTP proteins (C2 domains) and does not report pharmacokinetic parameters for protein_s_human. |
| PGx | Shin_2026 | not_relevant | 0 | 0 | The paper describes the manufacturing and biophysical characterization of a miniprotein, containing no pharmacogenomic data or analysis of genetic variants affecting PK/PD. |
| PGx | Shinada_2022 | not_relevant | 0 | 0 | The paper investigates the clinical efficacy of favipiravir on SARS-CoV-2 clearance and antibody response, but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Sim_2022 | irrelevant | 0 | 0 | The paper is a review of the pathophysiology of Protein S deficiency in COVID-19 and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for Protein S. |
| popPK | Smejkal_2005 | irrelevant | 0 | 0 | The paper describes a proteomic separation technique (isoelectric fractionation) and does not contain any pharmacokinetic data or parameters for protein_s_human. |
| popPK | Smith_2017 | irrelevant | 0 | 0 | The paper is a review of analytical methods for glycomics and does not report pharmacokinetic parameters for protein_s_human. |
| PGx | Srinivasan_1995 | not_relevant | 0 | 0 | The paper studies the biological function of proteoglycan variants in atherogenesis, not the pharmacokinetics or pharmacodynamics of a drug (protein_s_human) modulated by a gene variant. |
| PGx | Staklinski_2023 | not_relevant | 0 | 0 | The paper focuses on the classification of genetic variants in the ASNS gene for diagnosing a developmental disorder, not on the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Stjärne_1995 | irrelevant | 0 | 0 | The paper studies the release and clearance of neurotransmitters (ATP and noradrenaline) in animal tissues, not the pharmacokinetics of the drug protein_s_human. |
| PGx | Strassburg_2008 | not_relevant | 2 | 1 | The text is a general review of UGT1A genetics and function, mentioning drugs like irinotecan only as examples of clinical phenotypes without reporting specific quantitative PK/PD parameter changes for a single drug. |
| PGx | Suchon_2017 | not_relevant | 0 | 0 | The paper reports a genetic association with a disease risk (venous thrombosis) and a biomarker level (Protein S), but does not report the effect of a gene variant on the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Sultana_2024 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on novel naphthoimidazole derivatives for gastritis, not a pharmacokinetic study of protein_s_human. |
| popPK | Suttnar_2000 | irrelevant | 0 | 0 | The paper describes in vitro binding site identification for a thrombin receptor peptide and does not report pharmacokinetic parameters for protein_s_human. |
| PGx | Tanaka_2025 | not_relevant | 0 | 0 | The paper describes a pathogenic variant in the FGF23 gene causing a disease (ADHR) via altered protein processing, not a pharmacogenomic effect on the PK/PD of an exogenous drug. |
| popPK | Tang_2023 | irrelevant | 0 | 0 | The paper is a mechanistic study on microglia efferocytosis and inflammation in a mouse subarachnoid hemorrhage model, not a pharmacokinetic study of protein_s_human. |
| popPK | Tanigawa_2026 | irrelevant | 0 | 0 | The paper is a computational study of G-quadruplex structures in coronavirus genomes and does not report pharmacokinetic parameters for protein_s_human. |
| PGx | Tao_2026 | not_relevant | 0 | 0 | The paper reports genetic variants associated with Charcot-Marie-Tooth disease and their functional effects on the MORC2 protein, but it does not report any pharmacokinetic or pharmacodynamic parameters of a drug. |
| PGx | Tietjen_2018 | not_relevant | 0 | 0 | The paper discusses the association between migraine and thrombophilic states/genetic polymorphisms, but does not report pharmacogenomic effects on the PK or PD of a specific drug. |
| popPK | Tondo_2019 | irrelevant | 0 | 0 | The paper is a review of TAM receptor pathways in neuroinflammation and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Trahtemberg_2017 | irrelevant | 0 | 0 | The paper is a review on immune signaling and efferocytosis, not a pharmacokinetic study of protein_s_human. |
| popPK | Treesukosol_2012 | irrelevant | 0 | 0 | The paper studies taste receptor genetics in mice and does not report pharmacokinetic parameters for protein_s_human. |
| PGx | Tsai_2026 | not_relevant | 0 | 0 | The paper investigates the cellular effects of 1-deoxysphingolipids on membrane properties and protein trafficking, not the pharmacokinetics or pharmacodynamics of a specific drug (protein_s_human) in relation to a gene variant. |
| popPK | Tsunoda_1994 | irrelevant | 0 | 0 | no_text gate: only 184 chars of text extracted (&lt; 400) |
| popPK | Uhlinger_1993 | irrelevant | 0 | 0 | The paper describes the mechanism of NADPH-oxidase assembly in human neutrophils and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Ujihira_2025 | irrelevant | 0 | 0 | The study reports population PK parameters for GCDCA-S (a bile acid biomarker), rifampicin, and probenecid, but not for the target drug protein_s_human. |
| PGx | Uoti_2025 | not_relevant | 0 | 0 | The paper studies transporter-mediated efflux and uptake of androgen sulfates in HEK293 cells, not the pharmacogenomic impact of human gene variants on the PK/PD of a specific drug. |
| PGx | Van_1985 | not_relevant | 0 | 0 | The study focuses on mouse liver metabolism of benzo[a]pyrene and the Ah locus, not human pharmacogenomics or a specific drug's PK/PD parameters. |
| popPK | Vauleon_2023 | irrelevant | 0 | 0 | The paper describes the validation of a bioanalytical assay for quantifying mutant huntingtin protein (mHTT) in cerebrospinal fluid, not a pharmacokinetic study of a drug. |
| popPK | Vlachová_1993 | irrelevant | 0 | 0 | The paper studies capsaicin-induced membrane currents in rat sensory neurons and does not report pharmacokinetic parameters for protein_s_human. |
| PGx | Wang_2004 | not_relevant | 0 | 0 | The paper studies the mechanism of protein degradation and aggresome formation in a model enzyme (SULT1A3) but does not report changes in PK or PD parameters for a specific drug. |
| PGx | Wang_2020 | not_relevant | 0 | 0 | The paper is a survey of hospital diagnostic and therapeutic capabilities, not a study reporting pharmacogenomic effects on PK/PD parameters. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The paper is a review of TAM receptors in viral infection and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The paper is an in-silico study of SARS-CoV-2 3CLpro inhibitors (Nirmatrelvir, Bofutrelvir, Selinexor) and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Wei_2026 | irrelevant | 0 | 0 | The paper investigates the mechanism of scoparone in liver fibrosis and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Weinshank_1990 | irrelevant | 0 | 0 | The paper describes the cloning and pharmacological characterization of a receptor, not the pharmacokinetics of the drug protein_s_human. |
| popPK | Weinstein_1990 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of a synthetic peptide (GVQLDLDEAI) and bovine protein S in rabbits, not the human protein S itself. |
| popPK | Wen_2021 | irrelevant | 0 | 0 | The paper is a review on immunogenicity and critical quality attributes of biotherapeutics, not a pharmacokinetic study of protein_s_human. |
| popPK | Wessling-Resnick_1987 | irrelevant | 0 | 0 | The paper describes in vitro enzymatic kinetics of rhodopsin and transducin, not the pharmacokinetics of protein_s_human. |
| popPK | Wiklund_2007 | irrelevant | 0 | 0 | The paper studies methylene blue, not protein_s_human, and contains no PK parameters for the target drug. |
| popPK | Xie_2026 | irrelevant | 0 | 0 | The paper describes a protein-based bioshield for wound healing and does not report any pharmacokinetic parameters for protein_s_human. |
| popPK | Yamamoto_1996 | irrelevant | 0 | 0 | The paper studies the effect of insulin on sodium channels in bovine cells and does not report pharmacokinetic parameters for protein_s_human. |
| PGx | Yan_2017 | not_relevant | 0 | 0 | The paper is a bioinformatics study identifying potential drug binding site mutations but does not report measured pharmacokinetic or pharmacodynamic parameter changes. |
| popPK | Yang_1994 | irrelevant | 0 | 0 | The paper investigates bradykinin-stimulated phosphoinositide metabolism in canine cells, which is a mechanistic study unrelated to the pharmacokinetics of protein_s_human. |
| popPK | Yang_1996 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on canine tracheal smooth muscle cells focusing on cAMP and calcium signaling, not a pharmacokinetic study of protein_s_human. |
| popPK | Ye_2025 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on the antioxidant activity of proteins (LDH and BSA) and contains no pharmacokinetic parameters for protein_s_human. |
| popPK | Yokota_2024 | irrelevant | 0 | 0 | The study measures protein S activity as a biomarker of thrombosis risk in response to hormonal contraceptives, not the pharmacokinetic disposition parameters (CL, V, etc.) of protein S as a drug. |
| popPK | Yoo_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for benzylpenicillin (penicillin G), not protein_s_human. |
| PGx | You_1999 | not_relevant | 0 | 0 | The paper describes the interaction between Hepatitis C virus core protein and a cellular RNA helicase, which is unrelated to pharmacogenomics or drug PK/PD parameters. |
| PGx | Youn_2017 | not_relevant | 0 | 0 | The paper investigates the association between the APOE ε7 allele and Alzheimer's disease/cognitive impairment, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of a specific drug. |
| PGx | Yousef_2025 | not_relevant | 0 | 0 | The paper reports on the genetic characterization of Foot-and-Mouth Disease Virus in cattle, not a pharmacogenomic effect on a drug's PK/PD parameters. |
| PGx | Zeng_2026 | not_relevant | 0 | 0 | The paper describes an mRNA vaccine for a porcine virus and does not report pharmacogenomic effects on the PK/PD of a human protein drug. |
| popPK | Zgombick_1989 | irrelevant | 0 | 0 | The paper is a mechanistic study of G-protein coupling in rat hippocampus and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Zgombick_1993 | irrelevant | 0 | 0 | The paper is an in-vitro pharmacological study of serotonin receptors and does not report pharmacokinetic parameters for protein_s_human. |
| popPK | Zheng_2026 | irrelevant | 0 | 0 | The paper describes in vitro binding and entry inhibition assays for SARS-CoV-2 Spike protein inhibitors, containing no pharmacokinetic parameters for protein_s_human. |
| popPK | Zhong_2010 | irrelevant | 0 | 0 | The paper describes the neuroprotective mechanism of Protein S in mouse neurons and is not a pharmacokinetic study. |
| popPK | Zhu_2010 | irrelevant | 0 | 0 | The paper describes the mechanistic role of Protein S in blood-brain barrier integrity using in vitro and in vivo models, but does not report pharmacokinetic parameters (CL, V, ka, etc.) for Protein S. |
| PGx | Zöller_1995 | not_relevant | 0 | 0 | The paper describes the pathophysiology of hereditary protein S deficiency and its relationship with C4b-binding protein, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | de_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of engineered cytokine fusion proteins (IL-1β, IL-2, IL-4) in mice, not the drug protein_s_human. |
| popPK | de_2026 | irrelevant | 0 | 0 | The paper describes a biosensor for SARS-CoV-2 detection and does not report pharmacokinetic parameters for protein_s_human. |
| PGx | Öztemiz_2024 | not_relevant | 0 | 0 | The paper reviews endolysosomal degradation of allergens and immunogenicity, not pharmacogenomic effects on PK/PD parameters of a specific drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bprotein_s_human%5D&amp;body=Drug%3A%20protein_s_human%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_protein_s_human%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
