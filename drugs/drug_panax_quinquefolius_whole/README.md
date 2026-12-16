<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Panax quinquefolius whole&quot;}]"></div>

# Panax quinquefolius whole

- **generic name:** Panax quinquefolius whole
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14296](https://go.drugbank.com/drugs/DB14296) · **PubChem:** none

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [King_2007_cell_proliferation](drugs/drug_panax_quinquefolius_whole/pd_King_2007_cell_proliferation.md) | cell proliferation ← hot water-extracted American ginseng (Panax quinquefolius L.) root · inhibition effect | — | King ML et al., American ginseng (Panax quinquefolius L…, Journal of experimental the… (2007) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 08:53 | 25:56 | 0/0/0 | 1/0/0 | 0/0/0 | 654,559/26,659 | einfracz / qwen3.8-27b | 29 | 10/19 | 29/0 | 0 |

## Coverage

- **PubMed hits:** 36 matched, 159 returned
- **screened:** 15  ·  **relevant:** 3
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Qian_2005.pdf` | Qian T et al., In vivo rat metabolism and pharmacokine…, Journal of chromatography.… (2005) | popPK | 8 | [10.1016/j.jchromb.2004.11.036](https://doi.org/10.1016/j.jchromb.2004.11.036) | [15664354](https://pubmed.ncbi.nlm.nih.gov/15664354) | Reports in-vivo rat PK parameters for ginsenoside Rg3, a specific component of the specified drug, with a half-life value, but likely lacks full population PK model parameters. |
| `Al-Hur_2027.pdf` | Al-Hur A et al., Herb-Drug Interactions: Mechanisms, Cli…, La Clinica terapeutica (2027) | pgx | 7 | [10.7417/CT.2027.1540](https://doi.org/10.7417/CT.2027.1540) | [43170626](https://www.ncbi.nlm.nih.gov/pubmed/43170626) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |

<sub>queue written 2026-12-13 08:52 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abushammala_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of carbamazepine (CBZ) as the subject drug, with Panax ginseng acting only as a co-administered herb to test for drug-herb interactions; no PK parameters are reported for Panax ginseng itself. |
| popPK | Ahn_2006 | irrelevant | 0 | 0 | The study focuses on the immunomodulatory and anti-septic effects of ginsan (a polysaccharide from Panax ginseng), not the pharmacokinetics of Panax quinquefolius whole, and no PK parameters are reported. |
| PGx | Al-Hur_2027 | not_relevant | 0 | 0 | The paper does not report any pharmacogenomic effect on a PK or PD parameter for Panax quinquefolius. |
| popPK | Andrade_2008 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of indinavir and the metabolic effects of American ginseng, but does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for American ginseng itself. |
| popPK | Bai_2024 | irrelevant | 0 | 0 | The paper is a mechanistic study on the anti-tumor and immunomodulatory effects of ginsenoside Rk3, not a pharmacokinetic study, and contains no quantitative disposition parameters. |
| popPK | Ben-Eltriki_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for calcitriol, with 20(S)-protopanaxadiol (a Panax ginseng component) acting as a comparator/interactor, not for Panax quinquefolius. |
| popPK | Bertollo_2026 | irrelevant | 0 | 0 | The paper is a review of medicinal plants for Major Depressive Disorder and does not report original quantitative pharmacokinetic parameters for Panax quinquefolius. |
| PGx | Chang_2002 | not_relevant | 0 | 0 | The study examines the in vitro inhibitory effects of ginseng extracts on CYP enzymes but does not report any association with human gene variants or genotypes (pharmacogenomics). |
| popPK | Che_2023 | irrelevant | 0 | 0 | The paper investigates the cellular effects of ginsenoside Rg2 on porcine mesenchymal stem cells in vitro and does not report any pharmacokinetic parameters for Panax quinquefolius whole. |
| popPK | Chen_1980 | irrelevant | 0 | 0 | The study focuses on specific ginsenosides (A1, A2, B2, C) rather than panax_quinquefolius_whole, and no quantitative PK parameters are provided in the evidence. |
| popPK | Chen_2014 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of neuroprotection and does not report pharmacokinetic parameters for panax_quinquefolius_whole. |
| popPK | Chen_2016 | irrelevant | 2 | 0 | The study measures ginsenoside constituents (not the whole herb) and does not report specific numeric parameter values in the provided evidence. |
| popPK | Chen_2018 | irrelevant | 0 | 0 | The study focuses on Panax notoginseng saponins in Fufang Danshen, not Panax quinquefolius (ginseng) as the subject drug. |
| popPK | Chen_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of lupeol and ginsenoside Rb3 within a TCM capsule, not panax_quinquefolius_whole as the subject drug. |
| popPK | Chen_2022 | irrelevant | 0 | 0 | The study focuses on ginsenoside liposome formulation and targeting properties, not the pharmacokinetic parameters of Panax quinquefolius whole as a drug. |
| popPK | Chen_2023 | irrelevant | 0 | 0 | This is a systematic review of preclinical efficacy studies on ginsenosides for diabetic nephropathy, reporting no quantitative pharmacokinetic parameters (CL, V, ka) for the drug. |
| popPK | Chen_2023_2 | irrelevant | 0 | 0 | The study investigates pharmacokinetic parameters of components in a complex herbal prescription (Qixue Shuangbu Prescription) in rats, not the specific drug Panax quinquefolius whole. |
| popPK | Chen_2024 | irrelevant | 0 | 0 | The paper is a review of the Chinese herbal prescription Kaixinsan and does not study panax_quinquefolius_whole as the subject drug or report its quantitative PK parameters. |
| popPK | Cho_2023 | irrelevant | 0 | 0 | The study investigates the therapeutic effects of red ginseng on mucociliary transport in CF rats and does not report pharmacokinetic parameters (CL, V, etc.) for Panax quinquefolius. |
| popPK | Deng_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Ginsenoside Compound K (GCK) in rats, which is a metabolite/compound distinct from the target drug panax_quinquefolius_whole. |
| popPK | Dou_2001 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on protein tyrosine kinase inhibition, reporting no pharmacokinetic parameters for the drug. |
| popPK | Engeli_2025 | irrelevant | 0 | 0 | The paper is a review of the pharmacokinetics and safety of cannabidiol (CBD), not panax_quinquefolius_whole. |
| popPK | Fan_2026 | irrelevant | 0 | 0 | The paper investigates the neuroprotective mechanism of ginsenoside Rg1 derived from Panax notoginseng (not Panax quinquefolius) in a stroke model and does not report any pharmacokinetic parameters. |
| popPK | Gao_2022 | irrelevant | 2 | 1 | The paper is a review of ginsenoside Re (a component of P. ginseng/P. quinquefolius) and does not report quantitative population-pharmacokinetic model parameters (e.g., CL, V, Q) for the whole plant extract. |
| popPK | Guo_2014 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of a specific metabolite (compound K) on amyloid clearance in astrocytes, not a pharmacokinetic study of Panax quinquefolius whole. |
| popPK | Guo_2024 | irrelevant | 0 | 0 | The study focuses on food processing, physicochemical properties, and biological activities of American ginseng beverages, not pharmacokinetics. |
| popPK | Han_2023 | irrelevant | 0 | 0 | The paper is a review of traditional Chinese medicine mechanisms (quercetin, ginsenosides, etc.) in alcohol-related liver disease and does not contain pharmacokinetic data for Panax quinquefolius whole. |
| popPK | Hasegawa_2000 | irrelevant | 0 | 0 | The provided text contains no pharmacokinetic data, only software metadata and headers. |
| popPK | Hata_1985 | irrelevant | 0 | 0 | The study investigates the physiological effect of a ginseng saponin on tissue blood flow using the hydrogen clearance method, not the pharmacokinetics of panax_quinquefolius_whole. |
| popPK | He_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 5-fluorouracil, with American ginseng serving only as a co-administered agent, not the subject drug for PK modeling. |
| popPK | He_2026 | irrelevant | 0 | 0 | The paper is a review of 20(S)-protopanaxadiol, not a pharmacokinetic study of panax_quinquefolius_whole as a dosed drug with quantitative parameters. |
| popPK | Heo_2023 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of ginsenoside Rg5's anti-inflammatory effects on NCI-H292 cells and does not report any pharmacokinetic parameters for Panax quinquefolius. |
| popPK | Honaramouz_2026 | irrelevant | 0 | 0 | The paper is a review of plant-derived products for Alzheimer's disease mechanisms, not a pharmacokinetic study of Panax quinquefolius. |
| popPK | Hou_2022 | irrelevant | 0 | 0 | The study investigates transport protein interactions for components of Shengmai formula (including ginseng fractions) in rats and cells, but does not report pharmacokinetic parameters for the specific drug panax_quinquefolius_whole. |
| popPK | Hu_2005 | irrelevant | 0 | 0 | This is a literature review on herb-drug interactions and does not provide original quantitative pharmacokinetic parameters for panax_quinquefolius_whole. |
| popPK | Hu_2025 | irrelevant | 0 | 0 | The paper focuses on the neuroprotective mechanism and therapeutic efficacy of ginsenoside Rg1 nanovesicles in a mouse stroke model, containing no quantitative pharmacokinetic parameters for the subject drug. |
| popPK | Hu_2025_2 | irrelevant | 0 | 0 | The paper is a review of protopanaxatriol (PPT), which is a metabolite of ginsenosides from Panax ginseng, not a pharmacokinetic study of the whole plant Panax quinquefolius. |
| popPK | Hu_2025_3 | irrelevant | 1 | 2 | The study measures the pharmacokinetics of ginsenoside Rh3, a specific rare ginsenoside from Panax ginseng, rather than panax_quinquefolius_whole (which refers to American ginseng or the whole plant extract). |
| popPK | Huo_1986 | irrelevant | 0 | 0 | no_text gate: only 65 chars of text extracted (&lt; 400) |
| popPK | Hwang_2025 | irrelevant | 0 | 0 | This is a review paper focusing on the neuroprotective mechanisms and cognitive benefits of Panax ginseng in Alzheimer's disease, containing no pharmacokinetic parameters or disposition data. |
| popPK | Izzo_2009 | irrelevant | 0 | 0 | The paper is a systematic review of herb-drug interactions and does not report original quantitative pharmacokinetic parameters (CL, V, t1/2, etc.) for Panax quinquefolius whole. |
| popPK | Jeon_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of valsartan (the subject drug) to evaluate herb-drug interactions, not on the pharmacokinetic parameters of panax_quinquefolius_whole. |
| popPK | Jeon_2021 | relevant | 7 | 3 | Study reports in vivo PK of ginsenosides (panax components) in mice, but specific quantitative parameters (CL, V, ka) for the whole extract are likely in figures/tables not fully detailed in the text, only AUC values are visible. |
| popPK | Jia_2009 | irrelevant | 0 | 0 | This is a review article covering chemical entities and broad pharmacological applications of ginseng, lacking original quantitative pharmacokinetic parameter values for Panax quinquefolius. |
| popPK | Jia_2025 | irrelevant | 1 | 0 | The study focuses on ginsenosides Rb1 and Rg1 within a specific injection product, not 'panax_quinquefolius_whole', and no numeric PK parameters for the whole plant are provided in the evidence. |
| popPK | Jiang_2015 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of specific ginsenosides (Rg1, Re, Rb1, etc.) from Panax notoginseng and ginseng, not the whole Panax quinquefolius extract, and primarily discusses mechanistic transporter interactions rather than quantitative population PK parameters for the subject drug. |
| popPK | Karikura_1992 | irrelevant | 0 | 0 | The provided evidence contains no scientific content, only machine-generated metadata and headers. |
| popPK | Kim_2007 | irrelevant | 0 | 0 | The study investigates the therapeutic effects of American ginseng (Panax quinquefolius) on diabetic nephropathy in rats, reporting physiological and biochemical outcomes (glucose, renal function, protein expression) rather than pharmacokinetic disposition parameters (CL, V, ka, half-life). |
| popPK | Kim_2013 | irrelevant | 0 | 0 | The study investigates Panax ginseng (specifically Korean Red Ginseng) and its metabolites, whereas the target drug is Panax quinquefolius (American Ginseng). |
| popPK | Kim_2015 | irrelevant | 0 | 0 | The paper is a review focused on gut microbiota-mediated drug interactions and does not report quantitative pharmacokinetic parameters for Panax quinquefolius. |
| popPK | Kim_2018 | irrelevant | 2 | 0 | The paper is a review/mechanistic study discussing gut microbiota metabolism of ginseng saponins without reporting original quantitative population-pharmacokinetic parameter values (CL, V, etc.). |
| popPK | Kim_2020 | irrelevant | 0 | 0 | The study focuses on a specific ginsenoside metabolite (20(S)-25-OCH3-PPD) from Panax ginseng, not the drug 'panax_quinquefolius_whole', and is a review without original quantitative PK parameters. |
| popPK | Kim_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ginsenosides from red ginseng (Panax ginseng), which is a different plant species from the required subject drug (Panax quinquefolius). |
| popPK | Kuang_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ginsenoside compound K (a metabolite/constituent), not the whole plant extract panax_quinquefolius_whole. |
| popPK | Kurmi_2025 | irrelevant | 0 | 0 | The study is an in silico analysis of individual ginseng compounds for hypertension, not a pharmacokinetic study of the whole plant, and provides no quantitative PK parameters for the subject drug. |
| popPK | Lan_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of components in Xinyang and Xinyin tablets (ginsenosides/calycosin), not *Panax quinquefolius* whole plant as the specific subject drug, and no PK parameters for the latter are reported. |
| popPK | Lee_1987 | irrelevant | 0 | 0 | The study focuses on Panax ginseng (a different species) as a modulator of alcohol clearance, not on the pharmacokinetics of Panax quinquefolius whole. |
| popPK | Lee_2008 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of zidovudine (an antiretroviral) to test for drug-herb interactions, not the pharmacokinetic parameters of Panax quinquefolius itself. |
| popPK | Lee_2019 | irrelevant | 0 | 0 | The study focuses on the immunological efficacy of Korean Red Ginseng (Panax ginseng, not specifically Panax quinquefolius whole) as a vaccine adjuvant and reports no pharmacokinetic parameters. |
| popPK | Li_2017 | irrelevant | 0 | 0 | The study is a chemical and bioactive comparison of plant flowers, not a pharmacokinetic study of panax_quinquefolius_whole. |
| popPK | Li_2019 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of ShenMai Injection (ginsenosides and ophiopogonins), not panax_quinquefolius_whole. |
| popPK | Li_2022 | irrelevant | 0 | 0 | The paper is a review of ginsenoside Rh2 (a specific metabolite/constituent) as an anti-cancer agent, not a study on the population pharmacokinetics of Panax quinquefolius whole as the subject drug. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The study focuses on the neuroprotective mechanisms of Ginsenoside Compound K against amyloid beta in mice and contains no pharmacokinetic data for Panax quinquefolius whole. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The study focuses on the therapeutic mechanism of ginsenosides in treating cervical spondylotic myelopathy (neuroinflammation) rather than reporting quantitative pharmacokinetic disposition parameters for panax_quinquefolius_whole. |
| popPK | Liang_2024 | irrelevant | 0 | 0 | The study investigates ginsenoside Rg1 (a specific component from *Panax notoginseng*), not *Panax quinquefolius* whole. |
| popPK | Liao_2026 | irrelevant | 0 | 0 | The study focuses on the mechanism and efficacy of a nanosystem delivering ginsenoside Rg1 for traumatic brain injury, without reporting quantitative pharmacokinetic parameters for panax_quinquefolius_whole. |
| popPK | Liu_2019 | irrelevant | 1 | 0 | The study reports pharmacokinetics of ginsenoside Rg1 (a specific constituent) rather than the whole extract *Panax quinquefolius*, and no specific quantitative parameters (CL, Vd, etc.) are present in the evidence. |
| popPK | Liu_2022_2 | irrelevant | 1 | 0 | The paper is a narrative review focusing on the pharmacological activities of ginsenoside compound K (a metabolite), and the specific numeric pharmacokinetic parameters for Panax quinquefolius whole are not present in the provided text. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | The paper is a review focused on the mechanisms of ginsenosides in diabetes and does not report quantitative pharmacokinetic parameters for Panax quinquefolius whole. |
| popPK | Liu_2024 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of ginsenoside F1 on cholesterol metabolism in HepG2 cells and does not report pharmacokinetic parameters (e.g., clearance, volume, half-life) for Panax quinquefolius whole. |
| popPK | Liu_2024_2 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study on neuroblastoma cells focusing on autophagy and oxidative stress, not a pharmacokinetic study of panax_quinquefolius_whole. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | This is a review of anticancer mechanisms and the evidence does not report any quantitative pharmacokinetic parameters for the drug. |
| popPK | Luo_2025 | irrelevant | 0 | 0 | The paper focuses on the immunological and anti-inflammatory efficacy of ginsenoside Rb1 nanoparticles in a murine model, with no report of pharmacokinetic parameters (CL, V, etc.) for panax_quinquefolius_whole. |
| popPK | Lü_2009 | irrelevant | 0 | 0 | The paper is a review of molecular mechanisms and does not report original quantitative population-pharmacokinetic parameters for panax_quinquefolius_whole. |
| popPK | Mancuso_2017 | relevant | 5 | 4 | The paper is a review reporting PK parameters (Cmax, Tmax, T1/2) for Panax quinquefolius components (Rb1 and its metabolite Compound K) in humans, with specific numeric values for P. quinquefolius presented in Table 2 (e.g., Cmax 7.3 ng/ml, Tmax 12 h). |
| popPK | Mehendale_2005 | irrelevant | 0 | 0 | The study is a pharmacodynamic assessment of antiemetic effects (kaolin intake) and in-vitro antioxidant activity, not a pharmacokinetic study. |
| popPK | Miao_2022 | irrelevant | 2 | 0 | This is a review of ginsenoside Rb2, not a primary PK study of panax_quinquefolius_whole, and it does not report original quantitative disposition parameters for the whole plant. |
| popPK | Miao_2025 | irrelevant | 0 | 0 | The paper describes the antitumor and anti-inflammatory mechanisms of a liposomal nanomedicine (Lipo-Rh2) in mice and does not report pharmacokinetic parameters for *Panax quinquefolius* whole plant. |
| popPK | Miedziaszczyk_2022 | irrelevant | 0 | 0 | The paper is a review of interactions between tacrolimus and herbs (including Panax ginseng), not a pharmacokinetic study reporting quantitative disposition parameters for panax_quinquefolius_whole. |
| popPK | Morshed_2024 | irrelevant | 0 | 0 | The paper is a review of ginsenoside Compound K (a metabolite/analogue) and does not provide original quantitative population PK parameters for panax_quinquefolius_whole. |
| popPK | Nagpal_2025 | irrelevant | 0 | 0 | The paper is a review of dietary interventions for neurodegenerative disorders and does not contain pharmacokinetic data for Panax quinquefolius. |
| popPK | Noriyama_2026 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effects of ginsenoside Rd on ciliary motility in murine cells, not the pharmacokinetic parameters of panax_quinquefolius_whole. |
| popPK | Park_2026 | irrelevant | 0 | 0 | The paper is a scoping review comparing ginsenoside chemical compositions in different cultivation systems, not a pharmacokinetic study, and contains no PK parameters. |
| popPK | Qi_2014 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of ginsenoside-Rb1 on oxidative stress in mice, not the pharmacokinetic parameters (CL, V, etc.) of panax_quinquefolius_whole. |
| popPK | Qian_2005 | relevant | 8 | 2 | Reports in-vivo rat PK parameters for ginsenoside Rg3, a specific component of the specified drug, with a half-life value, but likely lacks full population PK model parameters. |
| popPK | Qian_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetic interaction of Panax notoginseng saponins on warfarin, not the pharmacokinetics of panax_quinquefolius_whole. |
| popPK | Quah_2023 | irrelevant | 0 | 0 | The paper is an in silico study of Panax ginseng compounds for platelet activation, not a population PK study for Panax quinquefolius, and only reports qualitative drug-likeness predictions without quantitative disposition parameters. |
| popPK | Ren_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the ginsenoside Rh2 and its metabolite PPD, which are specific ginseng compounds, not the whole extract panax_quinquefolius_whole. |
| popPK | Shen_2022 | irrelevant | 0 | 0 | The study focuses on the nanocarrier design and therapeutic efficacy of ginsenoside Re for atherosclerosis in mice, and does not report pharmacokinetic disposition parameters for the specified drug entity. |
| popPK | Shen_2024 | irrelevant | 0 | 0 | The paper studies a paclitaxel liposomal delivery system (Rg3-lipo) and does not report pharmacokinetic parameters for panax_quinquefolius_whole. |
| popPK | Shi_2022 | irrelevant | 0 | 0 | The paper is a review of ginsenosides' pharmacological effects in Alzheimer's disease, not a primary PK study for *Panax quinquefolius* whole, and contains no quantitative PK parameters for the specified subject. |
| popPK | Silmore_2021 | irrelevant | 0 | 0 | The paper is a review of cannabidiol (CBD) pharmacokinetics, not panax_quinquefolius_whole. |
| popPK | Song_2022 | irrelevant | 0 | 0 | The paper is a review focusing on the pharmacological activities of ginsenoside Rd (a constituent of Panax ginseng, not Panax quinquefolius whole) and lacks original quantitative population-PK parameters for the specified drug. |
| popPK | Song_2026 | irrelevant | 0 | 0 | The paper describes a nanomedicine using ginsenoside Rg3 (a component of Panax) as a stealth ligand for levobupivacaine, but does not report pharmacokinetic parameters for Panax quinquefolius whole. |
| popPK | Sun_1994 | irrelevant | 0 | 0 | The study focuses on the immunological mechanism of a ginseng polysaccharide (GL-4IIb2) regarding immune complex clearance in mice, not the pharmacokinetic disposition parameters of Panax quinquefolius whole. |
| popPK | Sun_2020 | irrelevant | 0 | 0 | The study focuses on a nanocarrier system (HA-NLC) loaded with oleanolic acid, ursolic acid, and Ginsenoside Rg3, not the whole drug panax_quinquefolius_whole, and no specific PK parameters for the whole plant are provided. |
| popPK | Talath_2026 | irrelevant | 0 | 0 | This is a review article on natural supplements in breast cancer and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for Panax quinquefolius whole as the subject drug. |
| popPK | Tan_2026 | irrelevant | 0 | 0 | This is a review of ginsenoside Rd (a specific saponin), not a quantitative PK study of Panax quinquefolius whole as the subject drug. |
| popPK | Tiwari_2025 | irrelevant | 1 | 0 | This is a review article focusing on ginseng-based nanotherapeutics in cancer treatment, lacking original quantitative pharmacokinetic parameters (CL, V, Q) for the specific drug "panax_quinquefolius_whole"; it only mentions general bioavailability issues and cites other studies. |
| popPK | Tomoda_1993 | irrelevant | 0 | 0 | The paper describes the structural characterization and immunological activity of polysaccharides from Panax ginseng, with no pharmacokinetic data. |
| popPK | Tomoda_1993_2 | irrelevant | 0 | 0 | The paper describes the structural characterization and biological activity (immunological) of polysaccharides from Panax ginseng, containing no pharmacokinetic data for the drug panax_quinquefolius_whole. |
| popPK | Vaou_2025 | irrelevant | 0 | 0 | The paper is a narrative review of natural product drug discovery and does not report pharmacokinetic parameters for Panax quinquefolius. |
| popPK | Wang_2011 | irrelevant | 0 | 0 | The study investigates the neuropharmacological mechanism of ocotillol (a specific ginsenoside derivative) on neuronal activity and locomotion, not the population pharmacokinetic disposition parameters of Panax quinquefolius whole. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ginsenoside Rh2, a specific ginsenoside, not the drug 'panax_quinquefolius_whole', and does not report quantitative parameters for the subject drug. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The study focuses on Yigong San (a multi-herb formula) and its specific compounds (e.g., ginsenosides, hesperidin) in rats, but does not report quantitative pharmacokinetic parameters for the specific drug entity "panax_quinquefolius_whole" as the sole subject. |
| popPK | Wang_2025 | irrelevant | 1 | 0 | The paper is a review article summarizing existing literature rather than reporting original population PK modeling data or specific parameter values (CL, V, Q) for the drug. |
| popPK | Wang_2025_2 | irrelevant | 0 | 0 | The study focuses on pharmacodynamic effects (hepatoprotection) of Li-Ginseng Powder and does not report pharmacokinetic parameters for Panax quinquefolius. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The study focuses on the chemical profiling and mechanism of action (neuroprotection/multi-omics) of the traditional Chinese medicine formula YXYS in an Alzheimer's disease model, with no pharmacokinetic parameters reported for Panax quinquefolius or the formula. |
| popPK | Wu_2022 | irrelevant | 0 | 0 | The paper is a review of ginsenoside Rg1 (a specific constituent of ginseng) for Alzheimer's disease, not a pharmacokinetic study of panax_quinquefolius_whole with original quantitative parameter values. |
| popPK | Wu_2026 | irrelevant | 0 | 0 | The paper is a review of Pseudoginsenoside-F11, a specific compound from Panax quinquefolius, and explicitly states that pharmacokinetic characterization is incomplete with no human studies, providing no quantitative PK parameters for the whole plant or the specific saponin. |
| popPK | Xia_2023 | irrelevant | 0 | 0 | The study investigates the formulation and biodistribution of ginsenoside Rg3 liposomes, not the pharmacokinetic parameters of panax_quinquefolius_whole. |
| popPK | Xu_2003 | irrelevant | 0 | 0 | The study investigates *Panax notoginseng* (notoginseng), whereas the target drug is *panax_quinquefolius_whole* (ginseng). |
| popPK | Xu_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetic effects of ginsenoside Rg1 on aconite alkaloids, not the pharmacokinetics of panax_quinquefolius_whole itself. |
| popPK | Xue_2021 | irrelevant | 0 | 0 | The study models the pharmacokinetics of ginsenoside Rg1, not panax_quinquefolius_whole, and does not provide parameters for the whole herb extract. |
| popPK | Yang_2022 | irrelevant | 0 | 0 | The study investigates ginsenoside Rh3 (a metabolite of hot-processed ginseng), not *Panax quinquefolius* whole (fresh ginseng) as the primary subject, and focuses on a single metabolite rather than a population PK model of the whole plant matrix. |
| popPK | Ye_2013 | irrelevant | 0 | 0 | The paper is a review of Ginsenoside Rd (a specific ginsenoside metabolite), not the whole Panax quinquefolius plant, and does not provide original quantitative PK parameters for the whole plant. |
| popPK | Ye_2023 | irrelevant | 0 | 0 | The paper is a review article discussing polysaccharides from traditional Chinese medicines and does not report specific quantitative PK parameters for Panax quinquefolius whole. |
| PGx | Yuan_2003 | not_relevant | 0 | 0 | The paper focuses on the genetic identification of herbal plant species using AFLP analysis, not on human pharmacogenomics or pharmacokinetics. |
| popPK | Zeng_2010 | irrelevant | 0 | 0 | The study focuses on ginsenoside Rd, a specific component, rather than panax_quinquefolius_whole as the subject drug. |
| popPK | Zhang_2012 | irrelevant | 0 | 0 | The paper is a review discussing general concepts of herbal medicine pharmacokinetics (ginseng, berberine, etc.) and does not report quantitative PK parameters for panax_quinquefolius_whole. |
| popPK | Zhang_2016 | irrelevant | 0 | 0 | The study evaluates Shenfu Injection (red ginseng and aconite), which is not panax_quinquefolius_whole. |
| popPK | Zhang_2017 | irrelevant | 1 | 0 | This is a review article that discusses mechanisms and general properties but does not provide specific quantitative population pharmacokinetic parameter values for Panax quinquefolius. |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of astragaloside IV, not panax_quinquefolius_whole. |
| popPK | Zhang_2021_2 | irrelevant | 1 | 1 | The study focuses on the pharmacodynamics and molecular target mechanism of ginsenosides, providing only specific time-point concentrations rather than a quantitative pharmacokinetic parameter model (CL, V, ka) for the drug. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | The study investigates the mechanistic effects of Ginsenoside Rb1 on hepatocyte pyroptosis in vitro and does not report any pharmacokinetic parameters. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper is a review of the anticancer mechanisms of Ginsenoside Rh1, a specific ginseng component, and does not report pharmacokinetic parameters for Panax quinquefolius whole. |
| popPK | Zhao_2022 | irrelevant | 0 | 0 | The paper discusses nanocatalysts and ginsenoside Rg3 (a component of ginseng) for cancer therapy, not the pharmacokinetics of the whole Panax quinquefolius plant. |
| popPK | Zheng_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ginsenosides in YiQiFuMai powder injection, not panax_quinquefolius_whole. |
| popPK | Zheng_2022 | irrelevant | 0 | 0 | The study investigates the immunomodulatory effects of Ginsenoside Rb2 (a single component from Panax ginseng) in mice and does not report any pharmacokinetic parameters for panax_quinquefolius_whole. |
| popPK | Zhihang_2026 | irrelevant | 0 | 0 | The paper is a review on the neuroprotective mechanisms of ginsenosides against aluminum toxicity and contains no pharmacokinetic parameters for Panax quinquefolius. |
| popPK | Zhou_2016 | irrelevant | 0 | 0 | The study is a pharmacological investigation of ginsenoside Rb1's protective effects on the intestinal barrier in rats, not a pharmacokinetic study of panax_quinquefolius_whole. |
| popPK | Zhou_2019 | irrelevant | 0 | 0 | no_text gate: only 207 chars of text extracted (&lt; 400) |
| popPK | Zhou_2026 | irrelevant | 0 | 0 | The study evaluates the safety of Xiao-Chai-Hu-Tang and the PK of irinotecan; it does not report quantitative PK parameters for Panax quinquefolius whole. |
| popPK | Zhu_2021 | irrelevant | 0 | 0 | The paper is a review of various Chinese herbal monomers (e.g., ginsenoside Rg1, tetramethylpyrazine) and does not specifically report PK parameters for Panax quinquefolius whole extract. |
| popPK | Zhu_2021_2 | irrelevant | 1 | 0 | This is a review of cellular and molecular mechanisms of ginsenosides in vascular remodeling, lacking original quantitative PK parameter values for the specified drug. |
| popPK | Zong_2019 | irrelevant | 0 | 0 | The study investigates the neuroprotective mechanisms of ginsenoside compound K (a metabolite) in rats, not the pharmacokinetic disposition parameters of Panax quinquefolius whole. |
| popPK | Zuo_2022 | irrelevant | 0 | 0 | The paper focuses on the fabrication and antitumor efficacy of ginsenoside nanodrugs for breast cancer, not the population pharmacokinetic parameters of panax_quinquefolius_whole. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpanax_quinquefolius_whole%5D&amp;body=Drug%3A%20panax_quinquefolius_whole%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_panax_quinquefolius_whole%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
