<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Citrus bioflavonoids&quot;}]"></div>

# Citrus bioflavonoids

- **generic name:** Citrus bioflavonoids
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14586](https://go.drugbank.com/drugs/DB14586) · **PubChem:** none
- **groups:** approved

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
| 2026-12-12 00:29 | 20:03 | 0/0/0 | 0/0/0 | 0/0/0 | 540,867/23,441 | einfracz / qwen3.8-27b | 16 | 4/12 | 16/0 | 0 |

## Coverage

- **PubMed hits:** 79 matched, 119 returned
- **screened:** 11  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_7 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hsiu_2002.pdf` | Hsiu SL et al., Comparison of metabolic pharmacokinetic…, Life sciences (2002) | popPK | 10 | [10.1016/s0024-3205(01)01491-6](https://doi.org/10.1016/s0024-3205(01)01491-6) | [11895099](https://pubmed.ncbi.nlm.nih.gov/11895099) | The study is a population PK study for naringenin (a citrus bioflavonoid) in rabbits, but the abstract lacks specific numeric values for parameters like CL, V, or Ka, only mentioning ratios and qualitative differences. |
| `Srirangam_2012.pdf` | Srirangam R et al., Intravitreal kinetics of hesperidin, he…, Journal of pharmaceutical s… (2012) | popPK | 5 | [10.1002/jps.23047](https://doi.org/10.1002/jps.23047) | [22228207](https://pubmed.ncbi.nlm.nih.gov/22228207) | The study reports quantitative pharmacokinetic parameters (clearance, half-life) for hesperidin (a citrus bioflavonoid) in rabbits, but the specific numeric values are described in the abstract without being explicitly listed. |
| `Song_1992.pdf` | Song D et al., Inhibition of 11 beta-hydroxysteroid de…, The Journal of laboratory a… (1992) | pd | 5 |  | [1431508](https://www.ncbi.nlm.nih.gov/pubmed/1431508) | metadata signals extractable PD data (IC50) |
| `Obermeier_1995.pdf` | Obermeier MT et al., Effects of bioflavonoids on hepatic P45…, Xenobiotica; the fate of fo… (1995) | pd | 4 | [10.3109/00498259509061876](https://doi.org/10.3109/00498259509061876) | [7483658](https://www.ncbi.nlm.nih.gov/pubmed/7483658) | metadata signals extractable PD data (IC50) |
| `Shiomi_2013.pdf` | Shiomi K et al., Inhibitory effects of myricetin on mamm…, Food chemistry (2013) | pd | 4 | [10.1016/j.foodchem.2013.01.009](https://doi.org/10.1016/j.foodchem.2013.01.009) | [23561189](https://www.ncbi.nlm.nih.gov/pubmed/23561189) | metadata signals extractable PD data (IC50) |
| `Zhang_1997.pdf` | Zhang YD et al., Inhibition of 11 beta-hydroxysteroid de…, Zhongguo yao li xue bao = A… (1997) | pd | 4 |  | [10072942](https://www.ncbi.nlm.nih.gov/pubmed/10072942) | metadata signals extractable PD data (IC50) |
| `Lane_2001.pdf` | Lane HY et al., Repeated ingestion of grapefruit juice…, The Journal of clinical psy… (2001) | pgx | 7 | [10.4088/jcp.v62n1010](https://doi.org/10.4088/jcp.v62n1010) | [11816871](https://www.ncbi.nlm.nih.gov/pubmed/11816871) | metadata signals extractable PGX data (CYP1A2, PK/PD-context) |

<sub>queue written 2026-12-12 00:28 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | AICHINGER_1964 | irrelevant | 0 | 0 | no_text gate: only 132 chars of text extracted (&lt; 400) |
| popPK | Alam_2022 | irrelevant | 2 | 0 | This is a review paper that discusses naringin (a citrus flavonoid) but provides no original quantitative pharmacokinetic parameters or models in the provided evidence. |
| popPK | Ali_2021 | irrelevant | 0 | 0 | The paper is a review of antiviral effects of bee products against SARS-CoV-2 and does not report pharmacokinetic parameters for citrus bioflavonoids. |
| popPK | Araghi-Niknam_2000 | irrelevant | 0 | 0 | The study focuses on platelet aggregation and thromboxane levels (pharmacodynamics/mechanistic) rather than quantitative pharmacokinetic parameters like clearance or volume. |
| popPK | Arora_2024 | irrelevant | 0 | 0 | The study focuses on in vitro solubility and dissolution characterization of hesperidin and naringenin, not on pharmacokinetic parameters or models for citrus_bioflavonoids. |
| popPK | Bai_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of naringin and naringenin, which are specific flavonoids distinct from the target drug 'citrus_bioflavonoids' (a mixture). |
| popPK | Bailey_1993 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of nisoldipine, with naringin (a specific flavonoid) acting only as an interacting agent, not as the subject drug for PK parameter extraction. |
| popPK | Bailey_1993_2 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the drug felodipine, not citrus_bioflavonoids. |
| popPK | Bakhshan_2025 | irrelevant | 0 | 0 | The paper is a narrative review of prostate cancer therapies and does not mention citrus_bioflavonoids or provide any pharmacokinetic parameter values. |
| popPK | Batiha_2023 | irrelevant | 0 | 0 | The paper is a review of Cupressus sempervirens (Cypress) and does not report quantitative pharmacokinetic parameters for citrus bioflavonoids. |
| popPK | Bhatt_2021 | irrelevant | 0 | 0 | The study investigates glabridin's inhibition of CYP2E1 and the resulting changes in the pharmacokinetics of the probe drug chlorzoxazone, not the pharmacokinetics of citrus bioflavonoids themselves. |
| popPK | Chen_2019 | irrelevant | 3 | 0 | The paper is a metabolic profiling study that identifies metabolites but does not report quantitative PK parameters (CL, V, ka) or a compartmental model. |
| popPK | Chen_2022 | irrelevant | 1 | 0 | The subject drug 'citrus_bioflavonoids' is not the subject of this study (which focuses on Total Bioflavonoid Extract from *Selaginella doederleinii*), and no numeric PK parameters for the target drug are present. |
| popPK | Chinnam_2010 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study of ATP synthase inhibition, not a pharmacokinetic study of citrus bioflavonoids. |
| popPK | Chrysikopoulou_2025 | irrelevant | 1 | 0 | The study focuses on antioxidant capacity and platelet reactivity (EC50) rather than pharmacokinetic disposition parameters (CL, V, t1/2) for bioflavonoids. |
| popPK | Colin_2024 | irrelevant | 0 | 0 | The paper is a review of Cassia alata bioactive compounds (emodin, kaempferol, quercetin) and does not study citrus_bioflavonoids or report PK parameters for them. |
| popPK | Collins_2011 | irrelevant | 0 | 0 | The study investigates the mechanism of action of naringenin on colonic ion transport (chloride secretion and pH) and does not report pharmacokinetic parameters such as clearance or volume. |
| PGx | Doostdar_2000 | not_relevant | 0 | 0 | The paper describes in vitro metabolic interactions of flavonoids with CYP enzymes, but does not report pharmacogenomic effects of genetic variants on a specific drug's PK/PD parameters. |
| popPK | Dresser_2002 | irrelevant | 0 | 0 | The study investigates fexofenadine as the subject drug, using citrus components only as interacting agents. |
| popPK | Eberle_2021 | irrelevant | 0 | 0 | This is an in-vitro pharmacodynamic study of protease inhibition (IC50, KD) for hesperetin and hesperidin, not a pharmacokinetic study reporting disposition parameters (CL, V, t1/2). |
| popPK | El-Saadony_2026 | irrelevant | 0 | 0 | The paper is a comprehensive review of flavonoids generally, not a specific study on citrus bioflavonoids, and it contains no quantitative pharmacokinetic parameters. |
| popPK | El-Seadawy_2022 | irrelevant | 0 | 0 | The study is a phytochemical and in vitro biological activity investigation of Zamia floridana compounds, containing no pharmacokinetic data for citrus_bioflavonoids. |
| popPK | Enderle_2026 | irrelevant | 2 | 0 | The study focuses on serum uric acid levels and measures urinary excretion of hesperidin metabolites, but does not report pharmacokinetic parameters (CL, V, ka) or a compartmental model for the subject drug. |
| popPK | Evans_2000 | irrelevant | 0 | 0 | This is a narrative review discussing food-drug interactions generally, with no original quantitative pharmacokinetic parameter data for citrus bioflavonoids provided. |
| popPK | Fuhr_1993 | irrelevant | 0 | 0 | The study examines caffeine as a probe substrate for CYP1A2 inhibition by naringenin/naringin, not the pharmacokinetic parameters of citrus_bioflavonoids. |
| popPK | Fuhr_1995 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of theophylline, not citrus bioflavonoids. |
| popPK | Gao_2024 | irrelevant | 0 | 0 | The paper is an in vitro and in silico study on extraction and enzyme inhibition of biflavonoids, containing no pharmacokinetic parameters. |
| popPK | Gomes_2008 | irrelevant | 0 | 0 | The paper is a review of anti-inflammatory mechanisms and general bioavailability of flavonoids without reporting specific quantitative PK parameter values for citrus bioflavonoids. |
| popPK | Güler_2025 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cytotoxic and gene expression effects in cancer cells, not a pharmacokinetic study, and contains no disposition parameters. |
| popPK | Hossler_2015 | irrelevant | 0 | 0 | The paper describes an in vitro study on protein charge variants during manufacturing, not the pharmacokinetics of citrus bioflavonoids. |
| PGx | Hossler_2015 | not_relevant | 0 | 0 | The paper discusses the manufacturing process of recombinant proteins, specifically how bioflavonoids affect charge variants in cell culture, and does not involve pharmacogenomics or the pharmacokinetics/pharmacodynamics of bioflavonoids in patients. |
| popPK | Hsiu_2002 | relevant | 10 | 2 | The study is a population PK study for naringenin (a citrus bioflavonoid) in rabbits, but the abstract lacks specific numeric values for parameters like CL, V, or Ka, only mentioning ratios and qualitative differences. |
| popPK | Hsu_2014 | irrelevant | 0 | 0 | The paper describes in-vitro electrophysiological mechanisms of naringenin (a citrus bioflavonoid) on ion channels, not pharmacokinetic disposition parameters. |
| popPK | Hu_2024 | irrelevant | 0 | 0 | The study focuses on quality markers for a Chinese medicine formula and does not report pharmacokinetic parameters for citrus bioflavonoids. |
| popPK | Illing_2015 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of Chlorogenic Acid's effect on CFTR-mediated chloride secretion, not a pharmacokinetic study of citrus bioflavonoids. |
| popPK | Jach_2026 | irrelevant | 0 | 0 | The paper is a narrative review on probiotic-plant bioactive synergy and does not report quantitative pharmacokinetic parameters for citrus bioflavonoids. |
| popPK | Jaiswal_2012 | irrelevant | 0 | 0 | The study reports tumor growth inhibition, IC50, and in-silico ADME predictions (absorption %) rather than quantitative pharmacokinetic parameters (CL, V, half-life) from a dosing study. |
| popPK | Jamal_2024 | irrelevant | 0 | 0 | The study is a 12-week metabolic syndrome intervention in mice measuring glucose, insulin, and oxidative stress, with no pharmacokinetic modeling or specific disposition parameters (CL, V, ka, t1/2) for hesperidin reported. |
| popPK | Jiang_2011 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of a multi-ingredient supplement's effect on prostate cancer cells, reporting no pharmacokinetic parameters (CL, V, ka, etc.) for citrus bioflavonoids or any other component. |
| popPK | Jiang_2015 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of glyburide in the presence of paroxetine and naringin, with no mention of citrus_bioflavonoids or its parameters. |
| popPK | Jiao_2020 | irrelevant | 1 | 0 | The study is a metabolite identification/screening study (mass spectrometry) without quantitative PK parameters like clearance, volume, or half-life. |
| popPK | Johari_2012 | irrelevant | 0 | 0 | The study is an in-vitro investigation of antiviral activity (IC50 values) of bioflavonoids, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Joshi_2018 | irrelevant | 2 | 0 | The paper is a review article on naringenin (a citrus flavonoid) that summarizes pharmacokinetics without providing original quantitative parameter values or specific population-PK models for extraction. |
| popPK | Jurado_1991 | irrelevant | 0 | 0 | The paper reports mutagenic activity data (minimum mutagenic doses) rather than pharmacokinetic parameters for bioflavonoids. |
| popPK | Kamel_2014 | irrelevant | 0 | 0 | This is a pharmacodynamic/toxicology study assessing protective effects on kidney function and oxidative stress markers, not a pharmacokinetic study reporting disposition parameters (CL, V, etc.). |
| popPK | Lane_2001 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of clozapine in the presence of grapefruit juice (a bioflavonoid source), not the pharmacokinetic parameters of citrus bioflavonoids themselves. |
| PGx | Lane_2001 | not_relevant | 0 | 0 | The paper discusses grapefruit juice (drug-drug interaction) and clozapine, not the pharmacogenomics of citrus_bioflavonoids. |
| popPK | Lee_2005 | irrelevant | 0 | 0 | The paper describes in vitro mechanistic studies on enzyme inhibition, not pharmacokinetic parameters for citrus bioflavonoids. |
| popPK | Li_2009 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of amoxicillin and cefaclor (beta-lactam antibiotics) and their interaction with cranberry juice, not citrus bioflavonoids. |
| popPK | Li_2017 | irrelevant | 2 | 0 | The paper is a review of hesperidin (a citrus flavanone) that discusses pharmacokinetics but provides no original quantitative disposition parameters or numeric values in the provided text. |
| popPK | Li_2023 | irrelevant | 2 | 0 | The paper studies the PK of 23 components in a specific Chinese herbal formula (Qingjin Yiqi granules), not the specific drug 'citrus_bioflavonoids' (which is a defined semi-synthetic mixture of flavonoids), and no specific numeric PK values are provided in the text. |
| popPK | Li_2024 | irrelevant | 0 | 0 | The study focuses on the traditional Chinese medicine formula Goutengsan and its specific ingredients (e.g., 6-gingerol, chlorogenic acid), not citrus bioflavonoids. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of constituents in Weichang'an pill, not citrus_bioflavonoids. |
| popPK | Lin_2026 | irrelevant | 2 | 0 | The paper is a narrative review of naringenin (a citrus flavonoid) focusing on mechanisms and cardioprotective potential, with no extraction of quantitative population PK parameter values. |
| popPK | Madrigal-Bujaidar_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ifosfamide, not citrus_bioflavonoids, which are only used as co-administered agents. |
| popPK | Modi_2024 | irrelevant | 0 | 0 | The paper is a review on mitochondria-targeted antioxidants for traumatic brain injury and does not report pharmacokinetic parameters for citrus bioflavonoids. |
| popPK | Moine_2018 | irrelevant | 0 | 0 | The paper discusses calcium absorption and mechanistic effects of antioxidants like quercetin, but does not report pharmacokinetic parameters for citrus bioflavonoids. |
| popPK | Moriwaki_2021 | relevant | 4 | 0 | The study reports relative PK data (AUC comparison) for citrus bioflavonoids (hesperetin/hesperidin) in humans, but specific quantitative parameter values (e.g., absolute AUC, Cmax, CL, t1/2) are not present in the extracted text. |
| popPK | Nagai_2004 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of enzyme inhibition (IC50 values) and does not report in-vivo pharmacokinetic disposition parameters (CL, V, t1/2, ka) for citrus bioflavonoids. |
| popPK | Najmanová_2020 | irrelevant | 2 | 0 | This is a review article summarizing qualitative PK aspects of flavanones without providing original quantitative parameter values for citrus bioflavonoids. |
| popPK | Nakahigashi_2024 | irrelevant | 4 | 2 | The study reports only sparse qualitative or range-based concentration observations (5–20 ng/mL) for hesperidin at specific time points, without providing derived quantitative pharmacokinetic parameters (CL, V, t1/2) or a compartmental model. |
| popPK | Nureye_2025 | irrelevant | 0 | 0 | The paper is a review of medicinal plants for hypertension and does not report quantitative pharmacokinetic parameters for citrus bioflavonoids. |
| popPK | Obermeier_1995 | irrelevant | 0 | 0 | The study is an in-vitro investigation of P450 inhibition and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for citrus bioflavonoids. |
| popPK | Pande_2017 | irrelevant | 0 | 0 | The study focuses on the anticancer efficacy and mechanistic pathways (apoptosis, HDAC inhibition) of chalcones, not on the pharmacokinetic disposition parameters (CL, V, t1/2) of citrus bioflavonoids. |
| PGx | Pang_2022 | not_relevant | 0 | 0 | The paper studies the inhibition of UGT1A1 by Ginkgo biloba biflavones, not the effect of genetic variants on the pharmacokinetics or pharmacodynamics of citrus bioflavonoids. |
| popPK | Patil_2024 | irrelevant | 0 | 0 | The study investigates naringin (a flavanone) as a bioenhancer for CDK4/6 inhibitors (palbociclib/ribociclib), not citrus_bioflavonoids (hesperidin/rutin/aurapin mix) as the subject drug. |
| popPK | Peng_2024 | irrelevant | 2 | 0 | The paper is a review of naringin (a specific flavonoid, not the broad class citrus_bioflavonoids) and its anti-inflammatory mechanisms, with no quantitative pharmacokinetic parameter values (CL, V, ka) provided in the evidence. |
| popPK | Phromnoi_2009 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of MMP-3 inhibition and cell invasion, containing no pharmacokinetic parameters such as clearance, volume, or half-life. |
| PGx | Rao_2012 | not_relevant | 0 | 0 | The paper investigates the mechanism of action (apoptosis) and interaction with drug transporters, not pharmacogenomic effects on PK/PD parameters. |
| popPK | Rashid_2024 | irrelevant | 0 | 0 | The paper is an in-silico study focusing on SARS-CoV-2 inhibitors (rutin, hesperidin, nelfinavir) and does not report population pharmacokinetic parameters for citrus_bioflavonoids. |
| popPK | Recalde-Gil_2019 | irrelevant | 0 | 0 | The paper describes in vitro aromatase inhibition by biflavonoids from *Garcinia gardneriana*, not the pharmacokinetics of citrus bioflavonoids. |
| popPK | Reinhold_1999 | irrelevant | 0 | 0 | The paper is a clinical pilot study on the treatment of skin lesions and does not report any pharmacokinetic parameters. |
| popPK | Rivoira_2021 | irrelevant | 0 | 0 | This is a review article on naringin, not citrus bioflavonoids, and it lacks original quantitative pharmacokinetic parameter values. |
| popPK | Rizk_2014 | irrelevant | 0 | 0 | This is an in vitro pharmacological study on Leishmania and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for citrus bioflavonoids or any other drug. |
| popPK | Rode_2025 | irrelevant | 0 | 0 | The study focuses on Pazopanib and uses Naringin as a co-former for a co-amorphous system, not a PK study of citrus bioflavonoids. |
| popPK | Roohbakhsh_2014 | irrelevant | 2 | 0 | The paper is a mini-review summarizing existing literature on neuropharmacology and pharmacokinetics, and the provided evidence contains no original quantitative PK parameter values (CL, V, etc.). |
| popPK | Rudrapal_2021 | irrelevant | 0 | 0 | The paper is a review of chalcones (bioprecursors of flavonoids) rather than a primary pharmacokinetic study of citrus_bioflavonoids, and no quantitative PK parameters are provided in the evidence. |
| popPK | Saad_2020 | irrelevant | 2 | 0 | The study focuses on hesperidin, a specific flavanone, rather than the broader class of citrus bioflavonoids, and the abstract mentions PK results without providing specific quantitative disposition parameters (CL, V, etc.). |
| popPK | Salini_2013 | irrelevant | 0 | 0 | The study is an in-vitro analysis of cytotoxicity and antioxidant properties, with no pharmacokinetic parameters for citrus bioflavonoids. |
| popPK | Shen_2024 | irrelevant | 0 | 0 | The paper is a review of plant-derived compounds in Alzheimer's disease and does not contain pharmacokinetic data for citrus bioflavonoids. |
| popPK | Shiomi_2013 | irrelevant | 0 | 0 | The study investigates in vitro inhibitory effects on DNA enzymes and cell proliferation, reporting no pharmacokinetic parameters. |
| popPK | Song_1992 | irrelevant | 0 | 0 | The study is an in-vitro enzymatic inhibition assay (measuring IC50 for 11 beta-OHSD inhibition) and does not report pharmacokinetic disposition parameters (CL, V, ka, etc.) for the bioflavonoids. |
| popPK | Srirangam_2012 | relevant | 5 | 2 | The study reports quantitative pharmacokinetic parameters (clearance, half-life) for hesperidin (a citrus bioflavonoid) in rabbits, but the specific numeric values are described in the abstract without being explicitly listed. |
| popPK | Talibov_2019 | irrelevant | 0 | 0 | The paper focuses on diosmin, a different flavonoid, and describes general mechanisms without reporting quantitative pharmacokinetic parameters for citrus bioflavonoids. |
| popPK | Tharamelveliyil_2023 | irrelevant | 0 | 0 | The study is an in silico screening of natural compounds (Ellagic acid and Naringin) for PARP-1 inhibition and does not report pharmacokinetic parameters for citrus bioflavonoids. |
| popPK | Tikhonova_2020 | irrelevant | 0 | 0 | The study investigates the behavioral and histological effects of an anthocyanin-rich diet on neurodegenerative disorders in mice, but does not report any pharmacokinetic parameters (CL, V, ka, etc.) for citrus bioflavonoids or any other drug. |
| popPK | Vazhappilly_2025 | irrelevant | 0 | 0 | The paper is a review focusing on pharmacodynamics and safety, with no reported quantitative pharmacokinetic parameters for citrus bioflavonoids. |
| popPK | Venugopal_2024 | irrelevant | 0 | 0 | The paper is an in vitro/in silico study focusing on the antifibrotic effects of silymarin, not a pharmacokinetic study of citrus bioflavonoids. |
| popPK | Virgin_2010 | irrelevant | 0 | 0 | The study investigates the physiological mechanism of chloride transport (in vitro/in vivo) rather than pharmacokinetic disposition parameters (CL, V, t1/2). |
| popPK | Wang_2000 | irrelevant | 0 | 0 | The paper reports in vitro enzyme inhibitory activity (IC50) of flavonoids, not pharmacokinetic parameters for citrus bioflavonoids. |
| popPK | Wang_2002 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of enzyme inhibition (11beta-OHSD) in guinea pig kidney, reporting IC50 values, but it does not contain any pharmacokinetic disposition parameters (CL, V, ka, etc.). |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of components from Xuanfei Baidu granules (e.g., ephedrine, naringin) in rats, not citrus_bioflavonoids. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Yigong San compounds (including hesperidin, a flavonoid) but does not target or report data for citrus bioflavonoids as the subject drug. |
| popPK | Weber_1996 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ethinylestradiol, not citrus_bioflavonoids. |
| popPK | Xiong_2024 | irrelevant | 0 | 0 | The study is a pharmacodynamic/therapeutic evaluation in rats assessing renal markers and pathway modulation, not a pharmacokinetic study with quantitative disposition parameters. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The paper investigates a traditional Chinese herbal formula for chronic atrophic gastritis and does not report quantitative pharmacokinetic parameters for citrus_bioflavonoids. |
| popPK | Yao_2024 | irrelevant | 0 | 0 | The study is an in vitro enzyme inhibition assay measuring IC50 values, not a pharmacokinetic study reporting clearance, volume, or half-life parameters. |
| popPK | Yoo_2025 | irrelevant | 0 | 0 | The paper is a review of nine other natural compounds (resveratrol, curcumin, etc.) and does not list citrus bioflavonoids as a subject or provide specific PK parameters for them. |
| popPK | Yu_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of naringin and paeoniflorin in rats, not citrus_bioflavonoids. |
| popPK | Zaccara_2020 | irrelevant | 0 | 0 | The paper is a review of cardiovascular drugs' effects on epilepsy, not a pharmacokinetic study, and mentions bioflavonoids only regarding anticonvulsant properties without PK parameters. |
| popPK | Zandi_2011 | irrelevant | 0 | 0 | The study is an in-vitro assessment of antiviral activity (IC50/CC50) against Dengue virus, containing no pharmacokinetic disposition parameters. |
| popPK | Zandi_2012 | irrelevant | 0 | 0 | The study is an in-vitro antiviral activity assessment of baicalein and contains no pharmacokinetic parameters or disposition data. |
| popPK | Zeng_2019 | relevant | 4 | 8 | The study reports quantitative pharmacokinetic parameters for naringin/naringenin (citrus flavonoids) in rats, but the target drug 'citrus_bioflavonoids' is a mixture and the values are for specific compounds rather than the whole mixture. |
| popPK | Zhang_1997 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of enzyme inhibition (IC50) and does not report pharmacokinetic disposition parameters (CL, V, ka, etc.) for citrus bioflavonoids. |
| popPK | Zhang_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Da-Cheng-Qi decoction components in rats, not citrus_bioflavonoids. |
| popPK | Zhang_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of omeprazole (the subject drug) under the influence of Citri Reticulatae Pericarpium (a source of citrus bioflavonoids) as a co-administered agent, rather than reporting PK parameters for the citrus bioflavonoids themselves. |
| popPK | Zhao_2025 | irrelevant | 0 | 0 | The study investigates pharmacokinetic parameters of 12 specific compounds from Phellinus Igniarius in rats, which are not identified as citrus_bioflavonoids in the provided evidence. |
| popPK | de_2023 | irrelevant | 0 | 0 | The paper is a review on the anticancer potential of tangeretin, a flavonoid, but it does not report quantitative pharmacokinetic parameters for citrus bioflavonoids. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcitrus_bioflavonoids%5D&amp;body=Drug%3A%20citrus_bioflavonoids%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_citrus_bioflavonoids%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
