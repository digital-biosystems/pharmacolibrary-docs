<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Dichloroisoproterenol&quot;}]"></div>

# Dichloroisoproterenol

- **generic name:** Dichloroisoproterenol
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12803](https://go.drugbank.com/drugs/DB12803) · **PubChem:** [CID 5806](https://pubchem.ncbi.nlm.nih.gov/compound/5806)
- **molar mass:** 248.15 g/mol (C11H15Cl2NO) — DrugBank

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Pitt_2013_synapse_protection_against_ADDL_induced_damage_enhancement_of_insulin_s_neuroprotective_effect](drugs/drug_dichloroisoproterenol/pd_Pitt_2013_synapse_protection_against_ADDL_induced_damage_enh.md) | synapse protection against ADDL-induced damage (enhancement of insulin's neuroprotective effect) ← d-chiro-inositol (DCI) · direct Emax (saturable) effect | — | Pitt J et al., Protection against the synaptic targeti…, FASEB journal : official pu… (2013) | [10.1096/fj.12-211896](https://doi.org/10.1096/fj.12-211896) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-17 05:26 | 17:48 | 0/0/0 | 1/0/0 | 0/0/0 | 421,807/50,873 | einfracz / qwen4.0-35b | 12 | 11/1 | 12/0 | 0 |

## Coverage

- **PubMed hits:** 164 matched, 155 returned
- **screened:** 12  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Jasper_1988.pdf` | Jasper JR et al., Molecular mechanism of beta-adrenergic…, FASEB journal : official pu… (1988) | pd | 4 | [10.1096/fasebj.2.13.2901994](https://doi.org/10.1096/fasebj.2.13.2901994) | [2901994](https://www.ncbi.nlm.nih.gov/pubmed/2901994) | metadata signals extractable PD data (EC50) |
| `Geriesh_2026.pdf` | Geriesh S et al., Combined oral contraceptives and pharma…, Expert opinion on drug meta… (2026) | pgx | 7 | [10.1080/17425255.2026.2636570](https://doi.org/10.1080/17425255.2026.2636570) | [41721710](https://www.ncbi.nlm.nih.gov/pubmed/41721710) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |
| `Nomoto_2005.pdf` | Nomoto M et al., [Inter- and intraindividual pharmacokin…, Rinsho shinkeigaku = Clinic… (2005) | pgx | 7 |  | [16447756](https://www.ncbi.nlm.nih.gov/pubmed/16447756) | metadata signals extractable PGX data (COMT, PK/PD-context) |
| `Donnelly_2015.pdf` | Donnelly MK et al., Genetic markers in the EET metabolic pa…, Journal of cerebral blood f… (2015) | pgx | 5 | [10.1038/jcbfm.2014.195](https://doi.org/10.1038/jcbfm.2014.195) | [25388680](https://www.ncbi.nlm.nih.gov/pubmed/25388680) | metadata signals extractable PGX data (CYP2C8*4) |

<sub>queue written 2026-12-17 05:22 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Arieli_2019 | irrelevant | 0 | 0 | The paper is about decompression illness and gas nanobubbles, with no mention of dichloroisoproterenol or any pharmacokinetic parameters. |
| popPK | Baillargeon_2006 | irrelevant | 0 | 0 | This paper studies D-chiro-inositol (DCI) urinary clearance in PCOS, not dichloroisoproterenol; the drug is entirely different. |
| popPK | Baillargeon_2008 | irrelevant | 0 | 0 | The paper studies D-chiro-inositol metabolism in PCOS women; dichloroisoproterenol is not mentioned or studied anywhere in this work. |
| popPK | Ballard_2010 | irrelevant | 0 | 0 | This is a gene expression study of cultured human alveolar type II cells; DCI here refers to the culture supplement dexamethasone/cAMP/isobutylmethylxanthine, not dichloroisoproterenol pharmacokinetics. |
| popPK | Bandyopadhyay_2025 | irrelevant | 0 | 0 | This is a review on subarachnoid haemorrhage and red blood cells in CSF; dichloroisoproterenol is not mentioned and no pharmacokinetic parameters are reported. |
| popPK | Bateman_2016 | irrelevant | 0 | 0 | This is a conference abstract book from an intensive care/emergency medicine symposium with no mention of dichloroisoproterenol or any pharmacokinetic parameters. |
| popPK | Bellapart_2026 | irrelevant | 0 | 0 | The study is about nimodipine pharmacokinetics in SAH patients; dichloroisoproterenol is not mentioned anywhere in the paper. |
| popPK | Berry_1961 | irrelevant | 0 | 0 | Dichloroisoproterenol is used only as a pharmacological tool alongside endotoxin in a nitrogen metabolism study; no PK parameters (CL, V, Q, ka, half-life) are reported for it. |
| popPK | Boddy_1995 | irrelevant | 0 | 0 | This paper studies ifosfamide pharmacokinetics in breast cancer patients; dichloroisoproterenol is not mentioned or studied anywhere in the evidence. |
| popPK | Boddy_1996 | irrelevant | 0 | 0 | The paper studies ifosfamide pharmacokinetics in children; dichloroisoproterenol is not mentioned or studied at all. |
| popPK | Bogte_2012 | irrelevant | 0 | 0 | This paper is about esophageal motility and bolus clearance in dysphagia patients; it has nothing to do with dichloroisoproterenol or pharmacokinetics. |
| PGx | Bohnenstengel_1996 | not_relevant | 0 | 0 | Paper studies cyclophosphamide metabolism, not dichloroisoproterenol; no pharmacogenomic effect on any PK/PD parameter of dichloroisoproterenol is reported. |
| popPK | Boris_2024 | irrelevant | 0 | 0 | This paper is about esophageal manometry after Nissen fundoplication and has nothing to do with dichloroisoproterenol or pharmacokinetics. |
| popPK | Broers_2017 | irrelevant | 0 | 0 | This paper studies corticotropin-releasing hormone (CRH) effects on esophageal sensitivity and motility; dichloroisoproterenol is not mentioned at all. |
| popPK | Burzyńska_2026 | irrelevant | 0 | 0 | This paper studies Cerebrolysin and S100B biomarker dynamics after aneurysmal subarachnoid hemorrhage; dichloroisoproterenol is not mentioned or studied anywhere in the paper. |
| popPK | Cao_2004 | irrelevant | 0 | 0 | This paper studies IL-4 effects on surfactant protein-D production in rat alveolar epithelial cells; DCI (dichloroisoproterenol) is used only as a cAMP-elevating tool compound in cell culture, with no pharmacokinetic parameters reported. |
| popPK | Chitose_2024 | irrelevant | 0 | 0 | This paper is about pharyngeal dysphagia and swallowing pressure, with no mention of dichloroisoproterenol or any pharmacokinetic parameters. |
| popPK | Cifuentes_2018 | irrelevant | 0 | 0 | This paper studies opiate effects on esophageal function in noncardiac chest pain patients; dichloroisoproterenol is not mentioned or studied at all. |
| PGx | Coutinho_2013 | not_relevant | 0 | 0 | Paper concerns SORT1/LDL-C in cardiovascular disease risk and does not mention dichloroisoproterenol or any pharmacokinetic/pharmacodynamic parameter of that drug. |
| popPK | Denis_2020 | irrelevant | 0 | 0 | This paper is a hypothesis/theoretical commentary on SARS-CoV-2 and decompression illness; it has nothing to do with dichloroisoproterenol pharmacokinetics. |
| PGx | Donnelly_2015 | not_relevant | 0 | 0 | The paper studies EET pathway gene polymorphisms in subarachnoid hemorrhage patients and has no connection to dichloroisoproterenol (a non-selective beta-adrenergic agonist); no PK or PD parameter of that drug is measured or discussed. |
| popPK | Eicker_2012 | irrelevant | 0 | 0 | This study is about intraventricular thrombolysis with rt-PA for subarachnoid hemorrhage; dichloroisoproterenol is not mentioned or studied at all. |
| popPK | Fistouris_2026 | irrelevant | 0 | 0 | This paper is about subarachnoid hemorrhage, brain edema, and cisternal lavage; dichloroisoproterenol is not mentioned or studied in any capacity. |
| popPK | Foucher_2025 | irrelevant | 0 | 0 | This is a population-PK study of nimodipine in SAH patients; dichloroisoproterenol is not studied or mentioned anywhere in the paper. |
| popPK | Funaki_2020 | irrelevant | 0 | 0 | This paper studies acotiamide for functional dyspepsia; dichloroisoproterenol is not mentioned or studied at all. |
| popPK | Fungbrant_2026 | irrelevant | 0 | 0 | The study concerns EDV2209, a MEK 1/2 inhibitor, not dichloroisoproterenol; no PK parameters for dichloroisoproterenol are reported. |
| popPK | Garzon_2019 | irrelevant | 0 | 0 | The study concerns myo-inositol absorption and D-chiro-inositol as an inhibitor; dichloroisoproterenol is not mentioned or studied at all. |
| popPK | Genazzani_2022 | irrelevant | 0 | 0 | This paper studies d-chiro inositol and alpha lipoic acid in PCOS patients, not dichloroisoproterenol; no PK parameters for dichloroisoproterenol are reported. |
| PGx | Geriesh_2026 | not_relevant | 0 | 0 | Paper is a review of oral contraceptive pharmacokinetic interactions and does not mention dichloroisoproterenol or any gene variant/genotype effect on its PK/PD parameters. |
| popPK | Griffiths_2020 | irrelevant | 0 | 0 | This is a review about haptoglobin and hemopexin in subarachnoid hemorrhage; dichloroisoproterenol is not mentioned or studied at all. |
| popPK | Guo_2026 | irrelevant | 0 | 0 | This is a review on brain lymphatic dysfunction in subarachnoid hemorrhage with no mention of dichloroisoproterenol or any pharmacokinetic parameters. |
| popPK | Gyawali_2021 | irrelevant | 0 | 0 | This paper is about esophageal motility diagnostic criteria (Chicago Classification) and has nothing to do with dichloroisoproterenol or pharmacokinetics. |
| popPK | Hakozaki_2026 | irrelevant | 0 | 0 | The study concerns clazosentan, not dichloroisoproterenol; no PK parameters for dichloroisoproterenol are reported. |
| popPK | Hao_2025 | irrelevant | 0 | 0 | This paper is a systematic review/meta-analysis of inflammatory biomarkers (SII, SIRI) in aneurysmal subarachnoid hemorrhage; it has no connection to dichloroisoproterenol or pharmacokinetics. |
| popPK | Hegedus_2026 | irrelevant | 0 | 0 | This paper studies inflammasome biomarkers (IL-18, caspase-1 p20, GSDMN) in aneurysmal subarachnoid hemorrhage; dichloroisoproterenol is not mentioned or studied at all. |
| popPK | Helbok_2012 | irrelevant | 0 | 0 | This paper studies erythropoietin (EPO) effects on brain tissue oxygenation in subarachnoid hemorrhage patients; dichloroisoproterenol is not mentioned or studied at all. |
| PGx | Hendrix_2018 | not_relevant | 0 | 0 | Paper studies CBS polymorphisms and aneurysmal subarachnoid hemorrhage outcomes; dichloroisoproterenol is not mentioned or studied in any PK/PD context. |
| popPK | Hindel_2024 | irrelevant | 0 | 0 | This paper is about a generalized kinetic model for microvascular transport dynamics and does not mention dichloroisoproterenol at all. |
| PGx | Hoffmann_2025 | not_relevant | 0 | 0 | Paper is about perimesencephalic subarachnoid hemorrhage prognosis and aneurysmal pathology; it has no connection to dichloroisoproterenol or any pharmacogenomic effect on PK/PD parameters. |
| popPK | Hou_2026 | irrelevant | 0 | 0 | This paper is a psychosocial randomized controlled trial about couple-based coping interventions in HPV patients; it has nothing to do with dichloroisoproterenol or pharmacokinetics. |
| popPK | Hsu_2024 | irrelevant | 0 | 0 | This paper is about peritoneal dialysis technique survival and has nothing to do with dichloroisoproterenol or any pharmacokinetic study of it. |
| popPK | Huang_2017 | irrelevant | 0 | 0 | This paper is about jackhammer esophagus and achalasia progression; dichloroisoproterenol is not mentioned or studied in any pharmacokinetic context. |
| popPK | Jain_2017 | irrelevant | 0 | 0 | This paper is about esophageal bolus clearance in esophagogastric junction outflow obstruction using manometry; it has nothing to do with dichloroisoproterenol pharmacokinetics. |
| popPK | Jain_2018 | irrelevant | 0 | 0 | This paper is about esophageal motility and bolus clearance, not pharmacokinetics of dichloroisoproterenol; no PK parameters are reported. |
| popPK | Jasper_1988 | irrelevant | 0 | 0 | This is an in-vitro molecular pharmacology study of beta-adrenergic receptor mechanisms in S49 lymphoma cells; no pharmacokinetic disposition parameters (CL, V, Q, ka, half-life) are reported for dichloroisoproterenol. |
| popPK | Kang_2026 | irrelevant | 0 | 0 | This paper is about nurse staffing disparities in nursing homes during the pandemic and has nothing to do with dichloroisoproterenol or pharmacokinetics. |
| popPK | Klapa_2017 | irrelevant | 0 | 0 | This is a case report on decompression illness and hypovolemic shock in diving; dichloroisoproterenol is not mentioned or studied at all. |
| popPK | Klug_2025 | irrelevant | 0 | 0 | This paper is about CSF diversion after aneurysmal subarachnoid hemorrhage and has no connection to dichloroisoproterenol or any pharmacokinetic parameters. |
| popPK | Ko_2016 | irrelevant | 0 | 0 | This paper is about hemorrhage clot clearance after subarachnoid hemorrhage and has nothing to do with dichloroisoproterenol or any pharmacokinetic parameters. |
| popPK | Lai_2019 | irrelevant | 0 | 0 | This paper is about noninfectious fever and vasospasm in aneurysmal subarachnoid hemorrhage; dichloroisoproterenol is not mentioned or studied at all. |
| popPK | Lind_2025 | irrelevant | 0 | 0 | This is a systematic review/meta-analysis on cisternal and intraventricular irrigation for SAH/IVH; dichloroisoproterenol is not studied and no PK parameters are reported. |
| popPK | Lissak_2021 | irrelevant | 0 | 0 | This paper is about continuous EEG biomarkers and functional outcomes after subarachnoid hemorrhage; it has no connection to dichloroisoproterenol or any pharmacokinetic parameters. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The paper studies intraventricular tPA for subarachnoid hemorrhage; dichloroisoproterenol is not mentioned or studied at all. |
| popPK | Malli_2026 | irrelevant | 0 | 0 | This paper is a systematic review/meta-analysis on lamina terminalis fenestration for cerebral vasospasm after subarachnoid haemorrhage; it has nothing to do with dichloroisoproterenol or any pharmacokinetic parameters. |
| popPK | Martinucci_2016 | irrelevant | 0 | 0 | This paper is about esophageal manometry and acid reflux in NERD patients; dichloroisoproterenol is not mentioned or studied at all. |
| popPK | Mehaffey_2020 | irrelevant | 0 | 0 | This paper is about socioeconomic status and surgical outcomes; dichloroisoproterenol is not mentioned or studied in any way. |
| popPK | Min_2015 | irrelevant | 0 | 0 | This paper is about esophageal motility and high-resolution manometry; it has nothing to do with dichloroisoproterenol pharmacokinetics. |
| popPK | Motwani_2022 | irrelevant | 0 | 0 | This is a review on delayed cerebral ischemia after subarachnoid hemorrhage with no mention of dichloroisoproterenol or any pharmacokinetic parameters. |
| popPK | Narvaez-Caicedo_2026 | irrelevant | 0 | 0 | This is a review of subarachnoid hemorrhage management with no mention of dichloroisoproterenol or any pharmacokinetic parameters. |
| popPK | Nishikawa_2020 | irrelevant | 0 | 0 | DCI here stands for "decarboxylase inhibitor" (carbidopa/benserazide), not dichloroisoproterenol; the study reports levodopa PK in Parkinson's patients. |
| popPK | Nomoto_2005 | irrelevant | 0 | 0 | DCI is mentioned only as one of many drugs used in Parkinson's disease treatment; no quantitative PK parameters for dichloroisoproterenol are reported. |
| PGx | Nomoto_2005 | not_relevant | 0 | 0 | DCI is only mentioned once as a treatment category in Parkinson's disease; no pharmacogenomic effect on any PK/PD parameter of dichloroisoproterenol is reported. |
| popPK | Ofir_2016 | irrelevant | 0 | 0 | This paper is about decompression sickness in rats during yo-yo diving; it has nothing to do with dichloroisoproterenol or any pharmacokinetic parameters. |
| popPK | Overstijns_2026 | irrelevant | 0 | 0 | This paper is about ventriculolumbar irrigation for aneurysmal subarachnoid hemorrhage and has nothing to do with dichloroisoproterenol or any pharmacokinetic study. |
| popPK | Palermo_2025 | irrelevant | 0 | 0 | This is a systematic review on CSF drainage in subarachnoid hemorrhage with no mention of dichloroisoproterenol or any pharmacokinetic parameters. |
| popPK | Peng_2026 | irrelevant | 0 | 0 | This is a review about the glymphatic system in subarachnoid hemorrhage with no mention of dichloroisoproterenol or any pharmacokinetic parameters. |
| popPK | Pitt_2013 | irrelevant | 0 | 0 | The paper studies chiro-inositols and Alzheimer's Aβ oligomers; dichloroisoproterenol is not mentioned or studied anywhere in the evidence. |
| popPK | Pourahmad_2026 | irrelevant | 0 | 0 | This paper is about CSF irrigation for aneurysmal subarachnoid hemorrhage; "DCI" refers to delayed cerebral infarction, not dichloroisoproterenol. No pharmacokinetic data of any kind are present. |
| popPK | Qian_2025 | irrelevant | 0 | 0 | This is a review on thrombin's role in subarachnoid hemorrhage with no mention of dichloroisoproterenol or any pharmacokinetic parameters. |
| popPK | Qureshi_2021 | irrelevant | 0 | 0 | This paper is about rheumatologic disorders and esophageal manometry; dichloroisoproterenol is not mentioned or studied in any pharmacokinetic context. |
| popPK | Rabey_1989 | irrelevant | 0 | 0 | Dichloroisoproterenol (DCI) is used only as a co-administered peripheral decarboxylase inhibitor; the PK study measures bromocriptine levels, not DCI disposition parameters. |
| popPK | Rabey_1990 | irrelevant | 0 | 0 | Dichloroisoproterenol (DCI) is merely a co-administered drug alongside levodopa; the study measures bromocriptine pharmacokinetics, not DCI's disposition parameters. |
| popPK | Rabey_1991 | irrelevant | 0 | 0 | The study concerns levodopa pharmacokinetics with bromocriptine co-administration; DCI here refers to carbidopa (decarboxylase inhibitor), not dichloroisoproterenol, and no PK disposition parameters for dichloroisoproterenol are reported. |
| PGx | Rasmussen_2011 | not_relevant | 0 | 0 | Paper is about hepatitis C virus replication and mitochondrial fatty acid oxidation; dichloroisoproterenol is not mentioned or studied, and no pharmacogenomic effect on any PK/PD parameter is reported. |
| popPK | Reinacher_2017 | irrelevant | 0 | 0 | This paper is about stereotactic catheter ventriculocisternostomy for subarachnoid hemorrhage and does not mention dichloroisoproterenol or any pharmacokinetic parameters. |
| popPK | Ritzenthaler_2021 | irrelevant | 0 | 0 | This paper is about subarachnoid hemorrhage and delayed cerebral ischemia; dichloroisoproterenol is not mentioned or studied in any context. |
| popPK | Roelz_2017 | irrelevant | 0 | 0 | This paper is about stereotactic catheter ventriculocisternostomy for subarachnoid hemorrhage and has nothing to do with dichloroisoproterenol or any pharmacokinetic parameters. |
| popPK | Roelz_2018 | irrelevant | 0 | 0 | This paper is about stereotactic catheter ventriculocisternostomy for subarachnoid hemorrhage clearance and has nothing to do with dichloroisoproterenol pharmacokinetics. |
| popPK | Roelz_2022 | irrelevant | 0 | 0 | The paper studies cisternal fibrinolysis/spasmolysis for subarachnoid hemorrhage using urokinase and nimodipine; dichloroisoproterenol is not mentioned or studied at all. |
| popPK | Roelz_2025 | irrelevant | 0 | 0 | This paper is about active blood clearance after subarachnoid hemorrhage using urokinase and nimodipine; dichloroisoproterenol is not mentioned or studied at all. |
| popPK | Rogers_2021 | irrelevant | 0 | 0 | This paper is about esophageal motility and pH-impedance monitoring in reflux disease; dichloroisoproterenol is not mentioned or studied at all. |
| popPK | Rogers_2022 | irrelevant | 0 | 0 | This paper is about esophageal manometry and bolus clearance, not pharmacokinetics of dichloroisoproterenol; no PK parameters or drug disposition data are present. |
| popPK | Roth_1989 | irrelevant | 0 | 0 | The drug studied is MESNA (sodium 2-mercaptoethanesulfonate), not dichloroisoproterenol; "DCI" in the title refers to a brand prefix, not the drug dichloroisoproterenol. |
| popPK | Sadan_2023 | irrelevant | 0 | 0 | The study is about nicardipine, not dichloroisoproterenol; dichloroisoproterenol is not mentioned anywhere in the paper. |
| popPK | Sadan_2024 | irrelevant | 0 | 0 | The paper studies nicardipine pharmacokinetics, not dichloroisoproterenol; dichloroisoproterenol is not mentioned at all. |
| popPK | Sakurada_2026 | irrelevant | 0 | 0 | This paper is about hematoma clearance after subarachnoid hemorrhage and has nothing to do with dichloroisoproterenol or any pharmacokinetic study. |
| popPK | Sanagapalli_2018 | irrelevant | 0 | 0 | This paper is about esophageal motility in Barrett's esophagus using high-resolution manometry; dichloroisoproterenol is not studied and no pharmacokinetic parameters are reported. |
| popPK | Sarici_2023 | irrelevant | 0 | 0 | This paper compares surgical procedures (POEM vs Heller myotomy) for esophagogastric junction outflow obstruction and has nothing to do with dichloroisoproterenol or pharmacokinetics. |
| popPK | Scheiwe_2023 | irrelevant | 0 | 0 | This paper is about cisterno-ventricular lavage after aneurysm clipping for subarachnoid hemorrhage; dichloroisoproterenol is not mentioned or studied at all. |
| popPK | Schenck_2025 | irrelevant | 0 | 0 | This paper is about glycocalyx assessment in subarachnoid hemorrhage patients and has nothing to do with dichloroisoproterenol or any pharmacokinetic study. |
| popPK | Schultz_1994 | irrelevant | 0 | 0 | The paper is about membrane-permeant cAMP derivatives and Cl- secretion in T84 cells; dichloroisoproterenol is not the subject drug and no pharmacokinetic parameters are reported. |
| popPK | Sweeney_2025 | irrelevant | 0 | 0 | This is a scoping review of intrathecal nicardipine for cerebral vasospasm; dichloroisoproterenol is not the subject drug and no quantitative PK parameters are reported. |
| popPK | Takemoto_2025 | irrelevant | 0 | 0 | This paper is about Hounsfield unit values in aneurysmal subarachnoid hemorrhage and has nothing to do with dichloroisoproterenol or pharmacokinetics. |
| popPK | Tanner_2021 | irrelevant | 0 | 0 | This paper is about esophageal motility using manometry and has nothing to do with dichloroisoproterenol pharmacokinetics. |
| popPK | Thomas_2019 | irrelevant | 0 | 0 | This paper is about macrophage CD163 expression in cerebrospinal fluid after subarachnoid hemorrhage; dichloroisoproterenol is not mentioned or studied at all. |
| popPK | Togni_2026 | irrelevant | 0 | 0 | This paper studies CSF inflammatory parameters after aneurysmal subarachnoid hemorrhage and has nothing to do with dichloroisoproterenol pharmacokinetics. |
| popPK | Triadafilopoulos_2018 | irrelevant | 0 | 0 | This paper is about oesophagogastric junction outflow obstruction and high-resolution manometry; dichloroisoproterenol is not mentioned at all and no pharmacokinetic data are present. |
| popPK | Tsuboi_2021 | irrelevant | 0 | 0 | This paper is about laparoscopic fundoplication for erosive reflux esophagitis and has nothing to do with dichloroisoproterenol pharmacokinetics. |
| popPK | Ujas_2024 | irrelevant | 0 | 0 | This paper studies immune responses after aneurysmal subarachnoid hemorrhage and has nothing to do with dichloroisoproterenol or pharmacokinetics. |
| popPK | Ujas_2025 | irrelevant | 0 | 0 | This paper studies immune cell dynamics and cytokine profiles after aneurysmal subarachnoid hemorrhage; dichloroisoproterenol is not mentioned or studied at all. |
| popPK | Veldeman_2016 | irrelevant | 0 | 0 | This is a systematic review on delayed cerebral ischaemia after subarachnoid haemorrhage; dichloroisoproterenol is not the subject drug and no PK parameters are reported. |
| popPK | Veldeman_2025 | irrelevant | 0 | 0 | This paper studies delayed cerebral ischemia after subarachnoid hemorrhage using neuromonitoring; dichloroisoproterenol is not mentioned or studied anywhere in the text, tables, or methods. |
| popPK | Veldeman_2025_2 | irrelevant | 0 | 0 | This paper is about sex differences in aneurysmal subarachnoid hemorrhage outcomes and has nothing to do with dichloroisoproterenol or any pharmacokinetic study. |
| popPK | Villeneuve_2009 | irrelevant | 0 | 0 | The paper studies D-chiro-inositol (a sugar/inositol), not dichloroisoproterenol (a beta-adrenergic agonist); no PK parameters for dichloroisoproterenol are reported. |
| popPK | Wang_2001 | irrelevant | 0 | 0 | This paper is about dietary intake in peritoneal dialysis patients and has nothing to do with dichloroisoproterenol pharmacokinetics. |
| popPK | Wang_2015 | irrelevant | 0 | 0 | This paper is about esophageal motility in patients with pharyngeal paresthesia and has nothing to do with dichloroisoproterenol or pharmacokinetics. |
| popPK | Weiland_2021 | irrelevant | 0 | 0 | This is a review on neuroprotective strategies in aneurysmal subarachnoid hemorrhage with no mention of dichloroisoproterenol or any pharmacokinetic parameters. |
| PGx | Weston_2022 | not_relevant | 0 | 0 | The paper studies genetic associations with plasma myo-inositol levels and does not mention dichloroisoproterenol (DICL) or any pharmacokinetic/pharmacodynamic parameter of that drug. |
| popPK | Xianrong_2026 | irrelevant | 0 | 0 | This is a review about the glymphatic system and diabetes-related cognitive dysfunction; dichloroisoproterenol is not mentioned and no pharmacokinetic parameters are reported. |
| popPK | Xie_2026 | irrelevant | 0 | 0 | This is a psychosocial intervention trial for spinal metastasis patients and their spouses; dichloroisoproterenol is not mentioned or studied anywhere in the paper. |
| popPK | Zeineddine_2022 | irrelevant | 0 | 0 | This paper is about hemoglobin and delayed cerebral ischemia after subarachnoid hemorrhage; dichloroisoproterenol is not mentioned or studied at all. |
| popPK | Zeineddine_2023 | irrelevant | 0 | 0 | This paper is about subarachnoid blood clearance after aneurysmal subarachnoid hemorrhage and has nothing to do with dichloroisoproterenol or any pharmacokinetic parameters. |
| popPK | Zou_2026 | irrelevant | 0 | 0 | This is a conceptual/theoretical framework paper about aging with no pharmacokinetic data or mention of dichloroisoproterenol. |
| popPK | de_1981 | irrelevant | 0 | 0 | The paper studies clomipramine pharmacokinetics in depressive patients; dichloroisoproterenol is not mentioned or studied at all. |
| popPK | Østergaard_2013 | irrelevant | 0 | 0 | This paper is about subarachnoid hemorrhage and cerebral microcirculation; dichloroisoproterenol is not mentioned at all. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdichloroisoproterenol%5D&amp;body=Drug%3A%20dichloroisoproterenol%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dichloroisoproterenol%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
