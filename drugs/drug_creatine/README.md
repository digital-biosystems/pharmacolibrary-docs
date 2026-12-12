<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Creatine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Creatine_He2020_reference&quot;,&quot;label&quot;:&quot;He_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_creatine/Creatine_He2020_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# Creatine

- **generic name:** Creatine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB00148](https://go.drugbank.com/drugs/DB00148) · **PubChem:** [CID 586](https://pubchem.ncbi.nlm.nih.gov/compound/586)
- **molar mass:** 131.1332 g/mol (C4H9N3O2) — DrugBank
- **groups:** approved, investigational, nutraceutical

## About

**Description.** An amino acid derivative that occurs in vertebrate tissues and in urine. In muscle tissue, creatine generally occurs as phosphocreatine. Creatine is excreted as creatinine in the urine.

**Indication.** For nutritional supplementation, also for treating dietary shortage or imbalance.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB00148">DrugBank DB00148</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| creatine | parent | 131.133 | C4H9N3O2 | DrugBank | [586](https://pubchem.ncbi.nlm.nih.gov/compound/586) | He_2020 |
| phosphocreatine | metabolite | 211.114 | C4H10N3O5P | PubChem | [9548602](https://pubchem.ncbi.nlm.nih.gov/compound/9548602) | He_2020 |

## Start here

> **He_2020_reference** — <span class="pk-badge pk-badge--neutral">Not simulated</span> children with myocarditis. [Run it in the simulator](drugs/drug_creatine/Creatine_He2020_reference.md?tab=Simulation) · [record](drugs/drug_creatine/Creatine_He2020_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">1</text><line x1="365.0" y1="18" x2="365.0" y2="58" stroke="#ddd"/><text x="365.0" y="72" font-size="10" text-anchor="middle">10</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">100</text><text x="184" y="34.0" font-size="11" text-anchor="end">He_2020 · CL</text><circle cx="311.6" cy="30.0" r="4" fill="#78909c"><title>He_2020 · CL: 4.95 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">He_2020 · CL</text><circle cx="522.9" cy="46.0" r="4" fill="#78909c"><title>He_2020 · CL: 79.8 L/h</title></circle></svg><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="V across studies"><text x="190" y="14" font-size="12" font-weight="600">V (L, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">1</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">10</text><text x="184" y="34.0" font-size="11" text-anchor="end">He_2020 · V</text><circle cx="510.2" cy="30.0" r="4" fill="#78909c"><title>He_2020 · V: 8.22 L</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">He_2020 · V1</text><circle cx="322.4" cy="46.0" r="4" fill="#78909c"><title>He_2020 · V1: 2.39 L</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [He_2020_reference](drugs/drug_creatine/Creatine_He2020_reference.md) | ▶ model + simulator | 2-compartment, IV | 7 (+1 cov.) | He H et al., Population Pharmacokinetics of Phosphoc…, Frontiers in pharmacology (2020) | [10.3389/fphar.2020.574141](https://doi.org/10.3389/fphar.2020.574141) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=creatine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | `SLC22A5` inhibitor | DrugBank actor |
| distribution | skeletal muscle | `SLC22A5` inhibitor | DrugBank actor |
| excretion | kidney | `SLC22A5` inhibitor | DrugBank actor |

<sub>Actors without a tissue in the table: CKB (target), CKM (target), CKMT1A (target), CKMT2 (target), GAMT (product), SLC6A8 (unknown).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 03:33 | 15:32 | 1/0/0 | 0/0/0 | 0/0/0 | 610,753/33,147 | einfracz / qwen3.8-27b | 23 | 5/18 | 23/0 | 0 |

## Coverage

- **PubMed hits:** 352 matched, 115 returned
- **screened:** 23  ·  **relevant:** 1
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | An_2025 | irrelevant | 0 | 0 | The study investigates the cardiovascular effects of PM2.5 exposure, where "creatine kinase" is mentioned as a biomarker, not the drug creatine itself. |
| popPK | Andrews_1996 | irrelevant | 0 | 0 | The study is an in-vitro physiological investigation of lactate's effect on muscle contractility, not a pharmacokinetic study of creatine. |
| popPK | Asou_1988 | irrelevant | 0 | 0 | The study focuses on ventricular assist devices and myocardial ischemia recovery in dogs, measuring biochemical markers like creatine phosphate rather than the pharmacokinetics of creatine. |
| popPK | Baudet_1994 | irrelevant | 0 | 0 | The paper investigates cardiac mechanics and energetics in ferrets and uses creatine kinase/phosphocreatine as a metabolic probe, rather than studying the pharmacokinetics of the drug creatine. |
| popPK | Bertran-Cobo_2026 | irrelevant | 0 | 0 | The study uses creatine only as an internal standard for MR spectroscopy quantification, not as a drug for pharmacokinetic analysis. |
| popPK | Bina_2008 | irrelevant | 0 | 0 | The study focuses on muscle metabolism (lactate/pyruvate) via microdialysis in pigs; creatine kinase is measured only as a marker of muscle damage, not for creatine pharmacokinetics. |
| popPK | Brune_2023 | irrelevant | 0 | 0 | The study focuses on creatine kinase (an enzyme) activity in cerebrospinal fluid, not the pharmacokinetics of the drug creatine. |
| popPK | Butterfield-Cowper_2018 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for daptomycin, not creatine. |
| popPK | Cao_2015 | irrelevant | 0 | 0 | The study is an in vitro antiviral efficacy study of a Chinese medicine, and creatine is not the subject drug but appears only as part of the "Creatine Kinase" biomarker name. |
| popPK | Charney_2020 | irrelevant | 0 | 0 | This study uses brain magnetic resonance spectroscopy (MRS) to measure tissue creatine concentrations in concussed athletes to assess neurochemistry and gait performance; it is not a pharmacokinetic study and does not report drug disposition parameters (CL, V, ka, etc.) for exogenous creatine dosing. |
| popPK | Chen_2014 | irrelevant | 0 | 0 | The paper investigates a PPAR agonist (ZBH) in hamsters and mentions creatine only as a safety biomarker, not as the subject of a PK study. |
| popPK | Chen_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of omecamtiv mecarbil, not creatine. |
| popPK | Chen_2024 | irrelevant | 0 | 0 | The study analyzes the PK of Guhong injection components and uses creatine kinase-MB (CK-MB) only as a pharmacodynamic biomarker, not the drug creatine. |
| popPK | Cooper_2016 | irrelevant | 0 | 0 | The study measures muscle fiber types and exercise markers like creatine kinase (CK) and ammonia, but does not report pharmacokinetic parameters for the drug creatine. |
| popPK | DCruz_2000 | irrelevant | 0 | 0 | The paper investigates the spermicidal activity of vanadocenes in boar sperm, with creatine mentioned only as a component of a biological system (phosphagen shuttle) that is absent in the model, not as the subject drug for pharmacokinetic analysis. |
| popPK | Dezortova_2017 | irrelevant | 0 | 0 | This is an MRS study measuring tissue metabolite concentrations, not a pharmacokinetic study of exogenous creatine dosing. |
| popPK | Dietrich_1993 | irrelevant | 0 | 0 | The paper is a mechanistic study on cardiac physiology and mentions creatine kinase levels, but does not contain any pharmacokinetic data for the drug creatine. |
| popPK | Ding_2017 | irrelevant | 0 | 0 | The paper is a toxicological study on zebrafish exposed to antibiotics, where creatine kinase activity and creatinine levels are used as biomarkers of tissue damage, not as pharmacokinetic parameters for the drug creatine. |
| popPK | Dumitrescu_2026 | irrelevant | 0 | 0 | The study uses creatine (Cr) solely as an internal reference standard for MRS neurometabolite ratios in a methamphetamine use disorder cohort, not as a subject drug for pharmacokinetic analysis. |
| popPK | Fedosov_1994 | irrelevant | 0 | 0 | This is an in-silico mechanistic model of the creatine-creatine phosphate shuttle's biochemical kinetics, not a pharmacokinetic study reporting disposition parameters (CL, V, etc.) for creatine as a drug. |
| popPK | Felten_2004 | irrelevant | 0 | 0 | The study focuses on cardiac troponin I and creatine kinase release as biomarkers of myocardial injury in rabbit hearts; creatine itself is not the subject of pharmacokinetic analysis. |
| popPK | Fiolet_1983 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the enzyme isoenzyme CK-MB, not for the drug creatine. |
| popPK | Focant_1973 | irrelevant | 0 | 0 | The paper is an in-vitro enzymology study on the mechanism of creatine kinase from ox smooth muscle, not a pharmacokinetic study of creatine disposition. |
| popPK | Gellerich_1987 | irrelevant | 0 | 0 | This is an in vitro mechanistic study on mitochondrial respiration and adenine nucleotide dynamics, not a pharmacokinetic study of creatine as a drug. |
| popPK | Genovese_2023 | irrelevant | 0 | 0 | The paper measures magnetic resonance spectroscopy markers (tCr concentration and ADC) in brain tissue as a biomarker for stroke pathology, not systemic pharmacokinetic parameters (CL, V, ka, etc.) of creatine as a drug. |
| popPK | Genç_2026 | irrelevant | 0 | 0 | The paper studies creatine kinase (CK) as a biomarker for muscle damage, not the pharmacokinetics of the drug creatine. |
| popPK | Grande_1991 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of the biomarker Creatine Kinase-MB (CK-MB) for infarct sizing, not the disposition of the drug creatine. |
| popPK | Grosso_2012 | irrelevant | 0 | 0 | The paper analyzes rhabdomyolysis as an adverse event for the drug trabectedin, using creatine phosphokinase (CPK) as a biomarker, rather than studying the pharmacokinetics of creatine itself. |
| popPK | Groth_1981 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of myoglobin (a diagnostic marker), not the drug creatine. |
| popPK | Henze_2022 | irrelevant | 0 | 0 | The study focuses on creatine kinase (CK) as a biomarker for muscle recovery, not on the pharmacokinetics of the drug creatine. |
| popPK | Henze_2024 | irrelevant | 0 | 0 | The study measures creatine kinase (CK), a muscle enzyme, as a biomarker for recovery, not the pharmacokinetics of creatine (the supplement/compound). |
| popPK | Hermens_1990 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of enzymes (CK and HBD) released after heart injury in dogs, not the disposition of the drug creatine. |
| popPK | Hofer_2026 | irrelevant | 0 | 0 | This is a study on the effects of foam rolling exercise on muscle function and markers like creatine kinase (CK), not a pharmacokinetic study of the drug creatine. |
| popPK | Honda_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of RO5126766, not creatine; creatine phosphokinase is only mentioned as an adverse event. |
| popPK | Horgan_2024 | irrelevant | 0 | 0 | The study investigates the effects of cold and hot water immersion on inflammatory and hormonal biomarkers (including creatine kinase) in rugby players, and does not report pharmacokinetic parameters for the drug creatine. |
| popPK | Ion-Mărgineanu_2017 | irrelevant | 0 | 0 | The paper is a machine learning classification study for Multiple Sclerosis using magnetic resonance spectroscopy, where creatine is used as an internal reference ratio, not as a pharmacokinetic subject drug. |
| popPK | Jagłowska_2026 | irrelevant | 0 | 0 | The study is a clinical trial on probiotic supplementation measuring performance and inflammatory biomarkers; it does not report pharmacokinetic parameters for creatine as a drug. |
| popPK | Jaisue_2020 | irrelevant | 0 | 0 | The study models the pharmacokinetics of vancomycin using creatinine clearance as a covariate; creatine is not the subject drug. |
| popPK | Johansson_2025 | irrelevant | 0 | 0 | This is a serum proteomics study of muscular dystrophy biomarkers (proteins) and does not report pharmacokinetic parameters for the drug creatine. |
| popPK | Jones_1990 | irrelevant | 0 | 0 | The study investigates adriamycin cardiotoxicity in rabbits and mentions creatine only as a measured enzyme (creatine kinase), not as a pharmacokinetic subject. |
| popPK | Kakei_1985 | irrelevant | 0 | 0 | The study investigates ion channel properties in guinea-pig ventricular cells, mentioning creatine only as a substance that does not block the channel, with no pharmacokinetic data reported. |
| popPK | Katada_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ganciclovir (not creatine), and "creatinine clearance" is a renal function metric, not the drug creatine. |
| popPK | Katus_1988 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of myosin light chains, not creatine; creatine is only mentioned as creatine kinase (a different biomarker) for correlation. |
| popPK | Kavey_2020 | irrelevant | 0 | 0 | The study reports on the efficacy and safety of statin therapy in children, measuring creatine kinase (CK) as a safety biomarker, but contains no pharmacokinetic data or parameters for creatine. |
| popPK | Knight-Scott_2003 | irrelevant | 0 | 0 | The study uses creatine as an internal reference standard for MRS quantification rather than investigating its pharmacokinetic parameters after dosing. |
| popPK | Ko_1993 | irrelevant | 0 | 0 | The paper investigates daphnoretin's effect on platelet aggregation and protein kinase C activity, and does not report any pharmacokinetic parameters for creatine. |
| popPK | Ko_1994 | irrelevant | 0 | 0 | The study investigates platelet aggregation and shape change induced by phorbol esters, using creatine phosphate only as an ancillary reagent/ATP regenerator, not as the subject drug for pharmacokinetic analysis. |
| popPK | Komara_2020 | irrelevant | 0 | 0 | The study uses serum creatinine (Cr) as a renal function biomarker to model capillary permeability in acute pancreatitis, rather than investigating the pharmacokinetics of oral/IV creatine supplementation. |
| popPK | Kragten_1997 | irrelevant | 0 | 0 | The study focuses on cardiac biomarkers (troponin T, creatine kinase) for infarct sizing, not the pharmacokinetics of creatine as a drug. |
| popPK | Kumari_2003 | irrelevant | 0 | 0 | The paper focuses on P2Y receptor pharmacology in rat aortic smooth muscle cells where creatine is only used as a component of a regenerating enzyme system (CPK), not as the subject drug for PK analysis. |
| popPK | Lanini_2018 | irrelevant | 0 | 0 | The paper studies Ebola virus pathogenesis and measures creatine phosphokinase (CPK) and creatinine as biomarkers of organ damage, not the pharmacokinetics of the drug creatine. |
| popPK | LeBlanc_2006 | irrelevant | 0 | 0 | The paper is a review of ACE inhibitors where creatine is mentioned only as a marker for renal function (creatinine clearance), not as the subject drug for PK analysis. |
| popPK | Lemmens_2015 | irrelevant | 0 | 0 | The study investigates the antioxidant activity and thiol reactivity of a flavonoid metabolite, with creatine kinase mentioned only as a substrate for toxicity assessment, not as the subject drug for PK modeling. |
| popPK | Li_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tanshinone IIA and tanshinol, using creatine kinase (CK-MB) only as a biomarker for pharmacodynamics, not as the subject drug for PK analysis. |
| popPK | Lin_2023 | irrelevant | 0 | 0 | This is a diagnostic imaging study using MR spectroscopy to measure brain creatine levels in stroke patients, not a pharmacokinetic study of creatine drug disposition. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | The study investigates the cardioprotective effects of alantolactone, and creatine kinase is only measured as a biomarker for myocardial injury, not as a subject drug for pharmacokinetic analysis. |
| popPK | Liu_2022_2 | irrelevant | 0 | 0 | The study is an MRI imaging technique evaluation (CEST) and does not report pharmacokinetic disposition parameters (CL, V, Ka) for creatine. |
| popPK | Locci_2022 | irrelevant | 0 | 0 | The study uses creatine as a urinary biomarker in a metabolomics study of polymyxin B nephrotoxicity, not as the subject drug for pharmacokinetic parameter estimation. |
| popPK | Lowe_2022 | irrelevant | 0 | 0 | The paper uses creatine as an internal reference/biomarker in MR spectroscopy for Huntington's disease, not as a drug subject for pharmacokinetic analysis. |
| popPK | Luong_2009 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of arsenate-induced cell death where creatine is only a co-administered agent, reporting no pharmacokinetic parameters for creatine. |
| popPK | McInnes_2026 | irrelevant | 0 | 0 | The paper reports the safety and efficacy of upadacitinib for psoriatic arthritis and mentions creatine kinase elevation as an adverse event, but it contains no pharmacokinetic data for creatine. |
| popPK | Meera_2023 | irrelevant | 0 | 0 | The study investigates the mechanism of action of guanidinoacetate on GABAA receptors in vitro, and mentions creatine only as a negative control, without reporting any pharmacokinetic parameters. |
| popPK | Mekhfi_1988 | irrelevant | 0 | 0 | The paper describes in vitro mechanical properties of skinned rat cardiac fibers and does not report any pharmacokinetic parameters for creatine. |
| popPK | Mitsuyama_2013 | irrelevant | 0 | 0 | The paper is an in-vitro electrophysiology study on K_ATP channels in rat myocytes where creatine phosphate is used only as a reagent to test creatine kinase regulation, not as a subject drug for PK analysis. |
| popPK | Neu_2002 | irrelevant | 0 | 0 | The paper studies the electrophysiological mechanism of guanidinoacetate (a metabolite) on GABA receptors in vitro and in acute slices, containing no pharmacokinetic disposition parameters for creatine. |
| popPK | Nghiem_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of amino acids and hydroxyproline in dogs, not creatine (creatine kinase is only a biomarker). |
| popPK | Nichols_1990 | irrelevant | 0 | 0 | The study investigates ATP-sensitive potassium channels in rat myocytes using creatine phosphate as a metabolic support agent, not as the subject of pharmacokinetic analysis. |
| popPK | Okudaira_1989 | irrelevant | 0 | 0 | Creatine is used as an inert extracellular volume indicator/reference to study cimetidine transport, not as the subject drug for PK parameter estimation. |
| popPK | Olney_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of daptomycin, and creatine phosphokinase is only mentioned as a toxicity marker, not as the subject drug. |
| popPK | Ostojic_2026 | irrelevant | 0 | 0 | The study is a secondary analysis of MRS data examining associations between symptoms and metabolites (NAA, Cho), not a pharmacokinetic study of creatine administration. |
| popPK | Park_2012 | irrelevant | 0 | 0 | The study investigates cardioprotective mechanisms of NecroX-7 in rats, mentioning creatine kinase only as a biomarker, and contains no PK parameters for creatine. |
| popPK | Pastula_2012 | irrelevant | 0 | 0 | This is a systematic review of clinical efficacy in ALS, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Plaehn_2026 | irrelevant | 0 | 0 | The study focuses on MRI spectroscopic methods for quantifying water exchange rates using a creatine phantom, not on the pharmacokinetic disposition parameters (CL, V, etc.) of creatine. |
| popPK | Sanhajariya_2021 | irrelevant | 0 | 0 | The study investigates snake venom pharmacokinetics and creatine kinase (CK) as a biomarker of myotoxicity, not the pharmacokinetics of creatine as a drug. |
| popPK | Shinzawa_2025 | irrelevant | 0 | 0 | The study investigates kidney dysfunction caused by red yeast rice tablets and mentions creatine kinase and creatinine as diagnostic markers, but does not perform a pharmacokinetic study of creatine as a drug. |
| popPK | Shoji_1999 | irrelevant | 0 | 0 | The study investigates the effects of nitric oxide on cardiac myofibrils and does not report pharmacokinetic parameters for creatine. |
| popPK | Starnes_1982 | irrelevant | 0 | 0 | The study investigates verapamil's protective effects on the immature canine heart, measuring creatine phosphate as a biochemical marker of energy status rather than analyzing the pharmacokinetics of creatine as the subject drug. |
| popPK | Suarez-Arrones_2026 | irrelevant | 0 | 0 | The study analyzes creatine kinase (CK) as a marker of muscle damage in football players, which is distinct from the pharmacokinetics of the drug creatine. |
| popPK | Sunderdiek_2002 | irrelevant | 0 | 0 | This is a study on ischemic preconditioning in rabbit hearts measuring myocardial function and energetics, not the pharmacokinetics of creatine (creatine kinase is only a biomarker of injury). |
| popPK | Takesue_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of daptomycin, and creatine is only mentioned in the context of creatine phosphokinase (CPK) as a safety biomarker, not as the subject drug. |
| popPK | Ternant_2017 | irrelevant | 0 | 0 | The study models the pharmacokinetics of myocardial necrosis biomarkers (CK, CK-MB, cTnI) released during infarction, not the drug creatine. |
| popPK | Theodorou_2026 | irrelevant | 0 | 0 | The study examines the repeated-bout effect of eccentric exercise using muscle damage markers (including CK) but does not report pharmacokinetic parameters for creatine supplementation. |
| popPK | Thygesen_1983 | irrelevant | 0 | 0 | The study focuses on predicting myocardial infarct size using creatine kinase levels, not the pharmacokinetics of the supplement creatine. |
| popPK | Tubaro_2011 | irrelevant | 0 | 0 | The paper investigates the acute oral toxicity of a palytoxin analog in mice and does not involve creatine pharmacokinetics. |
| popPK | Ueno_2001 | irrelevant | 0 | 0 | The study investigates a neutrophil elastase inhibitor in a dog heart transplant model and mentions creatine kinase MB only as a biomarker for injury, not as a subject drug for PK analysis. |
| popPK | Vassanelli_1987 | irrelevant | 0 | 0 | The study analyzes creatine kinase MB (CK-MB) as a biomarker for myocardial infarct size, not the pharmacokinetics of the drug creatine. |
| popPK | Veksler_1997 | irrelevant | 0 | 0 | This is a mechanistic in vitro study on cardiac muscle rigor tension and creatine kinase, not a pharmacokinetic study of creatine disposition. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The paper studies the antiviral drug NCC in mice and humans (in vitro), and mentions serum creatine kinase (a marker, not the drug creatine) but contains no pharmacokinetic data for the drug creatine. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of omadacycline, not creatine; creatine clearance is only listed as a covariate for omadacycline. |
| popPK | Wilson_2017 | irrelevant | 0 | 0 | This paper describes a thermodynamic model of glucose sensing in pancreatic beta-cells and mentions the creatine phosphate/creatine ratio as a metabolic output, but does not report pharmacokinetic parameters (CL, V, ka) for creatine. |
| popPK | Xu_2014 | irrelevant | 2 | 1 | The study investigates the pharmacokinetics of phosphocreatine (PCr), with creatine (Cr) appearing as a metabolite or comparator, and crucially, no specific numeric PK parameter values (CL, V, ka, etc.) are present in the provided evidence. |
| popPK | Yamashita_1993 | irrelevant | 0 | 0 | The study investigates myoglobin pharmacokinetics for infarct sizing, with creatine kinase mentioned only as a biochemical comparator, not a drug subject. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The paper models the PK/PD of axatilimab, a monoclonal antibody, and mentions creatine phosphokinase (CPK) only as a biomarker, not creatine as a drug. |
| popPK | Yano_1998 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for acetazolamide, not creatine (creatinine clearance is only a covariate). |
| popPK | Yano_2026 | irrelevant | 0 | 0 | The study investigates biomarkers (including serum creatine) for spinal muscular atrophy, but does not report pharmacokinetic parameters (CL, Vd, etc.) for creatine as a drug. |
| popPK | Yeh_2026 | irrelevant | 0 | 0 | The study uses creatine as an internal reference metabolite in MRSI ratios for traumatic brain injury assessment, not as a drug for pharmacokinetic analysis. |
| popPK | Yong-Kee_2011 | irrelevant | 0 | 0 | The study is an in-vitro cell viability assay for neuroprotection in Parkinson's disease, not a pharmacokinetic study for creatine. |
| popPK | Yu_2016 | irrelevant | 0 | 0 | The study models the pharmacokinetics of oxcarbazepine's metabolite (MHD), not creatine; creatine is only mentioned as a clinical covariate. |
| popPK | Zanetti_2014 | irrelevant | 0 | 0 | The study uses creatine as a metabolic marker in MRS spectroscopy rather than as the subject of pharmacokinetic analysis, and reports no PK parameters for creatine. |
| popPK | Zhi_2025 | irrelevant | 0 | 0 | The study investigates sea buckthorn extracts for anti-fatigue effects, and while "creatine kinase" levels are measured as a biomarker, it is not a pharmacokinetic study of creatine disposition parameters (CL, V, etc.). |
| popPK | Zhou_2016 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics and exposure-response of sonidegib, not creatine; creatine phosphokinase is only mentioned as a safety biomarker. |
| popPK | Zhou_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the drug ainuovirine (ANV) and its effect on CK-MB, not the pharmacokinetics of creatine itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcreatine%5D&amp;body=Drug%3A%20creatine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_creatine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-12 03:30 UTC</sub>
