<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Amber&quot;}]"></div>

# Amber

- **generic name:** Amber
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14326](https://go.drugbank.com/drugs/DB14326) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Amber">Wikipedia</a></small></p>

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
| 2026-12-15 09:01 | 13:55 | 0/0/0 | 0/0/0 | 0/0/0 | 473,198/15,838 | einfracz / qwen3.8-27b | 12 | 5/7 | 12/0 | 0 |

## Coverage

- **PubMed hits:** 380 matched, 132 returned
- **screened:** 10  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Abe_2016.pdf` | Abe T et al., Yeast Ca(2+)-signal transduction inhibi…, Fitoterapia (2016) | pd | 4 | [10.1016/j.fitote.2016.07.018](https://doi.org/10.1016/j.fitote.2016.07.018) | [27491756](https://www.ncbi.nlm.nih.gov/pubmed/27491756) | metadata signals extractable PD data (IC50) |
| `Arezumand_2016.pdf` | Arezumand R et al., Identification and characterization of…, Molecular immunology (2016) | pd | 4 | [10.1016/j.molimm.2016.09.012](https://doi.org/10.1016/j.molimm.2016.09.012) | [27648860](https://www.ncbi.nlm.nih.gov/pubmed/27648860) | metadata signals extractable PD data (EC50) |
| `Georgiou_2024.pdf` | Georgiou K et al., Accurate calculation of affinity change…, Biochimica et biophysica ac… (2024) | pd | 4 | [10.1016/j.bbamem.2023.184258](https://doi.org/10.1016/j.bbamem.2023.184258) | [37995846](https://www.ncbi.nlm.nih.gov/pubmed/37995846) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 09:00 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abbas_2026 | irrelevant | 0 | 0 | The paper is a clinical study on amblyopia treatment using amber-colored light filters, not a pharmacokinetic study of a drug named amber. |
| PGx | Abil_2017 | not_relevant | 0 | 0 | The paper describes a synthetic biology method for directed evolution of genetic parts, not a pharmacogenomic study of a drug. |
| popPK | Ackaert_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for darunavir and tenofovir alafenamide, not for the drug amber. |
| popPK | Ahluwalia_2019 | irrelevant | 0 | 0 | The paper describes a surgical debridement protocol using a "Red-Amber-Green" classification system for diabetic foot infections and does not involve the drug amber or any pharmacokinetic analysis. |
| popPK | Alsammani_2026 | irrelevant | 0 | 0 | The paper is a computational tutorial on structural identifiability analysis and does not report pharmacokinetic parameters for the drug amber. |
| popPK | Archer_2009 | irrelevant | 0 | 0 | The paper discusses traffic signal timing (amber light duration) for heavy vehicles, not the pharmacokinetics of a drug named amber. |
| popPK | Arezumand_2016 | irrelevant | 0 | 0 | The paper describes the development of a nanobody against placental growth factor and uses the AMBER force field for structural modeling, but does not report pharmacokinetic parameters for a drug named amber. |
| popPK | Banerjee_2025 | irrelevant | 0 | 0 | The study is an in silico modeling analysis of FXR agonists, and "Amber" refers to the molecular dynamics software package, not the drug. |
| PGx | Barbosa_1991 | not_relevant | 0 | 0 | The paper analyzes mutations in the argininosuccinate lyase gene related to a metabolic disorder, not the pharmacokinetics or pharmacodynamics of a drug named "amber". |
| popPK | Baroutis_2026 | irrelevant | 0 | 0 | The paper investigates the mechanism of verteporfin-induced protein cross-linking in cell lines, not the pharmacokinetics of the drug amber. |
| popPK | Bhamidipaty-Pelosi_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of labetalol, not amber. |
| popPK | Bollard_2013 | irrelevant | 0 | 0 | The paper investigates pedestrian walking speeds and traffic light timing, with no relation to the pharmacokinetics of the drug amber. |
| popPK | Bozok_2026 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of a Juniperus oxycedrus extract in rats, not the pharmacokinetics of the drug amber. |
| popPK | Buet_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of desmopressin (DDAVP), not the drug amber. |
| PGx | Castro-Cerritos_2018 | not_relevant | 0 | 0 | The paper discusses bacterial mutagenesis and proteomics, not human pharmacogenomics or drug PK/PD parameters. |
| popPK | Chang_2026 | irrelevant | 0 | 0 | The paper discusses a risk assessment framework for radioactive waste using "AMBER" as a modeling tool, not the drug amber, and contains no pharmacokinetic data. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The paper is a computational virtual screening study for antivirulence candidates against Pseudomonas aeruginosa and does not report pharmacokinetic parameters for the drug amber. |
| PGx | Colasuonno_2016 | not_relevant | 0 | 0 | The paper describes a plant breeding technique (TILLING) for detecting mutations in wheat genes, not a pharmacogenomic effect on a drug's PK/PD. |
| popPK | David_2025 | irrelevant | 0 | 0 | The paper is an in vitro study on the dimensional stability of 3D-printed orthodontic guides, not a pharmacokinetic study of the drug amber. |
| PGx | Defez_1981 | not_relevant | 0 | 0 | The paper describes bacterial genetics and operon regulation in E. coli, not human pharmacogenomics or drug PK/PD parameters. |
| popPK | Dias_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of quetiapine, not amber. |
| popPK | Ergün_2025 | irrelevant | 0 | 0 | The paper describes a biophysical method for ligand binding in human serum albumin and does not report pharmacokinetic parameters for the drug amber. |
| popPK | Essel_2026 | irrelevant | 0 | 0 | The paper uses "AMBER" as a software name for radionuclide transport modeling, not as a drug, and contains no pharmacokinetic data. |
| popPK | Fei_2025 | irrelevant | 0 | 0 | The paper describes a machine learning model for drug-target binding affinity prediction and does not contain any pharmacokinetic data for the drug amber. |
| popPK | Flisiak_2021 | irrelevant | 0 | 0 | The paper is a clinical follow-up study on HCV treatment outcomes and does not report pharmacokinetic parameters for the drug amber. |
| popPK | Gasthuys_2023 | irrelevant | 0 | 0 | The study focuses on paracetamol pharmacokinetics, not amber. |
| popPK | Gatehouse_2008 | irrelevant | 0 | 0 | The paper describes the pathophysiology of "amber disease" in insects, not the pharmacokinetics of a drug named amber. |
| popPK | Gatehouse_2009 | irrelevant | 0 | 0 | The paper describes a disease in an insect (New Zealand grass grub) and does not involve the drug amber or pharmacokinetic parameters. |
| popPK | Goulooze_2025 | irrelevant | 0 | 0 | The paper is a tutorial on oncology modeling (tumor size and overall survival) and does not contain any pharmacokinetic data for the drug amber. |
| popPK | Hagemeyer_2026 | irrelevant | 0 | 0 | The paper studies the molecular properties of griselimycin, not the drug amber, and contains no pharmacokinetic parameters. |
| popPK | Hasselstrøm_2026 | irrelevant | 0 | 0 | The paper is a computational study on GPCR binding and does not report pharmacokinetic parameters for the drug amber. |
| popPK | Hauptstein_2021 | irrelevant | 0 | 0 | The paper studies interferon-α2a bioconjugates and uses "amber" only as a reference to the amber codon in protein synthesis, not as a drug subject. |
| PGx | He_2020 | not_relevant | 0 | 0 | The paper describes a computational chemistry force field (AMBER) for molecular simulations, not a pharmacogenomic study of a drug named amber. |
| PGx | He_2025 | not_relevant | 0 | 0 | The paper describes a computational chemistry charge model (ABCG2) for solvation free energy calculations and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Hodge_2020 | irrelevant | 0 | 0 | The paper is a review of drug-drug interactions for COVID-19 therapies and does not report pharmacokinetic parameters for the drug amber. |
| popPK | Hotta_2020 | irrelevant | 0 | 0 | The study focuses on methylcobalamin (Vitamin B12), not the drug amber, and "amber" is only mentioned as the type of tube used for sample storage. |
| popPK | Hu_2025 | irrelevant | 0 | 0 | The paper describes genetic code expansion for epigenetic sensing and does not report pharmacokinetic parameters for the drug amber. |
| popPK | Huang_2025 | irrelevant | 0 | 0 | The study focuses on HIV-1 prophylactic monoclonal antibodies (PGDM1400LS, PGT121.414.LS, VRC07-523LS), not the drug amber. |
| popPK | Hurst_2000 | irrelevant | 0 | 0 | The paper describes the pathogenicity determinants of a bacterium causing "amber disease" in insects, not the pharmacokinetics of a drug named amber. |
| popPK | Hurst_2002 | irrelevant | 0 | 0 | The paper studies the colonization of an insect by a bacterium causing "amber disease" and does not report pharmacokinetic parameters for a drug named amber. |
| popPK | Hurst_2004 | irrelevant | 0 | 0 | The paper describes the molecular cloning of bacterial genes causing a disease in insects, not the pharmacokinetics of a drug named amber. |
| popPK | Issahaku_2023 | irrelevant | 0 | 0 | The paper is a computational study on METTL3 inhibitors and does not report pharmacokinetic parameters for the drug amber. |
| popPK | Iyaniwura_2025 | irrelevant | 0 | 0 | The paper focuses on a mathematical model of a hepatitis B drug (vebicorvir) and does not involve the drug amber or its pharmacokinetics. |
| popPK | Jackson_2004 | irrelevant | 0 | 0 | The paper studies "amber disease" in grass grub larvae (an insect disease), not the pharmacokinetics of a drug named amber. |
| popPK | Jada_2026 | irrelevant | 0 | 0 | The paper is an epidemiological study on onchocerciasis transmission and seroprevalence, not a pharmacokinetic study of the drug amber. |
| popPK | Jia_2023 | irrelevant | 0 | 0 | The paper is a molecular dynamics simulation study of protein stability (insulin and lysozyme) using the Amber force field, not a pharmacokinetic study of a drug named amber. |
| PGx | Kabir_2004 | not_relevant | 0 | 0 | The paper studies bacterial genetics and gene expression under nitrogen starvation, not human pharmacogenomics or drug PK/PD parameters. |
| popPK | Klähn_2026 | irrelevant | 0 | 0 | The paper describes a computational framework for molecular design and does not contain any pharmacokinetic data for the drug amber. |
| PGx | Krueger_2002 | not_relevant | 0 | 0 | The paper discusses FMO2 polymorphisms and their general impact on xenobiotic metabolism, but does not report specific pharmacokinetic or pharmacodynamic parameters for the drug 'amber'. |
| popPK | Kurfiřtová_2026 | irrelevant | 0 | 0 | The study focuses on indomethacin nanocrystals and dermal delivery mechanisms, not the pharmacokinetics of the drug amber. |
| popPK | Lang_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of montelukast, not amber. |
| PGx | Lozano_2000 | not_relevant | 0 | 0 | The paper discusses 3D-QSAR modeling of CYP1A2 ligands and does not report pharmacogenomic effects on PK/PD parameters for the drug amber. |
| popPK | Maharishi_2026 | irrelevant | 0 | 0 | The paper is a materials science study on dental glass-ceramics (specifically a material named "Amber"), not a pharmacokinetic study of a drug. |
| popPK | Mahomed_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetics for HIV monoclonal antibodies (PGDM1400LS, VRC07-523LS, PGT121.414.LS), not the drug amber. |
| popPK | Marcucci_2026 | irrelevant | 0 | 0 | The paper analyzes the physicochemical properties of honey (moisture, pH, phenols) and does not involve the drug amber or any pharmacokinetic parameters. |
| popPK | Matallana_2026 | irrelevant | 0 | 0 | The paper is a computational study on acetylcholinesterase inhibitors for Alzheimer's disease and does not involve the drug amber or any pharmacokinetic parameters. |
| popPK | Michel-Rodriguez_2021 | irrelevant | 0 | 0 | The paper is a study on phytoplankton photosynthesis and "amber" refers to a light wavelength (590 nm), not a drug. |
| PGx | Mitrasinovic_2022 | not_relevant | 0 | 0 | The paper discusses CYP3A4 inhibition by flavonoids using QM/MM modeling and does not report pharmacogenomic effects (gene variants) on the PK/PD of a specific drug named 'amber'. |
| PGx | Murtough_2026 | not_relevant | 0 | 0 | The paper discusses a guideline for ACKR1/Duffy-null genotype testing to adjust WBC/ANC monitoring thresholds for clozapine, which is a pharmacodynamic safety monitoring parameter, not a pharmacokinetic parameter, and does not report a pharmacogenomic effect on a PK parameter. |
| popPK | Ogungbemiro_2026 | irrelevant | 0 | 0 | The paper is a computational tutorial on CDK2 inhibitors and does not involve the drug amber or any pharmacokinetic data for it. |
| popPK | Paasi_2026 | irrelevant | 0 | 0 | The paper is a systematic review and meta-analysis of hydroxyurea dosing in sickle cell anemia, not a pharmacokinetic study of the drug amber. |
| popPK | Peymanfar_2020 | irrelevant | 0 | 0 | The paper focuses on the structural characterization and in silico modeling of G-CSF, not the pharmacokinetics of the drug amber. |
| popPK | Pinelli_2023 | irrelevant | 0 | 0 | The paper discusses autophagy and oxidative stress in age-related macular degeneration and does not report any pharmacokinetic parameters for the drug amber. |
| popPK | Roney_2024 | irrelevant | 0 | 0 | The paper studies aloe emodin (a phytoconstituent of aloe vera) and uses "Amber" as a simulation software name, not as the subject drug. |
| popPK | Sarmento_2025 | irrelevant | 0 | 0 | The paper characterizes the chemical composition and biological activity of avocado honey, not the pharmacokinetics of the drug amber. |
| popPK | Shahab_2025 | irrelevant | 0 | 0 | The paper is a computational study on MAO-B inhibitors using Amber software for simulations, not a pharmacokinetic study of a drug named amber. |
| PGx | Shahrokh_2012 | not_relevant | 0 | 0 | The paper describes the development of molecular mechanics parameters for heme in P450 simulations and does not report any pharmacogenomic effects on PK or PD parameters. |
| popPK | Shivakumar_2009 | irrelevant | 0 | 0 | The paper is a computational chemistry study on solvation free energies using the Amber force field, not a pharmacokinetic study of a drug named amber. |
| popPK | Simon_2026 | irrelevant | 0 | 0 | The paper investigates the mechanism of ultrasound-triggered release from liposomes and does not report pharmacokinetic parameters for the drug amber. |
| popPK | Singh_2026 | irrelevant | 0 | 0 | The paper is an in silico study on mGluR5 modulators and does not report pharmacokinetic parameters for the drug amber. |
| popPK | Sobral_2026 | irrelevant | 0 | 0 | The paper focuses on the design and binding affinity of PSMA-targeted radioconjugates for prostate cancer, not the pharmacokinetics of the drug amber. |
| popPK | Squillace_2018 | irrelevant | 0 | 0 | The paper discusses the AMBER clinical trial (an HIV study) and drugs like darunavir and cobicistat, but does not contain pharmacokinetic data for the drug "amber". |
| PGx | Squillace_2018 | not_relevant | 0 | 0 | The paper describes the pharmacokinetics and safety of an HIV regimen but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| PGx | Sun_2023 | not_relevant | 0 | 0 | The paper describes a computational method for predicting the logP of molecules and does not report any pharmacogenomic effects on PK or PD parameters. |
| PGx | Tendwa_2021 | not_relevant | 0 | 0 | The paper focuses on deriving force field parameters for molecular dynamics simulations of DPD and does not report clinical pharmacokinetic or pharmacodynamic data for any drug. |
| PGx | Tronina_2017 | not_relevant | 0 | 0 | The paper reports clinical efficacy and safety outcomes of an antiviral regimen in HCV patients but does not investigate pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| PGx | Wang_2020 | not_relevant | 0 | 0 | The paper investigates the in vitro inhibitory effects of succinic acid on CYP450 enzymes but does not report any pharmacogenomic effects (gene variants/genotypes) on PK or PD parameters. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of irbesartan and its interaction with succinic acid (an extract of amber), not the pharmacokinetics of amber itself. |
| PGx | Wang_2021 | not_relevant | 0 | 0 | The study investigates a drug-drug interaction (succinic acid inhibiting CYP2C9) in rats, not a pharmacogenomic effect (gene variant/genotype) on the PK/PD of the drug. |
| popPK | Watkins_1999 | irrelevant | 0 | 0 | The paper discusses a biosphere modeling methodology for radioactive waste using software named AMBER, not the pharmacokinetics of a drug named amber. |
| popPK | Widiandani_2026 | irrelevant | 0 | 0 | The paper is an in silico and in vitro study of pinostrobin pentanoate, and "AMBER" refers to a molecular dynamics software package, not the drug amber. |
| popPK | Wijma_2019 | irrelevant | 0 | 0 | The study focuses on the development of an analytical method for nitrofurantoin, not the drug amber. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The paper is a review of AI methods for pharmacokinetics focusing on antiepileptic drugs (lacosamide, lamotrigine, oxcarbazepine) and does not report PK parameters for the drug amber. |
| PGx | Yao_2016 | not_relevant | 0 | 0 | The paper investigates genetic associations with breast cancer risk and does not report pharmacokinetic or pharmacodynamic parameters for a specific drug. |
| PGx | Young_2023 | not_relevant | 0 | 0 | The paper investigates the association between alcohol metabolism gene variants and breast cancer risk, not the pharmacokinetic or pharmacodynamic parameters of a specific drug. |
| popPK | Yuan_2026 | irrelevant | 0 | 0 | The paper is a review of mycophenolate sodium pharmacokinetics, not amber. |
| PGx | Zanusso_1999 | not_relevant | 0 | 0 | The paper studies the cellular metabolism of a mutant prion protein, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Zaripova_2016 | irrelevant | 0 | 0 | The study is a clinical trial on COPD rehabilitation where "amber antiox" is a co-administered supplement, and no pharmacokinetic parameters are reported. |
| popPK | Zhu_2024 | irrelevant | 0 | 0 | The study focuses on the formulation of a Pickering emulsion using modified amber as a stabilizer for Acorus tatarinowii volatile oil, not on the pharmacokinetics of amber itself. |
| popPK | de_2024 | irrelevant | 0 | 0 | The paper is a biophysical study of lectin-carbohydrate binding mechanisms and does not report pharmacokinetic parameters for the drug amber. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bamber%5D&amp;body=Drug%3A%20amber%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_amber%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
