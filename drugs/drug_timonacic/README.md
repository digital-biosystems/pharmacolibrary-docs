<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Timonacic&quot;}]"></div>

# Timonacic

- **generic name:** Timonacic
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12856](https://go.drugbank.com/drugs/DB12856) · **PubChem:** [CID 9934](https://pubchem.ncbi.nlm.nih.gov/compound/9934)
- **molar mass:** 133.17 g/mol (C4H7NO2S) — DrugBank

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
| 2026-12-15 16:03 | 20:06 | 0/0/0 | 0/0/0 | 0/0/0 | 819,478/25,402 | einfracz / qwen3.8-27b | 21 | 14/7 | 21/0 | 0 |

## Coverage

- **PubMed hits:** 223 matched, 187 returned
- **screened:** 21  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bauerschlag_2017.pdf` | Bauerschlag D et al., Detection and Specific Elimination of E…, Pharmaceutical research (2017) | pd | 4 | [10.1007/s11095-017-2096-4](https://doi.org/10.1007/s11095-017-2096-4) | [28074431](https://www.ncbi.nlm.nih.gov/pubmed/28074431) | metadata signals extractable PD data (IC50) |
| `Wang_2024.pdf` | Wang C et al., Small-Molecule Allosteric Inhibitors of…, ChemMedChem (2024) | pd | 4 | [10.1002/cmdc.202300688](https://doi.org/10.1002/cmdc.202300688) | [38602859](https://www.ncbi.nlm.nih.gov/pubmed/38602859) | metadata signals extractable PD data (IC50) |
| `Mulder_2007.pdf` | Mulder H et al., Prevalence of patients using drugs meta…, The Annals of pharmacothera… (2007) | pgx | 5 | [10.1345/aph.1H482](https://doi.org/10.1345/aph.1H482) | [17341534](https://www.ncbi.nlm.nih.gov/pubmed/17341534) | metadata signals extractable PGX data (CYP2D6) |

<sub>queue written 2026-12-15 16:02 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Abbasifarid_2019 | not_relevant | 0 | 0 | The paper is a systematic review on ABC transporters in anaplastic thyroid cancer and does not mention timonacic or any specific pharmacogenomic effect on its PK/PD parameters. |
| popPK | Aino_2026 | irrelevant | 0 | 0 | The paper is a database analysis of off-label drug use prevalence and does not report any pharmacokinetic parameters for timonacic. |
| PGx | Akhmedkhanov_2000 | not_relevant | 0 | 0 | The paper investigates the association between a luteinizing hormone gene variant and breast cancer risk, not the pharmacokinetics or pharmacodynamics of timonacic. |
| PGx | Ali-Osman_1997 | not_relevant | 0 | 0 | The paper reports on GST Pi gene variants and their catalytic activity, but does not mention timonacic or any specific drug's PK/PD parameters. |
| PGx | Allegri_2021 | not_relevant | 0 | 0 | The paper studies Dihydrotanshinone I and Paclitaxel in thyroid cancer, not timonacic, and does not report pharmacogenomic effects on PK/PD parameters. |
| PGx | Alshabeeb_2022 | not_relevant | 0 | 0 | The paper does not mention timonacic or report any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Arakawa_2011 | irrelevant | 0 | 0 | The paper describes a mechanical chest drainage system in pigs and contains no pharmacokinetic data for timonacic. |
| popPK | Arlot-Bonnemains_2008 | irrelevant | 0 | 0 | The paper studies the in vitro effects of VX-680 on thyroid cancer cell lines and does not involve the drug timonacic or report any pharmacokinetic parameters. |
| popPK | Asif_2026 | irrelevant | 0 | 0 | The paper is an in-silico study of phytoconstituents from Nardostachys jatamansi as HIV agents and does not involve the drug timonacic. |
| popPK | Aydin_2023 | irrelevant | 0 | 0 | The paper is a comparative analysis of drug chirality and withdrawal rates, not a pharmacokinetic study of timonacic. |
| popPK | Babayeva_2011 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of apricitabine, not timonacic. |
| popPK | Bai_2021 | irrelevant | 0 | 0 | The paper describes the generation and efficacy of bispecific antibodies (BiFabs) for cancer immunotherapy and does not involve the drug timonacic or its pharmacokinetics. |
| popPK | Baldini_2013 | irrelevant | 0 | 0 | The paper studies the Aurora kinase inhibitor ZM447439 in thyroid cancer cell lines, not the drug timonacic. |
| popPK | Baldini_2014 | irrelevant | 0 | 0 | The paper is an in-vitro study on Aurora kinase inhibitors in thyroid carcinoma cell lines and does not involve timonacic or any pharmacokinetic parameters. |
| popPK | Baldini_2024 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on the anticancer effects of aspirin (acetylsalicylic acid) on thyroid cancer cell lines and does not report pharmacokinetic parameters for timonacic. |
| PGx | Bali_2016 | not_relevant | 0 | 0 | The paper discusses cystic fibrosis correctors (VX-809, VX-770, Corr-4a) and does not mention the drug timonacic. |
| popPK | Banić_1997 | irrelevant | 0 | 0 | The paper is a historical overview of a clinical pharmacology institute and contains no pharmacokinetic data or parameters for timonacic. |
| popPK | Bankson_2026 | irrelevant | 0 | 0 | The paper describes a pharmacokinetic model for hyperpolarized pyruvate metabolism in cancer, not the drug timonacic. |
| popPK | Bauerschlag_2017 | irrelevant | 0 | 0 | The paper describes a photoimmunotheranostic approach for ovarian cancer and does not involve the drug timonacic or its pharmacokinetics. |
| popPK | Bentestuen_2025 | irrelevant | 0 | 0 | The paper is a systematic review of pharmacogenomic markers for QT prolongation and does not report pharmacokinetic parameters for timonacic. |
| PGx | Bentestuen_2025 | not_relevant | 0 | 0 | The paper is a systematic review of QT prolongation and does not mention timonacic or provide specific pharmacokinetic/pharmacodynamic data for this drug. |
| popPK | Bilbao-Meseguer_2015 | irrelevant | 0 | 0 | The paper is a review of drug interactions for sunitinib and does not mention timonacic or provide any pharmacokinetic parameters for it. |
| PGx | Bilbao-Meseguer_2015 | not_relevant | 0 | 0 | The paper discusses drug-drug interactions for sunitinib, not pharmacogenomic effects on timonacic. |
| PGx | Billard_2012 | not_relevant | 0 | 0 | The paper describes a PCR method for detecting fungicide resistance in plant pathogens, not a pharmacogenomic effect on a human drug. |
| popPK | Bravo-Sagua_2026 | irrelevant | 0 | 0 | The paper studies the effects of a plant extract on macrophages and does not involve the drug timonacic or any pharmacokinetic parameters. |
| PGx | Carina_2013 | not_relevant | 0 | 0 | The paper studies cisplatin and doxorubicin in thyroid cancer, not timonacic. |
| popPK | Catalano_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of paclitaxel in the presence of valproic acid, not timonacic. |
| popPK | Chai_2022 | irrelevant | 0 | 0 | The paper describes a peptide drug for thyroid cancer and does not mention timonacic or report any pharmacokinetic parameters. |
| PGx | Chang_2011 | not_relevant | 0 | 0 | The paper studies the effect of a HER2 polymorphism on lipid profiles in patients treated with tamoxifen, not timonacic. |
| PGx | Chen_2026 | not_relevant | 0 | 0 | The paper focuses on the molecular mechanisms of thyroid carcinoma progression and UBE2C expression, with no mention of timonacic or any pharmacokinetic/pharmacodynamic parameters. |
| popPK | Churyla_2022 | irrelevant | 0 | 0 | The paper is a clinical study on chest tube clearance devices after cardiac surgery and contains no pharmacokinetic data for timonacic. |
| popPK | Cox_2009 | irrelevant | 0 | 0 | The paper is a review of apricitabine, a different drug, and does not contain pharmacokinetic data for timonacic. |
| popPK | Cutignano_2017 | irrelevant | 0 | 0 | The paper describes the synthesis and cytotoxicity of mycalol analogues in cell lines and does not involve the drug timonacic or any pharmacokinetic parameters. |
| popPK | Darnalis_2023 | irrelevant | 0 | 0 | This is a bibliometric analysis of citation trends in PK/PD modeling and does not report any quantitative pharmacokinetic parameters for timonacic. |
| PGx | Di_2019 | not_relevant | 0 | 0 | The paper studies pazopanib and topotecan in anaplastic thyroid cancer cells, not timonacic, and does not report pharmacogenomic effects. |
| PGx | Di_2020 | not_relevant | 0 | 0 | The paper studies vinorelbine and lenvatinib, not timonacic, and does not report pharmacogenomic effects. |
| popPK | Dixit_2019 | irrelevant | 0 | 0 | The paper describes a general drug toxicity index model and does not report specific pharmacokinetic parameters for timonacic. |
| popPK | Dockerill_2026 | irrelevant | 0 | 0 | The paper describes the discovery of a thrombin inhibitor using dynamic combinatorial chemistry and does not involve the drug timonacic or any pharmacokinetic parameters. |
| popPK | Dong_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of atorvastatin calcium, not timonacic. |
| PGx | Doolittle_2022 | not_relevant | 0 | 0 | The paper discusses thyroid hormone receptor beta in cancer stem cells and does not mention timonacic or any pharmacogenomic effects on its PK/PD. |
| PGx | Duong_2025 | not_relevant | 0 | 0 | The paper describes a general pharmacogenomics database platform (PGxDB) and does not report specific pharmacokinetic or pharmacodynamic effects of gene variants on timonacic. |
| popPK | Durand_2022 | irrelevant | 0 | 0 | The paper is a clinical pharmacy study analyzing the acceptance of pharmacist interventions and contains no pharmacokinetic data for timonacic. |
| popPK | El-Say_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of atorvastatin, not timonacic. |
| popPK | Eldredge_2026 | irrelevant | 0 | 0 | The paper is a survey of clinical practices for cervical spine clearance in pediatric trauma and contains no pharmacokinetic data for timonacic. |
| popPK | Evbuomwan_2026 | irrelevant | 0 | 0 | The paper describes an engineered probiotic for phenylketonuria and does not involve the drug timonacic or its pharmacokinetics. |
| PGx | Fan_2020 | not_relevant | 0 | 0 | The paper discusses the genetic regulation of anthocyanin biosynthesis in radish plants, not the pharmacogenomics of the drug timonacic. |
| popPK | Fleckenstein_2026 | irrelevant | 0 | 0 | The paper focuses on biosensors for trimethoprim and tetracycline, not timonacic. |
| popPK | Fragakis_2018 | irrelevant | 0 | 0 | The paper is an epidemiological study on constipation and drug usage in the elderly, containing no pharmacokinetic data for timonacic. |
| popPK | Fu_2020 | irrelevant | 0 | 0 | The paper studies the lncRNA CCAT2 in thyroid carcinoma and does not involve the drug timonacic or any pharmacokinetic parameters. |
| popPK | Galerneau_2020 | irrelevant | 0 | 0 | The paper is a bench assessment of ICU ventilators and does not involve the drug timonacic or any pharmacokinetic parameters. |
| popPK | Gavriil_2019 | irrelevant | 0 | 0 | The paper studies the effects of a dietary supplement on platelet-activating factor (PAF) metabolism and does not involve the drug timonacic. |
| popPK | Geenen_2020 | irrelevant | 0 | 0 | The paper is a health economics study on budget impact prediction for oncology drugs and does not contain any pharmacokinetic data for timonacic. |
| popPK | Gerdisch_2025 | irrelevant | 0 | 0 | The paper is a clinical study on cardiac surgery outcomes and chest tube clearance, containing no pharmacokinetic data for timonacic. |
| popPK | Gilmore_2026 | irrelevant | 0 | 0 | The paper is a pharmacoepidemiological study on prescribing cascades involving prochlorperazine, antihypertensives, and NSAIDs, and contains no pharmacokinetic data for timonacic. |
| popPK | Gray_2020 | irrelevant | 0 | 0 | The paper focuses on CAR T-cell therapy and PD1 blockade in thyroid cancer, with no mention of timonacic or its pharmacokinetics. |
| popPK | Gretarsson_2020 | irrelevant | 0 | 0 | The paper describes the establishment and characterization of anaplastic thyroid cancer cell lines and their sensitivity to chemotherapy and radiation, with no mention of timonacic or pharmacokinetic parameters. |
| popPK | Grieshaber_2018 | irrelevant | 0 | 0 | The paper is a clinical trial regarding chest tube clearance after cardiac surgery and does not contain any pharmacokinetic data for timonacic. |
| PGx | Haghpanah_2016 | not_relevant | 0 | 0 | The paper studies the effect of miR-21 inhibition on anaplastic thyroid cancer cell lines and does not involve the drug timonacic or any pharmacogenomic analysis of its PK/PD parameters. |
| PGx | Haghpanah_2016_2 | not_relevant | 0 | 0 | The paper discusses cancer stem cell markers in anaplastic thyroid cancer and does not mention timonacic or any pharmacogenomic effects on PK/PD parameters. |
| popPK | Hakimi_2020 | irrelevant | 0 | 0 | The paper is a pharmacovigilance analysis of paradoxical adverse drug reactions and does not contain any pharmacokinetic data or parameters for timonacic. |
| popPK | Hani_2026 | irrelevant | 0 | 0 | The paper is an antibiotic stewardship study analyzing DDD and DOT in ICU patients and does not report pharmacokinetic parameters for timonacic. |
| PGx | Hansen_1997 | not_relevant | 0 | 0 | The paper studies Kir6.2 polymorphisms and their effect on insulin secretion and sensitivity, not the pharmacokinetics or pharmacodynamics of timonacic. |
| popPK | Hay_2020 | irrelevant | 0 | 0 | The paper is a review of regulatory deficiencies in EMA applications and does not report specific pharmacokinetic parameters for timonacic. |
| popPK | Hennings_2012 | irrelevant | 0 | 0 | The paper is a review of antidepressants and glucose metabolism, with no mention of timonacic or its pharmacokinetics. |
| popPK | Hou_2025 | irrelevant | 0 | 0 | The paper investigates multidrug resistance mechanisms in anaplastic thyroid carcinoma and does not mention or study the drug timonacic. |
| popPK | Huriez_2022 | irrelevant | 0 | 0 | The study focuses on probenecid as a pharmacokinetic enhancer for beta-lactam antibiotics and does not report pharmacokinetic parameters for timonacic. |
| popPK | Jayanetti_2023 | irrelevant | 0 | 0 | The paper discusses fluorotaxoid anticancer agents and does not mention timonacic or provide any pharmacokinetic parameters for it. |
| PGx | Jayanetti_2023 | not_relevant | 0 | 0 | The paper discusses the medicinal chemistry and pharmacological properties of new fluorotaxoids, not the pharmacogenomics of timonacic. |
| popPK | Jeong_2023 | irrelevant | 0 | 0 | The paper is a bibliometric and network analysis of drug-drug interactions in the literature and does not report any pharmacokinetic parameters for timonacic. |
| popPK | Jiang_2009 | irrelevant | 0 | 0 | The paper describes the biochemical characterization of acetylcholinesterase in mosquitoes and does not involve the drug timonacic or any pharmacokinetic parameters. |
| popPK | Jiang_2025 | irrelevant | 0 | 0 | The paper is a case report on thyroid cancer treatment and does not involve the drug timonacic or any pharmacokinetic parameters. |
| popPK | Jung_2021 | irrelevant | 0 | 0 | The paper studies the anticancer effects of Ursi Fel extract and ursodeoxycholic acid in thyroid cancer cells, not the pharmacokinetics of timonacic. |
| popPK | Jørgensen_2026 | irrelevant | 0 | 0 | The paper is a regulatory review of exclusion criteria in clinical trials and does not report any pharmacokinetic parameters for timonacic. |
| popPK | Kalisnik_2025 | irrelevant | 0 | 0 | The paper is a clinical study on chest drainage systems after cardiac surgery and contains no pharmacokinetic data for timonacic. |
| popPK | Karbach_1989 | irrelevant | 0 | 0 | The paper discusses alpha 1-antitrypsin clearance for measuring intestinal protein loss and does not involve the drug timonacic. |
| popPK | Kasekar_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of atorvastatin calcium, not timonacic. |
| PGx | Kauppila_2021 | not_relevant | 0 | 0 | The paper is a retrospective study of adverse drug reactions in an emergency department and does not report pharmacogenomic effects on the PK or PD of timonacic. |
| PGx | Ke_2018 | not_relevant | 0 | 0 | The paper focuses on the diagnostic value of a gene panel for thyroid cancer classification and metastasis prediction, not on the pharmacokinetics or pharmacodynamics of timonacic. |
| popPK | Keller_2019 | irrelevant | 0 | 0 | The paper is a systematic review of renal function assessment methods in drug labels and does not report pharmacokinetic parameters for timonacic. |
| popPK | Khan_2012 | irrelevant | 0 | 0 | The study investigates atorvastatin calcium, not timonacic. |
| popPK | Khan_2026 | irrelevant | 0 | 0 | The paper is a pharmacovigilance study analyzing adverse drug withdrawal events in databases and does not contain any pharmacokinetic data for timonacic. |
| popPK | Kocdor_2019 | irrelevant | 0 | 0 | The paper studies the anti-cancer effects of curcumin and deguelin in thyroid cancer cells and does not involve timonacic or any pharmacokinetic analysis. |
| popPK | Kouanfack_2019 | irrelevant | 0 | 0 | The paper is an epidemiological study of opportunistic infections in HIV patients and contains no pharmacokinetic data for timonacic. |
| popPK | Kowalska_2021 | irrelevant | 0 | 0 | The paper is a review of the molecular mechanisms of paroxetine, not a pharmacokinetic study of timonacic. |
| PGx | Krüger_2019 | not_relevant | 0 | 0 | The paper investigates the effect of cigarette smoke on VEGF gene expression in cell lines, not the pharmacokinetics or pharmacodynamics of the drug timonacic. |
| PGx | Lee_2017 | not_relevant | 0 | 0 | The paper studies the role of KLF4 in drug resistance to paclitaxel and doxorubicin in thyroid cancer, not the pharmacokinetics or pharmacodynamics of timonacic. |
| PGx | Lee_2019 | not_relevant | 0 | 0 | The paper describes a computational method for drug repositioning in Alzheimer's disease and does not report pharmacogenomic effects on the PK or PD of timonacic. |
| popPK | Lee_2026 | irrelevant | 0 | 0 | The paper is a survey on natural health product usage and coding feasibility, containing no pharmacokinetic data for timonacic. |
| PGx | Li_2018 | not_relevant | 0 | 0 | The paper studies the effects of octreotide and cisplatin on thyroid cancer cells and does not mention timonacic or any pharmacogenomic effects. |
| PGx | Li_2020 | not_relevant | 0 | 0 | The paper investigates genetic susceptibility to pancreatic cancer, not the pharmacokinetics or pharmacodynamics of timonacic. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper describes a synthetic biology workflow for assembling non-ribosomal peptide gene clusters and does not involve the drug timonacic or any pharmacokinetic analysis. |
| popPK | Liatsou_2024 | irrelevant | 0 | 0 | The paper focuses on the development and evaluation of an antibody-drug conjugate (5D3-MLN8237) for prostate cancer and does not involve the drug timonacic. |
| popPK | Lin_2008 | irrelevant | 0 | 0 | The paper studies the synergy of an oncolytic virus and paclitaxel in anaplastic thyroid cancer and does not involve timonacic or its pharmacokinetics. |
| popPK | Lin_2019 | irrelevant | 0 | 0 | The paper investigates the anticancer effects of HDAC inhibitors (panobinostat, etc.) on thyroid cancer cells and does not mention timonacic or report any pharmacokinetic parameters for it. |
| popPK | Lin_2020 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of GSK-J4 and doxorubicin in thyroid cancer, not the pharmacokinetics of timonacic. |
| popPK | Lin_2025 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics and efficacy of BAY 1895344 in anaplastic thyroid cancer, not the pharmacokinetics of timonacic. |
| popPK | Linares-Ramírez_2024 | irrelevant | 0 | 0 | The paper is a systematic review on premedication for endoscopy and does not contain pharmacokinetic data for timonacic. |
| popPK | Long_2026 | irrelevant | 0 | 0 | The paper focuses on machine learning for QT prolongation prediction and does not contain pharmacokinetic data for timonacic. |
| popPK | Lopes-Ventura_2019 | irrelevant | 0 | 0 | The paper studies the efficacy of tipifarnib and palbociclib in thyroid cancer cell lines and does not involve the drug timonacic or any pharmacokinetic parameters. |
| popPK | Lopez-Albaitero_2017 | irrelevant | 0 | 0 | The paper describes a HER2/CD3 bispecific antibody for cancer immunotherapy and does not mention timonacic or report its pharmacokinetic parameters. |
| popPK | Louis_2012 | irrelevant | 0 | 0 | The paper is a QSPkR modeling study of 126 anti-infective drugs and does not report specific pharmacokinetic parameters for timonacic. |
| popPK | Luo_2024 | irrelevant | 0 | 0 | The paper describes a machine learning method for CNS drug discovery and does not report pharmacokinetic parameters for timonacic. |
| popPK | Ly_2021 | irrelevant | 0 | 0 | The paper is a clinical study on HIV treatment outcomes and does not report pharmacokinetic parameters for timonacic. |
| popPK | Lötsch_2026 | irrelevant | 0 | 0 | The paper is a computational drug repurposing analysis and does not report pharmacokinetic parameters for timonacic. |
| popPK | Maciejczyk_2026 | irrelevant | 0 | 0 | The paper analyzes dosing recommendations for ACE inhibitors and ARBs in chronic kidney disease and does not involve the drug timonacic or its pharmacokinetics. |
| popPK | Maltais_2016 | irrelevant | 0 | 0 | The paper is a clinical study on chest tube management after LVAD implantation and contains no pharmacokinetic data for timonacic. |
| PGx | Matsukawa_2026 | not_relevant | 0 | 0 | The paper analyzes clonal hematopoiesis variants in solid tumors and their association with immune checkpoint inhibitor response, with no mention of timonacic or its pharmacokinetics/pharmacodynamics. |
| popPK | Melo_2018 | irrelevant | 0 | 0 | The study focuses on the formulation and in vitro release of articaine, not the pharmacokinetics of timonacic. |
| popPK | Menestrina_2025 | irrelevant | 0 | 0 | The paper is a machine learning study on general ADME property prediction for drug classes and does not report specific pharmacokinetic parameters for timonacic. |
| PGx | Meng_2024 | not_relevant | 0 | 0 | The paper describes a database for drug action phenotype prediction and does not report specific pharmacogenomic effects on PK/PD parameters for timonacic. |
| PGx | Mulder_2007 | not_relevant | 0 | 0 | The paper investigates the prevalence of CYP2D6 substrate use in different populations and does not report any pharmacokinetic or pharmacodynamic effects of gene variants on timonacic. |
| popPK | Murata_2026 | irrelevant | 0 | 0 | The paper is an aviation safety analysis of a collision and contains no pharmacokinetic data for timonacic. |
| PGx | Musa_2019 | not_relevant | 0 | 0 | The paper discusses general drug association networks using LINCS data and does not mention timonacic or specific pharmacogenomic effects on PK/PD parameters. |
| PGx | Müssig_2006 | not_relevant | 0 | 0 | The paper reports a case of congenital adrenal hyperplasia and does not mention the drug timonacic or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Nakatani-Freshwater_2006 | irrelevant | 0 | 0 | The study investigates apricitabine and lamivudine, not timonacic. |
| popPK | Nakijoba_2025 | irrelevant | 0 | 0 | The paper is a cross-sectional survey on medicine use during breastfeeding and does not report any pharmacokinetic parameters for timonacic. |
| popPK | Natasha_2026 | irrelevant | 0 | 0 | The paper investigates the effect of antidepressants on gut microbiota in MDD patients and does not report pharmacokinetic parameters for timonacic. |
| popPK | Nishida_2026 | irrelevant | 0 | 0 | The paper is a pharmacovigilance study on gemcitabine and warfarin, unrelated to timonacic pharmacokinetics. |
| popPK | Norvaisas_2014 | irrelevant | 0 | 0 | The paper is a review analyzing general drug delivery systems and does not report specific pharmacokinetic parameters for timonacic. |
| popPK | Ntinopoulos_2020 | irrelevant | 0 | 0 | The paper is a clinical study on chest tube management after cardiac surgery and does not involve the drug timonacic or any pharmacokinetic parameters. |
| popPK | Nyström_2027 | irrelevant | 0 | 0 | The paper is a cardiovascular outcomes study comparing insulin degludec and glargine, and does not involve the drug timonacic or any pharmacokinetic parameters. |
| popPK | Orayj_2025 | irrelevant | 0 | 0 | The paper is an ecological study on gastric acid suppressants and cancer incidence, containing no pharmacokinetic data for timonacic. |
| popPK | Paclíková_2025 | irrelevant | 0 | 0 | The paper studies platelet aggregation responses to antiplatelet drugs (ASA, vorapaxar, ticagrelor) and does not involve timonacic or its pharmacokinetics. |
| popPK | Park_2018 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro pharmacological activity (TRPV1 antagonism) of chemical compounds, not the pharmacokinetics of timonacic. |
| popPK | Parrella_2014 | irrelevant | 0 | 0 | The study investigates the estrogenic and cytotoxic activity of six anticancer drugs (none of which is timonacic) in vitro, containing no pharmacokinetic data for the target drug. |
| popPK | Petric_2023 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of vinpocetine and its metabolite apovincaminic acid, not timonacic. |
| popPK | Pinto_2019 | irrelevant | 0 | 0 | The paper describes the establishment of a thyroid cancer cell line and does not involve the drug timonacic or any pharmacokinetic parameters. |
| popPK | Pochet_2022 | irrelevant | 0 | 0 | The paper is a phytovigilance review of herb-drug interactions in cancer patients and does not contain any pharmacokinetic data for timonacic. |
| popPK | Radvanský_2010 | irrelevant | 0 | 0 | The paper is a clinical study on late effects of nephroblastoma treatment and does not report pharmacokinetic parameters for timonacic. |
| popPK | Ranise_2003 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro antiviral activity of HIV-1 reverse transcriptase inhibitors, not the pharmacokinetics of timonacic. |
| PGx | Rasmussen_2012 | not_relevant | 0 | 0 | The paper is a genome-wide study of structural variants in drug targets and does not mention timonacic or report specific PK/PD effects for this drug. |
| popPK | Ravn-Nielsen_2024 | irrelevant | 0 | 0 | The paper is a clinical guideline development study for renal risk medications and does not report any pharmacokinetic parameters for timonacic. |
| popPK | Rega_2026 | irrelevant | 0 | 0 | The paper studies Cilengitide for thoracic aortic aneurysm and does not involve timonacic or its pharmacokinetics. |
| popPK | Revdal_2022 | irrelevant | 0 | 0 | The paper is an epidemiological study on the comorbidity of epilepsy and psychosis using prescription data, and does not report any pharmacokinetic parameters for timonacic. |
| popPK | Rodrigues_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of articaine (a local anesthetic) in rats, not timonacic. |
| popPK | Ryan_2026 | irrelevant | 0 | 0 | The paper is a protocol for a prescribing appropriateness study in older adults with intellectual disability and contains no pharmacokinetic data for timonacic. |
| popPK | Sakash_2000 | irrelevant | 0 | 0 | The paper describes structural and functional studies of Escherichia coli aspartate transcarbamoylase, which is unrelated to the pharmacokinetics of timonacic. |
| PGx | Samimi_2017 | not_relevant | 0 | 0 | The paper is a review of targeted therapies for anaplastic thyroid cancer and does not mention timonacic or report pharmacogenomic effects on its PK/PD parameters. |
| popPK | Sandes_2026 | irrelevant | 0 | 0 | The paper is a pharmacovigilance study on antibiotic medication errors and does not involve the drug timonacic or any pharmacokinetic modeling. |
| popPK | Schjøtt_2020 | irrelevant | 0 | 0 | The paper is a review of drug interaction questions regarding ADHD medications (e.g., methylphenidate) and does not contain pharmacokinetic data for timonacic. |
| popPK | Schwarz_1999 | irrelevant | 0 | 0 | The paper is a review of drug information service enquiries and does not contain any pharmacokinetic data for timonacic. |
| popPK | Seal_2025 | irrelevant | 0 | 0 | The paper describes a general machine learning model for predicting PK parameters of small molecules and does not report specific quantitative PK data for the drug timonacic. |
| popPK | Shang_2026 | irrelevant | 0 | 0 | The paper studies carbon dots derived from Crataegi Fructus for hyperlipidemia and does not involve the drug timonacic. |
| popPK | Shi_2026 | irrelevant | 0 | 0 | The paper is a pharmacovigilance benchmark study and does not report any pharmacokinetic parameters for timonacic. |
| popPK | Shimizu_2017 | irrelevant | 0 | 0 | The paper is an MRI study on renal blood flow in humans and does not involve the drug timonacic or its pharmacokinetics. |
| popPK | Si_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of atracurium, dexmedetomidine, and midazolam, not timonacic. |
| popPK | Singh_2019 | irrelevant | 0 | 0 | The paper studies the pharmacology of DN200434 in thyroid cancer, not the pharmacokinetics of timonacic. |
| PGx | Singh_2025 | not_relevant | 0 | 0 | The paper reports clinical efficacy (SVR12) of a hepatitis C treatment regimen and does not mention timonacic or any pharmacogenomic effects on PK/PD parameters. |
| popPK | Sirch_2016 | irrelevant | 0 | 0 | The paper is a clinical study on chest drainage catheters and retained blood syndrome, containing no pharmacokinetic data for timonacic. |
| PGx | Slavkova_2021 | not_relevant | 0 | 0 | The paper discusses pharmacokinetic parameters in DCE-MRI imaging analysis and does not mention timonacic or any pharmacogenomic effects. |
| popPK | Smith_2025 | irrelevant | 0 | 0 | The paper is a review on optogenetics and T-cell therapy, containing no pharmacokinetic data for timonacic. |
| popPK | Sousa_2020 | irrelevant | 0 | 0 | The paper investigates the anticancer effects of nobiletin on thyroid cancer cell lines and does not involve the drug timonacic or any pharmacokinetic parameters. |
| popPK | Spallarossa_2009 | irrelevant | 0 | 0 | The paper describes the synthesis and in-vitro activity of HIV-1 reverse transcriptase inhibitors, not the pharmacokinetics of timonacic. |
| popPK | St-Onge_2017 | irrelevant | 0 | 0 | The paper is a clinical study on chest drainage and atrial fibrillation, containing no pharmacokinetic data for timonacic. |
| popPK | St-Onge_2021 | irrelevant | 0 | 0 | The paper is a clinical trial regarding chest tube management after cardiac surgery and contains no pharmacokinetic data for timonacic. |
| popPK | Stallard_1995 | irrelevant | 0 | 0 | The paper is a mathematical comparison of acute toxicity testing methods (LD50 alternatives) and does not report pharmacokinetic parameters for timonacic. |
| popPK | Stevenson_2026 | irrelevant | 0 | 0 | The paper describes the design of bitopic kinase inhibitors (ABL1/EGFR) and does not involve the drug timonacic or report any pharmacokinetic parameters. |
| popPK | Støer_2021 | irrelevant | 0 | 0 | The paper is a pharmacoepidemiological study on drug-cancer associations and does not report pharmacokinetic parameters for timonacic. |
| popPK | Su_2025 | irrelevant | 0 | 0 | The paper is a computational study on psychiatric drug pathways and does not report pharmacokinetic parameters for timonacic. |
| PGx | Swen_2012 | not_relevant | 0 | 0 | The paper focuses on the feasibility of pharmacogenetic screening and does not report any pharmacokinetic or pharmacodynamic data for timonacic. |
| popPK | Tachet_2025 | irrelevant | 0 | 0 | The study focuses on Janus Kinase Inhibitors (JAKIs) and does not mention timonacic. |
| popPK | Tanaka_2025 | irrelevant | 0 | 0 | The paper describes a natural language processing database for adverse drug events and does not contain any pharmacokinetic data for timonacic. |
| popPK | Tischer-Zimmermann_2023 | irrelevant | 0 | 0 | The paper describes T-cell immunotherapy for fungal infections and does not contain any pharmacokinetic data for timonacic. |
| popPK | Viggers_2021 | irrelevant | 0 | 0 | The paper is an epidemiological study on alendronate and diabetes risk, containing no pharmacokinetic data for timonacic. |
| popPK | Voigt_2000 | irrelevant | 0 | 0 | The paper studies the interaction of gemcitabine and cisplatin in cancer cell lines and does not involve timonacic or any pharmacokinetic parameters. |
| popPK | Voigt_2005 | irrelevant | 0 | 0 | The paper is an in-vitro study of chemotherapy agents (paclitaxel, vinorelbine, gemcitabine) in thyroid cancer cell lines and does not involve the drug timonacic or any pharmacokinetic parameters. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | no_text gate: only 134 chars of text extracted (&lt; 400) |
| popPK | Wei_2008 | irrelevant | 0 | 0 | The study investigates the enzyme kinetics of GTI-2040, not timonacic. |
| popPK | Weinlander_2014 | irrelevant | 0 | 0 | The paper studies the mechanism of action of thailandepsin A in thyroid cancer cells, not the pharmacokinetics of timonacic. |
| popPK | Wu_2023 | irrelevant | 0 | 0 | The paper describes the establishment of cancer xenograft models and does not report pharmacokinetic parameters for timonacic. |
| PGx | Yang_2013 | not_relevant | 0 | 0 | The paper investigates genetic associations with schizophrenia and does not mention the drug timonacic or any pharmacokinetic/pharmacodynamic parameters. |
| popPK | Yska_2016 | irrelevant | 0 | 0 | The study analyzes medication dispensing data after bariatric surgery and does not report pharmacokinetic parameters for timonacic. |
| PGx | Yun_2014 | not_relevant | 0 | 0 | The paper investigates cancer stem cell markers in thyroid carcinoma and does not mention timonacic or any pharmacogenomic effects on PK/PD parameters. |
| popPK | Zaccara_2020 | irrelevant | 0 | 0 | The paper is a review of cardiovascular drugs and their effects on epilepsy, and does not mention timonacic or report any pharmacokinetic parameters for it. |
| popPK | Zaske_1977 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for theophylline/aminophylline, not timonacic. |
| PGx | Zhao_2026 | not_relevant | 0 | 0 | The paper studies a dietary supplement (black rice anthocyanin-hyaluronic acid complex) and its effects on uric acid metabolism, not the pharmacogenomics of timonacic. |
| popPK | de_2009 | irrelevant | 0 | 0 | The paper is a survey of hospital antibiotic consumption metrics (DDD vs RDD) and does not report pharmacokinetic parameters for timonacic. |
| popPK | Łuczkiewicz_2026 | irrelevant | 0 | 0 | The paper is an environmental study on antibiotic residues in wastewater and does not involve the drug timonacic or any pharmacokinetic modeling. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btimonacic%5D&amp;body=Drug%3A%20timonacic%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_timonacic%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
