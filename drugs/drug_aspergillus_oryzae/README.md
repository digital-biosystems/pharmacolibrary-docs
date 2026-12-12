<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Aspergillus oryzae&quot;}]"></div>

# Aspergillus oryzae

- **generic name:** Aspergillus oryzae
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB10448](https://go.drugbank.com/drugs/DB10448) · **PubChem:** none
- **groups:** approved

## About

**Description.** Aspergillus oryzae allergenic extract is used in allergenic testing.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB10448">DrugBank DB10448</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Heraiz_2026_AChE_inhibition](drugs/drug_aspergillus_oryzae/pd_Heraiz_2026_AChE_inhibition.md) | Acetylcholinesterase (AChE) inhibition biomarker turnover ← Aspergillus oryzae EtOAc | — | Heraiz AA et al., Therapeutic potential of Echinocactus g…, Scientific reports (2026) | [10.1038/s41598-026-62565-5](https://doi.org/10.1038/s41598-026-62565-5) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Heraiz_2026_BACE_1_inhibition](drugs/drug_aspergillus_oryzae/pd_Heraiz_2026_BACE_1_inhibition.md) | β-secretase (BACE-1) inhibition biomarker turnover ← Aspergillus oryzae EtOAc | — | Heraiz AA et al., Therapeutic potential of Echinocactus g…, Scientific reports (2026) | [10.1038/s41598-026-62565-5](https://doi.org/10.1038/s41598-026-62565-5) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 15:19 | 7:18 | 0/0/0 | 2/0/0 | 0/0/0 | 316,597/14,727 | einfracz / qwen3.8-27b | 6 | 1/5 | 6/0 | 0 |

## Coverage

- **PubMed hits:** 97 matched, 61 returned
- **screened:** 6  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_6 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Kim_2016.pdf` | Kim TY et al., Nematicidal Activity of Kojic Acid Prod…, Journal of microbiology and… (2016) | pd | 5 | [10.4014/jmb.1603.03040](https://doi.org/10.4014/jmb.1603.03040) | [27197670](https://www.ncbi.nlm.nih.gov/pubmed/27197670) | metadata signals extractable PD data (EC50) |
| `Madage_2025.pdf` | Madage VA et al., The 2S albumin-like protein from Amaran…, Pest management science (2025) | pd | 4 | [10.1002/ps.70144](https://doi.org/10.1002/ps.70144) | [40820878](https://www.ncbi.nlm.nih.gov/pubmed/40820878) | metadata signals extractable PD data (IC50) |
| `Ren_2025.pdf` | Ren S et al., Genome mining of nonenzymatic ortho-qui…, Bioorganic chemistry (2025) | pd | 4 | [10.1016/j.bioorg.2024.108081](https://doi.org/10.1016/j.bioorg.2024.108081) | [39742673](https://www.ncbi.nlm.nih.gov/pubmed/39742673) | metadata signals extractable PD data (EC50) |
| `Sahnoun_2018.pdf` | Sahnoun M et al., Apigenin isolated from A. americana enc…, Journal of food science and… (2018) | pd | 4 | [10.1007/s13197-018-3065-6](https://doi.org/10.1007/s13197-018-3065-6) | [29606763](https://www.ncbi.nlm.nih.gov/pubmed/29606763) | metadata signals extractable PD data (IC50) |
| `Wang_2023.pdf` | Wang S et al., CRISPR/Cas9 System-Mediated Multi-copy…, Journal of agricultural and… (2023) | pd | 4 | [10.1021/acs.jafc.3c04138](https://doi.org/10.1021/acs.jafc.3c04138) | [37807677](https://www.ncbi.nlm.nih.gov/pubmed/37807677) | metadata signals extractable PD data (IC50) |
| `Zheng_2024.pdf` | Zheng Z et al., Enhancement of anti-diabetic activity o…, Food chemistry (2024) | pd | 4 | [10.1016/j.foodchem.2023.137195](https://doi.org/10.1016/j.foodchem.2023.137195) | [37625298](https://www.ncbi.nlm.nih.gov/pubmed/37625298) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-11 15:18 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Barillas_1987 | irrelevant | 0 | 0 | The paper describes the efficacy of beta-galactosidase (an enzyme) derived from Aspergillus oryzae as a lactase preparation for lactose digestion; it does not report the pharmacokinetics of Aspergillus oryzae as a drug substance. |
| popPK | Chigozie_2026 | irrelevant | 0 | 0 | The paper is a review on entomopathogenic fungi as platforms for tyrosine kinase inhibitor discovery and contains no pharmacokinetic data or quantitative disposition parameters for Aspergillus oryzae. |
| popPK | Cornely_2021 | irrelevant | 0 | 0 | no_text gate: only 181 chars of text extracted (&lt; 400) |
| popPK | EFSA_2026 | irrelevant | 0 | 0 | The paper is a safety assessment of microorganisms (QPS list) and does not contain pharmacokinetic data for Aspergillus oryzae as a drug. |
| popPK | Fang_2025 | irrelevant | 0 | 0 | The study focuses on the production of laccase enzyme from Aspergillus oryzae and its biological effects, not on the pharmacokinetics of Aspergillus oryzae itself as a drug. |
| popPK | Futamura_2026 | irrelevant | 0 | 0 | The paper describes the discovery of a novel antifungal compound using Aspergillus oryzae as a screening model, not the pharmacokinetics of the drug aspergillus_oryzae. |
| popPK | Galeb_2021 | irrelevant | 0 | 0 | The paper is a review on melanins and biotechnology, containing no pharmacokinetic data for aspergillus_oryzae. |
| popPK | Gangneux_2019 | irrelevant | 0 | 0 | no_text gate: only 297 chars of text extracted (&lt; 400) |
| popPK | Heraiz_2026 | irrelevant | 0 | 0 | The study reports in vitro enzymatic inhibition (IC50) and chemical composition of Aspergillus oryzae extracts, not pharmacokinetic disposition parameters. |
| popPK | Huang_2019 | irrelevant | 0 | 0 | The paper is a biosynthetic study in Aspergillus oryzae (a fungus) and does not report pharmacokinetic parameters for the drug aspergillus_oryzae. |
| popPK | Imamura_2011 | irrelevant | 0 | 0 | The paper characterizes a fermented substance (WYK-1) produced by *Aspergillus oryzae* and its enzyme inhibitory properties (DPP-IV IC50), but does not report pharmacokinetic parameters (CL, V, etc.) for *A. oryzae* or the substance as a drug in a host organism. |
| popPK | Jeon_2012 | irrelevant | 0 | 0 | The paper investigates the effect of the fungus Aspergillus oryzae on soybean germination and phytochemical composition, not the pharmacokinetics of a drug. |
| PGx | Jiang_2019 | not_relevant | 0 | 0 | The paper describes the engineering and application of an enzyme for chemical synthesis, not the effect of a human gene variant on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Jiang_2026 | irrelevant | 0 | 0 | The paper reports the isolation and structural elucidation of natural products from Aspergillus oryzae, not the pharmacokinetics of Aspergillus oryzae as a drug. |
| popPK | Kang_2013 | irrelevant | 0 | 0 | The study characterizes an alpha-glucosidase inhibitory peptide produced by *Aspergillus oryzae* using in-vitro enzymatic assays, and does not report any pharmacokinetic parameters (CL, V, etc.) for the fungus or its products. |
| popPK | Kapoor_2014 | irrelevant | 0 | 0 | The paper studies in vitro delivery of diazepam where Aspergillus oryzae protease is an excipient/agent, not a drug with pharmacokinetics. |
| popPK | Karunarathna_2025 | irrelevant | 0 | 0 | The paper is a review of Ganoderma's antimicrobial properties and contains no pharmacokinetic data for Aspergillus oryzae. |
| popPK | Kazeem_2013 | irrelevant | 0 | 0 | The study investigates the inhibitory effects of plant extracts on enzymes, with Aspergillus oryzae serving only as the source of the alpha-amylase enzyme, not as a subject drug for pharmacokinetic analysis. |
| popPK | Khojah_2022 | irrelevant | 0 | 0 | This is an in vitro antimicrobial susceptibility study investigating the effect of truffle extracts on Aspergillus oryzae, not a pharmacokinetic study of the drug Aspergillus oryzae. |
| popPK | Kim_2010 | irrelevant | 0 | 0 | The paper describes the enzymatic synthesis of hydroquinone galactoside using Aspergillus oryzae lactase as a reagent, not the pharmacokinetics of Aspergillus oryzae as a drug. |
| popPK | Kim_2016 | irrelevant | 0 | 0 | The study focuses on the nematicidal activity and identification of a fungal strain (Aspergillus oryzae) and its metabolite (kojic acid), containing no pharmacokinetic data for a drug. |
| PGx | Kim_2025 | not_relevant | 0 | 0 | The paper analyzes the taxonomy and genome diversity of Aspergillus oryzae/flavus strains, not human pharmacogenomics or the PK/PD of a drug. |
| popPK | Le_2011 | irrelevant | 0 | 0 | The paper discusses sugar metabolism in enterobacteria (e.g., E. coli) and has no relation to Aspergillus oryzae or pharmacokinetics. |
| PGx | Li_2017 | not_relevant | 0 | 0 | The paper describes protein engineering (mutagenesis) of a fungal enzyme, which is not related to pharmacogenomics or drug pharmacokinetics/pharmacodynamics in humans. |
| popPK | Lin_2006 | irrelevant | 0 | 0 | The study investigates the chemical and antioxidant properties of fermented food products, not the pharmacokinetics of the microorganism. |
| PGx | Liu_2020 | not_relevant | 0 | 0 | The study focuses on improving the stability and activity of a prolyl aminopeptidase enzyme from Aspergillus oryzae via mutagenesis, not on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Madage_2025 | irrelevant | 0 | 0 | The paper describes a plant protein inhibitor and reports enzyme inhibition kinetics (IC50) in vitro, not pharmacokinetic parameters (CL, V, etc.) for Aspergillus oryzae as a drug subject. |
| popPK | Miyazawa_2022 | irrelevant | 0 | 0 | The paper describes fungal growth monitoring methods and does not report pharmacokinetic parameters for the drug Aspergillus oryzae. |
| popPK | Murray_2025 | irrelevant | 0 | 0 | The study investigates the interaction between alpha-amylase (produced by Aspergillus oryzae) and antibiotics in Pseudomonas aeruginosa biofilms, not the pharmacokinetics of Aspergillus oryzae itself. |
| popPK | Naser_2025 | irrelevant | 0 | 0 | The study investigates the cytotoxic and antioxidant effects of an Aspergillus oryzae extract in vitro, containing no pharmacokinetic data for the organism. |
| popPK | Orfali_2021 | irrelevant | 0 | 0 | The paper is a natural product isolation and bioactivity study of metabolites from the fungus Aspergillus oryzae, not a pharmacokinetic study of a drug named aspergillus_oryzae. |
| popPK | Pfefferle_1990 | irrelevant | 0 | 0 | The paper describes the isolation, structural elucidation, and in vitro biological activity of the antifungal compound asperfuran produced by Aspergillus oryzae; it does not report any pharmacokinetic parameters (CL, V, ka, etc.) for a drug administered to an organism. |
| popPK | Ren_2025 | irrelevant | 0 | 0 | The paper is a study on the biosynthesis and genome mining of natural products in Aspergillus oryzae, not a pharmacokinetic study of Aspergillus oryzae as a drug. |
| popPK | Sahnoun_2018 | irrelevant | 0 | 0 | The study investigates the enzymatic inhibition of alpha-amylase by apigenin, not the pharmacokinetics of the fungus Aspergillus oryzae. |
| popPK | Sato_2015 | irrelevant | 0 | 0 | The paper reports in-vitro antiviral activity (EC50) of lectins, including Aspergillus oryzae lectin (AOL), against influenza viruses, and contains no pharmacokinetic data. |
| popPK | Shah_2024 | irrelevant | 0 | 0 | The study characterizes bioactive compounds (like kojic acid) produced by Aspergillus oryzae, but does not report the pharmacokinetic disposition of Aspergillus oryzae itself as a drug. |
| PGx | Shaleha_2026 | not_relevant | 0 | 0 | The paper investigates the pharmacology of Monascus purpureus pigments against Aspergillus oryzae tyrosinase but does not report any pharmacogenomic effects (gene variants) on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Shu_2026 | irrelevant | 0 | 0 | The paper focuses on microbial biotransformation of flavonoids during fermentation and does not report pharmacokinetic parameters for the drug aspergillus_oryzae. |
| popPK | Skogen_1982 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effect of the enzyme on amyloid protein clearance, not the pharmacokinetic parameters (CL, V, ka) of Aspergillus oryzae itself. |
| popPK | Sukhikh_2025 | irrelevant | 0 | 0 | The study investigates the antifungal activity of plant extracts against Aspergillus oryzae, which is a fungus/microbial subject, not the pharmacokinetics of a drug named Aspergillus oryzae. |
| popPK | Takahashi_2026 | irrelevant | 0 | 0 | The study focuses on the biosynthesis and anti-inflammatory activity of meroterpenoids in Aspergillus oryzae, not the pharmacokinetics of the organism itself as a drug. |
| popPK | Tsukada_2020 | irrelevant | 0 | 0 | The paper describes the synthetic biology and heterologous biosynthesis of fungal natural products in Aspergillus oryzae, not the pharmacokinetics of a drug named aspergillus_oryzae. |
| popPK | Tsunematsu_2021 | irrelevant | 0 | 0 | The paper describes the biosynthesis of a fungal metabolite (aspirochlorine) in Aspergillus oryzae, not the pharmacokinetics of Aspergillus oryzae as a drug subject. |
| popPK | Wang_2019 | irrelevant | 0 | 0 | The study evaluates the biofunctional activity and antityrosinase effects of an extract fermented with Aspergillus oryzae, containing no pharmacokinetic data for the organism itself. |
| popPK | Wang_2023 | irrelevant | 0 | 0 | The paper describes heterologous expression of a protease enzyme (AoproS8) from Aspergillus oryzae in Aspergillus niger for peptide production, and contains no pharmacokinetic data, parameters, or animal/human subject studies. |
| popPK | Wei_2021 | irrelevant | 0 | 0 | The study focuses on the heterologous biosynthesis of fungal compounds in Aspergillus oryzae, not on the pharmacokinetics of a drug. |
| popPK | Xiao_2026 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of thiol compounds (metabolites) after alcohol ingestion, with Aspergillus oryzae mentioned only as a manufacturing ingredient, and no PK parameters for Aspergillus oryzae are reported. |
| popPK | Xu_2025 | irrelevant | 0 | 0 | The paper describes the biosynthesis of diterpenoids using Aspergillus oryzae as a heterologous expression host, not a pharmacokinetic study of Aspergillus oryzae as a drug. |
| popPK | Yang_2022 | irrelevant | 0 | 0 | The paper describes the isolation and anti-plasmodial activity of asperterpenoids from Aspergillus oryzae, not the pharmacokinetics of the organism or drug aspergillus_oryzae. |
| popPK | Yang_2023 | irrelevant | 0 | 0 | The paper describes the biosynthesis and antimalarial activity of indole diterpenoids derived from Aspergillus oryzae, not the pharmacokinetics of Aspergillus oryzae itself or a specific drug administered to a host. |
| popPK | Yuan_2022 | irrelevant | 0 | 0 | This is a genome mining and natural product isolation study where Aspergillus oryzae is used as a heterologous expression host, not as the subject drug for pharmacokinetic analysis. |
| popPK | Yuandani_2021 | irrelevant | 0 | 0 | The paper is a review of Curcuma species and has no relation to Aspergillus oryzae or its pharmacokinetics. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper is a neuroscience study on olfactory dysfunction where Aspergillus oryzae is used as an inducer (protease) for disease modeling, not as a pharmacokinetic subject. |
| popPK | Zheng_2024 | irrelevant | 0 | 0 | The study focuses on in vitro and in silico evaluation of the anti-diabetic properties of Aspergillus oryzae fermented pomelo peel, containing no pharmacokinetic or disposition parameter data. |
| popPK | Zhou_2016 | irrelevant | 0 | 0 | The study is about phytochemical isolation and bioactivity assays of compounds from the fungus Aspergillus oryzae, not the pharmacokinetics of the drug. |
| popPK | Zhu_2008 | irrelevant | 0 | 0 | The study focuses on ACE-inhibitory peptides in soy sauce fermented by Aspergillus oryzae, not the pharmacokinetics of Aspergillus oryzae itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Baspergillus_oryzae%5D&amp;body=Drug%3A%20aspergillus_oryzae%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_aspergillus_oryzae%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
