<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Human colostrum&quot;}]"></div>

# Human colostrum

- **generic name:** Human colostrum
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB19286](https://go.drugbank.com/drugs/DB19286) · **PubChem:** none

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
| 2026-12-15 02:26 | 56:46 | 0/0/0 | 0/0/0 | 0/0/0 | 1,928,289/108,936 | einfracz / qwen3.8-27b | 63 | 34/29 | 63/0 | 0 |

## Coverage

- **PubMed hits:** 233 matched, 224 returned
- **screened:** 63  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Jin_2020.pdf` | Jin Y et al., Association between fetal growth restri…, Ecotoxicology and environme… (2020) | pd | 5 | [10.1016/j.ecoenv.2020.110623](https://doi.org/10.1016/j.ecoenv.2020.110623) | [32361490](https://www.ncbi.nlm.nih.gov/pubmed/32361490) | metadata signals extractable PD data (exposure-response) |
| `Gao_2023.pdf` | Gao YF et al., Purification and identification of xant…, Food research international… (2023) | pd | 4 | [10.1016/j.foodres.2023.112882](https://doi.org/10.1016/j.foodres.2023.112882) | [37254330](https://www.ncbi.nlm.nih.gov/pubmed/37254330) | metadata signals extractable PD data (IC50) |
| `Zhang_2025.pdf` | Zhang J et al., Expression of porcine-derived IgA again…, Archives of virology (2025) | pd | 4 | [10.1007/s00705-025-06459-3](https://doi.org/10.1007/s00705-025-06459-3) | [41236579](https://www.ncbi.nlm.nih.gov/pubmed/41236579) | metadata signals extractable PD data (IC50) |
| `Krüger_2005.pdf` | Krüger KA et al., Expression of nuclear receptor and targ…, Journal of dairy science (2005) | pgx | 7 | [10.3168/jds.S0022-0302(05)73083-6](https://doi.org/10.3168/jds.S0022-0302(05)73083-6) | [16230703](https://www.ncbi.nlm.nih.gov/pubmed/16230703) | metadata signals extractable PGX data (CYP26, PK/PD-context) |

<sub>queue written 2026-12-15 02:23 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aarts_2021 | irrelevant | 0 | 0 | The paper is a review of the immunomodulatory properties and therapeutic potential of milk-derived extracellular vesicles, not a pharmacokinetic study reporting quantitative disposition parameters for human colostrum. |
| popPK | Abdel-Aleem_2003 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of the drug misoprostol in colostrum, not the pharmacokinetics of colostrum itself as a drug. |
| popPK | Abubakar_2007 | irrelevant | 0 | 0 | The paper is a clinical review of interventions for cryptosporidiosis and does not report pharmacokinetic parameters for human colostrum. |
| popPK | Adair_2000 | irrelevant | 0 | 0 | The study investigates immune function and viral clearance in calves, not the pharmacokinetics of colostrum as a drug. |
| popPK | Al-Farsi_2012 | irrelevant | 0 | 0 | The paper is an epidemiological case-control study on autism and breastfeeding practices, not a pharmacokinetic study of colostrum. |
| popPK | Ali_1988 | irrelevant | 0 | 0 | The study investigates the immunological protection of infant guinea pigs against influenza virus via colostrum, not the pharmacokinetic disposition parameters of colostrum itself. |
| popPK | Alves_2026 | irrelevant | 0 | 0 | The paper investigates CB2 cannabinoid receptor antibodies in mice and does not involve human_colostrum or its pharmacokinetics. |
| popPK | Amarant_1982 | irrelevant | 0 | 0 | The paper reports the concentration of peptide hormones (LHRH and TRH) in milk, not the pharmacokinetic parameters of the drug human_colostrum. |
| popPK | Anil_2025 | irrelevant | 0 | 0 | The study characterizes the microbiome and antimicrobial properties of bacteria in human milk, not the pharmacokinetics of the drug human_colostrum. |
| popPK | Arif_2026 | irrelevant | 0 | 0 | The paper is a review on exosomes as drug carriers and does not report quantitative pharmacokinetic parameters for human colostrum as a drug. |
| popPK | Artym_2013 | irrelevant | 0 | 0 | The paper is a review of clinical trials for milk-derived proteins and peptides, not a pharmacokinetic study of human colostrum, and contains no quantitative PK parameters. |
| popPK | Ashok_2017 | irrelevant | 0 | 0 | The study is an in-vitro bioinformatic and functional characterization of peptides in buffalo colostrum, not a pharmacokinetic study of the drug human_colostrum. |
| popPK | Ashok_2024 | irrelevant | 0 | 0 | The study focuses on in silico and in vitro identification of DPP-IV inhibitory peptides from buffalo colostrum, not on the pharmacokinetic parameters of colostrum itself. |
| PGx | Bai_2014 | not_relevant | 0 | 0 | The paper studies gene expression in yak milk somatic cells, not pharmacogenomic effects on PK/PD parameters in humans. |
| popPK | Bardhi_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for ampicillin in foals, not for human colostrum. |
| popPK | Bartick_2012 | irrelevant | 0 | 0 | The paper is a qualitative study on breastfeeding attitudes and does not report any pharmacokinetic parameters for colostrum. |
| popPK | Beard_2026 | irrelevant | 0 | 0 | The study focuses on the health and growth outcomes of calves fed transition milk, not the pharmacokinetic parameters (CL, V, etc.) of the drug human_colostrum. |
| popPK | Benson_2012 | irrelevant | 0 | 0 | The study evaluates the immunological effects of a bovine colostrum extract on infection models, not the pharmacokinetic disposition parameters of the drug itself. |
| popPK | Blais_2015 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of colostrum's anti-inflammatory effects on gene expression, not a pharmacokinetic study. |
| popPK | Blomberg_2023 | irrelevant | 0 | 0 | The study measures PFAS transfer efficiency from serum to colostrum, not the pharmacokinetics of human colostrum itself. |
| popPK | Blomberg_2023_2 | irrelevant | 0 | 0 | The study measures PFAS concentrations in human milk/colostrum, not the pharmacokinetics of human colostrum as a drug. |
| popPK | Blum_2008 | irrelevant | 0 | 0 | The paper is a review of the biological and endocrine functions of colostrum components (IGFs, etc.) in neonates, not a pharmacokinetic study of colostrum as a drug. |
| popPK | Boldogh_2008 | irrelevant | 0 | 0 | The paper is a review of the mechanism of action (oxidative stress modulation) of Colostrinin, a colostrum-derived peptide, and does not report pharmacokinetic parameters for human colostrum itself. |
| popPK | Bourhim_2007 | irrelevant | 0 | 0 | The paper describes an in-vitro assay for amyloid-beta aggregation and the effect of colostrinin, not the pharmacokinetics of human colostrum. |
| popPK | Brock_1978 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on the proteolytic susceptibility of antimicrobial factors in bovine colostrum, not a pharmacokinetic study of the drug human_colostrum. |
| PGx | Brockmeier_2014 | not_relevant | 0 | 0 | The paper focuses on the virulence and genome sequencing of the swine pathogen Haemophilus parasuis, not on pharmacogenomics or drug PK/PD parameters. |
| popPK | Brooks_2026 | irrelevant | 0 | 0 | The paper describes a liver-on-a-chip model and does not report pharmacokinetic parameters for human colostrum. |
| popPK | Buhl_2026 | irrelevant | 0 | 0 | The paper is a study on CAR T cell therapy for malignant rhabdoid tumors and does not involve the drug human_colostrum or any pharmacokinetic parameters. |
| popPK | Bunyatratchata_2023 | irrelevant | 0 | 0 | The paper describes the enzymatic release of glycans from bovine colostrum proteins in vitro and does not report any pharmacokinetic parameters for the drug human_colostrum. |
| popPK | Bæk_2020 | irrelevant | 0 | 0 | The study investigates the immunological effects of bovine colostrum on infection in pigs, not the pharmacokinetic parameters of human colostrum. |
| popPK | Canfield_1989 | irrelevant | 0 | 0 | The paper is a review of vitamin K concentrations in human milk and does not report pharmacokinetic parameters for human colostrum as a drug. |
| popPK | Casswall_1998 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the therapeutic efficacy of bovine colostrum immunoglobulins for H. pylori infection, not a pharmacokinetic study of human colostrum. |
| popPK | Chang_2023 | irrelevant | 0 | 0 | The study investigates viral transmission and immune response in pigs, not the pharmacokinetics of human colostrum. |
| popPK | Chawla_2024 | irrelevant | 0 | 0 | The paper is a comprehensive review of bovine colostrum for diabetes management and does not report quantitative pharmacokinetic parameters for human colostrum. |
| popPK | Cheng_2014 | irrelevant | 0 | 0 | The paper describes an in vitro antiviral assay for a chitosan-sialyloligosaccharide complex derived from bovine colostrum, not a pharmacokinetic study of human colostrum. |
| popPK | Chow_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug SAR445088, not for human_colostrum. |
| popPK | Christensen_2024 | irrelevant | 0 | 0 | The study is a nutritional trial in pigs assessing the effect of yeast hydrolysate on growth and immunoglobulin transfer, not a pharmacokinetic study of human colostrum. |
| popPK | Cid_2025 | irrelevant | 0 | 0 | The study investigates the immunological effects of colostrum on dairy calves, not the pharmacokinetic parameters (CL, V, etc.) of colostrum as a drug. |
| popPK | Civra_2021 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of antiviral activity and does not report any pharmacokinetic parameters for human colostrum. |
| popPK | Clare_2003 | irrelevant | 0 | 0 | The paper is a review of the biological and antimicrobial properties of milk proteins, not a pharmacokinetic study of human colostrum as a drug. |
| popPK | Coimbra_2026 | irrelevant | 0 | 0 | The study investigates the effects of dietary supplementation on colostrum composition (IgG, protein) and passive immunity transfer in cattle, not the pharmacokinetic disposition parameters (CL, V, ka) of a drug. |
| popPK | Colarow_2003 | irrelevant | 0 | 0 | The paper characterizes gangliosides in buffalo milk and colostrum but does not report pharmacokinetic parameters for the drug human_colostrum. |
| popPK | Cools_2010 | irrelevant | 0 | 0 | The study investigates the effect of N,N-dimethylglycine (DMG) on sows, with colostrum used only as a matrix to check for DMG presence, not as the subject drug for PK analysis. |
| popPK | Davies_1986 | irrelevant | 0 | 0 | The paper is an immunology/infectious disease study in lambs investigating phagocytic cell responses to viral and bacterial infections, not a pharmacokinetic study of colostrum. |
| popPK | Davies_1986_2 | irrelevant | 0 | 0 | The study investigates immunological mechanisms (bactericidal activity) in lambs, not the pharmacokinetics of colostrum. |
| popPK | Davison_2021 | irrelevant | 0 | 0 | The paper is a narrative review of bovine colostrum's effects on sports performance and health, containing no pharmacokinetic parameters (CL, V, ka, etc.) for the drug. |
| PGx | Deiner_2012 | not_relevant | 0 | 0 | The study investigates VDR gene variants in dairy cows and their association with hypocalcemia, not the pharmacokinetics or pharmacodynamics of a drug in human colostrum. |
| popPK | Demirci_2023 | irrelevant | 0 | 0 | The paper is a clinical trial protocol evaluating the efficacy of antenatal milk expression (AME) on breastfeeding outcomes, not a pharmacokinetic study of colostrum as a drug. |
| popPK | Diptyanusa_2021 | irrelevant | 0 | 0 | This is a clinical review of treatments for cryptosporidiosis that mentions colostrum as a therapeutic agent, but it does not report any pharmacokinetic parameters (CL, V, etc.) for colostrum. |
| PGx | Dreher_2019 | not_relevant | 0 | 0 | The paper investigates the genetics of the sucking reflex in calves, not the pharmacogenomics of a drug's PK/PD parameters. |
| popPK | Drew_1983 | irrelevant | 0 | 0 | The study investigates the immunological inhibition of mitogenesis by colostrum, not the pharmacokinetic disposition parameters of colostrum as a drug. |
| popPK | Dror_2018 | irrelevant | 0 | 0 | The paper is a systematic review of iodine concentrations in human milk, not a pharmacokinetic study of the drug human_colostrum. |
| popPK | Dudley_1996 | irrelevant | 0 | 0 | The study measures the synthesis rates of lactase phlorhizin hydrolase (LPH) in pigs, not the pharmacokinetic parameters of colostrum itself. |
| popPK | Dyrda-Terniuk_2023 | irrelevant | 0 | 0 | The paper is a review of bovine lactoferrin structure and isolation, not a pharmacokinetic study of human colostrum. |
| popPK | Elsherbiny_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Luteolin (LUT) delivered via colostrum-derived exosomes, not the pharmacokinetics of human colostrum itself. |
| popPK | Fell_2026 | irrelevant | 0 | 0 | The paper describes a cell-based delivery platform for monoclonal antibodies in mice and nonhuman primates, and does not study the pharmacokinetics of human colostrum. |
| popPK | Feyera_2023 | irrelevant | 0 | 0 | The study investigates the effects of palmitoleic acid supplementation on piglet growth and metabolism, not the pharmacokinetics of human colostrum. |
| popPK | Filipp_2001 | irrelevant | 0 | 0 | The paper investigates the immunological mechanism of soluble CD14 in colostrum, not the pharmacokinetics of the drug human_colostrum. |
| popPK | Fischer-Tlustos_2026 | irrelevant | 0 | 0 | The study characterizes mammary plasma flow and substrate metabolism (acetate/glucose) in cattle, not the pharmacokinetic disposition parameters (CL, V, ka) of the drug human_colostrum. |
| popPK | Fodor_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of oseltamivir in breast milk, not the pharmacokinetics of human colostrum as a drug. |
| popPK | Forsyth_1983 | irrelevant | 0 | 0 | no_text gate: only 264 chars of text extracted (&lt; 400) |
| popPK | Fort_2009 | irrelevant | 0 | 0 | The study investigates the immunological response to a virus (PCV2) in piglets and does not report pharmacokinetic parameters for the drug human_colostrum. |
| popPK | Frandoloso_2012 | irrelevant | 0 | 0 | The study is a microbiological comparison of PCR and culture methods for detecting Haemophilus parasuis in pigs, not a pharmacokinetic study of human colostrum. |
| popPK | Frankshun_2011 | irrelevant | 0 | 0 | The paper characterizes the biological activity and source of relaxin in porcine milk, not the pharmacokinetics of human colostrum. |
| popPK | Fürer_1983 | irrelevant | 0 | 0 | The paper describes immunization and protection against colibacillosis in piglets, not the pharmacokinetics of colostrum as a drug. |
| popPK | Galyon_2026 | irrelevant | 0 | 0 | The paper is a metabolomic profiling study of human milk composition, not a pharmacokinetic study of a drug. |
| popPK | Gao_2023 | irrelevant | 0 | 0 | The study focuses on the in-vitro xanthine oxidase inhibitory activity of peptides derived from bovine colostrum casein, not the pharmacokinetics of colostrum itself. |
| popPK | García-Ríos_2013 | irrelevant | 0 | 0 | The study investigates the anxiolytic behavioral effects of fatty acids in rats and does not report any pharmacokinetic parameters for human colostrum. |
| popPK | Gelberg_1991 | irrelevant | 0 | 0 | The study measures rotavirus antibody titers in swine colostrum and serum, not the pharmacokinetic parameters of the drug human_colostrum. |
| popPK | George_2023 | irrelevant | 0 | 0 | The paper is a lipidomic composition study of human milk and colostrum, not a pharmacokinetic study, and reports no disposition parameters (CL, V, ka, etc.) for human_colostrum as a drug. |
| popPK | Giang_2023 | irrelevant | 0 | 0 | The paper is a cross-sectional epidemiological study on breastfeeding practices and does not report any pharmacokinetic parameters for colostrum. |
| popPK | Goff_1991 | irrelevant | 0 | 0 | The study measures the concentration of Parathyroid Hormone-related Peptide (PTH-rP) in bovine colostrum and calf plasma, not the pharmacokinetics of colostrum itself as a drug. |
| popPK | Gomes_2026 | irrelevant | 0 | 0 | The paper describes in-vitro studies of a synthetic chalcone derivative (B5) as an ABCG2 inhibitor, not the pharmacokinetics of human colostrum. |
| PGx | Gong_2019 | not_relevant | 0 | 0 | The paper studies viral virulence in pigs and does not involve human pharmacogenomics or colostrum pharmacokinetics. |
| popPK | Graves_1975 | irrelevant | 0 | 0 | The paper studies the clearance of the pathogen Treponema pallidum in piglets, not the pharmacokinetics of the drug human_colostrum. |
| popPK | Greenberg_1996 | irrelevant | 0 | 0 | The study is a clinical efficacy trial for treating diarrhea and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for the drug. |
| popPK | Greenlee_2026 | irrelevant | 0 | 0 | The paper describes the development and in vitro characterization of a single-domain antibody (J8) for Alzheimer's disease, containing no pharmacokinetic data for human colostrum. |
| PGx | Greger_2007 | not_relevant | 0 | 0 | The study investigates the effect of dexamethasone on gene expression in calves, not the effect of a human gene variant on the pharmacokinetics or pharmacodynamics of human colostrum. |
| popPK | Gu_2026 | irrelevant | 0 | 0 | The paper investigates the mechanobiology of T cell exhaustion in lung cancer (LOXL4/Piezo1/YBX1 pathway) and does not report pharmacokinetic parameters for human colostrum. |
| popPK | Haisan_2019 | irrelevant | 0 | 0 | The study investigates the effects of maternal diet on calf insulin sensitivity using glucose tolerance tests, and colostrum is only mentioned as a feed source, not as the subject drug for pharmacokinetic analysis. |
| popPK | Hallbauer_2026 | irrelevant | 0 | 0 | The paper is an immunology study on Streptococcus suis infection in piglets, not a pharmacokinetic study of human colostrum. |
| popPK | Hare_2022 | irrelevant | 0 | 0 | The study measures glucose and insulin kinetics in cattle and colostrum insulin content, but does not report pharmacokinetic parameters (CL, V, ka) for human colostrum as a drug. |
| popPK | Hare_2023 | irrelevant | 0 | 0 | The study investigates the effects of insulin supplementation in colostrum on neonatal cattle, not the pharmacokinetics of colostrum itself as a drug. |
| popPK | Harmsen_1995 | irrelevant | 0 | 0 | The study is an in-vitro antiviral assay measuring IC50 values for lactoferrin, not a pharmacokinetic study of human colostrum. |
| popPK | Helmschrodt_2018 | irrelevant | 0 | 0 | The paper describes an analytical method for quantifying cefquinome in bovine colostrum, not the pharmacokinetics of human colostrum. |
| popPK | Herrmann-Hoesing_2007 | irrelevant | 0 | 0 | The study investigates viral transmission and clearance in sheep, not the pharmacokinetics of human colostrum as a drug. |
| popPK | Hervada_1978 | irrelevant | 0 | 0 | no_text gate: only 20 chars of text extracted (&lt; 400) |
| popPK | Hicks_1996 | irrelevant | 0 | 0 | The paper is a clinical case report on azithromycin treatment for Cryptosporidium infection and does not report pharmacokinetic parameters for human colostrum. |
| popPK | Hosseini_2025 | irrelevant | 0 | 0 | The study analyzes fecal metabolites in dairy heifers to monitor GI development and does not report pharmacokinetic parameters (CL, V, etc.) for colostrum as a drug. |
| popPK | Huang_2022 | irrelevant | 0 | 0 | The study measures Cytomegalovirus (CMV) viral load in breast milk, not the pharmacokinetic parameters of the drug human_colostrum. |
| popPK | Hutchens_1990 | irrelevant | 0 | 0 | The paper describes a biochemical method for isolating immunoglobulins from porcine colostrum and does not report any pharmacokinetic parameters for the drug human_colostrum. |
| popPK | Hyde_2020 | irrelevant | 0 | 0 | The paper analyzes bacterial contamination levels in bovine colostrum, not the pharmacokinetics of a drug. |
| PGx | Härter_2015 | not_relevant | 0 | 0 | The study investigates mineral metabolism in dairy goats, not pharmacogenomic effects on PK/PD parameters in humans. |
| popPK | Ikobah_2020 | irrelevant | 0 | 0 | The paper is a survey on health workers' knowledge of breastfeeding and contains no pharmacokinetic data or parameters for colostrum. |
| popPK | Ikuejamoye-Omotore_2026 | irrelevant | 0 | 0 | The study analyzes the metabolomic and lipidomic composition of colostrum in sheep, not the pharmacokinetics of a drug. |
| PGx | Ishikawa_2012 | not_relevant | 0 | 0 | The paper is a review discussing the ABCC11 gene's role in apocrine secretion (earwax, colostrum) and chemotherapy response, but it does not report a pharmacogenomic effect on the PK or PD parameters of the drug human_colostrum. |
| popPK | Jagasia_2025 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of the antisense oligonucleotide rugonersen, not human_colostrum. |
| PGx | Jang_2019 | not_relevant | 0 | 0 | The paper studies a vaccine in pigs and does not report pharmacogenomic effects on PK/PD parameters in human colostrum. |
| popPK | Jia_2026 | irrelevant | 0 | 0 | The paper is a review of Vitamin A antioxidant effects in pigs and does not report pharmacokinetic parameters for human colostrum. |
| popPK | Jin_2020 | irrelevant | 0 | 0 | The study measures PBDE concentrations in colostrum as an exposure biomarker for fetal growth restriction, not the pharmacokinetics of colostrum itself. |
| popPK | Johannsen_2024 | irrelevant | 0 | 0 | The study is a nutritional trial in sows examining dietary protein effects on colostrum yield and composition, not a pharmacokinetic study of a drug. |
| popPK | Jones_2019 | irrelevant | 0 | 0 | The study investigates the immunological effects of bovine colostrum supplementation on exercise-induced immune dysfunction, not the pharmacokinetic disposition parameters (CL, V, etc.) of the drug. |
| popPK | Juric_2026 | irrelevant | 0 | 0 | The paper investigates CDK4/6 and CDK2 inhibitors in breast cancer and does not report pharmacokinetic parameters for human colostrum. |
| PGx | Kaiser_2026 | not_relevant | 0 | 0 | The paper evaluates vaccine efficacy in pigs and does not report pharmacogenomic effects on PK/PD parameters for human colostrum. |
| popPK | Kanno_2013 | irrelevant | 0 | 0 | The study measures ferritin and antibody concentrations in cow colostrum, not the pharmacokinetics of the drug human_colostrum. |
| popPK | Kawamura_2026 | irrelevant | 0 | 0 | The study evaluates agarose gel electrophoresis for estimating IgG concentrations in calves, not the pharmacokinetic parameters (CL, V, ka) of the drug human_colostrum. |
| popPK | Keller_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic and pharmacodynamic data for the drug BI 836880, not for human_colostrum. |
| popPK | Kells_2020 | irrelevant | 0 | 0 | The study investigates dehydration indicators in dairy calves and does not report pharmacokinetic parameters for colostrum. |
| popPK | Kelly_1993 | irrelevant | 0 | 0 | The study investigates the effect of colostrum on intestinal epithelium development and enzyme activity in piglets, not the pharmacokinetics of colostrum as a drug. |
| popPK | Kelly_2000 | irrelevant | 0 | 0 | The paper is a review of immune function development in neonates and does not report any pharmacokinetic parameters for human colostrum. |
| popPK | Kerwin_2023 | irrelevant | 0 | 0 | The study is a nutritional trial in cattle measuring production and health metrics, not a pharmacokinetic study of human colostrum. |
| popPK | Khazenson_1980 | irrelevant | 0 | 0 | The study investigates the biological activity and immunological protection of bovine IgG in the human digestive tract, not the pharmacokinetic disposition parameters (CL, V, etc.) of human colostrum as a drug. |
| popPK | Konboon_2018 | irrelevant | 0 | 0 | The paper is a mathematical modeling study of Mycobacterium avium subsp. paratuberculosis (MAP) transmission dynamics in cattle, not a pharmacokinetic study of human colostrum. |
| popPK | Konig_2025 | irrelevant | 0 | 0 | The paper studies the delivery of MAPT-ASO across a blood-brain barrier model and does not involve human colostrum or its pharmacokinetics. |
| popPK | Kovacs_2020 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of bovine colostrum's effect on keratinocyte differentiation and does not report any pharmacokinetic parameters. |
| PGx | Krüger_2005 | not_relevant | 0 | 0 | The paper studies gene expression in calves, not pharmacogenomic effects on PK/PD parameters in humans. |
| PGx | Kumar_2023 | not_relevant | 0 | 0 | The paper investigates the effect of vaccination protocols on antibody levels in pigs, not the effect of human gene variants on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Kuzmin_2023 | irrelevant | 0 | 0 | The paper is a review of the chemical composition and biological properties of bovine colostrum, containing no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Lagache_2026 | irrelevant | 0 | 0 | The paper is a spatial proteomics and tumoroid study for breast cancer and does not report pharmacokinetic parameters for human colostrum. |
| popPK | Le_2017 | irrelevant | 0 | 0 | The study investigates the association between immune factors (SIgA, cytokines) in colostrum and infant GBS colonization, not the pharmacokinetic disposition of colostrum as a drug. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the drug ornidazole in human plasma and colostrum, not the pharmacokinetics of human colostrum itself. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of exosomal miRNA effects on cell injury and does not report pharmacokinetic parameters for colostrum. |
| PGx | Li_2025 | not_relevant | 0 | 0 | The paper studies immunological markers (IgA/IgG) in pigs, not pharmacogenomic effects on PK/PD parameters in humans. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper investigates the pharmacodynamics and mechanism of a nanocarrier delivering siRNA to target ENO1 in myocardial infarction, and does not report pharmacokinetic parameters for human colostrum. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The paper is a vaccine efficacy study in pigs and does not report pharmacokinetic parameters for human colostrum. |
| PGx | Liu_2025 | not_relevant | 0 | 0 | The paper studies a vaccine in pigs and does not report pharmacogenomic effects on human colostrum PK/PD parameters. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on ritonavir's effect on HCMV IE1 protein, not a pharmacokinetic study of human colostrum. |
| popPK | Lopes_2026 | irrelevant | 0 | 0 | The study is a nutritional trial in sows evaluating dietary fiber effects on colostrum composition and yield, not a pharmacokinetic study of a drug. |
| popPK | MacLachlan_1987 | irrelevant | 0 | 0 | The study evaluates humoral immune responses to bluetongue virus in calves, not the pharmacokinetics of human colostrum. |
| popPK | Macpherson_2013 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of ceftiofur (an antibiotic) in mares and foals, not the pharmacokinetics of human colostrum as a drug. |
| popPK | Macpherson_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ceftiofur sodium in equines, not human_colostrum. |
| popPK | Maffei_2010 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and safety of octreotide, not human_colostrum, which is only mentioned as a biological fluid where octreotide was measured. |
| popPK | Mahdi_2018 | irrelevant | 0 | 0 | The study investigates the antibacterial and immunomodulatory effects of colostrum proteins (Lpo and Lf) on Acinetobacter baumannii, not the pharmacokinetics of human colostrum itself. |
| popPK | Malkus_2025 | irrelevant | 0 | 0 | The paper is an epidemiological study on the effects of prepartum vaccination on uterine health and fertility in dairy cows, containing no pharmacokinetic data for colostrum. |
| popPK | Mallmann_2019 | irrelevant | 0 | 0 | The study investigates the impact of feed intake on piglet birth weight and reproductive performance, not the pharmacokinetics of colostrum. |
| popPK | Mann_2023 | irrelevant | 0 | 0 | The study is a clinical trial assessing the efficacy of a colostrum supplement on COVID-19 symptoms, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Martin_1988 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of chloramphenicol in piglets, using colostrum as a dietary variable, not as the subject drug. |
| popPK | Martínez-Martínez_2016 | irrelevant | 0 | 0 | The paper is an immunology study on a vaccine in pigs and does not report pharmacokinetic parameters for human colostrum. |
| popPK | McCarthy_2024 | irrelevant | 0 | 0 | The study investigates the effects of colostrum supplementation on growth and health outcomes (IgG, diarrhea, mortality) in calves, not the pharmacokinetic parameters (CL, V, ka) of colostrum as a drug. |
| popPK | McCauley_2002 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of the radiopharmaceutical 99Tcm MAA in breast milk, not the pharmacokinetics of human colostrum itself. |
| popPK | McEvoy_2026 | irrelevant | 0 | 0 | The paper describes a method for generating pediatric cancer cell lines and organoids, and does not contain any pharmacokinetic data for human colostrum. |
| popPK | McNamara_2004 | irrelevant | 0 | 0 | The paper is a review discussing general pharmacokinetic principles of drug exposure in breast milk, not a study reporting quantitative PK parameters for the drug human_colostrum. |
| PGx | McNamara_2004 | not_relevant | 2 | 0 | The paper is a general review discussing pharmacokinetic determinants of drug exposure in breast milk and mentions pharmacogenetics as a factor in infant clearance, but it does not report specific gene variants or quantitative pharmacogenomic effects on PK parameters. |
| popPK | Mehmeti_2026 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on colorectal cancer cell migration and gene expression, containing no pharmacokinetic data for human_colostrum. |
| popPK | Merodio_2021 | irrelevant | 0 | 0 | The paper is an immunology study on Mycoplasma hyorhinis infection in pigs and does not report pharmacokinetic parameters for human colostrum. |
| popPK | Miliku_2021 | irrelevant | 0 | 0 | The paper is an epidemiological study on the association between breastfeeding and blood pressure, not a pharmacokinetic study of human colostrum. |
| popPK | Moghimi-Kandelousi_2020 | irrelevant | 0 | 0 | The paper is a meta-analysis of vitamin E supplementation in cows, not a pharmacokinetic study of human colostrum. |
| popPK | Montani_2026 | irrelevant | 0 | 0 | The paper describes the synthesis and in-vitro characterization (antioxidant, UV-filtering, cytotoxicity) of benzothiazole derivatives, containing no pharmacokinetic data for human_colostrum. |
| popPK | Monteiro_2016 | irrelevant | 0 | 0 | The study investigates the effects of maternal heat stress on calf growth and metabolism, using colostrum only as a standard feed, and does not report pharmacokinetic parameters for colostrum. |
| popPK | Musoke_1999 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of nevirapine, not human_colostrum, which is only mentioned as a biological fluid for measuring nevirapine concentrations. |
| popPK | Nichols_1987 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of lactoferrin's effect on cell proliferation, not a pharmacokinetic study of human colostrum. |
| popPK | Nichols_1990 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of lactoferrin's effect on DNA synthesis, not a pharmacokinetic study of human colostrum. |
| popPK | Noordergraaf_2018 | irrelevant | 0 | 0 | The paper describes pathogen elimination in a pig herd for xenotransplantation and does not report any pharmacokinetic parameters for human colostrum or any other drug. |
| popPK | Norcross_1982 | irrelevant | 0 | 0 | The paper describes the composition and biological activity of colostrum (antibodies, cells) but does not report pharmacokinetic parameters for a drug. |
| PGx | Novo_2023 | not_relevant | 0 | 0 | The paper studies genetic variants associated with postpartum hypocalcemia in Holstein cows, not pharmacogenomic effects on PK/PD parameters of human colostrum. |
| popPK | Opgenorth_2020 | irrelevant | 0 | 0 | The study investigates the effects of n-3 fatty acid supplementation in colostrum on plasma fatty acid concentrations and oxidative stress in calves, not the pharmacokinetics of colostrum itself. |
| popPK | Padhi_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of L-DOPA (levodopa) produced by engineered bacteria, not human colostrum. |
| popPK | Peng_2025 | irrelevant | 0 | 0 | The study investigates the metabolic effects of phosphatidylethanolamine derived from human milk EVs on adipose tissue in mice, not the pharmacokinetics of human colostrum itself. |
| popPK | Piccand_2016 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for monoclonal antibodies (adalimumab/efalizumab) in mice, not for human colostrum, which is only used as a vehicle for tolerance induction. |
| popPK | Pires-Lapa_2013 | irrelevant | 0 | 0 | The paper investigates the immunological mechanism of melatonin synthesis in human colostrum cells, not the pharmacokinetics of human colostrum as a drug. |
| popPK | Plotuna_2026 | irrelevant | 0 | 0 | The study investigates the immunological effects of a nutraceutical containing bovine colostrum in rabbits, reporting immune markers (Ig, lysozyme) rather than pharmacokinetic parameters (CL, V, ka) for colostrum as a drug. |
| popPK | Pozo_2026 | irrelevant | 0 | 0 | The paper is an in-vitro metabolic study of hepatocyte-like cells and does not report pharmacokinetic parameters for human colostrum. |
| popPK | Prom_2022 | irrelevant | 0 | 0 | The study measures nutrient concentrations (beta-carotene, retinol) in colostrum and calf serum but does not report pharmacokinetic parameters (CL, V, ka) for colostrum as a drug. |
| popPK | Purup_2007 | irrelevant | 0 | 0 | The study is an in-vitro biological activity assay measuring cell proliferation, not a pharmacokinetic study reporting disposition parameters for colostrum. |
| popPK | Qin_2026 | irrelevant | 0 | 0 | The paper describes an AI framework for drug delivery systems and reports PK data for drugs like risperidone, goserelin, and semaglutide, but does not study human colostrum. |
| popPK | Reis_2016 | irrelevant | 0 | 0 | The study focuses on the synthesis of isotopically labeled gangliosides (GD3) and their absorption in rats, not the pharmacokinetics of human colostrum as a drug. |
| popPK | Riaz_2026 | irrelevant | 0 | 0 | The paper is a review of the nutritional composition and health benefits of bovine colostrum, containing no pharmacokinetic parameters (CL, V, ka, etc.) for human colostrum or any other drug. |
| popPK | Ribas-Fitó_2005 | irrelevant | 0 | 0 | The study measures concentrations of environmental contaminants (HCB, DDE) in colostrum and breast milk, not the pharmacokinetic parameters of colostrum as a drug. |
| popPK | Rohit_2012 | irrelevant | 0 | 0 | The study focuses on the in-vitro enzymatic inhibition (ACE) of a specific peptide derived from buffalo colostrum, not the pharmacokinetic disposition of colostrum itself. |
| popPK | Sareyyüpoğlu_2019 | irrelevant | 0 | 0 | The study investigates antibody titers and passive immunity transfer in cattle, not the pharmacokinetic disposition parameters (CL, V, etc.) of the drug human_colostrum. |
| popPK | Sarker_1998 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the therapeutic efficacy of bovine colostrum immunoglobulins for rotavirus diarrhea, not a pharmacokinetic study of human colostrum. |
| popPK | Sarker_2001 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the therapeutic efficacy of egg yolk immunoglobulin for rotavirus diarrhea, not a pharmacokinetic study of human colostrum. |
| popPK | Schmidt_2008 | irrelevant | 0 | 0 | The paper describes the identification of a lipid (oleic acid) in colostrum that inhibits parasite adhesion in vitro, not the pharmacokinetics of colostrum itself. |
| popPK | Schokker_2025 | irrelevant | 0 | 0 | The paper is a study on gut microbiota and gene expression in piglets following dietary interventions, not a pharmacokinetic study of human colostrum. |
| popPK | Seguel_2018 | irrelevant | 0 | 0 | The paper describes the life history and epidemiology of a hookworm parasite in fur seals, not the pharmacokinetics of human colostrum. |
| popPK | Serkland_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ocrelizumab, not human_colostrum. |
| popPK | Sertich_1988 | irrelevant | 0 | 0 | The paper is a reproductive physiology study in mares focusing on parturition and uterine involution, with no pharmacokinetic data for colostrum. |
| popPK | Shen_2000 | irrelevant | 0 | 0 | The study examines the stability of IGF-I in the gastrointestinal lumen of pigs, not the pharmacokinetics of human colostrum. |
| PGx | Shi_2021 | not_relevant | 0 | 0 | The paper studies genetic variants affecting milk production in pigs, not pharmacogenomic effects on PK/PD parameters of human colostrum. |
| popPK | Silvola_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for gabapentin, not human_colostrum. |
| popPK | Simard_2007 | irrelevant | 0 | 0 | The study investigates the effects of dietary cyanocobalamin (Vitamin B12) concentrations on metabolic criteria in sows and piglets, not the pharmacokinetics of human colostrum. |
| PGx | Song_2024 | not_relevant | 0 | 0 | The paper studies a vaccine for pigs and does not report pharmacogenomic effects on PK/PD parameters for human colostrum. |
| popPK | Spevacek_2015 | irrelevant | 0 | 0 | The study is a metabolomic analysis of human milk composition, not a pharmacokinetic study of a drug. |
| popPK | Stevenson_2026 | irrelevant | 0 | 0 | The paper describes the design and pharmacological activity of bitopic kinase inhibitors (PonatiLink-2) for ABL1 and EGFR, not the pharmacokinetics of human colostrum. |
| popPK | Struff_2007 | irrelevant | 0 | 0 | The paper is a review of bovine colostrum (not human colostrum) and does not provide original quantitative pharmacokinetic parameter values for human colostrum. |
| PGx | Suh_2026 | not_relevant | 0 | 0 | The paper evaluates vaccine efficacy in pigs and does not report pharmacogenomic effects on PK/PD parameters for human colostrum. |
| popPK | Swart_1998 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of the antiviral activity of lactoferrin, not a pharmacokinetic study of human colostrum. |
| PGx | Tang_2024 | not_relevant | 0 | 0 | The paper reports on a porcine rotavirus vaccine study in pigs and mice, not a pharmacogenomic effect on a PK/PD parameter of human colostrum. |
| popPK | Tao_2014 | irrelevant | 0 | 0 | The study investigates the metabolic effects of maternal heat stress on calves (insulin/glucose response), not the pharmacokinetics of colostrum as a drug. |
| popPK | Terpeluk_2024 | irrelevant | 0 | 0 | The study investigates the biological activity and immunological effects of colostrum in horses, not the pharmacokinetic parameters (CL, V, etc.) of a drug. |
| popPK | Thu_2025 | irrelevant | 0 | 0 | The study investigates the effects of oxygen supplementation on piglet survival and colostrum intake, not the pharmacokinetics of colostrum as a drug. |
| popPK | Thu_2026 | irrelevant | 0 | 0 | The study investigates neonatal hemoglobin and survival in piglets, not the pharmacokinetics of human colostrum. |
| PGx | Toyoda_2010 | not_relevant | 2 | 0 | The paper discusses ABCC11 polymorphisms in the context of breast cancer risk and chemotherapy response, but does not report pharmacokinetic or pharmacodynamic parameters for the drug human_colostrum. |
| PGx | Triantaphyllopoulos_2026 | not_relevant | 0 | 0 | The paper studies natural protein and lipid expression trends in sheep colostrum, not the pharmacokinetics or pharmacodynamics of a drug in humans. |
| PGx | Tsuda_2006 | not_relevant | 0 | 0 | The paper studies the chemopreventive effects of bovine lactoferrin in animal models and does not report pharmacogenomic effects on PK/PD parameters in humans. |
| popPK | Tunç_2026 | irrelevant | 0 | 0 | The study evaluates the safety of Nigella sativa oil in lambs and does not report pharmacokinetic parameters for human colostrum. |
| popPK | Tuska_2021 | irrelevant | 0 | 0 | The study analyzes the quality and quantity of colostrum production in cows, not the pharmacokinetic parameters of a drug. |
| popPK | Uemichi_2026 | irrelevant | 0 | 0 | The paper is a machine learning study on glioblastoma cytotoxicity and does not report pharmacokinetic parameters for human colostrum. |
| popPK | Vishnoi_2026 | irrelevant | 0 | 0 | The paper is a computational study on peptide drug design for GPCRs and does not report pharmacokinetic parameters for human colostrum. |
| popPK | Walz_2021 | irrelevant | 0 | 0 | The paper describes an in-vitro bioassay for IGF bioactivity in colostrum samples, not a pharmacokinetic study of human colostrum as a drug. |
| popPK | Wan_2026 | irrelevant | 0 | 0 | The paper is a mechanistic network pharmacology study on calycosin in hepatocellular carcinoma, not a pharmacokinetic study of human colostrum. |
| popPK | Wattanakul_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug primaquine, not for human_colostrum. |
| PGx | Wei_2019 | not_relevant | 0 | 0 | The study investigates dietary methionine to lysine ratios in sows, not the effect of human gene variants on the pharmacokinetics or pharmacodynamics of human colostrum. |
| popPK | Wolford_1979 | irrelevant | 0 | 0 | The paper measures estrogen concentrations in milk and colostrum, not the pharmacokinetic parameters of human colostrum as a drug. |
| PGx | Won_2019 | not_relevant | 0 | 0 | The paper describes a veterinary vaccine study in pigs and does not report any human pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Wu_2024 | irrelevant | 0 | 0 | The study focuses on the identification and cellular efficacy of specific ACE-inhibitory peptides derived from bovine colostrum, not the pharmacokinetic parameters of colostrum itself. |
| popPK | Xu_2016 | irrelevant | 0 | 0 | The study measures arsenic concentrations in colostrum, not the pharmacokinetic parameters of the drug human_colostrum. |
| PGx | Xu_2024 | not_relevant | 0 | 0 | The paper studies goat supernumerary teats and mammary development, not human pharmacogenomics or drug PK/PD parameters. |
| popPK | Yadav_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for bispecific T cell-dependent antibodies (anti-CD79b/CD3) in monkeys and mice, not for the drug human_colostrum. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The paper is a nutritional study on linoleic acid requirements in sows and does not report pharmacokinetic parameters for human colostrum. |
| popPK | Zabłocka_2001 | irrelevant | 0 | 0 | The study investigates the immunomodulatory and cytokine-inducing properties of peptides from ovine colostrum in vitro, not the pharmacokinetic disposition parameters of the drug human_colostrum. |
| popPK | Zabłocka_2005 | irrelevant | 0 | 0 | The study investigates the immunoregulatory effects of a colostrum-derived peptide on nitric oxide production in mice, not the pharmacokinetic disposition parameters of the drug itself. |
| PGx | Zeng_2026 | not_relevant | 0 | 0 | The paper reports on a porcine vaccine and passive immunity via colostrum, not a pharmacogenomic effect on the PK/PD of a drug in human colostrum. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | The study focuses on the stability of IgG in a nanoemulsion system and its effect on milk fat oxidation, not on the pharmacokinetics of human colostrum. |
| popPK | Zhang_2024 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of microRNA signaling pathways in bovine colostrum, containing no pharmacokinetic parameters. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The study focuses on the expression and stability of porcine IgA antibodies against PEDV, not the pharmacokinetics of human colostrum. |
| popPK | Zhang_2025_2 | irrelevant | 0 | 0 | The study characterizes the N-glycomic structure of goat lactoferrin, a protein component of milk, rather than the pharmacokinetics of the drug human_colostrum. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper is a mechanistic study on oral squamous cell carcinoma and does not report pharmacokinetic parameters for human colostrum. |
| popPK | Zhou_2023 | irrelevant | 0 | 0 | The paper is a proteomic analysis of donkey milk proteins and does not report any pharmacokinetic parameters for human colostrum. |
| popPK | de_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the drug nipocalimab, not human_colostrum, which is only a biological matrix for sample collection. |
| popPK | von_2026 | irrelevant | 0 | 0 | The study investigates metabolic and endocrine associations in calves fed colostrum, not the pharmacokinetic parameters (CL, V, ka) of colostrum as a drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhuman_colostrum%5D&amp;body=Drug%3A%20human_colostrum%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_human_colostrum%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
