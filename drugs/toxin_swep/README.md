<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Swep&quot;}]"></div>

# Swep

- **generic name:** Swep
- **T3DB:** [T3D1008](http://www.t3db.ca/toxins/T3D1008) · **PubChem:** [CID 15969](https://pubchem.ncbi.nlm.nih.gov/compound/15969)
- **groups:** investigational

## About

Swep is a carbamate pesticide. Carbamate pesticides are derived from carbamic acid and kill insects in a similar fashion as organophosphate insecticides. They are widely used in homes, gardens and agriculture. …

- **Category:** Pesticide, Synthetic Toxin
- **Route of exposure:** inhalation, oral, dermal
- **Sources and uses:** Swep is widely used as an insecticide or pesticide in homes, gardens and agricultural applications. It is a synthetic compound.
- **Mechanism of toxicity:** Swep is a cholinesterase or acetylcholinesterase (AChE) inhibitor. Carbamates form unstable complexes with chlolinesterases by carbamoylation of the active sites of the enzymes. …
- **Health effects:** Acute exposure to cholinesterase inhibitors can cause a cholinergic crisis characterized by severe nausea/vomiting, salivation, sweating, bradycardia, hypotension, collapse, and convulsions. Increasing muscle weakness is a possibility and may result in death if respiratory muscles are involved. …
- **Treatment:** If the compound has been ingested, rapid gastric lavage should be performed using 5% sodium bicarbonate. …

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D1008">T3DB T3D1008</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 1918-18-9</small></p>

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
| 2026-12-07 03:41 | 40:27 | 0/0/0 | 0/0/0 | 0/0/0 | 623,901/22,762 | einfracz / qwen3.8-27b | 42 | 3/39 | 42/0 | 0 |

## Coverage

- **PubMed hits:** 158 matched, 98 returned
- **screened:** 37  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bozack_2018.pdf` | Bozack AK et al., DNA methylation in cord blood as mediat…, Epigenetics (2018) | pd | 5 | [10.1080/15592294.2018.1516453](https://doi.org/10.1080/15592294.2018.1516453) | [30175652](https://www.ncbi.nlm.nih.gov/pubmed/30175652) | metadata signals extractable PD data (exposure-response) |
| `Xu_2023.pdf` | Xu T et al., Predictive Models for Human Cytochrome…, Journal of chemical informa… (2023) | pgx | 7 | [10.1021/acs.jcim.2c01516](https://doi.org/10.1021/acs.jcim.2c01516) | [36719788](https://www.ncbi.nlm.nih.gov/pubmed/36719788) | metadata signals extractable PGX data (CYP3A7, PK/PD-context) |

<sub>queue written 2026-12-07 03:40 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aragonés_2019 | irrelevant | 0 | 0 | The paper is an epidemiological study of Epstein-Barr virus antibody reactivity in humans and contains no data regarding the substance 'swep'. |
| popPK | Berardi_2023 | irrelevant | 0 | 0 | The paper models the formation of nitrosamine impurities in pharmaceutical formulations, not the toxicokinetics of the substance 'swep'. |
| PGx | Blum_2019 | not_relevant | 0 | 0 | The paper focuses on medical image analysis for Alzheimer's disease prediction using FDG-PET and does not address pharmacogenomics or PK/PD parameters of the drug swep. |
| popPK | Bolsunovsky_2020 | irrelevant | 0 | 0 | The paper studies radioactive contamination in aquatic plants and contains no toxicokinetic parameters for the subject substance 'swep'. |
| popPK | Bozack_2018 | irrelevant | 0 | 0 | no_text gate: only 114 chars of text extracted (&lt; 400) |
| popPK | Brown_2026 | irrelevant | 0 | 0 | This is an epidemiological study on neonatal morbidity and maternal chronic conditions with no toxicokinetic parameters for swep. |
| popPK | Carnesecchi_2020 | irrelevant | 0 | 0 | The paper develops QSAR models for acute contact toxicity in honey bees and does not report quantitative toxicokinetic parameters for the specific substance 'swep'. |
| popPK | Carnesecchi_2020_2 | irrelevant | 0 | 0 | The paper reports QSAR models for acute toxicity (LD50) of mixtures in honey bees, not toxicokinetic parameters (e.g., half-life, clearance) for the specific substance 'swep'. |
| PGx | Chao_2020 | not_relevant | 0 | 0 | The study evaluates the efficacy of miltefosine against Acanthamoeba genotypes, not human pharmacogenomic effects on drug pharmacokinetics or pharmacodynamics. |
| PGx | Chen_2025 | not_relevant | 0 | 0 | The paper describes a deep learning algorithm for classifying subarachnoid hemorrhage etiology via CT scans and does not involve pharmacogenomics, PK, or PD parameters. |
| PGx | Chimplee_2024 | not_relevant | 0 | 0 | The paper evaluates the antimicrobial and anti-adherent activity of plant extracts against Acanthamoeba and involves molecular docking; it does not study the pharmacogenomics of simeprevir (swep) or any other drug in humans. |
| popPK | Clapp_2019 | irrelevant | 0 | 0 | The paper focuses on cinnamaldehyde, not swep (sweep), and reports no toxicokinetic parameters for the target substance. |
| popPK | Como_2017 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Danahay_2025 | irrelevant | 0 | 0 | The paper concerns the pharmacology of a novel ENaC blocker (ETD001) for cystic fibrosis, not the toxicokinetics of the substance swep. |
| popPK | Dauch_1992 | irrelevant | 0 | 0 | The paper describes the tissue distribution of an enzyme (endopeptidase 24-16) in mice and contains no toxicokinetic parameters for the substance swep. |
| PGx | Davis_2012 | not_relevant | 0 | 0 | The paper describes in vitro drug-drug interaction potential of catabolites and does not report any pharmacogenomic (gene variant/genotype) effects on PK/PD parameters. |
| popPK | Dierssen-Sotos_2018 | irrelevant | 0 | 0 | This is an epidemiological case-control study investigating the association between reproductive factors, genetic variants, and breast cancer risk, and contains no toxicokinetic parameters or data for the substance swep. |
| PGx | Dippolito_2017 | not_relevant | 0 | 0 | The paper focuses on cytogenetic analysis of miscarriage tissue and crown rump length, containing no information on pharmacogenomics or drug pharmacokinetics/pharmacodynamics. |
| PGx | Donaldson_2024 | not_relevant | 0 | 0 | The paper describes clinical efficacy and mucociliary clearance changes induced by E/T/I, but does not report pharmacogenomic effects (gene-based differences) on PK or PD parameters. |
| popPK | Dresang_2013 | irrelevant | 0 | 0 | The paper studies the toxicokinetics of YM155 and tumor growth in mice, not the substance 'swep'. |
| PGx | Dunn_1999 | not_relevant | 0 | 0 | This paper studies the effects of a gene knockout on behavioral and physiological stress responses, not on the pharmacokinetic or pharmacodynamic parameters of a specific drug. |
| popPK | Foote_2010 | irrelevant | 0 | 0 | The paper is a clinical study of radiotherapy outcomes in Merkel cell cancer and contains no toxicokinetic parameters for swep. |
| PGx | Galehdari_2013 | not_relevant | 0 | 0 | The paper focuses on the diagnostic accuracy of tools for predicting pathogenicity of UGT1A1 mutations in Crigler-Najjar syndrome, not on pharmacokinetic or pharmacodynamic changes for a specific drug (swep). |
| popPK | Gambichler_2023 | irrelevant | 0 | 0 | The paper investigates the anti-neoplastic effects and signaling pathways of GP-2250 in human Merkel cell carcinoma cell lines, reporting no toxicokinetic parameters for the substance swep. |
| PGx | Ge_2021 | not_relevant | 0 | 0 | The paper describes a machine learning tool for predicting pathogenic mutations in transmembrane proteins and does not investigate pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of any specific drug. |
| PGx | Ge_2022 | not_relevant | 0 | 0 | The paper reports a machine learning algorithm for predicting disease-associated nsSNPs and does not mention the drug 'swep' or any pharmacokinetic/pharmacodynamic parameters. |
| PGx | Ghosh_2020 | not_relevant | 0 | 0 | The paper reports a QSAR study on structural fingerprints for ABCG2 inhibition and does not mention the drug 'swep' or any pharmacogenomic effects on PK/PD parameters. |
| PGx | Grünert_2012 | not_relevant | 0 | 0 | The paper discusses a metabolic disorder (3-methylcrotonyl-CoA carboxylase deficiency) and does not evaluate the pharmacokinetic or pharmacodynamic effects of the drug swep (or any other drug) based on gene variants. |
| PGx | Gu_2025 | not_relevant | 0 | 0 | The paper compares in silico tools for predicting the pathogenicity of CHD2 missense variants, not the effect of these variants on the pharmacokinetics or pharmacodynamics of the drug swep. |
| popPK | Gudewicz_1987 | irrelevant | 0 | 0 | The paper studies the effects of oxygen and antifungal agents on Candida albicans and does not contain any toxicokinetic data for the substance swep. |
| PGx | Gutiérrez-González_2018 | not_relevant | 0 | 0 | The study investigates the association between dietary zinc and prostate cancer risk, not a pharmacokinetic or pharmacodynamic parameter of a specific drug. |
| PGx | Hancock_2018 | not_relevant | 0 | 0 | The paper studies the role of MUC5B in lung fibrosis and mucociliary clearance, not the pharmacokinetic or pharmacodynamic parameters of the drug swep. |
| PGx | Helal_2025 | not_relevant | 0 | 0 | The paper analyzes genetic variation of lycopene content in wheat grain, not pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Ho_2005 | irrelevant | 0 | 0 | The paper reports an epidemiological association between arsenic exposure and cancer in humans, containing no toxicokinetic parameters for swep. |
| popPK | Hoeller_2015 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Hu_2013 | not_relevant | 0 | 0 | This paper describes a computational tool (SIFT Indel) for predicting the functional impact of indels on protein structure/function, and does not report any clinical or preclinical pharmacokinetic/pharmacodynamic effects of a gene variant on the specific drug "swep". |
| popPK | Hua_2010 | irrelevant | 0 | 0 | The paper measures nasal mucociliary clearance of insoluble radiolabeled particles, which is a physiological transport mechanism rather than a toxicokinetic parameter (absorption, distribution, metabolism, or excretion) for the specific substance swep. |
| popPK | Italiya_2025 | irrelevant | 0 | 0 | The paper focuses on machine learning models for acute toxicity (LC50) in zebrafish and does not report toxicokinetic parameters (half-life, clearance, etc.) for swep. |
| PGx | Jiang_2020 | not_relevant | 0 | 0 | The paper focuses on machine learning models for predicting BCRP inhibition in drug discovery and does not report pharmacogenomic effects on PK or PD parameters. |
| popPK | Jiao_2000 | irrelevant | 0 | 0 | The paper studies cell proliferation of human mandibular condylar cartilage cells with growth factors and contains no toxicokinetic parameters for swep. |
| PGx | Jing_2023 | not_relevant | 0 | 0 | The paper discusses a deep learning model for predicting HLA binding sites, not the pharmacokinetics or pharmacodynamics of a specific drug called 'swep'. |
| popPK | Kearsley_1993 | irrelevant | 0 | 0 | The paper is an in vitro chemosensitivity assay for Merkel cell cancer and does not report any toxicokinetic parameters for the substance swep. |
| PGx | Khatri_2026 | not_relevant | 0 | 0 | The paper describes a mixed-methods study protocol for workforce education and co-design, containing no clinical data, PK/PD parameters, or genetic effect sizes. |
| PGx | Kleffel_2016 | not_relevant | 2 | 2 | The paper describes a mechanistic chemoresistance pathway involving the ABCB5 transporter in Merkel Cell Carcinoma, not a genetic polymorphism (SNP) affecting the PK or PD of the drug "swep". |
| popPK | Kotkoskie_1996 | irrelevant | 0 | 0 | The paper investigates microcrystalline cellulose (MCC), not the substance 'swep', and reports no quantitative toxicokinetic parameters. |
| popPK | Lanshoeft_2016 | irrelevant | 0 | 0 | The paper analyzes a different substance (Lys-MCC-DM1, an ADC catabolite) in rats, not the target substance swep. |
| popPK | Lekoubou_2022 | irrelevant | 0 | 0 | The paper is an epidemiological study on healthcare expenditures in epilepsy patients and contains no toxicokinetic data for swep. |
| popPK | Li_2013 | irrelevant | 0 | 0 | The paper studies Salvianolic acid B (SalB), which is a different substance from swep. |
| PGx | Li_2024 | not_relevant | 0 | 0 | This paper is a machine learning method for predicting regulatory variants, not a pharmacogenomic study of a drug's PK/PD parameters. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper describes a machine learning QSAR model for predicting pesticide toxicity (LC50) in earthworms, but it does not report any quantitative toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for the specific substance 'swep'. |
| PGx | Liang_2026 | not_relevant | 0 | 0 | The paper focuses on network toxicology and machine learning for environmental PAH exposure, not on a specific drug's pharmacokinetic or pharmacodynamic profile. |
| PGx | Lipkin_1997 | not_relevant | 0 | 0 | The paper discusses rodent models for chemoprevention and dietary effects on tumorigenesis, but does not report pharmacogenomic effects on PK or PD parameters for the drug swep. |
| popPK | Lismer_2024 | irrelevant | 0 | 0 | The paper investigates the epigenome of sperm in humans exposed to DDT/DDE and does not report any quantitative toxicokinetic parameters for swep. |
| PGx | Luo_2022 | not_relevant | 0 | 0 | The paper focuses on computational machine learning models to predict UGT1A1 substrates and metabolic properties, not on the pharmacogenomic effect of a specific gene variant on the pharmacokinetic or pharmacodynamic parameters of the drug swep. |
| popPK | Lúcio_2026 | irrelevant | 0 | 0 | The paper focuses on machine learning models for discovering Aedes aegypti larvicides and does not report toxicokinetic parameters for swep. |
| PGx | Mall_2020 | not_relevant | 0 | 0 | The paper is a review of ENaC inhibitors in cystic fibrosis and discusses disease pathophysiology, not the pharmacogenomics of the drug 'swep'. |
| popPK | Masters_2022 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for avelumab (an anti-PD-L1 monoclonal antibody), not for the target substance swep. |
| PGx | Megías-Vericat_2017 | not_relevant | 0 | 0 | The paper does not mention the drug swep; it analyzes pharmacogenomics of cytarabine in AML. |
| PGx | Mittmann_2022 | not_relevant | 0 | 0 | The paper focuses on a deep learning approach for classifying DSA image sequences in stroke patients and does not report pharmacogenomic effects on PK or PD parameters. |
| popPK | Mondal_2020 | irrelevant | 0 | 0 | The paper reports QSAR models for lethal dose (LD50) of nitroaromatics, which is a toxicity potency endpoint, not a toxicokinetic parameter for the specific substance swep. |
| popPK | Orlov_2024 | irrelevant | 0 | 0 | The paper is a study on climate change and temperature-related mortality and contains no data on the substance 'swep' or any toxicokinetic parameters. |
| PGx | Orsi_2026 | not_relevant | 0 | 0 | The paper focuses on in vitro machine learning models for predicting CYP450 induction and does not report pharmacogenomic effects of gene variants on the PK or PD of swep. |
| popPK | Passey_2023 | irrelevant | 0 | 0 | The paper reports exposure-response relationships for the antibody-drug conjugate tisotumab vedotin and its payload MMAE, but does not contain any toxicokinetic data for the substance swep. |
| PGx | Pattapulavar_2026 | not_relevant | 0 | 0 | The paper focuses on the genome-guided discovery of antibacterial metabolites from Streptomyces and does not report any pharmacogenomic effects of human gene variants on the pharmacokinetics or pharmacodynamics of the studied compounds. |
| PGx | Peng_2021 | not_relevant | 0 | 0 | The paper discusses the pathophysiology of Idiopathic Pulmonary Fibrosis (MCC abnormalities) and mentions the absence of a specific SNP in the cohort, but it does not report a pharmacogenomic effect on a PK or PD parameter of the drug swe-p. |
| PGx | Phirom_2022 | not_relevant | 0 | 0 | The paper focuses on using machine learning to predict alpha-thalassemia traits based on red blood cell parameters and does not investigate the effect of genetic variants on the pharmacokinetics or pharmacodynamics of swep. |
| PGx | Porfireva_2025 | not_relevant | 0 | 0 | The paper focuses on predicting pathogenicity of amino acid substitutions in primary immunodeficiency proteins, not on pharmacogenomics or drug PK/PD parameters. |
| PGx | Prado_2022 | not_relevant | 0 | 0 | The paper reports on the pathogenicity of CYP21A2 gene variants and the performance of in silico prediction tools, not on the effect of these variants on the PK or PD of a specific administered drug (swep is not mentioned). |
| PGx | Rahim_2013 | not_relevant | 0 | 0 | The paper focuses on evaluating the diagnostic accuracy of SNP-based pathogenicity prediction tools for UGT1A1 mutations, not on the impact of these genotypes on the pharmacokinetics or pharmacodynamics of a specific drug. |
| PGx | Rathore_2024 | not_relevant | 0 | 0 | The paper describes a computational method for predicting peptide toxicity and contains no information about swep, pharmacogenomics, or pharmacokinetic/pharmacodynamic parameters. |
| PGx | Rayner_1995 | not_relevant | 0 | 0 | The paper discusses ciliary disorientation and mucociliary clearance in respiratory diseases and is unrelated to the pharmacokinetics or pharmacodynamics of the drug 'swep' or any pharmacogenomic effects. |
| PGx | Rocco_2010 | not_relevant | 0 | 0 | The paper studies metabolic pathways in Salmonella bacteria, not human pharmacogenomics or drug kinetics. |
| PGx | Roy_2014 | not_relevant | 0 | 0 | This is a basic biology paper studying Muc5b gene function in airway clearance and infection, not a pharmacogenomic study of drug pharmacokinetics or pharmacodynamics. |
| PGx | Sakolish_2025 | not_relevant | 0 | 0 | The paper compares in vitro cell lines for nephrotoxicity prediction and does not report human pharmacogenomic effects on PK or PD parameters. |
| popPK | Sano_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for fesoterodine and its active metabolite 5-HMT, which are different substances from the target compound swep. |
| popPK | Sharkey_2001 | irrelevant | 0 | 0 | The paper studies the pharmacological effects of irbesartan on blood pressure in rats and does not report any toxicokinetic parameters for the substance 'swep'. |
| popPK | Shinde_2021 | irrelevant | 0 | 0 | The paper focuses on curcumin formulation and does not contain toxicokinetic data for swep. |
| PGx | Silva-Mendonça_2026 | not_relevant | 0 | 0 | The paper reports in vitro drug discovery for SARS-CoV-2 3CLpro inhibitors and contains no pharmacogenomic data regarding gene variants affecting PK or PD parameters. |
| popPK | Song_2024 | irrelevant | 0 | 0 | The paper is an epidemiological study on dietary branched-chain amino acids and chronic diseases in humans, containing no toxicokinetic parameters for the substance swep. |
| popPK | Stork_2019 | irrelevant | 0 | 0 | The paper describes machine learning models for predicting assay interference (frequent hitters) and does not report any toxicokinetic parameters for the substance swep. |
| popPK | Suit_1990 | irrelevant | 0 | 0 | The paper focuses on radiation response and survival of tumor xenografts, reporting no toxicokinetic parameters (half-life, clearance, etc.) for the substance swep. |
| popPK | Sun_2009 | irrelevant | 0 | 0 | The paper reports toxicokinetic data for MCC-555 (a thiazolidinedione), not for swep. |
| popPK | Tang_2025 | irrelevant | 0 | 0 | The paper is an epidemiological study on dietary antioxidants and CKM-depression comorbidity in humans, containing no toxicokinetic parameters for the substance 'swep'. |
| PGx | Trotter_2007 | not_relevant | 0 | 0 | The paper discusses the epidemiology and surveillance of meningococcal disease and bacterial genotypes, not human pharmacogenomics affecting drug PK or PD. |
| popPK | Vucemilović_2008 | irrelevant | 0 | 0 | The paper reports acute lethality (LD50) and decontamination efficacy, but does not provide any quantitative toxicokinetic parameters such as half-life, clearance, volume of distribution, or rate constants for sulphur mustard. |
| popPK | Vucemilović_2009 | irrelevant | 0 | 0 | The paper investigates sarin, not swep, and reports only LD50 and mortality data without any toxicokinetic parameters (half-life, clearance, partition coefficients, etc.). |
| popPK | Wagatsuma_2026 | irrelevant | 0 | 0 | The paper is an epidemiological study on COVID-19 incidence and meteorological factors, containing no toxicokinetic parameters for swep. |
| popPK | Walles_2016 | irrelevant | 0 | 0 | The paper studies the toxicity and pharmacokinetics of an antibody-drug conjugate (DM1-LNL897) in rats, not the substance 'swep'. |
| PGx | Wallmeier_2021 | not_relevant | 0 | 0 | The paper describes a genetic disorder (TP73 mutations) causing mucociliary clearance issues and lissencephaly, with no mention of the drug swep or any pharmacokinetic/pharmacodynamic analysis. |
| PGx | Xu_2023 | not_relevant | 0 | 0 | The study focuses on in silico predictive modeling of chemical structures for CYP3A4/CYP3A7 interactions and does not report pharmacogenomic effects on PK/PD parameters. |
| popPK | Yang_2022 | irrelevant | 0 | 0 | The paper investigates the neurophysiological effects of focused ultrasound in macaques using fMRI and does not contain any toxicokinetic data for the substance 'swep'. |
| popPK | Yao_2018 | irrelevant | 0 | 0 | The paper is a meta-analysis of in vitro drug sensitivity (cell line AUCs) and does not report toxicokinetic parameters (e.g., half-life, clearance) for swep. |
| PGx | Yu_2025 | not_relevant | 0 | 0 | The paper studies Surfactant Protein D (SPD) as a native immune regulator in an allergy model, not as a pharmacokinetic or pharmacodynamic property of a drug named 'swep'. |
| PGx | Zadorozhny_2023 | not_relevant | 0 | 0 | The paper focuses on using chemoinformatics (MNA descriptors) to predict the pathogenicity of single amino acid substitutions in proteins and does not address pharmacokinetic or pharmacodynamic parameters of a specific drug. |
| PGx | Zhang_2019 | not_relevant | 0 | 0 | The paper reports on a bioinformatics tool (VariFAST) for filtering sequencing variants and does not discuss pharmacokinetics, pharmacodynamics, or drug response (swep). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bswep%5D&amp;body=Drug%3A%20swep%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_swep%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
