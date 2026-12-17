<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Medical Cannabis&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;MedicalCannabis_Storgaard2026_reference&quot;,&quot;label&quot;:&quot;Storgaard_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_medical_cannabis/MedicalCannabis_Storgaard2026_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# Medical Cannabis

- **generic name:** Medical Cannabis
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14009](https://go.drugbank.com/drugs/DB14009) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Medical_cannabis">Wikipedia</a></small></p>

## Start here

> **Storgaard_2026_reference** — <span class="pk-badge pk-badge--neutral">Not simulated</span> review reference. [Run it in the simulator](drugs/drug_medical_cannabis/MedicalCannabis_Storgaard2026_reference.md?tab=Simulation) · [record](drugs/drug_medical_cannabis/MedicalCannabis_Storgaard2026_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Storgaard_2026_reference](drugs/drug_medical_cannabis/MedicalCannabis_Storgaard2026_reference.md) | ▶ model + simulator | 2-compartment, oral | 4 | Storgaard IK et al., Population pharmacokinetic modelling re…, British journal of clinical… (2026) | [10.1002/bcp.70284](https://doi.org/10.1002/bcp.70284) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Marsot_2017_reference](drugs/drug_medical_cannabis/MedicalCannabis_Marsot2017_reference.md) | — | 1-compartment (no model) | 0 | Marsot A et al., Population pharmacokinetics model of TH…, Journal of pharmacological… (2017) | [10.1016/j.vascn.2017.02.003](https://doi.org/10.1016/j.vascn.2017.02.003) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Eymery_2023_ATX_activity](drugs/drug_medical_cannabis/pd_Eymery_2023_ATX_activity.md) | ATX-β activity biomarker turnover ← THC | — | Eymery MC et al., Linking medicinal cannabis to autotaxin…, Life science alliance (2023) | [10.26508/lsa.202201595](https://doi.org/10.26508/lsa.202201595) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Eymery_2023_ATX_activity_2](drugs/drug_medical_cannabis/pd_Eymery_2023_ATX_activity_2.md) | ATX-γ activity biomarker turnover ← THC | — | Eymery MC et al., Linking medicinal cannabis to autotaxin…, Life science alliance (2023) | [10.26508/lsa.202201595](https://doi.org/10.26508/lsa.202201595) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Hartley_2023_CDA](drugs/drug_medical_cannabis/pd_Hartley_2023_CDA.md) | confidence in driving ability ← THC · direct sigmoid Emax (Hill) effect | — | Hartley S et al., Can inhaled cannabis users accurately e…, Frontiers in public health (2023) | [10.3389/fpubh.2023.1234765](https://doi.org/10.3389/fpubh.2023.1234765) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span> | [Ravula_2019_change_from_baseline_in_ICSS_thresholds](drugs/drug_medical_cannabis/pd_Ravula_2019_change_from_baseline_in_ICSS_thresholds.md) | change from baseline in ICSS thresholds ← THC · delayed effect through an effect compartment | — | Ravula A et al., Pharmacokinetic and Pharmacodynamic Cha…, Cannabis and cannabinoid re… (2019) | [10.1089/can.2019.0049](https://doi.org/10.1089/can.2019.0049) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Wolowich_2025_fHR](drugs/drug_medical_cannabis/pd_Wolowich_2025_fHR.md) | fractional increase in heart rate (fHR) ← THC · delayed effect through an effect compartment | — | Wolowich WR et al., Pharmacokinetic/Pharmacodynamic Modelin…, European journal of drug me… (2025) | [10.1007/s13318-025-00941-8](https://doi.org/10.1007/s13318-025-00941-8) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 08:21 | 47:06 | 1/1/0 | 5/0/0 | 0/0/0 | 1,766,225/107,429 | einfracz / qwen3.8-27b | 58 | 33/25 | 58/0 | 0 |

## Coverage

- **PubMed hits:** 1059 matched, 162 returned
- **screened:** 55  ·  **relevant:** 12
- **records:** 2  ·  extracted 1  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_9 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Liyanage_2023.pdf` | Liyanage M et al., Variable Delta-9-Tetrahydrocannabinol P…, Therapeutic drug monitoring (2023) | popPK | 10 | [10.1097/FTD.0000000000001104](https://doi.org/10.1097/FTD.0000000000001104) | [37199428](https://pubmed.ncbi.nlm.nih.gov/37199428) | The study develops a population PK model for inhaled medical cannabis (THC) in humans, but the specific numeric parameter values are not present in the provided text, likely residing in supplementary material or figures. |
| `Marsot_2017.pdf` | Marsot A et al., Population pharmacokinetics model of TH…, Journal of pharmacological… (2017) | popPK | 10 | [10.1016/j.vascn.2017.02.003](https://doi.org/10.1016/j.vascn.2017.02.003) | [28167229](https://pubmed.ncbi.nlm.nih.gov/28167229) | The study reports a population pharmacokinetic model for THC (the primary constituent of medical cannabis) with specific numeric values for micro-constants and volume of distribution present in the abstract. |
| `Huang_2022.pdf` | Huang W et al., Objective Identification of Cannabis Us…, Cannabis and cannabinoid re… (2022) | popPK | 9 | [10.1089/can.2021.0068](https://doi.org/10.1089/can.2021.0068) | [34793254](https://pubmed.ncbi.nlm.nih.gov/34793254) | The paper describes the development of population PK models for cannabis components (THC and metabolites) in humans, but the evidence text only reports a specific cutoff value for biomarker stratification, not the underlying numeric PK parameter estimates (e.g., CL, V) for the drug itself. |
| `Ravula_2019.pdf` | Ravula A et al., Pharmacokinetic and Pharmacodynamic Cha…, Cannabis and cannabinoid re… (2019) | popPK | 9 | [10.1089/can.2019.0049](https://doi.org/10.1089/can.2019.0049) | [32042924](https://pubmed.ncbi.nlm.nih.gov/32042924) | The paper describes a three-compartment PK model for THC (medical cannabis) in rats, but no specific numeric parameter values are present in the provided evidence. |
| `Schaefer_2018.pdf` | Schaefer N et al., Can toxicokinetics of (synthetic) canna…, Biochemical pharmacology (2018) | popPK | 9 | [10.1016/j.bcp.2018.07.029](https://doi.org/10.1016/j.bcp.2018.07.029) | [30048626](https://pubmed.ncbi.nlm.nih.gov/30048626) | The paper is a population-toxicokinetic study of medical cannabis (THC) in pigs reporting compartmental model parameters (3-compartment, F values, Tmax, Cmax), but the specific PK parameter values (CL, V, ka) are not explicitly listed in the provided text, likely residing in figures or supplementary data. |
| `Sempio_2022.pdf` | Sempio C et al., Urinary clearance of 11-nor-9-carboxy-Δ…, Drug testing and analysis (2022) | popPK | 9 | [10.1002/dta.3259](https://doi.org/10.1002/dta.3259) | [35332698](https://pubmed.ncbi.nlm.nih.gov/35332698) | The paper provides a population pharmacokinetic analysis of THCCOOH, a major metabolite of THC (medical cannabis), with explicit numeric values for elimination clearance, urinary clearance, and excretion rates reported in the text. |
| `Wolowich_2019.pdf` | Wolowich WR et al., Minimal Physiologically Based Pharmacok…, European journal of drug me… (2019) | popPK | 9 | [10.1007/s13318-019-00559-7](https://doi.org/10.1007/s13318-019-00559-7) | [31114948](https://pubmed.ncbi.nlm.nih.gov/31114948) | The paper describes a PK study of THC in humans with models, but the evidence provided is an abstract that contains no numeric parameter values (CL, V, ka, etc.). |
| `Schoedel_2018.pdf` | Schoedel KA et al., Abuse potential assessment of cannabidi…, Epilepsy & behavior : E&B (2018) | popPK | 8 | [10.1016/j.yebeh.2018.07.027](https://doi.org/10.1016/j.yebeh.2018.07.027) | [30286443](https://pubmed.ncbi.nlm.nih.gov/30286443) | The study reports the collection of pharmacokinetic parameters for the subject drug (CBD/medical_cannabis) in humans, but no quantitative values are present in the provided evidence, likely residing in tables or figures not included. |
| `Hartley_2019.pdf` | Hartley S et al., Effect of Smoked Cannabis on Vigilance…, Clinical chemistry (2019) | popPK | 6 | [10.1373/clinchem.2018.299727](https://doi.org/10.1373/clinchem.2018.299727) | [30872375](https://pubmed.ncbi.nlm.nih.gov/30872375) | The study involves medical cannabis (THC) and mentions a PK-PD analysis, but the evidence provided contains no quantitative PK parameter values (CL, V, ka, t1/2) to extract, only qualitative observations about peak times and levels. |

<sub>queue written 2026-12-13 08:09 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abidi_2018 | irrelevant | 0 | 0 | The paper investigates the anti-inflammatory pharmacological activity of cannabinoid receptor ligands in cell cultures, not the pharmacokinetic disposition of medical cannabis. |
| popPK | Abidi_2022 | irrelevant | 0 | 0 | The study investigates in vitro anti-inflammatory mechanisms of cannabinoids and does not report any pharmacokinetic disposition parameters (CL, V, ka, etc.). |
| popPK | Ahrens_2009 | irrelevant | 0 | 0 | The paper reports in vitro electrophysiology data on receptor binding and modulation, not quantitative pharmacokinetic parameters (CL, V, t1/2, etc.). |
| popPK | Ally_2026 | irrelevant | 0 | 0 | The study investigates cognitive performance and reaction times, not pharmacokinetic parameters such as clearance or volume of distribution. |
| popPK | Alsherbiny_2018 | irrelevant | 1 | 0 | The paper is a narrative review discussing drug interactions and general pharmacokinetic concepts of cannabinoids, but it does not report original quantitative disposition parameters (CL, V, ka) for medical cannabis. |
| PGx | Alsherbiny_2018 | not_relevant | 0 | 0 | The paper is a review of drug-drug interactions and does not report any pharmacogenomic effects (gene variants) on PK/PD parameters. |
| popPK | Ametovski_2021 | irrelevant | 0 | 0 | The paper is an in vitro pharmacological study of synthetic cannabinoid receptor agonists and does not report population pharmacokinetic parameters for medical cannabis. |
| popPK | Araya_2007 | irrelevant | 0 | 0 | The study investigates in vitro effects on Na+,K+-ATPase activity in mouse synaptosomes and does not report pharmacokinetic parameters. |
| popPK | Assouab_2026 | irrelevant | 0 | 0 | The paper focuses on machine learning classification of immunomodulatory effects of medicinal plants, not pharmacokinetic parameters (CL, V, etc.) for medical cannabis. |
| popPK | Baumer_2023 | irrelevant | 0 | 0 | The study investigates sleep quality and abstinence behaviors, not pharmacokinetic parameters like clearance or volume. |
| popPK | Bearden_2023 | irrelevant | 0 | 0 | The paper is an editorial discussing brain imaging in psychosis and does not report pharmacokinetic parameters for medical cannabis. |
| popPK | Berardi_2025 | irrelevant | 0 | 0 | The paper is a behavioral psychology study on operant conditioning and mobile sensing, containing no pharmacokinetic data for medical cannabis. |
| popPK | Bieś_2026 | irrelevant | 0 | 0 | The paper is a systematic review focused on the addictive potential and misuse of methylphenidate, not a pharmacokinetic study of medical_cannabis. |
| popPK | Bisogno_2001 | irrelevant | 0 | 0 | The study focuses on in vitro molecular mechanisms (VR1 receptor binding, anandamide uptake/hydrolysis) and does not report pharmacokinetic parameters for medical cannabis. |
| popPK | Bonn-Miller_2022 | irrelevant | 0 | 0 | The study focuses on the clinical efficacy of cannabis for PTSD and contains no pharmacokinetic data or disposition parameters. |
| popPK | Byansi_2026 | irrelevant | 0 | 0 | This is a behavioral intervention study regarding youth mental health and substance use, not a pharmacokinetic study of medical cannabis. |
| popPK | Campbell_2018 | irrelevant | 0 | 0 | The study is an observational cohort analyzing pain scores and opioid usage, reporting no pharmacokinetic parameters for cannabis. |
| popPK | Cantele_2020 | irrelevant | 0 | 0 | The paper is a food chemistry study evaluating the antioxidant properties of hemp extract in lipid oils and does not report any pharmacokinetic parameters. |
| popPK | Cascio_2010 | irrelevant | 0 | 0 | This is an in-vitro pharmacological study investigating receptor binding and functional activity (agonism/antagonism), not a pharmacokinetic study reporting disposition parameters (CL, V, t1/2, etc.). |
| popPK | Castelli_2007 | irrelevant | 0 | 0 | The paper investigates receptor binding, endocannabinoid levels, and enzyme activities following prenatal exposure to the synthetic agonist WIN 55,212-2, rather than reporting pharmacokinetic parameters (clearance, volume, etc.) for medical cannabis or its metabolites. |
| popPK | Chetty_1994 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of chlorpromazine, not medical cannabis, which is only mentioned as a factor influencing clearance. |
| popPK | Cho_2023 | irrelevant | 0 | 0 | This paper is an in-vitro medicinal chemistry study focused on the synthesis and receptor binding characterization of novel synthetic benzo[d]imidazole ligands, reporting no pharmacokinetic disposition parameters for medical cannabis (THC) or any other drug. |
| popPK | Christodoulou_2025 | irrelevant | 0 | 0 | This is a review of the antioxidant and anticancer properties of hemp oils, containing no quantitative pharmacokinetic parameters (CL, V, ka) or disposition models for medical cannabis. |
| popPK | Cioffredi_2022 | irrelevant | 0 | 0 | The study is a neurodevelopmental cohort analysis of attention problems and fMRI, not a pharmacokinetic study, and contains no disposition parameters. |
| popPK | Classen_2024 | irrelevant | 0 | 0 | The study is an in vitro mechanistic evaluation of antiviral activity and is not a pharmacokinetic study. |
| popPK | Cox_2022 | irrelevant | 0 | 0 | The paper is a behavioral study on drinking contexts and contains no pharmacokinetic data for medical cannabis. |
| popPK | Creel_2026 | irrelevant | 0 | 0 | The study examines EEG entropy related to cannabis use frequency and does not report any pharmacokinetic parameters. |
| popPK | De_2008 | irrelevant | 0 | 0 | The study reports pharmacological potency (EC50/IC50) of cannabinoids on ion channels in cells and neurons, not pharmacokinetic disposition parameters (CL, V, t1/2, etc.). |
| popPK | Denson_2023 | irrelevant | 0 | 0 | The study is a behavioral/psychological assessment of cannabis use and mood, not a pharmacokinetic study. |
| popPK | Deshmukh_2026 | irrelevant | 0 | 0 | The study is an in vitro/in silico mechanistic investigation of Keap1-Nrf2 inhibition and neuroprotection, containing no pharmacokinetic parameters (CL, V, ka, etc.) for medical cannabis. |
| popPK | Drohan_2023 | irrelevant | 0 | 0 | The study examines behavioral consequences of co-use (hangovers, injury) and contains no pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Evans_1987 | irrelevant | 0 | 0 | The study describes in-vitro enzyme kinetics (phospholipase A2 activation) and lacks any pharmacokinetic disposition parameters (CL, V, ka, etc.) for the drug. |
| popPK | Eymery_2023 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of THC's inhibition of autotaxin enzyme activity and crystallographic binding, reporting no population pharmacokinetic parameters (CL, V, ka, etc.) for medical cannabis. |
| PGx | Eymery_2023 | not_relevant | 0 | 0 | The paper investigates the molecular mechanism of THC inhibition of autotaxin and does not report any pharmacogenomic differences based on patient genotype. |
| popPK | Fernández-Guarino_2026 | irrelevant | 0 | 0 | The paper is a review of the biological effects of psychotropic compounds on skin (dermatology) and does not report any pharmacokinetic parameters for medical cannabis. |
| popPK | Follet_2025 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of fentanyl, not medical_cannabis. |
| popPK | Fortea_2023 | irrelevant | 0 | 0 | The study is a neuroimaging analysis of cortical surface area in psychosis risk and does not report any pharmacokinetic parameters for medical cannabis. |
| popPK | Giardina_2024 | irrelevant | 0 | 0 | The paper reports on clinical efficacy (pain scores) for fibromyalgia, not pharmacokinetic parameters. |
| PGx | Giardina_2024 | not_relevant | 0 | 0 | The study evaluates the clinical efficacy of medical cannabis in fibromyalgia patients but does not investigate genetic variants or report pharmacogenomic effects on PK/PD parameters. |
| popPK | Gillespie_2018 | irrelevant | 0 | 0 | This is a behavioral genetics study examining the association between personality disorders and cannabis use disorder; it does not report any pharmacokinetic parameters for medical cannabis. |
| popPK | Godley_2004 | irrelevant | 0 | 0 | The paper is a clinical outcome study on treatment protocols for adolescent cannabis users, not a pharmacokinetic study, and reports no disposition parameters. |
| popPK | Golhen_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for ivermectin, not medical_cannabis. |
| popPK | Gorbenko_2024 | relevant | 7 | 2 | The study reports pharmacokinetic parameters (AUC) for medical cannabis components (THC) in humans, but only AUC values are provided in the evidence, lacking specific clearance, volume, or rate constants. |
| popPK | Gorbenko_2026 | irrelevant | 2 | 1 | The study characterizes the pharmacokinetic effect of CBD (medical cannabis component) as a perpetrator on amitriptyline and tramadol, rather than reporting quantitative disposition parameters (CL, V, etc.) for medical cannabis itself. |
| popPK | Gowin_2026 | irrelevant | 0 | 0 | The study assesses cognitive effects (verbal learning and memory) of cannabis and alcohol, not pharmacokinetic parameters. |
| popPK | Haidery_2026 | irrelevant | 0 | 0 | This study examines the stability and degradation kinetics of CBD in formulation matrices (in vitro/formulation science), not the in vivo pharmacokinetic disposition (CL, V, ka) of the drug in a biological system. |
| popPK | Hartley_2019 | irrelevant | 6 | 0 | The study involves medical cannabis (THC) and mentions a PK-PD analysis, but the evidence provided contains no quantitative PK parameter values (CL, V, ka, t1/2) to extract, only qualitative observations about peak times and levels. |
| popPK | Hartley_2023 | irrelevant | 3 | 0 | The study is a pharmacodynamic/toxicological study of driving impairment that relies on a previously published PK model (reference 9) and only reports PD parameters (EC50, onset time) rather than quantitative PK disposition parameters (CL, V, ka) for THC. |
| popPK | Hatch_2024 | irrelevant | 0 | 0 | The paper is a behavioral survey study regarding HIV prevention (PrEP) and does not report any pharmacokinetic parameters for medical cannabis. |
| popPK | Hill_2024 | irrelevant | 0 | 0 | This is a meta-analysis of clinical trial outcomes for PTSD treatment, containing no pharmacokinetic data for medical cannabis. |
| popPK | Hillard_1986 | irrelevant | 0 | 0 | The study investigates in vitro receptor coupling and adenylate cyclase activity, providing no pharmacokinetic parameters (CL, V, ka, etc.) for medical cannabis. |
| popPK | Huang_2022 | relevant | 9 | 0 | The paper describes the development of population PK models for cannabis components (THC and metabolites) in humans, but the evidence text only reports a specific cutoff value for biomarker stratification, not the underlying numeric PK parameter estimates (e.g., CL, V) for the drug itself. |
| popPK | Jacobson_2021 | irrelevant | 0 | 0 | The study investigates FAAH enzyme levels in the brain using a radioligand ([11C]CURB), not the pharmacokinetic disposition parameters (CL, V, etc.) of medical cannabis itself. |
| popPK | Jankie_2023 | irrelevant | 0 | 0 | The paper is a survey of medical students' knowledge and attitudes regarding cannabis, not a pharmacokinetic study, and contains no quantitative disposition parameters. |
| popPK | Janssens_2020 | irrelevant | 0 | 0 | The study reports in vitro receptor-binding and functional activity (EC50, efficacy) of synthetic cannabinoids, not pharmacokinetic parameters like clearance or volume. |
| popPK | Janssens_2024 | irrelevant | 0 | 0 | The study is an in vitro receptor assay (β-arrestin2 recruitment) investigating intrinsic activity and abuse potential, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Kalaba_2022 | irrelevant | 0 | 0 | The study is an observational analysis of user preferences, symptom severity, and dosage patterns, containing no pharmacokinetic parameter estimation (e.g., CL, Vd) or quantitative disposition data. |
| popPK | Kirkland_2023 | irrelevant | 0 | 0 | The study investigates the effects of N-acetylcysteine on neurometabolites in adolescents who use alcohol and cannabis, but it does not report pharmacokinetic parameters for medical_cannabis. |
| popPK | Knerich_2019 | irrelevant | 0 | 0 | This is a social network epidemiology study analyzing substance use patterns in a marginalized population, not a pharmacokinetic study of medical cannabis. |
| popPK | Kuhathasan_2021 | irrelevant | 0 | 0 | The paper is a naturalistic study of self-reported efficacy of cannabis for insomnia and does not contain any pharmacokinetic or pharmacodynamic disposition parameters. |
| popPK | Lalovic_2022 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics and pharmacodynamics of oxycodone, not medical cannabis (cannabis is mentioned only as a covariate for pain response). |
| popPK | Li_2023 | irrelevant | 0 | 0 | The study is an in vitro hepatotoxicity and transcriptomic analysis reporting EC50 for cytotoxicity, not a pharmacokinetic study with disposition parameters (CL, V, etc.). |
| popPK | Liyanage_2023 | relevant | 10 | 0 | The study develops a population PK model for inhaled medical cannabis (THC) in humans, but the specific numeric parameter values are not present in the provided text, likely residing in supplementary material or figures. |
| popPK | Lowe_2017 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological/antiviral assay measuring viral replication inhibition (EC50/IC50) and does not report pharmacokinetic disposition parameters (CL, V, t1/2) for cannabidiol or medical cannabis. |
| popPK | Lu_2026 | irrelevant | 3 | 2 | This is a systematic review summarizing existing models and reporting ranges of variability parameters rather than deriving new quantitative PK parameters for a specific study cohort. |
| popPK | Luba_2024 | irrelevant | 0 | 0 | The study evaluates the abuse potential of lenabasum (a synthetic CB2 agonist) and uses nabilone as a comparator, not medical_cannabis as the subject drug, and no cannabis PK parameters are reported. |
| popPK | Luo_2022 | irrelevant | 0 | 0 | The study is a neuroimaging analysis of brain volume changes, not a pharmacokinetic study. |
| popPK | Lynch_2025 | irrelevant | 0 | 0 | The paper is a behavioral intervention study on substance use frequency and does not report any pharmacokinetic parameters. |
| popPK | Lötsch_2026 | irrelevant | 0 | 0 | The paper is a computational analysis of drug repurposing candidates for pain syndromes and does not contain pharmacokinetic studies or data for medical cannabis. |
| popPK | Martin_2021 | irrelevant | 0 | 0 | The paper is an observational study on the clinical effects of medicinal cannabis on anxiety and depression, containing no pharmacokinetic parameters. |
| popPK | Matallana_2026 | irrelevant | 0 | 0 | The paper is a computational study on acetylcholinesterase inhibitors (Alzheimer's disease) and does not report pharmacokinetic parameters for medical_cannabis. |
| popPK | Milloy_2015 | irrelevant | 0 | 0 | The study investigates the association between cannabis use and HIV viral load, reporting no pharmacokinetic parameters (CL, V, etc.) for the drug itself. |
| popPK | Mok_2023 | irrelevant | 0 | 0 | The study is a behavioral cohort analysis of harm reduction practices and does not report any pharmacokinetic parameters. |
| popPK | Mosley_2023 | irrelevant | 2 | 0 | The study is a clinical efficacy trial for Tourette syndrome that correlates tic scores with plasma metabolite levels but does not report pharmacokinetic parameters (CL, V, ka, etc.) or a PK model. |
| popPK | Murataeva_2012 | irrelevant | 0 | 0 | This is a mechanistic electrophysiology study of a synthetic cannabinoid ligand (JWH015) on receptors, not a pharmacokinetic study reporting disposition parameters for medical cannabis. |
| popPK | Ovidi_2022 | irrelevant | 0 | 0 | The paper describes the chemical composition and in vitro cytotoxicity of essential oils from hemp and hop, not the pharmacokinetics of medical cannabis. |
| popPK | Page_2024 | irrelevant | 0 | 0 | The study is an in vitro electrophysiology experiment examining the mechanism of action of CBD on HCN4 ion channels, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Poceviciute_2026 | irrelevant | 1 | 0 | The study is a behavioral pharmacology experiment in rats assessing alcohol consumption and side effects, not a pharmacokinetic study, and it does not report quantitative disposition parameters like clearance or volume for medical cannabis or its components. |
| popPK | Ravula_2019 | relevant | 9 | 0 | The paper describes a three-compartment PK model for THC (medical cannabis) in rats, but no specific numeric parameter values are present in the provided evidence. |
| popPK | Reddon_2021 | irrelevant | 0 | 0 | The paper is an epidemiological study analyzing the association between cannabis use frequency and injection drug use behavior; it contains no pharmacokinetic parameters or data for medical_cannabis. |
| popPK | Romo_2026 | irrelevant | 0 | 0 | The study is a behavioral analysis of addiction severity in ADHD and does not contain any pharmacokinetic data for medical cannabis. |
| popPK | Saddam_2026 | irrelevant | 0 | 0 | The paper is a review of herbal nanotechnology for UTIs and does not report pharmacokinetic parameters for medical cannabis. |
| popPK | Santander_2026 | irrelevant | 2 | 0 | The paper is a conceptual review of immunological effects and does not report original quantitative PK parameters (CL, V, etc.) for medical cannabis/CBD; it notes PK data is often "not reported" (NR) in the reviewed studies. |
| popPK | Sarris_2020 | irrelevant | 0 | 0 | The paper is a systematic review of clinical trials for psychiatric disorders and does not report quantitative pharmacokinetic disposition parameters (CL, V, ka, etc.) for medical cannabis. |
| PGx | Sarris_2020 | not_relevant | 0 | 0 | The paper is a systematic review of clinical efficacy in psychiatric disorders and mentions pharmacogenomics only as a general prescription consideration without reporting specific quantitative effects of gene variants on PK/PD parameters. |
| popPK | Schaefer_2018 | relevant | 9 | 3 | The paper is a population-toxicokinetic study of medical cannabis (THC) in pigs reporting compartmental model parameters (3-compartment, F values, Tmax, Cmax), but the specific PK parameter values (CL, V, ka) are not explicitly listed in the provided text, likely residing in figures or supplementary data. |
| popPK | Schoedel_2018 | relevant | 8 | 1 | The study reports the collection of pharmacokinetic parameters for the subject drug (CBD/medical_cannabis) in humans, but no quantitative values are present in the provided evidence, likely residing in tables or figures not included. |
| popPK | Schoeler_2016 | irrelevant | 0 | 0 | The paper is a meta-analysis of the effects of cannabis use on memory function (cognitive outcomes) and does not report any pharmacokinetic parameters such as clearance, volume of distribution, or half-life. |
| popPK | Schulte_2026 | irrelevant | 2 | 5 | The study reports AUC values and metabolic ratios for THC and its metabolites after cannabis consumption, but it lacks standard compartmental population PK parameters such as clearance, volume of distribution, or absorption rate constants, and does not provide a PK model. |
| popPK | Scott_2018 | irrelevant | 0 | 0 | The paper is a systematic review of cognitive functioning associated with cannabis use and does not report pharmacokinetic parameters. |
| popPK | Sherman_2023 | irrelevant | 0 | 0 | The study investigates reward dysfunction and cortisol responses in patients with cannabis use disorder, not the pharmacokinetics of cannabis or its metabolites. |
| popPK | Shrier_2023 | irrelevant | 0 | 0 | The study investigates behavioral outcomes (mindfulness and cannabis desire) in a cannabis use intervention trial, not pharmacokinetic parameters. |
| popPK | Shrier_2024 | irrelevant | 0 | 0 | The paper is a clinical trial protocol regarding alcohol screening and intervention in adolescents, containing no pharmacokinetic data for medical cannabis. |
| popPK | Shu_2024 | irrelevant | 0 | 0 | The paper focuses on behavioral pharmacodynamics and receptor binding (EC50) in mice and rats, not on the pharmacokinetic parameters (CL, V, ka) of CBD. |
| popPK | Silmore_2021 | irrelevant | 2 | 0 | The paper is a systematic review of food effects on CBD, reporting qualitative observations of bioavailability and variability without providing specific quantitative PK parameter values (CL, V, ka, etc.) in the evidence. |
| popPK | Skrzynski_2026 | irrelevant | 0 | 0 | This is an observational study comparing survey metrics for cannabis use against biomarker levels, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Smith_2025 | irrelevant | 0 | 0 | The paper investigates the relationship between substance use intensity/frequency and suicidal ideation in psychiatric patients, rather than the pharmacokinetics of medical cannabis. |
| popPK | Socías_2021 | irrelevant | 0 | 0 | The paper is an epidemiological study assessing the association between cannabis use and fentanyl exposure, reporting no pharmacokinetic parameters such as clearance or volume. |
| popPK | Sokolovsky_2024 | irrelevant | 0 | 0 | The study investigates survey compliance and response consistency in a behavioral study, containing no pharmacokinetic data or disposition parameters for medical cannabis. |
| popPK | Solomon_2026 | irrelevant | 0 | 0 | The paper is a pharmacodynamics/behavioral study in mice evaluating pain and side effects, reporting no pharmacokinetic parameters (CL, V, etc.). |
| popPK | Stevens_2022 | irrelevant | 0 | 0 | The paper is a behavioral/psychological study on alcohol and cannabis use motives in college students and contains no pharmacokinetic data, parameters, or numeric values for medical cannabis. |
| popPK | Stevens_2026 | irrelevant | 0 | 0 | The paper is a meta-analysis regarding the association between cannabis use and the age of psychosis onset, containing no pharmacokinetic parameters. |
| popPK | Sznitman_2021 | irrelevant | 0 | 0 | This is a behavioral/clinical study on pain and medical cannabis use patterns in chronic pain patients, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Talath_2026 | irrelevant | 0 | 0 | The paper is a review of natural supplements (curcumin, quercetin, etc.) in breast cancer and does not report pharmacokinetic parameters for medical cannabis. |
| popPK | Tatar_2022 | irrelevant | 0 | 0 | The paper is a protocol for a behavioral intervention study regarding cannabis use in psychosis and does not report any pharmacokinetic parameters. |
| popPK | Topal_2021 | irrelevant | 0 | 0 | The study is an in vitro electrophysiological investigation of CBD's effects on cardiac ion channels and does not report pharmacokinetic parameters. |
| popPK | Udoh_2025 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study focusing on receptor activity (CB2, TRPA1) and does not report any pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Wade_2023 | irrelevant | 0 | 0 | The study investigates the relationship between environmental cannabis exposure and cognitive function in youth, not the pharmacokinetics of cannabis. |
| popPK | Watts_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a PET radioligand ([11C]CURB) to image FAAH in patients with psychosis, rather than reporting pharmacokinetic parameters for medical cannabis. |
| popPK | Wijk_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of tuberculosis drugs (rifampicin, isoniazid, pyrazinamide, ethambutol), and while cannabis use was recorded as a covariate, no PK parameters for medical cannabis were reported. |
| popPK | Winkler_2025 | irrelevant | 0 | 0 | This is a clinical trial assessing the efficacy of CBD on psychological distress (stress, depression, anxiety) and does not report any pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Wolowich_2019 | relevant | 9 | 2 | The paper describes a PK study of THC in humans with models, but the evidence provided is an abstract that contains no numeric parameter values (CL, V, ka, etc.). |
| popPK | Xiong_2011 | irrelevant | 0 | 0 | The study is a mechanistic in vitro investigation of receptor interactions (5-HT3A inhibition) and does not report population pharmacokinetic parameters. |
| popPK | de_2017 | irrelevant | 0 | 0 | The paper is a randomized controlled trial of a social intervention for homeless people and does not report any pharmacokinetic parameters for medical cannabis. |
| popPK | de_2022 | irrelevant | 0 | 0 | The paper is a longitudinal study on community-based substance use treatment outcomes and does not report any pharmacokinetic parameters for medical cannabis. |
| popPK | de_2026 | irrelevant | 0 | 0 | The paper is a meta-analysis of caffeine's ergogenic effects in rodents and does not study medical_cannabis or report pharmacokinetic parameters for it. |
| popPK | van_2023 | irrelevant | 0 | 0 | The paper is a clinical trial protocol for pain management and adverse effects, reporting no pharmacokinetic parameters for medical_cannabis. |
| popPK | van_2024 | irrelevant | 0 | 0 | The study is a clinical trial assessing adverse effects and pain relief outcomes, reporting no quantitative pharmacokinetic parameters (CL, V, etc.) for medical cannabis. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmedical_cannabis%5D&amp;body=Drug%3A%20medical_cannabis%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_medical_cannabis%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-13 08:10 UTC</sub>
