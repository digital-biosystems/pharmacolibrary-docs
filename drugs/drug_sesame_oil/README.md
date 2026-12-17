<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Sesame oil&quot;}]"></div>

# Sesame oil

- **generic name:** Sesame oil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11172](https://go.drugbank.com/drugs/DB11172) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Sesame_oil">Wikipedia</a></small></p>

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
| 2026-12-15 11:47 | 19:30 | 0/0/0 | 0/0/0 | 0/0/0 | 795,343/22,969 | einfracz / qwen3.8-27b | 24 | 18/6 | 24/0 | 0 |

## Coverage

- **PubMed hits:** 111 matched, 122 returned
- **screened:** 24  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Kopec_2010.pdf` | Kopec AK et al., Automated dose-response analysis and co…, Toxicological sciences : an… (2010) | pd | 5 | [10.1093/toxsci/kfq236](https://doi.org/10.1093/toxsci/kfq236) | [20702594](https://www.ncbi.nlm.nih.gov/pubmed/20702594) | metadata signals extractable PD data (sigmoid) |
| `Chin_1990.pdf` | Chin JP et al., Effect of long-term administration of t…, Clinical and experimental p… (1990) | pd | 4 | [10.1111/j.1440-1681.1990.tb01271.x](https://doi.org/10.1111/j.1440-1681.1990.tb01271.x) | [2176938](https://www.ncbi.nlm.nih.gov/pubmed/2176938) | metadata signals extractable PD data (EC50) |
| `Mahendra_2015.pdf` | Mahendra Kumar C et al., Bioactive lignans from sesame (Sesamum…, Journal of food science and… (2015) | pd | 4 | [10.1007/s13197-014-1334-6](https://doi.org/10.1007/s13197-014-1334-6) | [25892793](https://www.ncbi.nlm.nih.gov/pubmed/25892793) | metadata signals extractable PD data (IC50) |
| `Tavakoli_2019.pdf` | Tavakoli J et al., Antioxidant activity of Pistacia atlant…, Journal of food science and… (2019) | pd | 4 | [10.1007/s13197-019-04004-0](https://doi.org/10.1007/s13197-019-04004-0) | [31749481](https://www.ncbi.nlm.nih.gov/pubmed/31749481) | metadata signals extractable PD data (EC50) |
| `Yasuda_2012.pdf` | Yasuda K et al., Comparison of metabolism of sesamin and…, Drug metabolism and disposi… (2012) | pgx | 5 | [10.1124/dmd.112.045906](https://doi.org/10.1124/dmd.112.045906) | [22752007](https://www.ncbi.nlm.nih.gov/pubmed/22752007) | metadata signals extractable PGX data (CYP2C9) |

<sub>queue written 2026-12-15 11:46 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Amory_2003 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of testosterone-triglyceride conjugate (TTC) and testosterone undecanoate, with sesame oil serving only as the vehicle for administration, not as the subject drug. |
| popPK | Back_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of fenofibrate/fenofibric acid, and sesame oil is only mentioned as a minor ingredient in the test meals, not as the subject drug. |
| PGx | Brayboy_2018 | not_relevant | 0 | 0 | The paper studies the effect of ovarian hormones on transporter expression in mice and uses sesame oil only as a vehicle control, not as the drug of interest for pharmacogenomic analysis. |
| popPK | Burgoon_2009 | irrelevant | 0 | 0 | The study is a toxicogenomics analysis of TCDD and TCDF in mice where sesame oil is used only as a vehicle, with no pharmacokinetic parameters reported for sesame oil. |
| popPK | Chambon_1975 | irrelevant | 0 | 0 | The paper discusses the pharmacodynamics of norethisterone and ethinyl estradiol in rats, with no mention of sesame oil or its pharmacokinetics. |
| popPK | Chien_1990 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of phenylephrine, using sesame oil only as a vehicle for a prodrug suspension, not as the subject drug. |
| popPK | Chien_2005 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ethanol (alcohol) in lactating mothers, with sesame oil serving only as a flavoring agent in the diet, not as the subject drug. |
| popPK | Chin_1990 | irrelevant | 0 | 0 | Sesame oil is used only as a vehicle control for testosterone oenanthate, and no pharmacokinetic parameters for sesame oil are reported. |
| popPK | DSouza_2004 | irrelevant | 0 | 0 | Sesame oil is used only as a vehicle for drug administration, not as the subject of pharmacokinetic analysis. |
| popPK | Deol_2026 | irrelevant | 0 | 0 | The paper is a review of sesamol (a metabolite/constituent of sesame oil) focusing on mechanisms and therapeutic perspectives, and it does not report original quantitative pharmacokinetic parameter values (CL, V, etc.) for sesame oil. |
| popPK | Dinu_2025 | irrelevant | 0 | 0 | The paper is a review of sulfonylureas and antioxidants, where sesame oil is mentioned only as a comparator or co-administered agent in diabetes studies, not as the subject of a pharmacokinetic analysis. |
| popPK | Doktorcik_1986 | irrelevant | 0 | 0 | Sesame oil is used only as a vehicle for intrauterine injection to assess prostaglandin levels, not as the subject drug for pharmacokinetic analysis. |
| popPK | Doskey_2020 | irrelevant | 0 | 0 | The study investigates the toxicological effects of TCDD on lipid metabolism in rats, using sesame oil only as a vehicle, and does not report pharmacokinetic parameters for sesame oil. |
| popPK | EFSA_2019 | irrelevant | 0 | 0 | The paper is a risk assessment of quinolizidine alkaloids in lupins and does not involve sesame oil or its pharmacokinetics. |
| popPK | EFSA_2023 | irrelevant | 0 | 0 | The paper is a risk assessment for bisphenol A (BPA) and does not contain pharmacokinetic data for sesame oil. |
| popPK | EFSA_2024 | irrelevant | 0 | 0 | The paper is a risk assessment for tetrabromobisphenol A (TBBPA) and does not involve sesame oil or its pharmacokinetics. |
| popPK | EFSA_2025 | irrelevant | 0 | 0 | The paper concerns the toxicology and food occurrence of Δ8-THC, not the pharmacokinetics of sesame oil. |
| popPK | El-Say_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for valsartan, using sesame oil only as an excipient in the formulation, not as the subject drug. |
| popPK | Emons_1982 | irrelevant | 0 | 0 | Sesame oil is used only as a vehicle for catecholestrogens, not as the subject drug for PK parameter extraction. |
| popPK | Engeli_2025 | irrelevant | 0 | 0 | The paper is a review of Cannabidiol (CBD) safety and efficacy, where sesame oil is mentioned only as the vehicle for the drug Epidyolex, not as the subject of pharmacokinetic analysis. |
| popPK | Eroschenko_1990 | irrelevant | 0 | 0 | The study investigates the morphological and biochemical effects of the pesticide methoxychlor in mice, using sesame oil only as a vehicle, and does not report any pharmacokinetic parameters for sesame oil. |
| PGx | Fallah_2024 | not_relevant | 0 | 0 | The study investigates the effect of a gene variant on cardiometabolic biomarkers (lipids, glucose) in response to dietary oil intake, not the pharmacokinetics or pharmacodynamics of sesame oil as a drug. |
| popPK | Fazel_2009 | irrelevant | 0 | 0 | The study is an in-vitro antioxidant stability test in a fish oil model system, not a pharmacokinetic study of sesame oil as a drug. |
| popPK | Gaekens_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of nalmefene prodrugs, with sesame oil serving only as the vehicle for intramuscular administration. |
| popPK | Golombek_2020 | irrelevant | 0 | 0 | The paper is a review on the degradation of cannabidiol (CBD) into THC and does not contain pharmacokinetic data for sesame oil. |
| popPK | Gupta_2026 | irrelevant | 0 | 0 | Sesame oil is used as a formulation excipient for the atovaquone prodrug, not as the subject drug for pharmacokinetic analysis. |
| popPK | HOSHINO_1964 | irrelevant | 0 | 0 | no_text gate: only 80 chars of text extracted (&lt; 400) |
| popPK | Hamilton_1993 | irrelevant | 0 | 0 | Sesame oil is used as a vehicle/deciduogenic stimulus in a physiological study of uterine fluid volume and blood flow, not as a subject drug for pharmacokinetic parameter estimation. |
| popPK | Hamilton_1994 | irrelevant | 0 | 0 | Sesame oil is used as a stimulus for the decidual reaction, not as the subject drug for pharmacokinetic analysis. |
| popPK | Hsu_2006 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of sesamol (a sesame oil lignan) on oxidative stress and organ injury, not the pharmacokinetic parameters of sesame oil. |
| popPK | Inskeep_1995 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of CP-105,191, with sesame oil used only as a vehicle/comparator to assess food effects, not as the subject drug. |
| popPK | Intharit_2025 | irrelevant | 0 | 0 | The study is a formulation development and in-vitro release study for a herbal extract where sesame oil is used as an excipient, not a pharmacokinetic study of sesame oil. |
| popPK | Izgelov_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cannabidiol (CBD) using sesame oil as a vehicle/comparator, not sesame oil as the subject drug. |
| popPK | Izgelov_2020_2 | irrelevant | 0 | 0 | Sesame oil is used as an excipient/vehicle in the formulation, not as the subject drug for which pharmacokinetic parameters are being reported. |
| popPK | Izgelov_2020_3 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cannabidiol (CBD), with sesame oil serving only as a vehicle/comparator, not as the subject drug. |
| popPK | Jan_2012 | irrelevant | 2 | 0 | The study focuses on tissue distribution and in vitro CYP inhibition of sesaminol (a constituent of sesame oil) rather than reporting quantitative population pharmacokinetic parameters (CL, V, ka) for sesame oil itself. |
| PGx | Jan_2012 | not_relevant | 0 | 0 | The study examines the tissue distribution and CYP inhibition of sesaminol in rats but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Jann_1985 | irrelevant | 0 | 0 | The paper reviews the pharmacokinetics of depot antipsychotics (e.g., fluphenazine) where sesame oil is merely the solvent vehicle, not the subject drug. |
| popPK | Jelínek_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Cannabidiol (CBD), using sesame oil only as a formulation excipient/comparator, not as the subject drug. |
| popPK | Jia_2008 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of gossypol and its analogs, with sesame oil serving only as a vehicle/formulation comparator, not the subject drug. |
| popPK | Jäger_2008 | irrelevant | 0 | 0 | Sesame oil is used only as a vehicle for betulin, not as the subject drug. |
| popPK | Kang_2000 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of antioxidant properties, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Kim_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of rotigotine, using sesame oil only as a vehicle/comparator, not as the subject drug. |
| popPK | Kim_2025 | irrelevant | 0 | 0 | The study is a safety assessment of a turmeric-boswellia-sesame oil formulation and does not report any pharmacokinetic parameters for sesame oil. |
| popPK | Kinsale_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of islatravir (ISL), where sesame oil is only mentioned as an excipient in the implant formulation, not as the subject drug. |
| popPK | Kok_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of cannabidiol (CBD), with sesame oil used only as a comparator vehicle (SO-CBD) rather than the subject drug. |
| popPK | Kopec_2008 | irrelevant | 0 | 0 | The study is a toxicogenomic analysis of PCB126 and TCDD in mice, where sesame oil is used only as a vehicle, and no pharmacokinetic parameters for sesame oil are reported. |
| popPK | Kopec_2010 | irrelevant | 0 | 0 | The study focuses on the toxicogenomic effects of TCDD, TCDF, and PCB126 in mice, using sesame oil only as a vehicle control without reporting any pharmacokinetic parameters for sesame oil itself. |
| popPK | Kopec_2010_2 | irrelevant | 0 | 0 | The study is a toxicogenomic analysis of PCB153 in mice where sesame oil is used only as a vehicle, with no pharmacokinetic parameters reported for sesame oil. |
| popPK | Kopec_2011 | irrelevant | 0 | 0 | The study focuses on the toxicological and gene expression effects of TCDD and PCB153 in mice, using sesame oil only as a vehicle control, and does not report pharmacokinetic parameters for sesame oil. |
| popPK | Kulkarni_2026 | irrelevant | 0 | 0 | The paper is a systematic review of Ayurvedic interventions for insomnia and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for sesame oil. |
| popPK | Kuo_2020 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological investigation of ion channel modulation by sesamin and sesamolin, reporting no pharmacokinetic parameters (CL, V, ka, etc.) for sesame oil. |
| PGx | Kutanzi_2020 | not_relevant | 0 | 0 | The paper investigates drug-drug interactions between CBD and MSM in mice, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of sesame oil. |
| popPK | Kyle_1998 | irrelevant | 0 | 0 | The paper is a review of artemisinin derivatives for malaria treatment and mentions sesame oil only as a formulation vehicle, not as the subject drug for PK parameter extraction. |
| popPK | Larsen_2006 | irrelevant | 0 | 0 | The study is an in vitro formulation assessment of drug release from sesame oil, not a pharmacokinetic study of sesame oil as a subject drug. |
| popPK | Li_1998 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of artemisinin derivatives (e.g., dihydroartemisinin, artemether) in rats, where sesame oil is only mentioned as the vehicle for the formulation, not as the subject drug. |
| popPK | Li_1999 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug arteether, while sesame oil is only mentioned as the vehicle for administration. |
| popPK | Li_2017 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the drug dinalbuphine sebacate, where sesame oil is merely a formulation excipient/comparator, not the subject drug. |
| popPK | Li_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of "compound 12" (an anti-trypanosome agent), using sesame oil only as a vehicle/formulation, not as the subject drug. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics and mechanism of action of cipargamin against Babesia parasites, and sesame oil is only mentioned as a vehicle/comparator, with no PK parameters reported for it. |
| popPK | Lichtenecker_2025 | irrelevant | 0 | 0 | Sesame oil is used only as a vehicle for hormone administration, not as the subject drug for pharmacokinetic analysis. |
| popPK | Liu_2015 | irrelevant | 0 | 0 | The study investigates the therapeutic efficacy of sesame oil in a rat model of chronic kidney disease and reports renal function markers (e.g., creatinine clearance), but does not report pharmacokinetic parameters (CL, V, ka, t1/2) for sesame oil itself. |
| popPK | Lu_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics and mechanism of action of a traditional medicine formulation (Fufang Tongye Shaoshang You) in diabetic mice, with no pharmacokinetic parameters reported for sesame oil. |
| popPK | Luo_1997 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of fluphenazine decanoate, with sesame oil serving only as the vehicle for intramuscular administration, not as the subject drug. |
| popPK | Mahendra_2015 | irrelevant | 0 | 0 | no_text gate: only 131 chars of text extracted (&lt; 400) |
| popPK | Majdalawieh_2015 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cholesterol efflux and gene expression, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Makeen_2020 | irrelevant | 0 | 0 | The study is an in-vitro formulation and release study of Gefitinib nanoparticles where sesame oil is used as an excipient, not as the subject drug for pharmacokinetic analysis. |
| popPK | Makeen_2021 | irrelevant | 0 | 0 | The study is an in-vitro formulation and cytotoxicity study of imatinib-loaded nanostructured lipid carriers where sesame oil is used as a lipid excipient, not as the subject drug for pharmacokinetic analysis. |
| popPK | Medlock_1997 | irrelevant | 0 | 0 | The study investigates the developmental toxicity of toremifene in rats, using sesame oil only as a vehicle, and reports no pharmacokinetic parameters for sesame oil. |
| popPK | Miah_2026 | irrelevant | 0 | 0 | The paper is a scoping review on dietary modifications of antihypertensive drug efficacy (blood pressure outcomes), not a pharmacokinetic study of sesame oil. |
| popPK | Morgan_1983 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of a fluorescent cholesterol analog (cholesta-5,7,9-trien-3 beta-ol), not sesame oil, which is used only as the vehicle. |
| popPK | Mulukuri_2023 | irrelevant | 0 | 0 | The paper is a formulation and in vitro cytotoxicity study of an andrographolide emulgel where sesame oil is used only as an excipient, with no pharmacokinetic parameters reported. |
| popPK | Naeem_2021 | irrelevant | 0 | 0 | The study investigates antioxidant and analgesic effects, not pharmacokinetic parameters. |
| popPK | Nair_2023 | irrelevant | 0 | 0 | The paper is a review of formulation strategies for sesamol (a constituent of sesame oil) and does not report original quantitative pharmacokinetic parameters for sesame oil itself. |
| popPK | Nault_2015 | irrelevant | 0 | 0 | The study is a transcriptomic analysis of TCDD exposure in mice where sesame oil is used only as a vehicle, not as the subject drug for pharmacokinetic evaluation. |
| popPK | Niyomchai_2006 | irrelevant | 0 | 0 | Sesame oil is used only as a vehicle/comparator in a study of cocaine pharmacokinetics, not as the subject drug. |
| popPK | North_2009 | irrelevant | 0 | 0 | Sesame oil is used only as a vehicle for TCDD administration in an immunology study, with no pharmacokinetic parameters reported. |
| popPK | Ohmori_1997 | irrelevant | 0 | 0 | The study investigates the neurotoxicity of phenytoin (PHT) in mice, where sesame oil is used only as the vehicle/solvent, not as the subject drug. |
| popPK | Olechno_2025 | irrelevant | 0 | 0 | The paper is a review on mucoadhesive drug delivery systems for oral candidiasis and does not contain pharmacokinetic data for sesame oil. |
| popPK | Pang_1981 | irrelevant | 0 | 0 | Sesame oil is used only as a vehicle for the drug D 600 (methoxyverapamil), and the study focuses on blood pressure and vascular contractility, not the pharmacokinetics of sesame oil. |
| popPK | Pao_2005 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of sebacoyl dinalbuphine and nalbuphine, using sesame oil only as a vehicle/comparator, not as the subject drug. |
| popPK | Parivar_1992 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of human alpha 1-acid glycoprotein (AAG) in rats, using sesame oil only as the vehicle for the inducing agent (ethynyloestradiol), not as the subject drug. |
| popPK | Parra-Guillen_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of IL-12 and IFN-gamma in mice, not sesame oil. |
| popPK | Peng_2006 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of PD 0313052, using sesame oil only as a formulation vehicle/comparator, not as the subject drug. |
| popPK | Perry_1981 | irrelevant | 0 | 0 | Sesame oil is used only as a vehicle/comparator for estradiol benzoate in a behavioral/neuropharmacology study, with no pharmacokinetic parameters reported. |
| PGx | Ramezani-Jolfaie_2020 | not_relevant | 0 | 0 | The paper investigates the effect of a gene variant on metabolic responses to dietary oils, not the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Ramroudi_2022 | irrelevant | 0 | 0 | The paper investigates the physicochemical properties and oxidative stability of sesame oil during deep frying, not its pharmacokinetics. |
| popPK | Rao_1984 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of bromocriptine (a dopamine agonist) on hormone levels, using sesame oil only as a vehicle, and does not report pharmacokinetic parameters for sesame oil itself. |
| popPK | Rauhut_2018 | irrelevant | 0 | 0 | Sesame oil is used only as a vehicle/comparator for estradiol implantation in a behavioral study, with no pharmacokinetic parameters reported. |
| popPK | Rizov_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cannabidiol (CBD), with sesame oil serving only as a vehicle/formulation, not the subject drug. |
| popPK | Ryan_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cannabidiol (CBD), with sesame oil serving only as the vehicle/solvent, not the subject drug. |
| popPK | Sandhu_2015 | irrelevant | 0 | 0 | Sesame oil is used as a formulation excipient (lipid) for paclitaxel, not as the subject drug for pharmacokinetic analysis. |
| popPK | Schoenwald_1988 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of phenylephrine and its prodrug, using sesame oil only as a vehicle/comparator, not as the subject drug. |
| popPK | Schoepp_1987 | irrelevant | 0 | 0 | The study is a mechanistic in vitro investigation of angiotensin receptor signaling in rat pituitary slices, where sesame oil is used only as a vehicle control, not as the subject drug for pharmacokinetic analysis. |
| popPK | Sekiyama_1968 | irrelevant | 0 | 0 | no_text gate: only 53 chars of text extracted (&lt; 400) |
| popPK | Serrano-Rodríguez_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cannabigerol (CBG), where sesame oil is used only as a vehicle/formulation, not as the subject drug. |
| popPK | Serri_2025 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of gallstone dissolution efficacy, not a pharmacokinetic study, and reports no disposition parameters (CL, V, ka, etc.) for sesame oil. |
| popPK | Silmore_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of cannabidiol (CBD), where sesame oil is only mentioned as an excipient/formulation component, not as the subject drug. |
| popPK | Siriwarin_2016 | irrelevant | 0 | 0 | The study investigates the in-vitro anticancer mechanism of sesamol (a component of sesame oil) in lung cancer cells and does not report any pharmacokinetic parameters for sesame oil. |
| popPK | Slevin_1984 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of bleomycin (the subject drug), using sesame oil only as a vehicle/comparator formulation, and no numeric PK parameters are provided in the evidence. |
| popPK | Smilkstein_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the antimalarial prodrug ELQ-331, using sesame oil only as a formulation vehicle rather than as the subject drug. |
| popPK | Smith_2021 | irrelevant | 0 | 0 | Sesame oil is used only as a vehicle/comparator for cannabidiol, not as the subject drug for PK parameter estimation. |
| popPK | Soni_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of THC and CBD, using sesame oil only as a vehicle/comparator, not as the subject drug. |
| popPK | Stephens_2000 | irrelevant | 0 | 0 | The study is a behavioral pharmacology experiment in mice where sesame oil is used only as a vehicle for diazepam, with no pharmacokinetic parameters reported. |
| popPK | Sánchez_2023 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cannabidiol (CBD), with sesame oil serving only as a vehicle/formulation, not as the subject drug. |
| popPK | Tavakoli_2019 | irrelevant | 0 | 0 | The study focuses on the antioxidant activity and chemical properties of oils, not pharmacokinetics. |
| popPK | Théon_1996 | irrelevant | 0 | 0 | Sesame oil is used as a vehicle/formulation component for carboplatin, not as the subject drug for PK parameter extraction. |
| popPK | Trattner_2011 | irrelevant | 0 | 0 | The study investigates the effects of dietary sesamin and sesame oil on fatty acid profiles and gene expression in salmon, not the pharmacokinetic parameters (CL, V, etc.) of sesame oil. |
| popPK | Viala_1988 | irrelevant | 0 | 0 | Sesame oil is only the vehicle for fluphenazine decanoate, not the subject drug for which pharmacokinetic parameters are reported. |
| popPK | Wicks_1993 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of doramectin, with sesame oil serving only as a formulation vehicle/comparator, not as the subject drug. |
| popPK | Wu_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of cannabidiol (CBD), with sesame oil serving only as a comparator vehicle, not the subject drug. |
| popPK | Yamasaki_2000 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics (uterotrophic effect) of bisphenol A, using sesame oil only as a vehicle, and does not report pharmacokinetic parameters for sesame oil. |
| PGx | Yasuda_2012 | not_relevant | 2 | 5 | The paper describes the metabolic pathways of sesamin and episesamin and notes a difference in dicatechol formation in CYP2C19 ultra-rapid metabolizers, but it does not report a pharmacogenomic effect on a specific PK or PD parameter (e.g., AUC, Cmax, clearance) of sesame oil as a drug. |
| popPK | Yee_1988 | irrelevant | 0 | 0 | Sesame oil is used only as a vehicle for drug administration in a study of prostaglandin effects on alkaline phosphatase, with no pharmacokinetic parameters reported. |
| popPK | Yuan_2025 | irrelevant | 0 | 0 | The paper is a transcriptomic study using a graph neural network to analyze metabolic perturbations in mice treated with TCDD, where sesame oil is only mentioned as a vehicle, and no pharmacokinetic parameters for sesame oil are reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsesame_oil%5D&amp;body=Drug%3A%20sesame_oil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_sesame_oil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
