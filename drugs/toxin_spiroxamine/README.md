<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Spiroxamine&quot;}]"></div>

# Spiroxamine

- **generic name:** Spiroxamine
- **T3DB:** [T3D3923](http://www.t3db.ca/toxins/T3D3923) · **PubChem:** [CID 86160](https://pubchem.ncbi.nlm.nih.gov/compound/86160)

## About

Spiroxamine is a spiroketalamines fungicide. It is used for the control of fungal diseases in cereals and vines. Its mechanism of action is based on the disruption of the biosynthesis of sterols in fungi.

- **Category:** Synthetic Toxin, Pesticide
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D3923">T3DB T3D3923</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 118134-30-8 · <a href="https://www.ebi.ac.uk/chebi/searchId.do?chebiId=CHEBI:9242">ChEBI 9242</a></small></p>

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
| 2026-12-07 01:29 | 1:07:08 | 0/0/0 | 0/0/0 | 0/0/0 | 965,113/27,469 | einfracz / qwen3.8-27b | 84 | 8/76 | 84/0 | 0 |

## Coverage

- **PubMed hits:** 417 matched, 243 returned
- **screened:** 30  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_7 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Shkembi_2022.pdf` | Shkembi A et al., Noise exposure and mental workload: Eva…, Applied ergonomics (2022) | pd | 5 | [10.1016/j.apergo.2022.103772](https://doi.org/10.1016/j.apergo.2022.103772) | [35500524](https://www.ncbi.nlm.nih.gov/pubmed/35500524) | metadata signals extractable PD data (exposure-response) |
| `Khosravi_2023.pdf` | Khosravi M et al., Evaluating the effective pressure appli…, The Knee (2023) | pd | 4 | [10.1016/j.knee.2022.11.002](https://doi.org/10.1016/j.knee.2022.11.002) | [36463763](https://www.ncbi.nlm.nih.gov/pubmed/36463763) | metadata signals extractable PD data (IC50) |
| `Kakavandi_2023.pdf` | Kakavandi B et al., Establishing the relationship between P…, Ecotoxicology and environme… (2023) | pgx | 8 | [10.1016/j.ecoenv.2022.114485](https://doi.org/10.1016/j.ecoenv.2022.114485) | [36608572](https://www.ncbi.nlm.nih.gov/pubmed/36608572) | metadata signals extractable PGX data (CYP1A1, PK/PD-context) |
| `Kraemmer_2016.pdf` | Kraemmer J et al., Clinical-genetic model predicts inciden…, Journal of neurology, neuro… (2016) | pgx | 8 | [10.1136/jnnp-2015-312848](https://doi.org/10.1136/jnnp-2015-312848) | [27076492](https://www.ncbi.nlm.nih.gov/pubmed/27076492) | metadata signals extractable PGX data (COMT, PK/PD-context) |
| `Bareggi_2007.pdf` | Bareggi SR et al., The use of escitalopram beyond major de…, Expert opinion on drug meta… (2007) | pgx | 7 | [10.1517/17425255.3.5.741](https://doi.org/10.1517/17425255.3.5.741) | [17916059](https://www.ncbi.nlm.nih.gov/pubmed/17916059) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |
| `Akao_2012.pdf` | Akao H et al., Genetic variation at the SLCO1B1 gene l…, Atherosclerosis (2012) | pgx | 5 | [10.1016/j.atherosclerosis.2011.09.028](https://doi.org/10.1016/j.atherosclerosis.2011.09.028) | [22189199](https://www.ncbi.nlm.nih.gov/pubmed/22189199) | metadata signals extractable PGX data (SLCO1B1) |
| `Cormier_2013.pdf` | Cormier F et al., Genetics of impulse control disorders i…, Journal of neural transmiss… (2013) | pgx | 5 | [10.1007/s00702-012-0934-4](https://doi.org/10.1007/s00702-012-0934-4) | [23232665](https://www.ncbi.nlm.nih.gov/pubmed/23232665) | metadata signals extractable PGX data (COMT) |

<sub>queue written 2026-12-07 01:28 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdo_2022 | irrelevant | 0 | 0 | The paper focuses on asthma phenotypes and lung function and does not mention spiroxamine or any toxicokinetic parameters. |
| PGx | Adams_2018 | not_relevant | 0 | 0 | The paper studies the effects of amphetamine and leptin genotype on rat behavior, not spiroxamine. |
| PGx | Akao_2012 | not_relevant | 0 | 0 | The paper reports pharmacogenomic effects for pravastatin, not spiroxamine. |
| popPK | Ali_2022 | irrelevant | 0 | 0 | The paper is about a community resilience index for urban flood-prone areas in Kerala, India, and contains no toxicokinetic data for spiroxamine. |
| popPK | Alonso_2008 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Alonso_2008_2 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Arora_2024 | irrelevant | 0 | 0 | The paper describes a mathematical model for metronomic chemotherapy dosing in general and does not report specific toxicokinetic parameters for spiroxamine. |
| PGx | Ash_2013 | not_relevant | 0 | 0 | The paper discusses folate metabolism and the MTHFD1 gene in mice but does not mention spiroxamine or its pharmacokinetic/pharmacodynamic parameters. |
| PGx | Bale_2019 | not_relevant | 0 | 0 | The paper reports a genetic association with Nonalcoholic Fatty Liver Disease, not a pharmacokinetic or pharmacodynamic effect of spiroxamine. |
| PGx | Bareggi_2007 | not_relevant | 0 | 0 | The paper discusses escitalopram, not spiroxamine. |
| popPK | Batu_2026 | irrelevant | 0 | 0 | The paper is a clinical study on primary ciliary dyskinesia in children and does not contain any data for the substance spiroxamine. |
| popPK | Berger_1989 | irrelevant | 0 | 0 | The paper studies 4-aminopyridine derivatives in neuromuscular preparations and does not mention spiroxamine or report any kinetic parameters for it. |
| popPK | Bianchi_2014 | irrelevant | 0 | 0 | The paper describes the history of percutaneous nephrolithotomy (PCNL) for kidney stone treatment and does not mention spiroxamine or contain any toxicokinetic parameters. |
| popPK | Blackwood_2009 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of (111)In-tropolone in dogs, not the toxicokinetics of spiroxamine. |
| PGx | Bohra_2022 | not_relevant | 0 | 0 | The paper is a review on mitochondrial dysfunction in migraine and does not mention spiroxamine or any pharmacogenomic effects on its PK/PD. |
| popPK | Bokesch_1986 | irrelevant | 0 | 0 | The paper investigates the structure-activity relationship of lidocaine homologs in frog nerves and does not mention or test spiroxamine. |
| popPK | Bokov_2021 | irrelevant | 0 | 0 | The paper studies lung clearance indices in children with cystic fibrosis and does not report any toxicokinetic parameters for spiroxamine. |
| popPK | Bokov_2022 | irrelevant | 0 | 0 | The paper investigates respiratory mechanics in children with cystic fibrosis and does not mention spiroxamine or report any toxicokinetic parameters for it. |
| popPK | Borrani_2021 | irrelevant | 0 | 0 | The paper focuses on mathematical models for sports performance in speed skaters and contains no data regarding spiroxamine or any toxicokinetic parameters. |
| popPK | Bos_2023 | irrelevant | 0 | 0 | The paper discusses mucus strand clearance and biophysics, containing no toxicokinetic data for spiroxamine. |
| popPK | Bruce_2022 | irrelevant | 0 | 0 | The paper reports on the effectiveness of an exercise intervention for shoulder problems after breast cancer surgery and contains no data regarding the toxicokinetics of spiroxamine. |
| popPK | Bruhin_2020 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| PGx | Burke_2025 | not_relevant | 0 | 0 | The paper focuses on the pharmacogenetics of clopidogrel (CYP2C19) and reports on clinical outcomes (amputation, death) rather than spiroxamine PK/PD parameters. |
| popPK | Busso_2023 | irrelevant | 0 | 0 | The paper concerns mathematical models of training effects on athletic performance in swimmers and contains no data regarding the substance spiroxamine. |
| popPK | Busso_2025 | irrelevant | 0 | 0 | The paper focuses on training load and performance in swimmers and does not contain any toxicokinetic data for spiroxamine. |
| popPK | Cappuccio_2007 | irrelevant | 0 | 0 | The paper describes a mathematical optimization framework for cancer immunotherapy and does not report any toxicokinetic parameters for spiroxamine. |
| popPK | Cazenave-Loustalet_2007 | irrelevant | 0 | 0 | The paper focuses on computer simulation of rat optic nerve physiology using different chemical agents (4-AP, TEA) and does not contain any data regarding spiroxamine. |
| PGx | Chen_2019 | not_relevant | 0 | 0 | The study investigates the efficacy and safety of HCV direct-acting antivirals in patients with advanced liver disease, showing no focus on the pharmacokinetics or pharmacodynamics of the drug spiroxamine. |
| popPK | Chukowry_2021 | irrelevant | 0 | 0 | The paper is a review of physiological tests and biomarkers for Small Airways Disease in COPD and does not contain any toxicokinetic data for spiroxamine. |
| PGx | Cilia_2011 | not_relevant | 0 | 0 | The paper discusses impulse control disorders in Parkinson's disease and dopamine agonists, but does not mention spiroxamine or any specific gene-drug interaction for this drug. |
| popPK | Contin_2023 | irrelevant | 0 | 0 | The paper investigates pharmacokinetics of dopamine agonists (pramipexole, ropinirole, rotigotine) in Parkinson's disease and does not mention spiroxamine. |
| popPK | Cook_2012 | irrelevant | 0 | 0 | The paper focuses on metoprolol pharmacokinetics and in vivo dissolution estimation, with no mention of spiroxamine. |
| PGx | Cormier_2013 | not_relevant | 0 | 0 | The paper discusses genetics of impulse control disorders in Parkinson's disease and does not mention spiroxamine. |
| popPK | Cruz_2007 | irrelevant | 0 | 0 | The paper is a neurophysiology study in leeches regarding action potential initiation and does not mention spiroxamine or report any toxicokinetic parameters. |
| popPK | Cunningham_1993 | irrelevant | 0 | 0 | The paper describes a general method for analyzing PET data using tracers like glucose, with no mention of spiroxamine or specific kinetic parameters for this substance. |
| popPK | Danhof_2015 | irrelevant | 0 | 0 | The paper is a review of Levy's work on pharmacodynamics using model drugs like phenobarbital and diazepam, and does not mention or provide kinetic parameters for spiroxamine. |
| popPK | Debord_2001 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for cyclosporin, not spiroxamine. |
| popPK | Dos_2018 | irrelevant | 0 | 0 | The paper is a clinical trial protocol regarding exercise effects on bronchiectasis and does not contain any toxicokinetic data or parameters for spiroxamine. |
| popPK | Dujardin_2009 | irrelevant | 0 | 0 | The paper reports renal perfusion parameters using a Gadolinium-DTPA contrast agent, not spiroxamine. |
| PGx | Eensoo_2018 | not_relevant | 0 | 0 | The study focuses on the serotonin transporter polymorphism and driving behavior/impulsivity, with no mention of spiroxamine or its pharmacokinetic/pharmacodynamic parameters. |
| popPK | El-Saber_2020 | irrelevant | 0 | 0 | The paper is a review of avermectins (ivermectin, abamectin, etc.) and does not report any kinetic parameters for spiroxamine. |
| PGx | Erga_2018 | not_relevant | 0 | 0 | The paper does not study spiroxamine or its PK/PD parameters. |
| popPK | Famulska_2026 | irrelevant | 0 | 0 | The paper concerns cystic fibrosis modulators and clinical outcomes; spiroxamine is not mentioned or studied. |
| popPK | Fan_2018 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of the PET tracer 11C-PBR28, not the toxicokinetics of spiroxamine. |
| PGx | Fang_2017 | not_relevant | 0 | 0 | The paper focuses on diagnostic markers for asthma and does not mention spiroxamine or pharmacogenomics. |
| PGx | Faouzi_2022 | not_relevant | 0 | 0 | The study predicts Impulse Control Disorders in Parkinson's Disease using clinical and genetic data, not the PK/PD parameters of spiroxamine. |
| popPK | Figueiredo_2012 | irrelevant | 0 | 0 | The paper studies the effects of a Flutter Valve on respiratory mechanics in patients with bronchiectasis and does not mention spiroxamine or any toxicokinetic parameters. |
| PGx | Fischer_2015 | not_relevant | 0 | 0 | The study focuses on citalopram and serotonin transporter genotype effects on neural correlates, not spiroxamine. |
| popPK | Fishman_2011 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for pramipexole and levodopa, not for spiroxamine. |
| PGx | Fukui_2015 | not_relevant | 0 | 0 | The paper studies the pharmacodynamics of vitamin E, not spiroxamine. |
| popPK | Gad_2023 | irrelevant | 0 | 0 | The paper focuses on rosmarinic acid delivery; spiroxamine is not mentioned or studied. |
| popPK | Gao_2025 | irrelevant | 0 | 0 | The paper concerns the physics of plasma emitters for acoustic detection and contains no toxicokinetic data for spiroxamine. |
| PGx | García-Díaz_2026 | not_relevant | 0 | 0 | The paper discusses genetic variants in Parkinson's disease and their association with impulsive-compulsive phenotypes, not the pharmacokinetics or pharmacodynamics of spiroxamine. |
| popPK | Gasparyan_2015 | irrelevant | 0 | 0 | The paper is a review of colchicine, a different substance, and does not report quantitative toxicokinetic parameters for spiroxamine. |
| popPK | Goodnick_1998 | irrelevant | 0 | 0 | The paper discusses SSRIs (citalopram, fluoxetine, etc.) and does not mention spiroxamine or provide kinetic parameters for it. |
| popPK | Graham_2018 | irrelevant | 0 | 0 | The paper concerns training load modeling in Australian footballers and does not report any data on spiroxamine. |
| popPK | Graham_2019 | irrelevant | 0 | 0 | The paper focuses on sports science and exercise physiology in Australian footballers and does not contain any data regarding spiroxamine. |
| popPK | Gunn_2002 | irrelevant | 0 | 0 | The paper describes a mathematical method for PET kinetic modeling using unrelated tracers ([11C]diprenorphine and [11C]WAY-100635) and contains no data for spiroxamine. |
| popPK | Gupta_2024 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for methylphenidate hydrochloride, not spiroxamine. |
| popPK | Gutiérrez-Casares_2023 | irrelevant | 0 | 0 | The paper focuses on lisdexamfetamine and methylphenidate for ADHD treatment and contains no data for spiroxamine. |
| popPK | Harris_2021 | irrelevant | 0 | 0 | The paper is an epidemiological study on lung function outcomes in humans and contains no data on spiroxamine. |
| popPK | Harris_2022 | irrelevant | 0 | 0 | The paper studies lung function in adolescents with bronchopulmonary dysplasia and contains no data regarding the chemical spiroxamine. |
| popPK | Harun_2017 | irrelevant | 0 | 0 | The paper focuses on modeling dopamine neurotransmission using fast-scan cyclic voltammetry data and does not mention spiroxamine. |
| popPK | Hascup_2010 | irrelevant | 0 | 0 | The paper investigates glutamate kinetics in rat brain and does not mention spiroxamine. |
| popPK | Heintze_2006 | irrelevant | 0 | 0 | The paper focuses on dental wear simulation methods and does not mention spiroxamine or contain any toxicokinetic parameters. |
| popPK | Hemilä_1998 | irrelevant | 0 | 0 | The paper describes visual signal processing in the retina and contains no data on the toxicokinetics of spiroxamine. |
| PGx | Hirano_2021 | not_relevant | 0 | 0 | The paper discusses Parkinson's disease and dopaminergic pathways, not the drug spiroxamine, and does not report pharmacogenomic effects on PK/PD parameters for that specific drug. |
| popPK | Holtz_2023 | irrelevant | 0 | 0 | The paper studies respiratory mechanics in humans and does not contain any toxicokinetic parameters for spiroxamine. |
| PGx | Hu_2023 | not_relevant | 0 | 0 | The paper focuses on diagnostic markers (FeNO and IOS) for asthma in children and does not mention spiroxamine or any pharmacogenomic effects. |
| popPK | Huang_2023 | irrelevant | 0 | 0 | The paper identifies in vitro metabolites of spiroxamine using human liver microsomes but reports no quantitative toxicokinetic parameters (such as half-life, clearance, or partition coefficients) for spiroxamine itself. |
| popPK | Isaacson_2023 | irrelevant | 0 | 0 | The paper discusses dopamine agonists for Parkinson's disease and contains no data on spiroxamine (an anti-insectant for insects) or its toxicokinetics. |
| popPK | Jat_2023 | irrelevant | 0 | 0 | The paper is a review of lung function tests in children and contains no information or kinetic data for spiroxamine. |
| popPK | Jung_2021 | irrelevant | 0 | 0 | The paper is a review of diagnostic techniques for chronic obstructive pulmonary disease (COPD) and does not mention spiroxamine or report any toxicokinetic parameters for it. |
| PGx | Kaiser_2019 | not_relevant | 0 | 0 | The paper discusses Gq signaling and DREADDs in cardiac electrophysiology and does not mention spiroxamine or any pharmacogenomic interaction for this specific drug. |
| PGx | Kakavandi_2023 | not_relevant | 0 | 0 | The paper is a systematic review regarding PAH exposure and male infertility, with no mention of spiroxamine or pharmacogenomics. |
| popPK | Kakhi_2017 | irrelevant | 0 | 0 | The paper discusses a general method for IVIVC modeling and does not mention spiroxamine or provide any specific kinetic parameters for it. |
| popPK | Kakhi_2026 | irrelevant | 0 | 0 | The paper studies oxcarbazepine, not spiroxamine. |
| PGx | Karaca_2017 | not_relevant | 0 | 0 | The paper discusses genetic risk factors for Alzheimer's disease and does not mention spiroxamine or any pharmacokinetic/pharmacodynamic parameters. |
| popPK | Karol_1988 | irrelevant | 0 | 0 | The paper describes a deconvolution method applied to procainamide data and does not contain any data for spiroxamine. |
| popPK | Kim_2011 | irrelevant | 0 | 0 | The paper discusses hemodialysis mechanics and uremic solutes, with no mention of spiroxamine or its toxicokinetic parameters. |
| popPK | Kim_2011_2 | irrelevant | 0 | 0 | The paper discusses a hemodialysis technique for removing uremic toxins and does not mention spiroxamine or provide any kinetic parameters for it. |
| popPK | Kim_2013 | irrelevant | 0 | 0 | The paper is a review on MRI techniques using iron oxide nanoparticles and does not report toxicokinetic parameters for spiroxamine. |
| popPK | King_1993 | irrelevant | 0 | 0 | The paper describes a mathematical model for vascular transport in humans and does not mention spiroxamine or report any toxicokinetic parameters for it. |
| popPK | Kinsale_2024 | irrelevant | 0 | 0 | The paper reports toxicokinetic parameters for islatravir, not spiroxamine. |
| popPK | Kiss_2025 | irrelevant | 0 | 0 | The paper is a biomechanics study on a bipedal robot's gait mechanics and contains no data regarding the toxicokinetics of spiroxamine. |
| popPK | Kjellberg_2016 | irrelevant | 0 | 0 | The paper is a clinical study on asthma and small airway dysfunction and does not mention spiroxamine or any toxicokinetic parameters for it. |
| popPK | Knihtilä_2018 | irrelevant | 0 | 0 | The paper is a clinical study on small airway dysfunction in pediatric asthma and contains no data, parameters, or mention of spiroxamine. |
| popPK | Koopmann_2006 | irrelevant | 0 | 0 | The paper is a review of voltage-gated sodium channels and their genetic disorders, with no mention of spiroxamine or its toxicokinetics. |
| popPK | Kowalczyk_1990 | irrelevant | 0 | 0 | The paper describes the kinetics of 131I-hippurate as a renal function marker and does not mention or measure spiroxamine. |
| PGx | Kraemmer_2016 | not_relevant | 0 | 0 | The study focuses on Parkinson's disease and impulse control disorders, with no mention of spiroxamine. |
| popPK | Krefft_2018 | irrelevant | 0 | 0 | The paper is a review of bronchiolitis diagnosis and pathology, with no mention of spiroxamine or any toxicokinetic parameters. |
| popPK | Krefft_2023 | irrelevant | 0 | 0 | The paper is a clinical review of respiratory diseases in military personnel and does not report any quantitative toxicokinetic parameters for spiroxamine. |
| popPK | Kuhlmann_2001 | irrelevant | 0 | 0 | The paper reports on online clearance monitoring for urea during hemodialysis in humans and does not contain any toxicokinetic data for spiroxamine. |
| popPK | Kuriakose_2010 | irrelevant | 0 | 0 | The paper focuses on PET/SPECT imaging for Parkinson's disease monitoring and does not mention spiroxamine or provide any toxicokinetic parameters. |
| PGx | Lanillos_2020 | not_relevant | 0 | 0 | The study focuses on genotyping methods for MT-RNR1 variants linked to aminoglycoside ototoxicity and does not investigate pharmacokinetic or pharmacodynamic parameters of spiroxamine. |
| popPK | Larson_1987 | irrelevant | 0 | 0 | The paper discusses tracer-kinetic models for cerebral blood flow using radiolabeled water in rhesus monkeys and does not contain any data or parameters for spiroxamine. |
| popPK | Larsson_2024 | irrelevant | 0 | 0 | The paper investigates PET tracer kinetics for perfusion imaging (e.g., [18F]FDG, [11C]PIB) and does not contain any data or mention of spiroxamine. |
| PGx | Lee_2020 | not_relevant | 0 | 0 | The paper investigates the effect of ALDH2 genotypes on neuropsychological functions in patients undergoing methadone maintenance, not the pharmacokinetics or pharmacodynamics of spiroxamine. |
| popPK | Lehnen_2015 | irrelevant | 0 | 0 | The paper investigates the vestibulo-ocular reflex and nausea in response to remifentanil (an opioid), with no mention or data regarding spiroxamine. |
| popPK | Li_2011 | irrelevant | 0 | 0 | The paper is a biophysical modeling study of neural circuits in the amygdala and contains no data or parameters for spiroxamine. |
| popPK | Li_2012 | irrelevant | 0 | 0 | The paper investigates the kinetic interaction between quinidine and digoxin, with no mention of spiroxamine. |
| popPK | Lien_1991 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of vecuronium, not spiroxamine, which is the required subject substance. |
| popPK | Lin_2024 | irrelevant | 0 | 0 | The paper studies exercise physiology and enzyme supplements in humans and contains no data regarding spiroxamine. |
| popPK | Links_2001 | irrelevant | 0 | 0 | The paper is a theoretical review applying linear systems theory to lead toxicokinetics and does not contain any quantitative kinetic parameters for spiroxamine. |
| popPK | Macha_2009 | irrelevant | 0 | 0 | The paper investigates nevirapine, not spiroxamine, and contains no data for the target substance. |
| popPK | Mandema_1996 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for oxycodone, not spiroxamine. |
| popPK | Marczak_2023 | irrelevant | 0 | 0 | The paper focuses on pulmonary function in children with a clinical condition and does not contain any toxicokinetic data or parameters for spiroxamine. |
| popPK | Markowitz_2008 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics and pharmacodynamics of methylphenidate, not spiroxamine. |
| popPK | Markram_1995 | irrelevant | 0 | 0 | The paper studies calcium signaling in rat neurons and does not contain any data for the substance spiroxamine. |
| PGx | McDonell_2018 | not_relevant | 0 | 0 | The paper investigates the effects of dopamine agonists in Parkinson's disease, not spiroxamine. |
| popPK | McManus_2001 | irrelevant | 0 | 0 | The paper is a general review of neuromuscular blockers and does not report any quantitative kinetic parameters for spiroxamine. |
| popPK | McManus_2001_2 | irrelevant | 0 | 0 | The paper is a review of neuromuscular blockers and does not contain any data or parameters for spiroxamine. |
| popPK | Meyer_2025 | irrelevant | 0 | 0 | The paper reports pulmonary function test results in leukemia survivors and does not contain any data or parameters for spiroxamine. |
| popPK | Miftakhov_1995 | irrelevant | 0 | 0 | The paper models the enteric nervous system and acetylcholine/adrenaline kinetics, with no mention of spiroxamine or its toxicokinetic parameters. |
| popPK | Milanese_2014 | irrelevant | 0 | 0 | The paper is a biomechanics study on sprint start kinematics in humans and contains no data or parameters for the substance spiroxamine. |
| PGx | Miller_2016 | not_relevant | 0 | 0 | The paper discusses duloxetine and CYP2D6 polymorphisms, not spiroxamine, and reports a case of impulse control disorder rather than a quantitative pharmacogenomic effect on PK/PD parameters of spiroxamine. |
| popPK | Miller_2021 | irrelevant | 0 | 0 | The paper is a clinical study on neuromuscular electrostimulation for dysphagia and contains no data or parameters regarding spiroxamine. |
| PGx | Mondal_2024 | not_relevant | 0 | 0 | The paper focuses on SVD algorithms for quantitative angiography and contains no information regarding spiroxamine or pharmacogenomics. |
| PGx | Mooijaart_2011 | not_relevant | 0 | 0 | The paper studies C-reactive protein and cognitive decline, not the pharmacokinetics or pharmacodynamics of spiroxamine. |
| PGx | Mönnig_2004 | not_relevant | 0 | 0 | The paper investigates the cardiac phenotype of SCP2-null mice fed a phytol-enriched diet, not the pharmacogenomics of spiroxamine. |
| popPK | Nakajima_2006 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of adenosine and radiotracer injection dynamics, with no mention of spiroxamine. |
| popPK | Nave_2014 | irrelevant | 0 | 0 | The paper is a review on myelination and does not report any kinetic parameters for spiroxamine. |
| popPK | Oliveira_2026 | irrelevant | 0 | 0 | The paper investigates the pharmacokinetics of antiretroviral drugs (bictegravir, islatravir, emtricitabine) in rabbits, with no mention or data regarding spiroxamine. |
| popPK | Ozcan_2026 | irrelevant | 0 | 0 | The paper models glutamate dynamics for epilepsy detection and does not contain any toxicokinetic parameters for spiroxamine. |
| popPK | Palagi_1988 | irrelevant | 0 | 0 | The paper focuses on 51Cr-EDTA for measuring glomerular filtration rate and contains no data or parameters for spiroxamine. |
| PGx | Pavlov_2012 | not_relevant | 0 | 0 | The paper discusses genetic determinants of aggression and serotonin metabolism but does not mention spiroxamine or its pharmacokinetics/pharmacodynamics. |
| popPK | Pellesi_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cannabinoids (THC, CBD, etc.) in humans and makes no mention of spiroxamine. |
| popPK | Pellitteri_2024 | irrelevant | 0 | 0 | The paper is a review of alpha-2 delta calcium channel ligands (e.g., gabapentin, pregabalin) and does not mention or report data for spiroxamine. |
| popPK | Petitou_2009 | irrelevant | 0 | 0 | The paper discusses pentasaccharide-based anticoagulants (EP217609, EP42675) and contains no mention or data for spiroxamine. |
| PGx | Pinto_2009 | not_relevant | 0 | 0 | The paper reviews the genetics of alcohol dependence and does not mention spiroxamine or any pharmacokinetic/pharmacodynamic parameters. |
| popPK | Pokorny_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic data for ASN90, not spiroxamine. |
| popPK | Polledri_2021 | irrelevant | 0 | 0 | The paper is a human biomonitoring study reporting pesticide concentrations in hair, but it does not provide any toxicokinetic parameters (e.g., half-life, clearance, partition coefficients) for spiroxamine. |
| popPK | Posnack_2014 | irrelevant | 0 | 0 | The paper studies Bisphenol A (BPA), not spiroxamine, and reports electrophysiological parameters rather than toxicokinetic data for the target substance. |
| popPK | Postek_2021 | irrelevant | 0 | 0 | The paper studies pulmonary function tests (spirometry, oscillometry) in cystic fibrosis and contains no data regarding the toxicokinetics of spiroxamine. |
| PGx | Postmus_2013 | not_relevant | 0 | 0 | The paper discusses PCSK9 SNPs and cholesterol levels, which is unrelated to the pharmacokinetics or pharmacodynamics of spiroxamine. |
| PGx | Postmus_2014 | not_relevant | 0 | 0 | The paper investigates pravastatin, not spiroxamine. |
| PGx | Prudhon_2020 | not_relevant | 0 | 0 | The paper investigates the genetic basis of impulse control disorders in Parkinson's disease patients and does not report pharmacokinetic or pharmacodynamic parameters for spiroxamine. |
| popPK | Rafiee_2024 | irrelevant | 0 | 0 | no_quantity gate: no kinetic, dynamic or genetic term in the evidence (exposure/outcome study) |
| popPK | Rajna_2021 | irrelevant | 0 | 0 | The paper focuses on cardiovascular impulse propagation in Alzheimer's disease and does not contain any data regarding the toxicokinetics of spiroxamine. |
| PGx | Redenšek_2020 | not_relevant | 0 | 0 | The paper reports on psychiatric complications of dopaminergic treatment in Parkinson's disease, not the pharmacokinetics or pharmacodynamics of spiroxamine. |
| PGx | Redenšek_2022 | not_relevant | 0 | 0 | The paper discusses the effect of serotonergic variants on adverse events of dopaminergic treatments in Parkinson's disease, but does not mention spiroxamine or report PK/PD parameters for it. |
| popPK | Roberts_2000 | irrelevant | 0 | 0 | The paper reports kinetic parameters for propranolol, not spiroxamine. |
| PGx | Roca-Acevedo_2023 | not_relevant | 0 | 0 | The paper reviews pyrethroid resistance in houseflies, not spiroxamine pharmacogenomics. |
| popPK | Rodríguez_2026 | irrelevant | 0 | 0 | The paper is a clinical review on pulmonary function testing and does not contain any data or parameters for spiroxamine. |
| popPK | Roque_2022 | irrelevant | 0 | 0 | The paper is a review of cocaine pharmacokinetics and contains no quantitative kinetic parameters for spiroxamine. |
| popPK | Rosso_2009 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for temozolomide, not spiroxamine. |
| popPK | Saccomani_1995 | irrelevant | 0 | 0 | The paper describes a pharmacokinetic model for bicarbonate kinetics in humans and does not contain data for spiroxamine. |
| popPK | Sahardin_2023 | irrelevant | 0 | 0 | The paper is a clinical study on COPD patients using an OPEP device and does not report any toxicokinetic parameters for spiroxamine. |
| popPK | Sahraian_2011 | irrelevant | 0 | 0 | The paper reviews the pharmacokinetics of dalfampridine (4-aminopyridine), not spiroxamine, which does not appear in the text. |
| popPK | Sakes_2019 | irrelevant | 0 | 0 | The paper describes a mechanical engineering study on catheter impulse transfer and contains no data on spiroxamine or any toxicokinetic parameters. |
| popPK | Sands_2023 | irrelevant | 0 | 0 | The paper investigates the efficacy of an airway clearance device (Simeox) in cystic fibrosis patients and does not report any toxicokinetic parameters for spiroxamine. |
| PGx | Schachar_2026 | not_relevant | 0 | 0 | The paper reviews ADHD genetics generally and mentions pharmacogenetics for atomoxetine, but does not report any data or findings regarding spiroxamine. |
| popPK | Schmidt_1990 | irrelevant | 0 | 0 | The paper investigates gingival Xenon-133 clearance and collagen content in human subjects, with no mention of spiroxamine. |
| popPK | Sharma_2022 | irrelevant | 0 | 0 | The paper is a review on liver function tests in cirrhosis and contains no data, parameters, or mentions of spiroxamine. |
| popPK | Sheoran_2025 | irrelevant | 0 | 0 | The paper focuses on exercise physiology and heart rate variability in humans and does not contain any toxicokinetic data for spiroxamine. |
| popPK | Shkembi_2022 | irrelevant | 0 | 0 | The paper is an occupational health study on noise exposure and mental workload in miners, with no mention of spiroxamine or any toxicokinetic parameters. |
| popPK | Shu_2009 | irrelevant | 0 | 0 | The paper is a general review of antiarrhythmic drugs and does not report quantitative toxicokinetic parameters for spiroxamine. |
| popPK | Silva-Carvalho_2025 | irrelevant | 0 | 0 | The paper is a review of lisdexamfetamine pharmacology and toxicology and does not mention spiroxamine or provide any kinetic parameters for it. |
| popPK | Song_2018 | irrelevant | 0 | 0 | The paper is a biomechanics study on Tai Chi practitioners and contains no toxicokinetic data for spiroxamine. |
| popPK | Sprenger_2012 | irrelevant | 0 | 0 | The paper is a review of the safety and pharmacokinetics of rotigotine, a dopamine agonist, and does not contain any data or parameters for spiroxamine. |
| popPK | Stjärne_1995 | irrelevant | 0 | 0 | The paper focuses on the physiology of neurotransmitter release and clearance in smooth muscle tissues and does not involve spiroxamine. |
| popPK | Suaud-Chagny_1995 | irrelevant | 0 | 0 | The paper studies dopamine uptake in rats using unrelated drugs (nomifensine, cocaine, etc.) and does not mention spiroxamine. |
| PGx | Tian_2024 | not_relevant | 0 | 0 | The paper discusses impulse oscillometry in children with cough variant asthma and does not mention spiroxamine or pharmacogenomics. |
| PGx | Tian_2025 | not_relevant | 0 | 0 | The paper studies the diagnosis of asthma using spirometry and impulse oscillometry, not the pharmacogenomics of the drug spiroxamine. |
| popPK | Timmer_2020 | irrelevant | 0 | 0 | The paper focuses on the mechanical engineering of thermoacoustic engines and impulse turbines, with no mention of spiroxamine or toxicokinetics. |
| PGx | Titov_2015 | not_relevant | 0 | 0 | The text is a lecture on general physiology and metabolic regulation, with no mention of spiroxamine, gene variants, or pharmacogenomics. |
| popPK | Trinkmann_2018 | irrelevant | 0 | 0 | The paper investigates lung function tests in pulmonary hypertension patients and does not report any kinetic parameters for spiroxamine. |
| PGx | Trompet_2011 | not_relevant | 0 | 0 | The study investigates pravastatin, not spiroxamine, and focuses on baseline LDL levels rather than drug-specific PK/PD response. |
| PGx | Trompet_2016 | not_relevant | 0 | 0 | The paper focuses on statin therapy (pravastatin) and does not mention spiroxamine. |
| popPK | Tucker_2017 | irrelevant | 0 | 0 | The paper focuses on pulmonary function in cystic fibrosis patients and does not contain any toxicokinetic data for spiroxamine. |
| popPK | Urban_2026 | irrelevant | 0 | 0 | The paper focuses on cortisol pharmacokinetics in humans and does not mention spiroxamine. |
| PGx | Vamvakas_2026 | not_relevant | 0 | 0 | The paper focuses on predicting impulse control disorders in Parkinson's disease and does not mention spiroxamine or its pharmacokinetics/pharmacodynamics. |
| popPK | Vassard-Yu_2026 | irrelevant | 0 | 0 | The paper describes a prognostic model for vestibular recovery in humans and contains no information on spiroxamine or its toxicokinetics. |
| popPK | Veng-Pedersen_1984 | irrelevant | 0 | 0 | The paper presents theoretical equations for pulmonary absorption of generic inhaled compounds and does not report any quantitative kinetic parameters for spiroxamine. |
| popPK | Veng-Pedersen_2001 | irrelevant | 0 | 0 | The paper is a methodological review of linear systems analysis in pharmacokinetics and does not report quantitative kinetic parameters for spiroxamine. |
| PGx | Veng-Pedersen_2001 | not_relevant | 0 | 0 | The paper discusses general noncompartmental pharmacokinetic modeling methods and makes no mention of spiroxamine or any pharmacogenomic variants. |
| popPK | Verhoeven_1999 | irrelevant | 0 | 0 | The paper is a review of a psychiatry residency training program and does not contain any toxicokinetic data for spiroxamine. |
| popPK | Veronese_2021 | irrelevant | 0 | 0 | The paper concerns TSPO PET imaging kinetics in humans and does not mention or report toxicokinetic parameters for spiroxamine. |
| popPK | Verotta_1996 | irrelevant | 0 | 0 | The paper is a theoretical methods review on linear systems and deconvolution, containing no quantitative toxicokinetic parameters for spiroxamine. |
| popPK | Virji_2022 | irrelevant | 0 | 0 | The paper investigates exposure-response relationships for diacetyl and 2,3-pentanedione, not spiroxamine, and contains no kinetic parameters for spiroxamine. |
| popPK | Voon_2014 | irrelevant | 0 | 0 | The paper investigates dopamine transporter levels in Parkinson's disease patients and does not mention spiroxamine or report any kinetic parameters for it. |
| PGx | Vuletić_2021 | not_relevant | 0 | 0 | The paper is a systematic review of Parkinson's disease pharmacogenomics (levodopa, COMT, etc.) and does not mention spiroxamine or any PK/PD parameters for that specific drug. |
| popPK | Walicka-Serzysko_2023 | irrelevant | 0 | 0 | The paper reports pulmonary function tests (spirometry, MBNW) in children with cystic fibrosis and contains no data or mention of spiroxamine. |
| popPK | Wann_2018 | irrelevant | 0 | 0 | The paper is a clinical review regarding an electrophysiology mapping system for atrial fibrillation and contains no data for spiroxamine. |
| popPK | Wawszczak_2023 | irrelevant | 0 | 0 | The paper reports pulmonary function diagnostics for asthma in children and does not mention spiroxamine or any toxicokinetic parameters for the substance. |
| popPK | Weiss_1996 | irrelevant | 0 | 0 | The paper studies lidocaine kinetics in rat hindlimbs and does not report any toxicokinetic parameters for spiroxamine. |
| popPK | Wen_2025 | irrelevant | 0 | 0 | The paper reports neuroimaging metrics for cardiac impulse propagation in human brains and contains no kinetic parameters for spiroxamine. |
| popPK | Wojsyk-Banaszak_2022 | irrelevant | 0 | 0 | The paper is a clinical study on lung function diagnostics in cystic fibrosis and does not mention spiroxamine or report any toxicokinetic parameters. |
| popPK | Woo_2021 | irrelevant | 0 | 0 | The paper investigates cardiac sinus node dysfunction in mice and does not mention spiroxamine or provide any toxicokinetic parameters for it. |
| popPK | Woosley_1984 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for mexiletine, not spiroxamine. |
| popPK | Yoo_2023 | irrelevant | 0 | 0 | The paper reports on a biosensor for potassium ion monitoring and contains no toxicokinetic parameters or data for spiroxamine. |
| popPK | Zanderigo_2015 | irrelevant | 0 | 0 | The paper focuses on a methodological study of PET quantification using unrelated radiotracers and does not contain any data for spiroxamine. |
| popPK | Zhang_2024 | irrelevant | 0 | 0 | The paper focuses on the kinematic modeling of concentric tube robots and contains no data, parameters, or mentions of the substance spiroxamine. |
| popPK | Zhuang_2026 | irrelevant | 0 | 0 | The paper studies the neurobehavioral effects of pramipexole in mice and contains no kinetic parameters for spiroxamine. |
| popPK | de_2017 | irrelevant | 0 | 0 | The paper studies CR1 gene polymorphisms and cardiovascular risk, with no mention of spiroxamine or its toxicokinetics. |
| PGx | de_2017 | not_relevant | 0 | 0 | The paper investigates the association between CR1 gene polymorphisms and cardiovascular risk/CRP levels in the context of pravastatin use, not spiroxamine PK/PD. |
| popPK | de_2019 | irrelevant | 0 | 0 | The paper investigates respiratory mechanics in bronchiectasis patients and does not contain any data or mentions of spiroxamine. |
| popPK | Čoh_2017 | irrelevant | 0 | 0 | The paper describes biomechanical analysis of sprint starts and contains no data or kinetic parameters for the substance spiroxamine. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bspiroxamine%5D&amp;body=Drug%3A%20spiroxamine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_spiroxamine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
