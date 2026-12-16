<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Safflower oil&quot;}]"></div>

# Safflower oil

- **generic name:** Safflower oil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB09446](https://go.drugbank.com/drugs/DB09446) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Safflower">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span> | [Gillis_1994_threshold_current](drugs/drug_safflower_oil/pd_Gillis_1994_threshold_current.md) | threshold current · model not identified | — | Gillis AM et al., Influence of dietary fat on the pharmac…, The Journal of pharmacology… (1994) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 00:16 | 7:55 | 0/0/0 | 1/0/0 | 0/0/0 | 350,316/13,236 | einfracz / qwen3.8-27b | 8 | 7/1 | 8/0 | 0 |

## Coverage

- **PubMed hits:** 63 matched, 80 returned
- **screened:** 7  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Kaminski_1983.pdf` | Kaminski MV et al., Comparative study of clearance of 10% a…, JPEN. Journal of parenteral… (1983) | popPK | 8 | [10.1177/0148607183007002126](https://doi.org/10.1177/0148607183007002126) | [6406698](https://pubmed.ncbi.nlm.nih.gov/6406698) | The study reports on the clearance of safflower oil emulsion in humans, but the specific numeric parameter values are not provided in the extracted evidence text. |
| `Gillis_1992.pdf` | Gillis AM et al., Influence of dietary fat on the pharmac…, Circulation (1992) | pd | 4 | [10.1161/01.cir.85.4.1501](https://doi.org/10.1161/01.cir.85.4.1501) | [1555290](https://www.ncbi.nlm.nih.gov/pubmed/1555290) | metadata signals extractable PD data (concentration-effect) |

<sub>queue written 2026-12-13 00:15 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Agarwal_2024 | not_relevant | 0 | 0 | The paper studies the effect of Fmo3 genotype on the toxicity and metabolism of the toxicant PCB 126, where safflower oil is merely mentioned as the vehicle. |
| popPK | Attarwala_2020 | irrelevant | 0 | 0 | Safflower oil is used only as a carrier/emulsion component for siRNA delivery, not as the subject drug for PK characterization. |
| popPK | Axelrod_1994 | irrelevant | 0 | 0 | Safflower oil is used only as a placebo/comparator in a study of omega-3 fatty acids, and no pharmacokinetic parameters are reported. |
| popPK | Baldin_2022 | irrelevant | 0 | 0 | The study investigates the ruminal biohydrogenation kinetics of fatty acids in cows, where safflower oil is used merely as a source of linoleic acid (18:2n-6) rather than being the subject of a population pharmacokinetic parameterization. |
| popPK | Bastiat_2010 | irrelevant | 0 | 0 | The study reports the pharmacokinetics of rivastigmine (the drug) using safflower oil as a carrier/excipient in an organogel, rather than reporting PK parameters for safflower oil itself. |
| popPK | Beli_2008 | irrelevant | 0 | 0 | The study focuses on immunology and viral clearance in mice, where safflower oil is used only as a dietary component for control groups, not as a subject drug for pharmacokinetic analysis. |
| popPK | Bivins_1980 | irrelevant | 0 | 0 | The study is a clinical safety and effectiveness trial for essential fatty acid deficiency and does not report pharmacokinetic parameters such as clearance, volume of distribution, or half-life for safflower oil. |
| popPK | Bivins_1983 | irrelevant | 0 | 0 | The study evaluates safflower oil as a nutritional component of parenteral nutrition and reports clinical safety and nitrogen balance, but does not provide quantitative pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Bookstaff_2004 | irrelevant | 0 | 0 | The study evaluates the safety of ethyl oleate using safflower oil as a control, and does not report pharmacokinetic parameters for safflower oil. |
| popPK | Boudreau_1991 | irrelevant | 0 | 0 | The study investigates eicosanoid biosynthesis and lipid ratios, using safflower oil only as a source of n-6 fatty acids, rather than modeling its pharmacokinetic parameters. |
| popPK | Burckart_1983 | relevant | 4 | 2 | The study reports pharmacokinetic data (clearance, peak concentrations) for safflower oil in neonates, but lacks formal compartmental model parameters (CL, Vd, ka) and numeric clearance values are not explicitly listed. |
| popPK | Butani_2003 | irrelevant | 0 | 0 | Safflower oil is used as a control/comparator diet in a nephrotoxicity study, and no pharmacokinetic parameters (CL, V, ka, etc.) for safflower oil are reported. |
| popPK | Cheng_2003 | irrelevant | 0 | 0 | The study investigates the chemopreventive effects of safflower oil derivatives on carcinogenesis in rats and does not report any pharmacokinetic parameters. |
| popPK | Crandall_1988 | irrelevant | 0 | 0 | The study is a pharmacodynamic assessment of alpha-adrenoceptor responses and blood pressure, not a pharmacokinetic study, and safflower oil is used as a dietary supplement rather than the subject of PK analysis. |
| popPK | DAmbola_1991 | irrelevant | 0 | 0 | The study investigates pulmonary bacterial clearance and inflammatory responses in neonatal rabbits using safflower oil as a dietary supplement, rather than measuring pharmacokinetic parameters for safflower oil itself. |
| popPK | Dworatzek_2004 | irrelevant | 0 | 0 | Safflower oil is used as a comparator fat in an oral fat tolerance test, not as the subject drug for pharmacokinetic parameter estimation. |
| PGx | Dworatzek_2004 | not_relevant | 0 | 0 | The study examines the effect of a gene variant on fat digestion/absorption in a physiological setting, not on a drug (safflower oil). |
| popPK | Eyjolfson_2004 | irrelevant | 0 | 0 | Safflower oil is used only as a placebo vehicle, and no pharmacokinetic parameters are reported. |
| popPK | Fichter_1997 | irrelevant | 0 | 0 | The study compares safflower and coconut oil as carriers for vitamin A in sheep, focusing on vitamin A recovery rather than the pharmacokinetic parameters of safflower oil itself. |
| popPK | Fortier_2023 | irrelevant | 0 | 0 | The paper describes an MRI physics method (MR-oximetry) using safflower oil only as a phantom material to simulate fat, not as a drug for pharmacokinetic analysis. |
| popPK | Gillis_1992 | irrelevant | 0 | 0 | no_text gate: only 99 chars of text extracted (&lt; 400) |
| popPK | Gillis_1994 | irrelevant | 0 | 0 | The study is a pharmacodynamic investigation of quinidine in rabbit hearts where safflower oil serves only as a dietary component (comparator) rather than the subject drug, and no PK parameters for safflower oil are reported. |
| popPK | Grimm_1994 | irrelevant | 0 | 0 | The study investigates the immunosuppressive effects of safflower oil on cardiac allograft survival in rats, not its pharmacokinetic parameters. |
| popPK | Grytten_2021 | irrelevant | 0 | 0 | The study reports changes in lipid and lipoprotein markers (outcomes) following supplementation with safflower oil, but does not report pharmacokinetic parameters (CL, V, ka, etc.) for the oil itself. |
| popPK | Hao_2026 | irrelevant | 0 | 0 | The paper focuses on the cytochrome P450 gene family and flavonoid biosynthesis in the safflower plant (*Carthamus tinctorius*), not the pharmacokinetics of safflower oil as a drug. |
| popPK | Haubold_2020 | irrelevant | 0 | 0 | The study investigates the metabolic and physiological effects of safflower oil on dairy cows (milk composition, inflammatory status) rather than modeling the pharmacokinetic disposition (CL, V, ka) of the drug itself. |
| popPK | Hirose_2002 | irrelevant | 0 | 0 | The paper is a chemoprevention study in rats investigating the effects of various compounds, including conjugated fatty acids derived from safflower oil, on carcinogenesis, but it does not report any pharmacokinetic parameters. |
| popPK | Ikeda_2001 | irrelevant | 1 | 0 | Safflower oil is used only as a dietary comparator to fish oil; the paper reports lipid metabolism outcomes rather than quantitative PK parameters (CL, V, ka) for safflower oil. |
| popPK | Jaradat_2024 | irrelevant | 0 | 0 | The study focuses on phytochemical profiling and in-vitro enzymatic/cytotoxic assays (lipase, amylase, DPPH) rather than pharmacokinetic disposition parameters. |
| popPK | Jiang_1993 | irrelevant | 1 | 0 | The study compares MCT and LCT emulsions for metabolic outcomes like ketone levels and nitrogen balance, but does not report quantitative pharmacokinetic parameters (CL, V, ka) for safflower oil. |
| popPK | Jin_2020 | irrelevant | 0 | 0 | The study reports PK parameters for active ingredients of Salvia miltiorrhiza and Carthamus tinctorius (safflower), not the drug safflower oil itself. |
| popPK | Kaminski_1983 | relevant | 8 | 2 | The study reports on the clearance of safflower oil emulsion in humans, but the specific numeric parameter values are not provided in the extracted evidence text. |
| popPK | Kimoto_2001 | irrelevant | 0 | 0 | The study is a carcinogenesis/chemoprevention study in rats, not a pharmacokinetic study, and reports no PK parameters. |
| popPK | Krul_2012 | irrelevant | 0 | 0 | Safflower oil is used only as a placebo vehicle in a study of fatty acid incorporation into red blood cells, with no pharmacokinetic parameters for the oil itself. |
| popPK | Laupsa-Borge_2023 | irrelevant | 0 | 0 | The paper is a clinical trial investigating the cardiometabolic effects of safflower oil (linoleic acid) intake, not a pharmacokinetic study; no clearance, volume, or rate parameters are reported. |
| popPK | Li_2014 | irrelevant | 0 | 0 | The paper is a systems pharmacology review/methodology study focused on herbal medicines for cardiovascular diseases and does not report quantitative PK parameters for safflower oil. |
| popPK | Li_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of salicylic acid (metabolite of acetylsalicylic acid) and its interaction with Danhong Injection, not on the PK parameters of safflower oil itself. |
| popPK | Li_2021 | irrelevant | 0 | 0 | The paper is a review of Xuebijing injection for sepsis and does not report pharmacokinetic parameters for safflower oil. |
| popPK | Ma_2015 | irrelevant | 2 | 0 | The study focuses on Hydroxysafflor yellow A (a safflower extract compound), not safflower oil, and only reports relative bioavailability percentages rather than quantitative PK parameters like clearance or volume. |
| popPK | MacLaren_1997 | irrelevant | 0 | 0 | The paper discusses the pharmacodynamic interaction between warfarin and intravenous lipid emulsions (specifically propofol/soybean oil), not the pharmacokinetics of safflower oil. |
| popPK | Mattes_2001 | irrelevant | 1 | 0 | The study investigates postprandial lipemic response (TAG concentrations) rather than reporting quantitative pharmacokinetic parameters (CL, V, t1/2) for safflower oil as a subject drug. |
| popPK | Mattes_2002 | irrelevant | 1 | 0 | The paper describes a physiological response (lipid release/circulating TAG levels) to dietary fat and safflower oil as a food/experimental agent, not a pharmacokinetic study of safflower oil as a drug with clearance or volume parameters. |
| popPK | McClead_1985 | irrelevant | 0 | 0 | The study reports clinical and biochemical outcomes (fatty acid levels) rather than pharmacokinetic parameters like clearance or volume of distribution. |
| PGx | Mohan_1991 | not_relevant | 0 | 0 | The paper studies metabolic responses to different dietary oils in rats, not the pharmacokinetic or pharmacodynamic effects of a drug modulated by a gene variant. |
| popPK | Nicolosi_1976 | irrelevant | 0 | 0 | Safflower oil is used as a dietary comparator in a lipid metabolism study, not as the subject drug for pharmacokinetic parameter estimation. |
| popPK | Nicolosi_1977 | irrelevant | 0 | 0 | The study focuses on triglyceride secretion rates and dietary effects in monkeys, not the pharmacokinetic disposition parameters (CL, V, ka) of safflower oil as a drug. |
| popPK | Nomeir_1998 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of the anti-HIV agent NSC 615985, not safflower oil. |
| popPK | Nykiforuk_2011 | irrelevant | 0 | 0 | The paper describes the expression of a protein in safflower seeds and does not report pharmacokinetic parameters for safflower oil. |
| popPK | Park_2003 | irrelevant | 0 | 0 | Safflower oil serves only as a placebo/comparator to omega-3 fatty acids, and no pharmacokinetic parameters are reported for it. |
| popPK | Phan_1999 | irrelevant | 0 | 0 | The study focuses on butterfat and chylomicron clearance; safflower oil is only mentioned as a comparator for cholesteryl ester clearance, not the subject drug. |
| popPK | Ramprasath_2015 | irrelevant | 0 | 0 | The paper is a nutritional intervention trial regarding cardiovascular risk factors and metabolic syndrome, not a pharmacokinetic study, and safflower oil is only a minor component of the control diet mixture. |
| popPK | Revskij_2019 | irrelevant | 0 | 0 | The paper investigates the effect of dietary fatty acids (including a small component of safflower oil) on red blood cell membrane composition and function in dairy cows, not the pharmacokinetics of safflower oil as a drug. |
| popPK | S_2014 | irrelevant | 0 | 0 | The study is a clinical trial assessing the therapeutic efficacy of safflower oil for phrynoderma and contains no pharmacokinetic parameters or modeling. |
| popPK | Sachan_2002 | irrelevant | 0 | 0 | The study investigates the effect of dietary safflower oil on ethanol metabolism in rats, not the pharmacokinetics of safflower oil as a drug. |
| popPK | Schwingshackl_2018 | irrelevant | 0 | 0 | The paper is a network meta-analysis of clinical trials examining the effects of dietary safflower oil on blood lipid markers (LDL-C, HDL-C, etc.), not a pharmacokinetic study reporting clearance, volume of distribution, or half-life parameters. |
| popPK | Sheril_2009 | irrelevant | 0 | 0 | The study evaluates the effect of safflower oil as a dietary component on cholesterol metabolism in rats, not as a subject drug with pharmacokinetic parameters. |
| popPK | Shi_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of specific ingredients (e.g., HSYA) within Safflower Injection, not the pharmacokinetics of the drug "safflower_oil" itself. |
| popPK | Smits_2001 | irrelevant | 0 | 0 | This study is a toxicological investigation of PCB immunotoxicity in birds, where safflower oil is used only as an inert vehicle for the PCB mixture, and no pharmacokinetic parameters for safflower oil are reported. |
| popPK | Somers_1994 | irrelevant | 0 | 0 | The study is an immunological investigation of TNF-alpha production in mice, where safflower oil is used only as a dietary control for n-6 fatty acids and not as a drug subject to pharmacokinetic analysis. |
| popPK | Spann_1987 | irrelevant | 0 | 0 | The study measures metabolic effects (lipoprotein levels) of safflower oil as a dietary intervention, not pharmacokinetic parameters (CL, V, t1/2) of the drug itself. |
| popPK | Tang_2011 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of hydroxysafflor yellow A (a flavonoid glycoside), which is a different chemical entity than the lipid drug safflower oil (safflower_oil). |
| popPK | Tomassetti_1989 | irrelevant | 1 | 0 | The study reports plasma triglyceride levels (safety/pharmacodynamic observation) rather than pharmacokinetic parameters (CL, V, ka) or compartmental models for safflower oil. |
| popPK | Tong_2021 | irrelevant | 1 | 0 | The study investigates the pharmacokinetics of specific safflower extracts (containing HSYA and ASYB) rather than the drug safflower oil itself, and no numeric PK parameter values (CL, V, t1/2) are present in the evidence. |
| popPK | Tso_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of lutein, with safflower oil serving only as a vehicle or comparator lipid, not the subject drug. |
| popPK | Turner_1981 | irrelevant | 0 | 0 | The study measures LDL kinetics, not the pharmacokinetic parameters (CL, V, ka, etc.) of safflower oil as a drug subject. |
| popPK | Umeda-Sawada_2006 | irrelevant | 0 | 0 | The study is a dietary trial measuring fatty acid incorporation and metabolic effects in rats, not a pharmacokinetic study of safflower oil disposition parameters. |
| popPK | Umer_2026 | irrelevant | 0 | 0 | The paper describes the synthesis of sulfur copolymers from safflower oil for wastewater treatment, not a pharmacokinetic study of safflower oil in a biological system. |
| popPK | Upadhyay_2025 | irrelevant | 0 | 0 | The paper is a mechanistic study on the effects of cannabis smoke and safflower oil diet on inflammation in mice, containing no pharmacokinetic parameters for safflower oil. |
| popPK | Wainwright_1992 | irrelevant | 0 | 0 | The study is a nutritional/toxicological assessment of fatty acid ratios on brain development, not a pharmacokinetic study of safflower oil. |
| popPK | Wang_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Huangqi-Honghua extract components (e.g., hydroxysafflor yellow A) in rats, not safflower oil. |
| popPK | Yao_2021 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of hydroxysafflor yellow A (HSYA), not safflower oil. |
| popPK | Yao_2026 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of 6-Hydroxykaempferol-3,6-Diglucoside, a specific flavonoid constituent, not the lipid drug "safflower oil" itself. |
| popPK | Yue_2016 | irrelevant | 0 | 0 | The study focuses on the metabolism of anhydrosafflor yellow B, a different compound, and does not report pharmacokinetic parameters for safflower oil. |
| popPK | Yun_1991 | irrelevant | 0 | 0 | The study uses safflower oil as a caloric control to assess the effects of fish oil on graft arteriosclerosis in rabbits, and does not report any pharmacokinetic parameters for safflower oil. |
| popPK | Zhao_2018 | irrelevant | 0 | 0 | The study focuses on Hydroxysafflor yellow A (a flavonoid), not safflower oil, and reports only bioavailability fold-increase without quantitative PK parameters. |
| popPK | Zhao_2019 | irrelevant | 1 | 0 | The study investigates pharmacokinetic components of herbal extracts (Danshen and Honghua) such as hydroxysafflor yellow A, not the drug safflower oil itself. |
| popPK | Zhao_2020 | irrelevant | 0 | 0 | The study is a systematic review of Hydroxysafflor Yellow A (a specific compound), not the whole drug safflower oil, and contains no original quantitative pharmacokinetic parameter values. |
| popPK | de_2005 | irrelevant | 0 | 0 | The study is a nutritional/metabolic investigation in hamsters regarding CETP and lipoprotein levels, and it does not report any pharmacokinetic parameters (CL, V, ka, etc.) for safflower oil. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsafflower_oil%5D&amp;body=Drug%3A%20safflower_oil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_safflower_oil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
