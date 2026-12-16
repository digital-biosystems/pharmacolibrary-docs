<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Human Amniotic Fluid&quot;}]"></div>

# Human Amniotic Fluid

- **generic name:** Human Amniotic Fluid
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15871](https://go.drugbank.com/drugs/DB15871) · **PubChem:** none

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
| 2026-12-13 14:30 | 15:36 | 0/0/0 | 0/0/0 | 0/0/0 | 509,510/19,973 | einfracz / qwen3.8-27b | 19 | 15/4 | 19/0 | 0 |

## Coverage

- **PubMed hits:** 583 matched, 156 returned
- **screened:** 18  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Oh_1993.pdf` | Oh Y et al., Characterization of the affinities of i…, Endocrinology (1993) | pd | 4 | [10.1210/endo.132.3.7679979](https://doi.org/10.1210/endo.132.3.7679979) | [7679979](https://www.ncbi.nlm.nih.gov/pubmed/7679979) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 14:29 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abreu_2024 | irrelevant | 0 | 0 | The study evaluates pulmonary clearance and respiratory performance in canine neonates, not the pharmacokinetics of human amniotic fluid as a drug. |
| popPK | Allegaert_2020 | irrelevant | 0 | 0 | The paper is a review of cefazolin and clindamycin pharmacokinetics, not a study of human_amniotic_fluid as a drug. |
| popPK | Batra_1984 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of piperacillin, not human_amniotic_fluid, which is merely a biological matrix for measurement. |
| popPK | Beigi_2011 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tenofovir, not human_amniotic_fluid, which is only a biological matrix sampled for analysis. |
| popPK | Boelig_2024 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of azithromycin in amniotic fluid, not the pharmacokinetics of human amniotic fluid itself. |
| popPK | Borrisud_1985 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ritodrine, not human_amniotic_fluid, which is merely a biological sample matrix. |
| popPK | Bourget_1994 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of flecainide, not human_amniotic_fluid, which is merely the biological matrix where the drug was measured. |
| popPK | Brace_1997 | irrelevant | 0 | 0 | The paper describes the physiology of amniotic fluid volume regulation and does not report pharmacokinetic parameters for a drug. |
| popPK | Brans_1984 | irrelevant | 0 | 0 | The study measures amniotic fluid volume and ingestion rates in baboons, not the pharmacokinetics of a drug named human_amniotic_fluid. |
| popPK | Bressolle_1994 | irrelevant | 0 | 0 | The paper is a review of pefloxacin pharmacokinetics, not a study of human amniotic fluid as a drug. |
| popPK | Byrd_2026 | irrelevant | 0 | 0 | The study is a surgical model of gastroschisis in sheep and does not report pharmacokinetic parameters for human amniotic fluid. |
| popPK | Carvalho_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of fluoxetine, not human_amniotic_fluid, which is only mentioned as a biological compartment for distribution. |
| popPK | Cerda_1985 | irrelevant | 0 | 0 | The study investigates the effect of amniotic fluid on the clearance of immune complexes in mice, not the pharmacokinetics of amniotic fluid itself. |
| popPK | Chang_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of fipronil, not human_amniotic_fluid. |
| popPK | Chang_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of molnupiravir and its metabolite NHC, not human_amniotic_fluid. |
| popPK | Chen_2022_2 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of codeine and its metabolites in rats, not the drug human_amniotic_fluid. |
| popPK | Chen_2022_3 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of acetaminophen, not human_amniotic_fluid, which is merely a biological compartment where the drug was measured. |
| popPK | Chow_1985 | irrelevant | 0 | 0 | The paper is a review of antimicrobial agents during pregnancy and does not report pharmacokinetic parameters for human amniotic fluid as a drug. |
| popPK | Denoble_2023 | irrelevant | 0 | 0 | The paper is a review of antihypertensive drugs in pregnancy and does not report pharmacokinetic parameters for human amniotic fluid. |
| popPK | Einer-Jensen_1983 | irrelevant | 0 | 0 | The study measures the clearance of the tracer 133Xenon from amniotic fluid, not the pharmacokinetics of human amniotic fluid as a drug. |
| PGx | Ekenel_2026 | not_relevant | 0 | 0 | The paper investigates the toxicity of domoic acid (an environmental toxin) on cells, not the pharmacokinetics or pharmacodynamics of a drug, and does not report any pharmacogenomic effects. |
| popPK | Else_2011 | irrelevant | 0 | 0 | The paper is a review of antiretroviral drugs in the fetal compartment, not a pharmacokinetic study of human amniotic fluid as a drug. |
| popPK | Elósegui_2022 | irrelevant | 0 | 0 | The paper is a clinical study on HPV infection in neonates and does not report pharmacokinetic parameters for human amniotic fluid. |
| popPK | Fabro_1976 | irrelevant | 0 | 0 | The paper is a review of obstetrical evaluation techniques and does not report pharmacokinetic parameters for human amniotic fluid as a drug. |
| popPK | Fauchet_2015 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of lopinavir, not human_amniotic_fluid, which is only a biological matrix used for sample collection. |
| popPK | Faure-Bardon_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of valaciclovir/aciclovir, not human_amniotic_fluid, which is merely a biological compartment used for sampling. |
| popPK | Filgueira_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of nifedipine, not human_amniotic_fluid, which is only a biological compartment for distribution measurement. |
| popPK | Fink_2005 | irrelevant | 0 | 0 | The paper describes the physiological clearance of amniotic fluid from the lungs in a neonate, not the pharmacokinetics of amniotic fluid as a drug. |
| popPK | Foeller_2020 | irrelevant | 0 | 0 | The paper is a systematic review on Ebola virus in pregnancy and does not report pharmacokinetic parameters for human amniotic fluid as a drug. |
| popPK | Foissac_2020 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of betamethasone, not human_amniotic_fluid, which is only a biological matrix used for sampling. |
| popPK | Fritz_1986 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of dehydroepiandrosterone and estradiol in baboons, not human_amniotic_fluid. |
| popPK | Fujimoto_1989 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ritodrine, not human_amniotic_fluid, which is only a biological compartment where ritodrine concentrations were measured. |
| popPK | Gabby_2026 | irrelevant | 0 | 0 | The study investigates the association between amniotic fluid volume and neonatal respiratory outcomes, not the pharmacokinetics of a drug. |
| popPK | Gardiner_1972 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of choline in cats, not human_amniotic_fluid. |
| popPK | Giamarellou_1989 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of quinolones (ciprofloxacin, pefloxacin, ofloxacin), not human_amniotic_fluid, which is merely a biological matrix for measurement. |
| popPK | Gingrich_2019 | irrelevant | 0 | 0 | The study investigates the toxicokinetics of bisphenols (BPA, BPS, BPF) in sheep, not the pharmacokinetics of human amniotic fluid as a drug. |
| popPK | Gleason_1987 | irrelevant | 0 | 0 | The paper is a review of prostaglandins and renal development, not a pharmacokinetic study of human amniotic fluid. |
| popPK | Gordon_1995 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of valproic acid, not human_amniotic_fluid. |
| popPK | Hankins_1990 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of zidovudine (azidothymidine) in baboons, not human_amniotic_fluid. |
| popPK | Hudson_2023 | irrelevant | 0 | 0 | The paper is a narrative review discussing general approaches to measuring drug exposure in pregnancy and does not report specific quantitative pharmacokinetic parameters for human amniotic fluid as a drug. |
| popPK | Imaz_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of clozapine, not human_amniotic_fluid, which is merely a biological matrix where clozapine levels were measured. |
| popPK | Kammala_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of pravastatin, not human_amniotic_fluid, which is only mentioned as a compartment where drug accumulation was observed. |
| popPK | Kanto_1981 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of atropine, not human_amniotic_fluid, which is only mentioned as a matrix where the drug was not found. |
| popPK | Karbani_2014 | irrelevant | 0 | 0 | The paper describes the purification of surfactant protein SP-A from amniotic fluid and is not a pharmacokinetic study of human amniotic fluid as a drug. |
| popPK | Kawahara_1998 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of p-phenylbenzoic acid (PPBA) in rats, not human_amniotic_fluid. |
| popPK | Kimberlin_1998 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of valacyclovir/acyclovir, not human_amniotic_fluid, which is only a biological matrix sampled for analysis. |
| popPK | Kwon_2025 | irrelevant | 0 | 0 | The paper focuses on the biokinetics of iodine (a chemical element/radionuclide), not the pharmacokinetics of human amniotic fluid as a drug. |
| popPK | Lin_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of morphine, not human_amniotic_fluid, which is merely a biological fluid compartment where the drug was measured. |
| popPK | Lin_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of nicotine and cotinine, not human_amniotic_fluid, which is merely a biological compartment where the drug was measured. |
| popPK | Lipinski_2008 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cyclopamine, not human_amniotic_fluid, which is only mentioned as a biological compartment where cyclopamine concentration was measured. |
| popPK | Liu_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of cefuroxime, not human_amniotic_fluid, which is only a compartment in the model. |
| popPK | Loccisano_2013 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of PFOA and PFOS, not human_amniotic_fluid. |
| popPK | Lotgering_1986 | irrelevant | 0 | 0 | no_text gate: only 56 chars of text extracted (&lt; 400) |
| popPK | Lu_2000 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics of magnesium sulfate, not human amniotic fluid, which is only mentioned as a destination for diffusion. |
| popPK | MacKay_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tulathromycin, not human_amniotic_fluid, which is merely a biological matrix for measurement. |
| popPK | Mahdi_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of betamethasone, not human_amniotic_fluid, which is only a physiological compartment in the model. |
| popPK | Malhotra_1994 | irrelevant | 0 | 0 | The paper studies the immunological protein mannan-binding protein (MBP) in amniotic fluid, not the pharmacokinetics of the fluid itself as a drug. |
| popPK | Martinerie_2026 | irrelevant | 0 | 0 | The paper is a review of mineralocorticoid receptor expression and regulation, not a pharmacokinetic study of human amniotic fluid. |
| popPK | McCormick_2026 | irrelevant | 0 | 0 | The paper is a clinical trial evaluating the efficacy and safety of human amniotic fluid for pain relief, not a pharmacokinetic study, and contains no PK parameters. |
| popPK | McMahon_2023 | irrelevant | 0 | 0 | The paper investigates SARS-CoV-2 infection in mice and does not report pharmacokinetic parameters for human amniotic fluid. |
| popPK | Mirochnick_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of tenofovir, not human_amniotic_fluid, which is only a biological matrix sampled for drug concentration. |
| popPK | Morgan_1997 | irrelevant | 0 | 0 | The paper is a general review of drug disposition in pregnancy and does not report quantitative pharmacokinetic parameters for human amniotic fluid as a subject drug. |
| popPK | Munk_2010 | irrelevant | 0 | 0 | The paper is a case report on the teratogenic effects of Candesartan on fetal renal function and amniotic fluid volume, not a pharmacokinetic study of human amniotic fluid as a drug. |
| popPK | Nanbo_1988 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of p-phenylbenzoic acid (PPBA) in the amniotic fluid system, not the drug human_amniotic_fluid. |
| popPK | Ochiai_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cannabidiol (CBD) in mice, not human amniotic fluid. |
| popPK | Oie_1992 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of moclobemide in rats, not human_amniotic_fluid. |
| popPK | Oudijk_2003 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of sotalol, not human_amniotic_fluid, which is only a biological matrix for measurement. |
| popPK | Patterson_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of bisphenol A (BPA), not human_amniotic_fluid, which is merely a biological matrix sampled for analysis. |
| popPK | Paulzen_2018 | irrelevant | 0 | 0 | The study measures quetiapine concentrations in amniotic fluid, not the pharmacokinetics of human amniotic fluid itself. |
| popPK | Paulzen_2020 | irrelevant | 0 | 0 | The study measures venlafaxine concentrations in amniotic fluid, but amniotic fluid is the biological matrix, not the subject drug. |
| popPK | Pfenninger_1984 | irrelevant | 0 | 0 | The study investigates airway clearance of meconium in kittens and does not report pharmacokinetic parameters for human amniotic fluid. |
| popPK | Phillippe_1985 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of dopamine in amniotic fluid, not the pharmacokinetics of amniotic fluid itself as a drug. |
| popPK | Pierro_2023 | irrelevant | 0 | 0 | The paper is a retrospective study on cardiopulmonary ultrasound patterns in neonates with respiratory distress and does not report any pharmacokinetic parameters for human amniotic fluid. |
| popPK | Prevost_1992 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of nifedipine, not human_amniotic_fluid, which is only mentioned as a biological matrix where nifedipine was detected. |
| popPK | Priner_2003 | irrelevant | 0 | 0 | The study investigates the physiological clearance of amniotic fluid from the middle ear in guinea pigs, not the pharmacokinetics of a drug named human_amniotic_fluid. |
| popPK | Rey_1979 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of clorazepate and nordiazepam, not human_amniotic_fluid. |
| popPK | Rodrigues_2013 | irrelevant | 0 | 0 | The paper is a virology/immunology study on ovine fetuses and does not report pharmacokinetic parameters for human amniotic fluid. |
| popPK | Rogers_1990 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of labetalol, not human_amniotic_fluid, which is only mentioned as a biological matrix where the drug was detected. |
| PGx | Romão_2025 | not_relevant | 0 | 0 | The paper studies transporter expression in stem cells, not the effect of a specific gene variant on the PK/PD of a drug in human amniotic fluid. |
| popPK | Roumen_1990 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cefuroxime, not human_amniotic_fluid, which is merely a biological compartment where the drug was measured. |
| popPK | Rurak_1991 | irrelevant | 0 | 0 | The paper is a review of fetal drug disposition and does not report quantitative PK parameters for human amniotic fluid as a drug. |
| popPK | Sandberg_1995 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cocaine in guinea pigs, not human_amniotic_fluid. |
| popPK | Schmidt_2003 | irrelevant | 0 | 0 | The paper describes a surgical intervention for fetal uropathia and does not report pharmacokinetic parameters for human amniotic fluid. |
| popPK | Schoondermark-Van_1994 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of spiramycin, not human_amniotic_fluid, which is only a biological matrix where drug concentration was measured. |
| popPK | Sherman_1994 | irrelevant | 0 | 0 | The study evaluates the effect of surfactants on bacterial infection in rabbits, not the pharmacokinetics of human amniotic fluid. |
| popPK | Shieh_2017 | irrelevant | 0 | 0 | The study investigates the biodistribution and engraftment of mesenchymal stem cells, not the pharmacokinetic parameters (CL, V, etc.) of the drug human_amniotic_fluid. |
| popPK | Shum_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of domoic acid, not human_amniotic_fluid, which is merely a biological matrix where the drug was measured. |
| PGx | Sorensen_2009 | not_relevant | 0 | 0 | The paper describes the structural interconversion and binding properties of Surfactant Protein-D (SP-D) in amniotic fluid, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Sperling_1992 | irrelevant | 0 | 0 | The study reports pharmacokinetics for zidovudine, not human_amniotic_fluid, which is only mentioned as a biological fluid where the drug was found. |
| popPK | Stark_1984 | irrelevant | 0 | 0 | The study measures vasopressin concentrations in amniotic fluid as a biomarker for fetal hypoxia, not the pharmacokinetics of the drug human_amniotic_fluid. |
| popPK | Starodubtseva_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of antiarrhythmic drugs (digoxin and sotalol) in amniotic fluid, not the pharmacokinetics of human amniotic fluid itself. |
| PGx | Steinmetz_1989 | not_relevant | 0 | 0 | The paper describes the association between an apolipoprotein genotype and the concentration of a native protein in amniotic fluid, not the pharmacokinetic or pharmacodynamic effect of a drug. |
| popPK | Sun_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ritonavir, not human_amniotic_fluid. |
| popPK | Takahashi_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of diazepam and its metabolites, not human_amniotic_fluid. |
| popPK | Tanahashi_2016 | irrelevant | 0 | 0 | The paper is a developmental biology study on amniotic fluid volume regulation in mice, not a pharmacokinetic study of a drug. |
| popPK | Tonn_1995 | irrelevant | 0 | 0 | The paper is a review of drug pharmacokinetics in the maternal-fetal unit (specifically in sheep) and does not report quantitative PK parameters for human amniotic fluid as a drug. |
| popPK | Tuntland_1996 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of zalcitabine, not human_amniotic_fluid, which is only a sample matrix. |
| popPK | Tuntland_1998 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of zidovudine, not human_amniotic_fluid, which is merely a biological compartment in the study. |
| popPK | Uchida_1998 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of recombinant human interleukin-11 (rhIL-11) in rats, not the drug human_amniotic_fluid. |
| popPK | VandeVoort_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Bisphenol A (BPA), not human_amniotic_fluid, which is only a biological matrix where BPA was measured. |
| popPK | Vannucchi_2027 | irrelevant | 0 | 0 | The paper discusses the physiological process of fetal-neonatal transition in dogs and mentions amniotic fluid only as a biological context (e.g., meconium-stained amniotic fluid), not as a drug subject for pharmacokinetic analysis. |
| popPK | Viens_2020 | irrelevant | 0 | 0 | The paper is a systematic review on the diagnosis of congenital Zika syndrome using amniotic fluid for viral detection, not a pharmacokinetic study of human amniotic fluid as a drug. |
| popPK | Vree_1983 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of sulphamethoxazole in a pregnant ewe, not human_amniotic_fluid. |
| popPK | Wiebe_1994 | irrelevant | 0 | 0 | The paper is a review of antineoplastic agents in pregnancy and does not report pharmacokinetic parameters for human amniotic fluid as a drug. |
| popPK | Wiriyathian_1983 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of arginine vasopressin (AVP) in fetal lambs, not human amniotic fluid. |
| popPK | Wright_1997 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of nicotine, not human_amniotic_fluid. |
| popPK | Yamamoto_1988 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ceftriaxone, not human_amniotic_fluid, which is merely a biological fluid compartment where the drug was measured. |
| popPK | Yeleswaram_1992 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of labetalol, not human_amniotic_fluid, which is only mentioned as a biological fluid where the drug was detected. |
| popPK | Yeleswaram_1993 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of labetalol in fetal lambs, not human_amniotic_fluid. |
| popPK | Yoshida_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of sildenafil, not human_amniotic_fluid. |
| popPK | Yuen_1978 | irrelevant | 0 | 0 | The study measures prolactin levels in amniotic fluid, not the pharmacokinetics of the drug human_amniotic_fluid. |
| popPK | Zanotti-Fregonara_2008 | irrelevant | 0 | 0 | The study focuses on radiation dosimetry to an embryo from 18F-FDG, not the pharmacokinetic parameters of human amniotic fluid. |
| popPK | Zavattoni_2016 | irrelevant | 0 | 0 | The paper studies the kinetics of human cytomegalovirus (HCMV) DNAemia, not the pharmacokinetics of human amniotic fluid as a drug. |
| popPK | van_1978 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of uric acid, not human_amniotic_fluid, which is only a compartment in the model. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhuman_amniotic_fluid%5D&amp;body=Drug%3A%20human_amniotic_fluid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_human_amniotic_fluid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
