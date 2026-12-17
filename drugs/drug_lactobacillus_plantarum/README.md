<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Lactobacillus plantarum&quot;}]"></div>

# Lactobacillus plantarum

- **generic name:** Lactobacillus plantarum
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11360](https://go.drugbank.com/drugs/DB11360) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Lactobacillus_plantarum">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Haddad_2020_GFP_positive_cells](drugs/drug_lactobacillus_plantarum/pd_Haddad_2020_GFP_positive_cells.md) | GFP-positive cells ← Lactobacillus plantarum 75 fermented papaya pulp extract · direct sigmoid Emax (Hill) effect | — | Haddad JG et al., Papaya Fruit Pulp and Resulting Lactic…, Microorganisms (2020) | [10.3390/microorganisms8091257](https://doi.org/10.3390/microorganisms8091257) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 11:27 | 28:37 | 0/0/0 | 1/0/0 | 0/0/0 | 1,073,574/58,296 | einfracz / qwen3.8-27b | 31 | 17/14 | 31/0 | 0 |

## Coverage

- **PubMed hits:** 232 matched, 145 returned
- **screened:** 31  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_11 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Baker_2019.pdf` | Baker D et al., Molecular Identification, Characterizat…, Pakistan journal of biologi… (2019) | pd | 4 | [10.3923/pjbs.2019.467.476](https://doi.org/10.3923/pjbs.2019.467.476) | [31930836](https://www.ncbi.nlm.nih.gov/pubmed/31930836) | metadata signals extractable PD data (EC50) |
| `Chaves-López_2014.pdf` | Chaves-López C et al., Impact of microbial cultures on proteol…, Food microbiology (2014) | pd | 4 | [10.1016/j.fm.2014.03.005](https://doi.org/10.1016/j.fm.2014.03.005) | [24929726](https://www.ncbi.nlm.nih.gov/pubmed/24929726) | metadata signals extractable PD data (IC50) |
| `Cui_2022.pdf` | Cui L et al., Antioxidant peptides derived from hydro…, Food research international… (2022) | pd | 4 | [10.1016/j.foodres.2022.111339](https://doi.org/10.1016/j.foodres.2022.111339) | [35651087](https://www.ncbi.nlm.nih.gov/pubmed/35651087) | metadata signals extractable PD data (IC50) |
| `Du_2024.pdf` | Du T et al., Effects of fermentation with Lactiplant…, International journal of bi… (2024) | pd | 4 | [10.1016/j.ijbiomac.2024.129811](https://doi.org/10.1016/j.ijbiomac.2024.129811) | [38302018](https://www.ncbi.nlm.nih.gov/pubmed/38302018) | metadata signals extractable PD data (IC50) |
| `Garcia-Vello_2020.pdf` | Garcia-Vello P et al., Structural features and immunological p…, Carbohydrate polymers (2020) | pd | 4 | [10.1016/j.carbpol.2020.115857](https://doi.org/10.1016/j.carbpol.2020.115857) | [32059908](https://www.ncbi.nlm.nih.gov/pubmed/32059908) | metadata signals extractable PD data (EC50) |
| `Kuo_2021.pdf` | Kuo HC et al., Enhanced antioxidant activity of Chenop…, PloS one (2021) | pd | 4 | [10.1371/journal.pone.0249250](https://doi.org/10.1371/journal.pone.0249250) | [33974647](https://www.ncbi.nlm.nih.gov/pubmed/33974647) | metadata signals extractable PD data (IC50) |
| `Main_2020.pdf` | Main P et al., Bacteriocin ASM1 is an O/S-diglycosylat…, FEBS letters (2020) | pd | 4 | [10.1002/1873-3468.13708](https://doi.org/10.1002/1873-3468.13708) | [31829452](https://www.ncbi.nlm.nih.gov/pubmed/31829452) | metadata signals extractable PD data (IC50) |
| `Rui_2015.pdf` | Rui X et al., Enrichment of ACE inhibitory peptides i…, Food & function (2015) | pd | 4 | [10.1039/c4fo00730a](https://doi.org/10.1039/c4fo00730a) | [25536445](https://www.ncbi.nlm.nih.gov/pubmed/25536445) | metadata signals extractable PD data (IC50) |
| `Suzuki_2013.pdf` | Suzuki Y et al., Identification of antioxidants produced…, Bioscience, biotechnology,… (2013) | pd | 4 | [10.1271/bbb.121006](https://doi.org/10.1271/bbb.121006) | [23748762](https://www.ncbi.nlm.nih.gov/pubmed/23748762) | metadata signals extractable PD data (EC50) |
| `Wang_2017.pdf` | Wang X et al., Optimization, partial characterization…, International journal of bi… (2017) | pd | 4 | [10.1016/j.ijbiomac.2017.05.118](https://doi.org/10.1016/j.ijbiomac.2017.05.118) | [28551435](https://www.ncbi.nlm.nih.gov/pubmed/28551435) | metadata signals extractable PD data (EC50) |
| `Đorđević_2019.pdf` | Đorđević T et al., Phenolic Compounds and Allelopathic Pot…, Chemistry & biodiversity (2019) | pd | 4 | [10.1002/cbdv.201800420](https://doi.org/10.1002/cbdv.201800420) | [30479025](https://www.ncbi.nlm.nih.gov/pubmed/30479025) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 11:25 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Afshar_2020 | irrelevant | 0 | 0 | The study is an in vitro genotoxicity assay (micronucleus test) investigating the protective effects of Lactobacillus plantarum against Aflatoxin B1, not a pharmacokinetic study of the bacterium itself. |
| PGx | Ahn_2015 | not_relevant | 0 | 0 | The study evaluates the effect of probiotic supplementation on lipid parameters and mentions an APOA5 genotype, but it does not report a pharmacogenomic effect on the PK or PD of the probiotic itself (L. plantarum). |
| popPK | Andersson_2010 | irrelevant | 0 | 0 | The study investigates the metabolic effects (glucose, insulin) of a probiotic in mice, not the pharmacokinetic disposition parameters (CL, V, ka) of the organism itself. |
| popPK | Apan_2026 | irrelevant | 0 | 0 | The paper is a scoping review of dietary supplements in pregnancy and does not report pharmacokinetic parameters for Lactobacillus plantarum. |
| PGx | Apostolakos_2023 | not_relevant | 0 | 0 | The paper analyzes the genomic traits and safety of Lactiplantibacillus plantarum as a probiotic, not the pharmacogenomics of a drug. |
| popPK | Baker_2019 | irrelevant | 0 | 0 | The study focuses on the antioxidant activity and molecular identification of bacteria, not on the pharmacokinetic parameters of Lactobacillus plantarum. |
| popPK | Biju_2026 | irrelevant | 0 | 0 | The paper is a review on bacterial endophytic secondary metabolites and does not report pharmacokinetic parameters for Lactobacillus plantarum. |
| popPK | Blažíčková_2024 | irrelevant | 0 | 0 | The study investigates the antibacterial effects of thymol derivatives on Lactiplantibacillus plantarum, not the pharmacokinetics of the bacterium itself. |
| popPK | Bloksma_1981 | irrelevant | 0 | 0 | The study focuses on immunological effects (non-specific resistance, NK cell activity) and viability/isolation of the bacteria, not on quantitative pharmacokinetic parameters like clearance, volume, or half-life. |
| popPK | Bloksma_1983 | irrelevant | 0 | 0 | The study investigates the immunomodulatory effects of Lactobacillus plantarum on macrophage functions, not its pharmacokinetic disposition parameters. |
| popPK | Bondarenko_2009 | irrelevant | 0 | 0 | The study focuses on the sorption properties of Spherocelle beads for immobilizing probiotic bacteria, not on the pharmacokinetic parameters (CL, V, etc.) of Lactobacillus plantarum as a drug. |
| PGx | Bondarenko_2009 | not_relevant | 0 | 0 | The paper describes the physical immobilization of probiotic bacteria on sorbent beads and does not investigate any genetic variants or pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Cele_2022 | irrelevant | 0 | 0 | The study investigates the bioaccessibility of mango juice compounds and LAB survival in an in vitro digestion model, not the pharmacokinetics of Lactobacillus plantarum as a drug. |
| popPK | Chakra_2025 | irrelevant | 0 | 0 | The paper describes the green synthesis and characterization of ZnO nanoparticles using Lactiplantibacillus plantarum as a biological agent, not the pharmacokinetics of the bacterium itself. |
| popPK | Chan_2023 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy of Lactobacillus plantarum on kidney function and immunosuppressant levels, but does not report pharmacokinetic parameters (CL, V, ka, etc.) for the probiotic itself. |
| popPK | Chandel_2026 | irrelevant | 0 | 0 | The study is a metabolomics and LC-MS analysis of fermentation products, not a pharmacokinetic study of Lactobacillus plantarum as a drug. |
| popPK | Chaves-López_2014 | irrelevant | 0 | 0 | The study focuses on the proteolytic activity and production of bioactive peptides in fermented milk, not on the pharmacokinetics of Lactobacillus plantarum. |
| PGx | Chen_2026 | not_relevant | 0 | 0 | The paper investigates the therapeutic effects of fucoidan and Lactobacillus plantarum on hyperuricemia and renal inflammation, but does not report any pharmacogenomic effects (gene variants) on the PK or PD parameters of Lactobacillus plantarum. |
| popPK | Chiu_2007 | irrelevant | 0 | 0 | The study investigates immune responses and gene expression in shrimp, not the pharmacokinetic disposition parameters of Lactobacillus plantarum. |
| popPK | Cui_2022 | irrelevant | 0 | 0 | The study investigates the production of antioxidant peptides by Lactobacillus plantarum in an in vitro fermentation context, not the pharmacokinetics of the bacterium itself. |
| PGx | Dang_2027 | not_relevant | 0 | 0 | The paper studies the transcriptional and metabolic responses of Lactobacillus plantarum in germ-free mice, not the pharmacokinetics or pharmacodynamics of a drug in humans or animals influenced by host genetic variants. |
| popPK | Dash_2015 | irrelevant | 0 | 0 | The study evaluates the immunological and growth effects of heat-killed Lactobacillus plantarum in prawns, not its pharmacokinetic parameters. |
| popPK | Deng_2020 | irrelevant | 0 | 0 | The study investigates the effect of Lactobacillus plantarum as a probiotic on Listeria monocytogenes infection in broilers, reporting bacterial loads and gene expression rather than pharmacokinetic parameters for the probiotic itself. |
| PGx | Desguin_2018 | not_relevant | 0 | 0 | The paper describes the biosynthesis of a cofactor for a bacterial enzyme and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of Lactobacillus plantarum. |
| popPK | Dobreva_2024 | irrelevant | 0 | 0 | The paper is an in-vitro study on the antimicrobial, antioxidant, and cytotoxic properties of Lactobacillus strains, containing no pharmacokinetic data. |
| popPK | Du_2024 | irrelevant | 0 | 0 | The study investigates the in vitro antihypertensive activity and protein structure of black sesame seed fermented by Lactobacillus plantarum, not the pharmacokinetics of the bacterium itself. |
| popPK | EFSA_2026 | irrelevant | 0 | 0 | The paper is an EFSA safety assessment (QPS list update) for microorganisms and does not contain any pharmacokinetic data or parameters for Lactobacillus plantarum. |
| popPK | Forssten_2020 | irrelevant | 0 | 0 | The study is an in vitro simulation of gastrointestinal passage and colonic fermentation measuring bacterial survival and metabolite production, not a pharmacokinetic study reporting disposition parameters (CL, V, etc.) for Lactobacillus plantarum. |
| PGx | Fu_2024 | not_relevant | 0 | 0 | The paper investigates the therapeutic effect of a probiotic strain on hyperuricemia, not the effect of a human gene variant on the pharmacokinetics or pharmacodynamics of the probiotic. |
| popPK | Gan_2022 | irrelevant | 0 | 0 | The study focuses on the in vitro biotransformation of the mycotoxin zearalenone by Lactobacillus strains, not the pharmacokinetics of Lactobacillus plantarum as a drug. |
| popPK | Garcia-Vello_2020 | irrelevant | 0 | 0 | The paper describes the structural features and immunological effects of Lactobacillus plantarum cell surface glycans in vitro, containing no pharmacokinetic data. |
| PGx | Gaur_2020 | not_relevant | 0 | 0 | The paper describes the genetic determinants of phenolic acid metabolism in Lactobacillus plantarum, which is a biological process, not a pharmacokinetic or pharmacodynamic parameter of a drug. |
| popPK | González-Quijano_2014 | irrelevant | 0 | 0 | The paper studies the halotolerance and growth kinetics of Lactobacillus plantarum in a food fermentation context, not its pharmacokinetics as a drug. |
| popPK | Goveas_2026 | irrelevant | 0 | 0 | The study focuses on the anti-biofilm and anti-cancer properties of a biosurfactant produced by Lactobacillus plantarum, not on the pharmacokinetics of the organism itself. |
| popPK | Haddad_2020 | irrelevant | 0 | 0 | The paper investigates the in vitro antiviral activity of papaya pulp and its fermentation by Lactobacillus plantarum against Zika virus, containing no pharmacokinetic data for the bacteria. |
| popPK | Han_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics and mechanism of action of Lactobacillus plantarum membrane proteins in a colitis model, not on the pharmacokinetic disposition parameters (CL, V, etc.) of the organism or its components. |
| popPK | Harjes_2023 | irrelevant | 0 | 0 | The paper is a structural biology study on the antimicrobial peptide Glycocin F produced by Lactobacillus plantarum, not a pharmacokinetic study of the bacterium itself. |
| PGx | Hou_2026 | not_relevant | 0 | 0 | The paper describes a vaccine study using Lactobacillus plantarum as a vector and does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Huang_2021 | irrelevant | 0 | 0 | The study investigates the therapeutic effects of a probiotic mixture on chronic kidney disease in mice, not the pharmacokinetic disposition parameters of Lactobacillus plantarum. |
| popPK | Jach_2026 | irrelevant | 0 | 0 | The paper is a narrative review on probiotic-plant bioactive synergy and antimicrobial mechanisms, containing no pharmacokinetic data or quantitative disposition parameters for Lactobacillus plantarum. |
| popPK | Jiménez-Gastelum_2025 | irrelevant | 0 | 0 | The paper is a review on hydrogels and microbiome modulation, not a pharmacokinetic study, and contains no quantitative PK parameters for Lactobacillus plantarum. |
| popPK | Joshi_2019 | irrelevant | 0 | 0 | The paper investigates the antimicrobial and prebiotic effects of pomegranate peel extract on bacteria, with no pharmacokinetic data for Lactobacillus plantarum. |
| popPK | Joshi_2019_2 | irrelevant | 0 | 0 | The paper is a review of the enzyme CysK and its biological functions, containing no pharmacokinetic data for Lactobacillus plantarum. |
| PGx | Jourová_2017 | not_relevant | 0 | 0 | The paper investigates the effect of bacterial colonization on host CYP450 mRNA expression, not the pharmacokinetics or pharmacodynamics of Lactobacillus plantarum itself. |
| popPK | Kim_2014 | irrelevant | 0 | 0 | The study investigates the metabolic effects of fermented soy milk on lipid metabolism in rats, not the pharmacokinetics of Lactobacillus plantarum. |
| popPK | Kim_2020 | irrelevant | 0 | 0 | The study focuses on the isolation and purification of lipase-inhibitory peptides from fermented milk, not on the pharmacokinetics of Lactobacillus plantarum. |
| popPK | Kuo_2021 | irrelevant | 0 | 0 | The study is an aquaculture feeding trial assessing growth and immunocompetence in shrimp, not a pharmacokinetic study of Lactobacillus plantarum. |
| popPK | Kuo_2021_2 | irrelevant | 0 | 0 | The study focuses on the optimization of fermentation conditions and antioxidant activity of a plant product using L. plantarum, not on the pharmacokinetics of the bacterium itself. |
| popPK | Le_2011 | irrelevant | 0 | 0 | The paper discusses sugar metabolism and virulence in enterobacteria (E. coli) and does not contain any pharmacokinetic data for Lactobacillus plantarum. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper is a review on the immunological mechanisms of probiotic extracellular vesicles and does not report any pharmacokinetic parameters for Lactobacillus plantarum. |
| popPK | Li_2026_2 | irrelevant | 0 | 0 | The paper is a review on polysaccharide hydrogels for colorectal cancer and does not contain pharmacokinetic data for Lactobacillus plantarum. |
| popPK | Liao_2020 | irrelevant | 0 | 0 | The study is a preclinical efficacy trial in mice focusing on neurodegenerative outcomes and gut microbiota modulation, with no pharmacokinetic parameters (CL, V, ka, etc.) reported for Lactobacillus plantarum. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | The study investigates the mechanism of action of a bacteriocin (plantaricin BM-1) produced by L. plantarum on E. coli, not the pharmacokinetics of L. plantarum itself. |
| PGx | Liu_2026 | not_relevant | 0 | 0 | The paper investigates the therapeutic effects of a probiotic component on hyperuricemia in mice and does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Lu_2021 | irrelevant | 0 | 0 | The paper is a clinical efficacy study on Parkinson's disease symptoms and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for Lactobacillus plantarum. |
| popPK | Lönnermark_2015 | irrelevant | 0 | 0 | The study is a clinical trial assessing the efficacy of L. plantarum as a probiotic for Salmonella infection, not a pharmacokinetic study of the organism's disposition. |
| popPK | Ma_2023 | irrelevant | 0 | 0 | The study investigates the therapeutic efficacy and neuroprotective mechanisms of Lactiplantibacillus plantarum PS128 in a Parkinson's disease rat model, but does not report any pharmacokinetic parameters (e.g., clearance, volume, half-life) for the organism. |
| PGx | Ma_2025 | not_relevant | 0 | 0 | The paper investigates the effect of a probiotic on gut microbiota SNVs, not the effect of a human gene variant on the PK/PD of the probiotic. |
| popPK | Macri_2009 | irrelevant | 0 | 0 | The paper is an in-vitro antimicrobial study where Lactobacillus plantarum is used as a biological indicator for safety testing, not as the subject drug for pharmacokinetic analysis. |
| popPK | Main_2020 | irrelevant | 0 | 0 | no_text gate: only 82 chars of text extracted (&lt; 400) |
| PGx | Mao_2021 | not_relevant | 0 | 0 | The paper analyzes the comparative genomics of the bacterium Lactiplantibacillus plantarum itself, not the pharmacogenomics of a drug or its PK/PD parameters in a host. |
| popPK | Martoni_2023 | irrelevant | 0 | 0 | The paper is a clinical efficacy trial for IBS-D symptoms and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for Lactobacillus plantarum. |
| popPK | Melyan_2026 | irrelevant | 0 | 0 | The paper is a review of the phytochemical composition of Actinidia arguta (kiwiberry) and contains no pharmacokinetic data for Lactobacillus plantarum. |
| PGx | Milanova_2016 | not_relevant | 0 | 0 | The paper investigates the effect of Lactobacillus probiotics on gene expression in chickens, not the pharmacogenomic effect of a gene variant on the PK/PD of Lactobacillus plantarum. |
| PGx | Mo_2026 | not_relevant | 0 | 0 | The paper investigates the therapeutic effects of probiotic strains on hyperuricemic nephropathy in mice and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of Lactobacillus plantarum. |
| popPK | Momo_2022 | irrelevant | 0 | 0 | The paper describes the isolation and characterization of secondary metabolites (plantarone, kojic acid) from L. plantarum culture filtrate and their in vitro antioxidant/cytotoxic activities, not the pharmacokinetics of the L. plantarum organism itself. |
| popPK | Mouafo_2022 | irrelevant | 0 | 0 | The paper is a food science study on biscuit formulation using Lactobacillus plantarum for fermentation, not a pharmacokinetic study. |
| PGx | Nei_2024 | not_relevant | 0 | 0 | The paper investigates the effect of a probiotic strain on uric acid excretion in mice and does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| PGx | Niu_2026 | not_relevant | 0 | 0 | The paper studies the therapeutic effect of a probiotic strain on hyperuricemia in mice and does not report any pharmacogenomic effects (gene variants) on the PK or PD parameters of the probiotic itself. |
| popPK | Obadia_2017 | irrelevant | 0 | 0 | The paper studies bacterial colonization dynamics and stability in Drosophila, not the pharmacokinetic disposition parameters (CL, V, etc.) of Lactobacillus plantarum. |
| popPK | Obrador_2026 | irrelevant | 0 | 0 | The paper is a review of radiomitigators for radiation injury and does not contain pharmacokinetic data for Lactobacillus plantarum. |
| popPK | Osei_2020 | irrelevant | 0 | 0 | The paper is a qualitative review of microbiota-immunity interactions in tuberculosis, not a pharmacokinetic study of Lactobacillus plantarum. |
| PGx | Pell_2021 | not_relevant | 0 | 0 | The paper analyzes the genome and antimicrobial susceptibility of the probiotic bacterium itself, not the pharmacokinetics or pharmacodynamics of a drug in humans based on host genetic variants. |
| popPK | Percopo_2017 | irrelevant | 0 | 0 | The study investigates the immunological effects of Lactobacillus plantarum on viral infection in mice and does not report any pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Plata_2009 | irrelevant | 0 | 0 | The paper describes a biotoxicity screening assay using Lactobacillus plantarum as a test organism to detect toxicants, not a pharmacokinetic study of the bacterium itself. |
| popPK | Poli_2024 | irrelevant | 0 | 0 | The paper is a review on food processing effects on drug pharmacokinetics and does not contain any data or parameters for Lactobacillus plantarum. |
| popPK | Qi_2025 | irrelevant | 0 | 0 | The study investigates the neuroprotective mechanisms of L. plantarum in a Parkinson's disease mouse model and does not report any pharmacokinetic parameters. |
| PGx | Qiao_2023 | not_relevant | 0 | 0 | The paper characterizes the genome and physiology of a bacterial strain, not the pharmacokinetics or pharmacodynamics of a drug in a host. |
| popPK | Resciniti_2026 | irrelevant | 0 | 0 | The paper is a clinical trial assessing the effect of a probiotic on bone mineral density, not a pharmacokinetic study, and contains no PK parameters for the bacteria. |
| PGx | Ricciardi_2022 | not_relevant | 0 | 0 | The paper studies microbial growth and heme uptake in Lactiplantibacillus plantarum, not the pharmacokinetics or pharmacodynamics of a drug in humans. |
| popPK | Rizzello_2013 | irrelevant | 0 | 0 | The study focuses on the synthesis of quinones by Lactobacillus plantarum during fermentation and their in vitro cytotoxic effects, not on the pharmacokinetics of the bacterium itself. |
| popPK | Rosen_2019 | irrelevant | 0 | 0 | The study evaluates the efficacy of a probiotic on iron absorption and ferritin levels, not the pharmacokinetic parameters (CL, V, etc.) of Lactobacillus plantarum. |
| popPK | Rui_2015 | irrelevant | 0 | 0 | The study is an in vitro food science investigation of ACE inhibitory peptides produced by Lactobacillus plantarum fermentation of navy beans, not a pharmacokinetic study of the bacterium as a drug. |
| popPK | Sabri_2024 | irrelevant | 0 | 0 | The study is an in-vitro investigation of the anticancer and antimicrobial activity of Lactobacillus plantarum and its bacteriocin, reporting IC50 values for cytotoxicity rather than pharmacokinetic parameters like clearance or volume. |
| popPK | Santecchia_2019 | irrelevant | 0 | 0 | The paper investigates the immunological mechanism of trained immunity in leptospirosis using Lactobacillus plantarum as a biological agent, not its pharmacokinetics. |
| popPK | Shehata_2023 | irrelevant | 0 | 0 | The paper focuses on the synthesis of selenium nanoparticles using exopolysaccharides from Lactiplantibacillus plantarum and their antimicrobial/anticancer properties, not on the pharmacokinetics of the bacterium itself. |
| PGx | Song_2026 | not_relevant | 0 | 0 | The paper investigates the probiotic effects of L. plantarum P10 on hyperuricemia in mice and does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Stepper_2011 | irrelevant | 0 | 0 | The paper describes the post-translational modification of a bacteriocin produced by Lactobacillus plantarum, not the pharmacokinetics of the organism itself. |
| PGx | Su_2019 | not_relevant | 0 | 0 | The paper studies the protective effect of Lactobacillus plantarum against fungal infection in Drosophila and does not report any pharmacogenomic effects on PK or PD parameters. |
| PGx | Sun_2018 | not_relevant | 0 | 0 | The paper describes a vaccine delivery system using Lactobacillus plantarum and does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Sun_2025 | irrelevant | 0 | 0 | The study investigates the immunological mechanism (STING-IFN-I pathway) of a probiotic strain against rotavirus, not the pharmacokinetic disposition parameters (CL, V, etc.) of the organism. |
| popPK | Suzuki_2013 | irrelevant | 0 | 0 | The paper identifies antioxidant compounds produced by Lactobacillus plantarum and reports their in-vitro EC50 values, but contains no pharmacokinetic parameters (CL, V, ka, etc.) for the organism or its metabolites. |
| PGx | Szutowska_2021 | not_relevant | 0 | 0 | The paper studies the fermentation of kale juice by L. plantarum, not the pharmacokinetics or pharmacodynamics of L. plantarum as a drug in humans, and contains no pharmacogenomic data. |
| popPK | Tarik_2026 | irrelevant | 0 | 0 | The study evaluates the effect of Lactobacillus plantarum on iron status markers (ferritin, hemoglobin) in humans, not the pharmacokinetic parameters (CL, V, ka) of the bacteria itself. |
| popPK | Tian_2024 | irrelevant | 0 | 0 | The study focuses on the preparation and antioxidant properties of xylooligosaccharides (XOS) and their in vitro proliferative effect on Lactobacillus plantarum, containing no pharmacokinetic data for the bacterium. |
| PGx | Tian_2025 | not_relevant | 0 | 0 | The paper reports the therapeutic effects of a probiotic and epicatechin on hyperuricemia in an animal model, but does not investigate the impact of human gene variants on the pharmacokinetics or pharmacodynamics of Lactiplantibacillus plantarum. |
| popPK | Tkaczenko_2026 | irrelevant | 0 | 0 | The paper is a narrative review on beetroot fermentation and does not report pharmacokinetic parameters for Lactobacillus plantarum. |
| PGx | Tracy_1938 | not_relevant | 0 | 0 | The paper compares metabolic profiles of two bacterial strains (R and S variants) of Lactobacillus plantarum, which is a biological comparison, not a pharmacogenomic study of a drug's PK/PD parameters in humans. |
| popPK | Tremblay_2021 | irrelevant | 0 | 0 | The study is a microbiota composition and safety trial, not a pharmacokinetic study, and does not report quantitative disposition parameters (CL, V, ka, etc.) for Lactobacillus plantarum. |
| popPK | Vesa_2000 | irrelevant | 2 | 0 | The study reports survival rates and colony-forming unit (cfu) counts in the GI tract rather than standard quantitative pharmacokinetic parameters (CL, V, ka, t1/2) derived from a compartmental model. |
| popPK | Wali_2026 | irrelevant | 0 | 0 | The paper is a review of the gut microbiome's role in breast cancer and does not report pharmacokinetic parameters for Lactobacillus plantarum. |
| popPK | Wang_2014 | irrelevant | 0 | 0 | The study investigates the antioxidant properties of cereals fermented by Lactobacillus plantarum, not the pharmacokinetics of the bacteria itself. |
| popPK | Wang_2017 | irrelevant | 0 | 0 | The paper focuses on the production, characterization, and in vitro antioxidant activity of an exopolysaccharide from Lactobacillus plantarum, not on the pharmacokinetics of the bacterium itself. |
| PGx | Wang_2024 | not_relevant | 0 | 0 | The paper investigates the therapeutic effects of probiotics on hyperuricemia in mice and does not report any pharmacogenomic effects (gene variants) on the PK or PD of Lactobacillus plantarum. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper is a microbiological characterization of fermentation strains and does not report any pharmacokinetic parameters for Lactobacillus plantarum. |
| PGx | Wang_2026 | not_relevant | 0 | 0 | The paper describes a PCR assay for quantifying a probiotic strain in food, not a pharmacogenomic effect on the PK/PD of a drug. |
| PGx | Wei_2025 | not_relevant | 0 | 0 | The paper investigates the therapeutic effects of a probiotic strain on hyperuricemia in mice and does not report any pharmacogenomic effects (gene variants) on the pharmacokinetics or pharmacodynamics of the organism. |
| PGx | Wei_2026 | not_relevant | 0 | 0 | The paper studies the therapeutic effects of exopolysaccharides from Lactiplantibacillus plantarum on hyperuricemia, not the pharmacokinetics or pharmacodynamics of the bacterium itself, and contains no pharmacogenomic data. |
| popPK | Wheeler_1977 | irrelevant | 0 | 0 | The study focuses on the interaction between Salmonella mutants and gut flora (including L. plantarum) regarding mutagenicity, not the pharmacokinetics of L. plantarum. |
| popPK | Wu_2025 | irrelevant | 0 | 0 | The study focuses on the phytochemical profiling and in silico ADMET prediction of plant compounds in a fermented beverage, where Lactobacillus plantarum is merely a fermentation agent, not the subject of pharmacokinetic analysis. |
| popPK | Yadav_2011 | irrelevant | 0 | 0 | The study is an in-vitro microbiology experiment investigating the effect of micronutrients on bacterial growth, not a pharmacokinetic study of lactobacillus_plantarum as a drug. |
| popPK | Yan_2021 | irrelevant | 0 | 0 | The study investigates the anticolonization efficacy of L. plantarum against K. pneumoniae in mice, not the pharmacokinetic parameters (CL, V, etc.) of L. plantarum itself. |
| popPK | Ye_2024 | irrelevant | 0 | 0 | The study investigates the sedative effects of a fermented collagen product (GBL) produced by Lactobacillus plantarum, not the pharmacokinetics of the bacterium itself. |
| popPK | Yenuganti_2021 | irrelevant | 0 | 0 | The study is an in-vitro evaluation of anticancer effects and gene expression, not a pharmacokinetic study, and contains no PK parameters. |
| PGx | Yuan_2026 | not_relevant | 0 | 0 | The paper investigates the effect of fermentation by L. plantarum on corn silk's bioactivity in a mouse model, not the effect of a human gene variant on the PK/PD of L. plantarum. |
| PGx | Yuan_2026_2 | not_relevant | 0 | 0 | The paper investigates the synergistic antibacterial effect of a bacteriophage and L. plantarum extract on Pseudomonas kielensis, containing no pharmacogenomic data or PK/PD parameters for L. plantarum. |
| popPK | Zambrano-Cervantes_2023 | irrelevant | 0 | 0 | The study evaluates the in vitro enzymatic inhibitory activities (ACE, thrombin) and cholesterol solubility of fermented milk peptides, not the pharmacokinetic parameters of Lactobacillus plantarum. |
| popPK | Zhang_2024 | irrelevant | 0 | 0 | The paper describes an immunological study on a vaccine adjuvant derived from Lactobacillus plantarum, not a pharmacokinetic study of the organism itself. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The study focuses on the immunomodulatory effects of seaweed polysaccharides fermented by Lactobacillus plantarum, not the pharmacokinetics of the bacterium itself. |
| PGx | Zhao_2025 | not_relevant | 0 | 0 | The paper investigates the therapeutic effects of a probiotic strain on hyperuricemia in mice but does not report any pharmacogenomic effects (gene variants altering PK/PD) for the probiotic itself. |
| PGx | Zhong_2025 | not_relevant | 0 | 0 | The paper reports the efficacy of a probiotic strain in a mouse model but does not investigate the impact of human gene variants or genotypes on its pharmacokinetic or pharmacodynamic parameters. |
| PGx | Zhou_2010 | not_relevant | 0 | 0 | The paper investigates the protective effect of Lactobacillus plantarum on intestinal barrier dysfunction induced by bilirubin, not a pharmacogenomic effect on a PK/PD parameter of the probiotic itself. |
| popPK | da_2026 | irrelevant | 0 | 0 | The study characterizes açaí seed extract and its prebiotic effect on L. plantarum growth in vitro, but does not report pharmacokinetic parameters for L. plantarum as a drug. |
| PGx | van_2013 | not_relevant | 0 | 0 | The paper studies bacterial genomic adaptations for gut persistence, not human pharmacogenomics affecting the PK/PD of a drug. |
| popPK | Đorđević_2019 | irrelevant | 0 | 0 | The study investigates the allelopathic potential and phenolic content of plant extracts fermented by Lactobacillus plantarum, not the pharmacokinetics of the bacterium itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blactobacillus_plantarum%5D&amp;body=Drug%3A%20lactobacillus_plantarum%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lactobacillus_plantarum%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
