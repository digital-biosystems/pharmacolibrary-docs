<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Coconut oil&quot;}]"></div>

# Coconut oil

- **generic name:** Coconut oil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14322](https://go.drugbank.com/drugs/DB14322) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Coconut_oil">Wikipedia</a></small></p>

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
| 2026-12-12 13:38 | 11:39 | 0/0/0 | 0/0/0 | 0/0/0 | 454,463/12,248 | einfracz / qwen3.8-27b | 15 | 9/6 | 15/0 | 0 |

## Coverage

- **PubMed hits:** 72 matched, 62 returned
- **screened:** 15  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Panek_1985.pdf` | Panek RL et al., Modification of sympathetic neuronal fu…, The Journal of pharmacology… (1985) | pd | 5 |  | [4009483](https://www.ncbi.nlm.nih.gov/pubmed/4009483) | metadata signals extractable PD data (EC50) |
| `Wince_1982.pdf` | Wince LC et al., Developmental changes in the accumulati…, The Journal of pharmacology… (1982) | pd | 5 |  | [7057395](https://www.ncbi.nlm.nih.gov/pubmed/7057395) | metadata signals extractable PD data (EC50) |
| `Illam_2021.pdf` | Illam SP et al., Variations in natural polyphenols deter…, Journal of food science (2021) | pd | 4 | [10.1111/1750-3841.15705](https://doi.org/10.1111/1750-3841.15705) | [33864246](https://www.ncbi.nlm.nih.gov/pubmed/33864246) | metadata signals extractable PD data (IC50) |
| `Veerapur_2010.pdf` | Veerapur VP et al., Antidiabetic effect of Dodonaea viscosa…, Indian journal of experimen… (2010) | pd | 4 |  | [21341538](https://www.ncbi.nlm.nih.gov/pubmed/21341538) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-12 13:37 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Acharya_2025 | irrelevant | 0 | 0 | The paper is an ethnozoological survey of traditional medicine uses and contains no pharmacokinetic data or parameters for coconut oil. |
| popPK | Alkhatib_2020 | irrelevant | 0 | 0 | The study focuses on the formulation and anticancer/antioxidant activity of methotrexate loaded in coconut oil nanoemulsions, not the pharmacokinetics of coconut oil itself. |
| PGx | Asset_2001 | not_relevant | 1 | 2 | The study reports the effect of a genetic variant (ApoE-deficiency) on the pharmacodynamics of fish oil, while coconut oil serves only as a negative control; it does not report a pharmacogenomic effect on the PK or PD of coconut oil. |
| popPK | Atolani_2020 | irrelevant | 0 | 0 | The paper is a study on the extraction, physicochemical characterization, and antimicrobial activity of Citrus sinensis seed oil for soap production, not a pharmacokinetic study of coconut oil. |
| popPK | Barnes_2017 | irrelevant | 0 | 0 | The study is an observational clinical trial investigating the association between dietary fatty acid intake (including coconut oil) and ulcerative colitis flares, not a pharmacokinetic study of coconut oil as a drug. |
| popPK | Bashiri_2021 | irrelevant | 0 | 0 | The study is about the synthesis of nanogels for delivering 5-fluorouracil, where coconut oil is merely used as a continuous phase in the synthesis process, and no pharmacokinetic parameters are reported. |
| popPK | Bechar_2026 | irrelevant | 0 | 0 | The paper analyzes the composition, quality, and toxicological safety of edible oils, not their pharmacokinetic parameters. |
| popPK | Bensch_1999 | irrelevant | 0 | 0 | The study examines the pharmacological effect of LY295427 on cholesterol metabolism in hamsters, where coconut oil is only used as a dietary component to induce hypercholesterolemia, not as the subject drug. |
| popPK | Bocan_1998 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of the lipoxygenase inhibitor PD146176, while coconut oil is used only as a dietary component to induce hypercholesterolemia, not as the subject drug for PK parameter estimation. |
| popPK | Brenneman_1982 | irrelevant | 0 | 0 | The study is a behavioral pharmacology experiment in rats where coconut oil is used solely as a dietary component to affect locomotor activity and drug response, not as a subject drug for PK analysis. |
| PGx | Castro_2023 | not_relevant | 5 | 4 | The paper reviews medium-chain fatty acids (MCFAs) and reports a differential cognitive response based on APOE genotype, but it does not specify that the intervention is coconut oil (a mixture of MCFA) nor does it provide a fitted quantitative pharmacokinetic/pharmacodynamic effect size for a specific gene variant on a PK parameter of coconut oil. |
| popPK | Cohen_1987 | irrelevant | 0 | 0 | The paper is a tumor promotion study in rats investigating the effects of dietary fat composition, not a pharmacokinetic study of coconut oil. |
| popPK | Dayanand_2025 | irrelevant | 0 | 0 | The paper is an in-vitro and in-silico study on a traditional oil formulation (Vetpalai thailam) focusing on molecular docking and binding energies, containing no population pharmacokinetic models or quantitative disposition parameters for coconut oil. |
| PGx | Duszka_2017 | not_relevant | 0 | 0 | The study reports no difference in coconut oil processing between genotypes (iePPARγKO vs WT), focusing instead on canola oil differences. |
| popPK | EFSA_2026 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics and safety of cannabidiol (CBD), not coconut_oil. |
| popPK | Eichler_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for cannabidiol (CBD), not coconut oil. |
| popPK | Enos_2016 | irrelevant | 0 | 0 | The paper studies the effect of coconut oil on colon cancer in mice and does not report any pharmacokinetic parameters. |
| popPK | Finta_1993 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of ramipril on vascular endothelium in rabbits, using coconut oil only as a component of an atherogenic diet, and does not report pharmacokinetic parameters for coconut oil. |
| popPK | Gaeini_2025 | irrelevant | 0 | 0 | The paper is a meta-analysis of clinical trials regarding the effects of coconut oil on anthropometric parameters (body weight, BMI), not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Ghosh_2014 | irrelevant | 0 | 0 | The paper describes physicochemical and phytochemical characterization of coconut oil but contains no pharmacokinetic data. |
| PGx | Heras_2022 | not_relevant | 0 | 0 | The paper investigates the effects of dietary fats (omega-3 vs. coconut oil) on sphingolipid metabolism and airway reactivity in mice, rather than reporting a pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of coconut oil as a drug. |
| popPK | Hidiroglou_2004 | irrelevant | 0 | 0 | The study examines lipid metabolism and cholesterol profiles in gerbils where coconut oil is a dietary fat component, not a subject drug for pharmacokinetic modeling. |
| popPK | Illam_2021 | irrelevant | 0 | 0 | The study focuses on anti-inflammatory efficacy and phenolic content, not pharmacokinetic disposition parameters. |
| popPK | Johansson_2000 | irrelevant | 0 | 0 | The study is a nutritional intervention assessing platelet aggregation, with coconut oil used only as a control, and no pharmacokinetic parameters are reported. |
| popPK | Juby_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of medium chain triglyceride (MCT) oil, not coconut oil, which is a distinct substance with different fatty acid profiles. |
| popPK | Kreuzer_2002 | irrelevant | 0 | 0 | The study is a nutrition/metabolism investigation in pigs where coconut oil is only a dietary fat component, not a subject drug with PK parameters reported. |
| popPK | Krishnan_2020 | irrelevant | 0 | 0 | The study is an in vitro investigation of glycaemic response and starch-lipid complexing, not a pharmacokinetic study of coconut oil as a drug. |
| PGx | Krolak-Salmon_2025 | not_relevant | 0 | 0 | The paper is a systematic review of cognitive efficacy and safety, not a report on how a specific gene variant changes a pharmacokinetic or pharmacodynamic parameter of coconut oil. |
| popPK | Kushwaha_1994 | irrelevant | 0 | 0 | The study investigates the effect of dietary coconut oil on plasma LDL cholesterol levels in baboons, which is a lipid metabolism/nutritional study, not a pharmacokinetic study of coconut oil as a drug. |
| popPK | Lai_1991 | irrelevant | 0 | 0 | The study investigates triglyceride secretion and VLDL composition in rats fed different fats, using coconut oil as a dietary component rather than as a drug subject to pharmacokinetic analysis. |
| popPK | Lakshmi_2024 | irrelevant | 0 | 0 | The paper describes the synthesis and biophysical characterization of Zinc Oxide nanoparticles using coconut oil as a reducing agent, not the pharmacokinetics of coconut oil as a drug. |
| popPK | Manalo_2017 | irrelevant | 0 | 0 | The study focuses on antioxidant, AChE inhibitory, and anti-amyloidogenic activities of coconut leaf extract in C. elegans and in vitro, not on the pharmacokinetics (CL, V, ka) of coconut oil. |
| PGx | Manzke_2018 | not_relevant | 0 | 0 | The paper studies the growth performance of pigs fed coconut oil as a dietary supplement, not the pharmacokinetics/pharmacodynamics of coconut oil in humans, nor does it involve gene variants. |
| popPK | Mischley_2026 | irrelevant | 0 | 0 | The study is an observational cohort examining symptom progression in Parkinson's disease patients, not a pharmacokinetic study, and contains no PK parameters for coconut oil. |
| popPK | Mohd_2019 | irrelevant | 0 | 0 | The study focuses on the in vitro characterization and antiproliferative effects of a Citral-loaded formulation, not the population pharmacokinetics of coconut oil. |
| popPK | Panek_1985 | irrelevant | 0 | 0 | The study investigates the effects of a coconut oil diet on sympathetic neuronal function in rat tail arteries, not the pharmacokinetics of coconut oil as a drug. |
| popPK | Park_2018 | irrelevant | 0 | 0 | The paper focuses on the neuroprotective effects of Dendropanax morbiferus in a mouse model of Parkinson's disease and does not study coconut oil or its pharmacokinetics. |
| popPK | Ramya_2022 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of coconut oil's antioxidant and anti-inflammatory effects in cell lines, containing no pharmacokinetic parameters. |
| popPK | Sanguansajapong_2022 | irrelevant | 0 | 0 | The paper describes the development of a microemulsion formulation using coconut oil as an excipient (oil phase) and evaluates the biological activity of Centella asiatica extract in vitro, containing no pharmacokinetic data for coconut oil. |
| popPK | Schwingshackl_2018 | irrelevant | 0 | 0 | The paper is a systematic review and network meta-analysis of dietary interventions on blood lipid levels (TC, LDL-C, etc.) and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for coconut oil. |
| popPK | Siam_2026 | irrelevant | 0 | 0 | The paper is a review of *Lannea coromandelica* and does not study coconut oil or report any pharmacokinetic parameters. |
| popPK | Srishti_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of tacrolimus (TAC) using a coconut-oil-based carrier, not on coconut oil itself as the subject drug. |
| popPK | Tachiyashiki_1993 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ethanol (subject drug) to determine the mechanism by which coconut oil (co-administered agent) alters ethanol absorption, rather than reporting pharmacokinetic parameters for coconut oil itself. |
| popPK | Taniguchi_1994 | irrelevant | 0 | 0 | The study investigates the biochemical effects of dietary coconut oil on G6PD activity and insulin response, not the pharmacokinetics of coconut oil as a drug. |
| PGx | Tsai_2026 | not_relevant | 0 | 0 | The paper discusses a genetic variant associated with a neonatal disorder and mentions topical coconut oil for symptom management, but does not report any pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Veerapur_2010 | irrelevant | 0 | 0 | Coconut oil is used solely as a dietary component to induce insulin resistance in rats, not as the subject drug for pharmacokinetic analysis. |
| popPK | Villapiano_2026 | irrelevant | 0 | 0 | The paper is a review of nanoemulsion formulation and excipients, not a pharmacokinetic study of coconut oil. |
| popPK | Weerapol_2023 | irrelevant | 0 | 0 | The study focuses on the formulation and in vitro anticancer activity of guava leaf oil, using virgin coconut oil only as a co-solvent/comparator without reporting any pharmacokinetic parameters for coconut oil. |
| popPK | Wince_1982 | irrelevant | 0 | 0 | The paper studies the effects of dietary coconut oil on norepinephrine accumulation and heart rate in rat atria, which is a pharmacodynamic study, not a pharmacokinetic study of coconut oil disposition. |
| popPK | Wuttikul_2022 | irrelevant | 0 | 0 | The paper describes the formulation of a cosmetic nanoemulsion containing coconut oil as an emollient, not a pharmacokinetic study of coconut oil disposition. |
| popPK | Yan_2025 | irrelevant | 0 | 0 | The study is a 90-day subchronic oral toxicity and teratogenicity assessment of Cinnamomum camphora seed kernel oil (CCSKO), not a pharmacokinetic study of coconut oil, which is only mentioned as a comparator for medium-chain fatty acid content. |
| popPK | Yousef_2024 | irrelevant | 1 | 0 | The study is an in-vitro mechanistic investigation of lymphatic uptake where coconut oil is used as an excipient/comparator agent, not a drug subject to PK characterization. |
| popPK | de_2025 | irrelevant | 0 | 0 | The study focuses on *trans*-dehydrocrotonin and copaiba oil, not coconut oil, and is an in vitro formulation study without pharmacokinetic parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcoconut_oil%5D&amp;body=Drug%3A%20coconut_oil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_coconut_oil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
