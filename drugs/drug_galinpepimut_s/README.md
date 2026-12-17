<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Galinpepimut-S&quot;}]"></div>

# Galinpepimut-S

- **generic name:** Galinpepimut-S
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB17271](https://go.drugbank.com/drugs/DB17271) · **PubChem:** none

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| dabigatran | metabolite | 471.521 | C25H25N7O3 | PubChem | [216210](https://pubchem.ncbi.nlm.nih.gov/compound/216210) | Liu_2022 |
| dabigatran etexilate | metabolite | 627.746 | C34H41N7O5 | PubChem | [135565674](https://pubchem.ncbi.nlm.nih.gov/compound/135565674) | Liu_2022 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Not simulated" data-sim="no"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Liu_2022_healthy_volunteers_model_estimates_rse](drugs/drug_galinpepimut_s/GalinpepimutS_Liu2022_healthy_volunteers_model_estimates_rse.md) | held back | 1-compartment, oral | 3 | Liu YO et al., Population pharmacokinetic analysis for…, Frontiers in cardiovascular… (2022) | [10.3389/fcvm.2022.998751](https://doi.org/10.3389/fcvm.2022.998751) |
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Not simulated" data-sim="no"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [↳ integrated_model_estimates_rse](drugs/drug_galinpepimut_s/GalinpepimutS_Liu2022_integrated_model_estimates_rse.md) | held back | 2-compartment, oral | 4 (+4 cov.) |  |  |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-14 07:09 | 27:22 | 2/0/0 | 0/0/0 | 0/0/0 | 643,935/82,426 | einfracz / qwen3.8-27b | 57 | 48/9 | 57/0 | 0 |

## Coverage

- **PubMed hits:** 348 matched, 114 returned
- **screened:** 57  ·  **relevant:** 0
- **records:** 2  ·  extracted 2  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aloulou_2020 | irrelevant | 0 | 0 | The paper studies sleep architecture in rugby players and does not involve the drug galinpepimut_s or any pharmacokinetic parameters. |
| popPK | Bachmann_2026 | irrelevant | 0 | 0 | The study focuses on feed intake and digestibility in horses using alkanes as markers, not the pharmacokinetics of galinpepimut_s. |
| popPK | Bakr_2025 | irrelevant | 0 | 0 | The paper is a narrative review on precision medicine and does not contain any pharmacokinetic data or parameters for galinpepimut_s. |
| popPK | Barr_2019 | irrelevant | 0 | 0 | The paper is a genetic epidemiology study on alcohol misuse and does not contain any pharmacokinetic data for galinpepimut_s. |
| popPK | Bekena_2026 | irrelevant | 0 | 0 | The paper studies naturalistic driving outcomes and sensorimotor function in older adults and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Biringer_2023 | irrelevant | 0 | 0 | The paper is a study on the quality of mental health discharge letters and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Birks_2018 | irrelevant | 0 | 0 | The paper studies radio frequency electromagnetic field exposure in children and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Bloomfield_2026 | irrelevant | 0 | 0 | The paper is a study on nature exposure and mental health, containing no pharmacokinetic data for galinpepimut_s. |
| popPK | Broadhurst_2007 | irrelevant | 0 | 0 | The paper is a study on academic detailing for shoulder pain management in general practice and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Burgert_2022 | irrelevant | 0 | 0 | The paper is a simulation study on malaria prevention strategies (SMC vs. LAIs) and does not report pharmacokinetic parameters for galinpepimut_s. |
| popPK | Chen_2025 | irrelevant | 0 | 0 | The paper investigates plasma biomarkers for Alzheimer's disease and driving behavior, containing no pharmacokinetic data for galinpepimut_s. |
| popPK | Delaney_2016 | irrelevant | 0 | 0 | The paper is a sports science study on rugby league running intensities and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Donato_2025 | irrelevant | 0 | 0 | The paper is a vision science study on Glass patterns and does not involve the drug galinpepimut_s or any pharmacokinetic parameters. |
| popPK | Drenth-van_2009 | irrelevant | 0 | 0 | The paper is a clinical study on prescribing optimization in elderly patients and does not contain any pharmacokinetic data for galinpepimut_s. |
| popPK | Ellens_2022 | irrelevant | 0 | 0 | The paper is about athlete tracking systems in soccer and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Eluwa_2025 | irrelevant | 0 | 0 | The paper is a diagnostic study evaluating HIV testing algorithms and misclassification rates in Nigeria, containing no pharmacokinetic data for galinpepimut_s. |
| popPK | Escamilla-Galindo_2025 | irrelevant | 0 | 0 | The paper is a sports science study on skin temperature in soccer players and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Floch_2014 | irrelevant | 0 | 0 | The study investigates MRI markers of cochlear inflammation in guinea pigs using gadolinium contrast agents, not the pharmacokinetics of galinpepimut_s. |
| popPK | García-Sánchez_2026 | irrelevant | 0 | 0 | The paper is an ecological study on brown bear movement patterns and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Gilliot_2020 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tranexamic acid, not galinpepimut_s. |
| popPK | Giner-Soriano_2025 | irrelevant | 0 | 0 | The paper is a clinical trial protocol for migraine preventive drugs (propranolol, amitriptyline, flunarizine, topiramate) and does not involve galinpepimut_s or report any pharmacokinetic parameters. |
| popPK | Hao_2022 | irrelevant | 0 | 0 | The paper is an epidemiological study on air pollution and pediatric asthma, containing no pharmacokinetic data for galinpepimut_s. |
| popPK | Heaslip_2012 | irrelevant | 0 | 0 | The paper is a study on the foraging behavior of leatherback turtles and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Himmel_1998 | irrelevant | 0 | 0 | The paper investigates the mechanism of lysosphingolipids on calcium currents in insulinoma cells and does not involve the drug galinpepimut_s or any pharmacokinetic parameters. |
| popPK | Huang_2025 | irrelevant | 0 | 0 | The paper is an epidemiological study on opioid use in rheumatic diseases and does not contain any pharmacokinetic data for galinpepimut_s. |
| popPK | Isbister_2015 | irrelevant | 0 | 0 | no_text gate: only 108 chars of text extracted (&lt; 400) |
| popPK | Jacob_2025 | irrelevant | 0 | 0 | The paper is an ecological study on African elephant foraging site revisitation and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Janssen_2022 | irrelevant | 0 | 0 | The paper is a review on machine learning in pharmacometrics and does not report any pharmacokinetic parameters for galinpepimut_s. |
| popPK | Karlsson_2023 | irrelevant | 0 | 0 | The paper is a sports science study on training load in football and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Kittichaiworakul_2026 | irrelevant | 0 | 0 | The paper investigates the metabolic and microbiome effects of Piper sarmentosum extract in rats and does not study the pharmacokinetics of galinpepimut_s. |
| popPK | Kwaro_2025 | irrelevant | 0 | 0 | The paper is a study protocol on heat stress and labor capacity in HIV-positive farmers, containing no pharmacokinetic data for galinpepimut_s. |
| popPK | Lamort-Bouché_2020 | irrelevant | 0 | 0 | The paper is a cross-sectional study of cancer screening and follow-up in general practice and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Launders_2026 | irrelevant | 0 | 0 | The paper is an observational study on calcium channel blockers in mental illness and does not report pharmacokinetic parameters for galinpepimut_s. |
| popPK | Lesnic_2021 | irrelevant | 0 | 0 | The paper is a clinical study on tuberculosis and diabetes outcomes, containing no pharmacokinetic data for galinpepimut_s. |
| popPK | Levene_2024 | irrelevant | 0 | 0 | The paper is a longitudinal study of general practice continuity of care in England and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Lewis-Bevan_2025 | irrelevant | 0 | 0 | The paper is a behavioral ecology study on baboon sleep site selection and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Lidgard_2012 | irrelevant | 0 | 0 | The paper is a study on the social behavior and foraging ecology of grey seals using telemetry data, and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Lidgard_2020 | irrelevant | 0 | 0 | The paper is a study on grey seal movement ecology and home-range analysis, containing no pharmacokinetic data for galinpepimut_s. |
| popPK | Lim_2024 | irrelevant | 0 | 0 | The paper is an environmental exposure study on PM2.5 in children with asthma and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for dabigatran etexilate, not galinpepimut_s. |
| popPK | Long_2024 | irrelevant | 0 | 0 | The paper is a sports science study on workload and recovery in soccer athletes and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Loyd_2022 | irrelevant | 0 | 0 | The paper is a clinical trial on vestibular rehabilitation in multiple sclerosis and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Lundqvist_2025 | irrelevant | 0 | 0 | The paper is a cross-sectional study on sleep disturbances and z-hypnotic use in older adults, containing no pharmacokinetic data for galinpepimut_s. |
| popPK | McCarthy_2025 | irrelevant | 0 | 0 | The paper is a study on prescribing patterns (DU90% index) in Irish general practice and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Mendoza_2017 | irrelevant | 0 | 0 | The paper is a study on physical activity and cycling in children and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Mmassy_2019 | irrelevant | 0 | 0 | The paper is a study on the movement behavior and habitat selection of Kori bustards, containing no pharmacokinetic data for galinpepimut_s. |
| popPK | Morrison_2021 | irrelevant | 0 | 0 | The paper is an ecological study on animal behavior (site fidelity in ungulates) and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Mukkavilli_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ginger phenolics (6-gingerol, 8-gingerol, 10-gingerol, 6-shogaol) in mice, not the drug galinpepimut_s. |
| popPK | Nowak_2023 | irrelevant | 0 | 0 | The paper is a study on the foraging behavior of grey seal pups and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Pagano_2020 | irrelevant | 0 | 0 | The paper is an ecological study on polar bear energy expenditure and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Palm_2022 | irrelevant | 0 | 0 | The paper is an ecological study on caribou resource selection in response to fire, containing no pharmacokinetic data for galinpepimut_s. |
| popPK | Parkes_2020 | irrelevant | 0 | 0 | The paper is a biomechanical study of horse gait on curves and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Parmley_2023 | irrelevant | 0 | 0 | The paper is a sports science study analyzing rugby tackle mechanics and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Parrish_2020 | irrelevant | 0 | 0 | The paper is a behavioral study on schizophrenia and life-space, containing no pharmacokinetic data for galinpepimut_s. |
| popPK | Pawlak_2021 | irrelevant | 0 | 0 | The paper is a surgical review regarding the manual reduction of inguinal hernias and does not contain any pharmacokinetic data for galinpepimut_s. |
| popPK | Pengelly_2025 | irrelevant | 0 | 0 | The paper is a sports science study on micronutrients in rugby players and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Pereira_2024 | irrelevant | 0 | 0 | The paper is an immunology study on SIV in rhesus macaques and does not report pharmacokinetic parameters for galinpepimut_s. |
| popPK | Popowska_2026 | irrelevant | 0 | 0 | The paper investigates the phenolic composition and enzyme inhibition of acorn extracts, not the pharmacokinetics of galinpepimut_s. |
| popPK | Portnoy_2012 | irrelevant | 0 | 0 | The study evaluates indocyanine green (ICG) as a probe for P-glycoprotein in mice and cell lines, and does not report pharmacokinetic parameters for galinpepimut_s. |
| popPK | Reiker_2021 | irrelevant | 0 | 0 | The paper describes the calibration of a malaria transmission model using Bayesian optimization and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Ressmeyer_2006 | irrelevant | 0 | 0 | The paper describes pharmacological responses in lung slices and does not report pharmacokinetic parameters for galinpepimut_s. |
| popPK | Ryan_2015 | irrelevant | 0 | 0 | The paper is about ultrafine particle exposure in children and does not involve the drug galinpepimut_s or any pharmacokinetic parameters. |
| popPK | Rössler_2020 | irrelevant | 0 | 0 | The paper is a study protocol for stroke rehabilitation and does not contain any pharmacokinetic data for galinpepimut_s. |
| popPK | Saptarini_2026 | irrelevant | 0 | 0 | The paper studies Moringa oleifera seed oil and phytosterols for alopecia, not the drug galinpepimut_s. |
| popPK | Selzam_2019 | irrelevant | 0 | 0 | The paper is a genetic study on polygenic scores and complex traits, containing no pharmacokinetic data for galinpepimut_s. |
| popPK | Sharman_2025 | irrelevant | 0 | 0 | The paper is a social prescribing study and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Smeets_2023 | irrelevant | 0 | 0 | The paper is a clinical trial regarding heart failure management in primary care and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Streit_2015 | irrelevant | 0 | 0 | The paper is an observational study on antibiotic prescribing for acute cough and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Tarugara_2021 | irrelevant | 0 | 0 | The paper is a behavioral ecology study on leopard feeding habits and competition, containing no pharmacokinetic data for galinpepimut_s. |
| popPK | Tudor_2021 | irrelevant | 0 | 0 | The paper is a clinical trial regarding weight loss interventions and contains no pharmacokinetic data for galinpepimut_s. |
| popPK | Türkmen_2022 | irrelevant | 0 | 0 | The paper is a pharmacogenetic study of statins (simvastatin/atorvastatin) and does not involve galinpepimut_s. |
| popPK | Vijayakumar_2024 | irrelevant | 0 | 0 | The paper studies EGFR inhibitors (afatinib and zorifertinib) for noise-induced hearing loss, not galinpepimut_s. |
| popPK | Vulichi_2023 | irrelevant | 0 | 0 | The paper is an in vitro and in silico study of Ziziphus oenoplia leaves as pancreatic lipase inhibitors and does not involve the drug galinpepimut_s. |
| popPK | Willmington_2022 | irrelevant | 0 | 0 | The paper analyzes antibiotic prescribing patterns in primary care and does not contain any pharmacokinetic data for galinpepimut_s. |
| popPK | Xing_2026 | irrelevant | 0 | 0 | The paper describes a deep-learning platform for drug discovery and does not report pharmacokinetic parameters for galinpepimut_s. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The paper is a review of AI methods for pharmacokinetics and does not contain any data or parameters for the drug galinpepimut_s. |
| popPK | Yao_2022 | irrelevant | 0 | 0 | The paper is a retrospective cohort study on statin medication adherence and prescriber influence, containing no pharmacokinetic data for galinpepimut_s. |
| popPK | Yi_2024 | irrelevant | 0 | 0 | The paper is an epidemiological study on physical activity and environmental exposure in pregnant women, containing no pharmacokinetic data for galinpepimut_s. |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics and lipidomic effects of beinaglutide (a GLP-1 analog) in mice, not the pharmacokinetics of galinpepimut_s. |
| popPK | Zheng_2024 | irrelevant | 0 | 0 | The paper is an environmental health study on green space exposure and mobility patterns, containing no pharmacokinetic data for galinpepimut_s. |
| popPK | van_2023 | irrelevant | 0 | 0 | The paper is a study on smoking cessation implementation in primary care and contains no pharmacokinetic data for galinpepimut_s. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgalinpepimut_s%5D&amp;body=Drug%3A%20galinpepimut_s%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_galinpepimut_s%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-14 07:07 UTC</sub>
