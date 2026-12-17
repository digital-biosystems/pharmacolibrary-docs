<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Fecal microbiota&quot;}]"></div>

# Fecal microbiota

- **generic name:** Fecal microbiota
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB17743](https://go.drugbank.com/drugs/DB17743) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Fecal_microbiota">Wikipedia</a></small></p>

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
| 2026-12-15 02:35 | 36:57 | 0/0/0 | 0/0/0 | 0/0/0 | 822,094/34,179 | einfracz / qwen3.8-27b | 35 | 16/19 | 35/0 | 0 |

## Coverage

- **PubMed hits:** 317 matched, 237 returned
- **screened:** 29  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Chen_2020.pdf` | Chen W et al., C-ring cleavage metabolites of catechin…, Food research international… (2020) | pd | 4 | [10.1016/j.foodres.2020.109271](https://doi.org/10.1016/j.foodres.2020.109271) | [32527491](https://www.ncbi.nlm.nih.gov/pubmed/32527491) | metadata signals extractable PD data (EC50) |
| `Zhang_2025.pdf` | Zhang M et al., Distribution Characteristics and Impact…, Clinical pharmacology and t… (2025) | pgx | 8 | [10.1002/cpt.3497](https://doi.org/10.1002/cpt.3497) | [39582241](https://www.ncbi.nlm.nih.gov/pubmed/39582241) | metadata signals extractable PGX data (CYP2C9, PK/PD-context) |

<sub>queue written 2026-12-15 02:34 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdullah_2026 | irrelevant | 0 | 0 | The paper is a conceptual review introducing a new framework (PMD) for living drugs and does not report specific quantitative pharmacokinetic parameters (CL, V, etc.) for fecal microbiota. |
| PGx | Adamberg_2018 | not_relevant | 0 | 0 | The paper studies the effect of dilution rate (transit rate) on fecal microbiota composition and metabolism, not the effect of a human gene variant on the PK/PD of a drug. |
| popPK | Afrin_2019 | irrelevant | 0 | 0 | The paper is a microbiome study examining changes in gut bacterial taxa during parasite infection, not a pharmacokinetic study of a drug. |
| popPK | Alnaggar_2026 | irrelevant | 0 | 0 | The paper is a clinical case report on cancer treatment using FMT as a therapeutic intervention, not a pharmacokinetic study of fecal microbiota as a drug. |
| PGx | Arias_2020 | not_relevant | 0 | 0 | The paper is a review discussing the relationship between choline, gut microbiota, and disease, not a pharmacogenomic study of a specific drug's PK/PD parameters. |
| PGx | Ba_2021 | not_relevant | 0 | 0 | The study investigates the effect of delivery matrix on probiotic efficacy in healthy adults and does not report any pharmacogenomic effects (gene variants) on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Bai_2024 | irrelevant | 0 | 0 | The study investigates the immunomodulatory and anti-tumor effects of ginsenoside Rk3 on gut microbiota, not the pharmacokinetics of fecal microbiota as a drug. |
| popPK | Bao_2022 | irrelevant | 0 | 0 | The study investigates the physiological effects of fecal microbiota transplantation on glucose metabolism in mice, not the pharmacokinetic parameters (CL, V, etc.) of the microbiota itself as a drug. |
| popPK | Barlow_2022 | irrelevant | 0 | 0 | The paper is a review of the gut microbiome's role in sepsis-associated encephalopathy and does not report pharmacokinetic parameters for fecal microbiota as a drug. |
| popPK | Berenson_2023 | irrelevant | 0 | 0 | The paper is a clinical efficacy trial for a microbiota therapeutic (VOS) and does not report pharmacokinetic parameters (CL, V, etc.) for the drug. |
| popPK | Bhattarai_2024 | irrelevant | 0 | 0 | The paper investigates microbiome dynamics and antimicrobial resistance in the context of TB treatment, not the pharmacokinetic parameters (CL, V, etc.) of fecal microbiota as a drug. |
| popPK | Bich_2022 | irrelevant | 0 | 0 | The paper is a microbiome study analyzing the effect of antibiotics on gut microbial diversity, not a pharmacokinetic study of a drug. |
| popPK | Björkqvist_2021 | irrelevant | 0 | 0 | The study measures the relative abundance of a bacterial species (Faecalibacterium prausnitzii) using qPCR, not the pharmacokinetic parameters (CL, V, etc.) of a drug. |
| PGx | Bolte_2025 | not_relevant | 0 | 0 | The paper is a review of pharmacomicrobiomics (microbiome effects on drug response) rather than pharmacogenomics (host gene variants), and it does not report specific quantitative PK/PD parameters for a drug. |
| PGx | Booijink_2010 | not_relevant | 0 | 0 | The paper analyzes metatranscriptome expression profiles in fecal microbiota and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters of a drug. |
| popPK | Bourgeois-Nicolaos_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of linezolid, not fecal_microbiota, which is the subject of the microbiological analysis. |
| PGx | Bressa_2025 | not_relevant | 0 | 0 | The paper investigates the association between APOE genotype and gut microbiota composition, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Broecker_2013 | irrelevant | 0 | 0 | The paper is a metagenomic analysis of the gut microbiome after fecal transplantation and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for fecal microbiota as a drug. |
| popPK | Bryant_2026 | irrelevant | 2 | 0 | The paper defines pharmacokinetics for this microbiome therapeutic as "engraftment" (number of species) and reports microbiome composition/metabolite changes, but does not provide standard quantitative PK parameters (CL, V, ka, t1/2) for the drug itself. |
| popPK | Caldeira_2020 | irrelevant | 0 | 0 | The paper is a systematic review and meta-analysis of clinical efficacy (remission/response rates) for fecal microbiota transplantation, containing no pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Carasso_2026 | irrelevant | 0 | 0 | The study investigates microbiome composition and bacterial clearance mechanisms following FMT, not the pharmacokinetic parameters (CL, V, etc.) of a specific drug. |
| popPK | Carr_2024 | irrelevant | 0 | 0 | The paper focuses on microbial community-scale metabolic models for C. difficile engraftment and probiotic efficacy, not the pharmacokinetic parameters (CL, V, etc.) of a drug named "fecal_microbiota". |
| popPK | Carr_2025 | irrelevant | 0 | 0 | The paper focuses on microbial community-scale metabolic models and colonization risk prediction, not the pharmacokinetic parameters (CL, V, etc.) of a drug. |
| PGx | Castañeda_2023 | not_relevant | 0 | 0 | The study investigates the effect of diet on fecal microbiota composition in dogs, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Chauhan_2021 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the therapeutic efficacy of Fecal Microbiota Transplantation (FMT) for chronic hepatitis B, not a pharmacokinetic study of a drug named "fecal_microbiota" with quantitative disposition parameters. |
| popPK | Chen_2020 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of catechin metabolism by fecal microbiota, not a pharmacokinetic study of fecal microbiota as a drug. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The paper is a review of mechanisms and therapeutic implications for chronic kidney disease-associated pruritus, not a pharmacokinetic study of fecal microbiota as a drug. |
| popPK | Chen_2027 | irrelevant | 0 | 0 | The paper describes a drug delivery vehicle (hydrogel) for fecal microbiota transplantation, not the pharmacokinetic parameters (CL, V, etc.) of the microbiota itself. |
| popPK | Cheng_2016 | irrelevant | 0 | 0 | The paper is a microbiome study analyzing bacterial composition and diversity, not a pharmacokinetic study of a drug. |
| popPK | Chung_2025 | irrelevant | 0 | 0 | The paper is a review of ethanol pharmacokinetics and alcohol-associated disease, not a study of fecal microbiota as a drug with PK parameters. |
| PGx | Cui_2025 | not_relevant | 0 | 0 | The paper is a review on gut microbiota interventions for hyperuricemia and does not report pharmacogenomic effects on the PK/PD of fecal microbiota. |
| popPK | Cune_2025 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study on autophagy and microbiota in mice, not a pharmacokinetic study of fecal microbiota as a drug. |
| popPK | DAmbrosio_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug Vedolizumab, not for fecal microbiota, which is analyzed as a biomarker/outcome. |
| popPK | Davido_2024 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy of FMT for decolonizing carbapenemase-producing Enterobacterales and analyzes microbiome composition, but does not report pharmacokinetic parameters (CL, V, ka, etc.) for the microbiota itself. |
| popPK | Doifode_2021 | irrelevant | 0 | 0 | The paper is a review of the microbiota-gut-brain axis in Alzheimer's disease and does not report pharmacokinetic parameters for fecal microbiota as a drug. |
| popPK | Drewes_2019 | irrelevant | 0 | 0 | The study investigates the transmission and clearance of specific bacterial strains (procarcinogenic bacteria) via FMT, not the pharmacokinetic parameters (CL, V, etc.) of the fecal microbiota itself as a drug. |
| popPK | Ebrahimi_2024 | irrelevant | 0 | 0 | The paper is a systematic review of clinical trials assessing the safety and efficacy of FMT for viral diseases, reporting clinical outcomes (e.g., viral clearance, relapse rates) rather than pharmacokinetic parameters (CL, V, ka) for the microbiota. |
| PGx | Ejtahed_2017 | not_relevant | 0 | 0 | The paper is a general review of personalized medicine and the microbiome, containing no specific data on gene variants affecting the PK/PD of fecal microbiota. |
| PGx | Fabius_2026 | not_relevant | 0 | 0 | The study investigates the effect of a bacterial formulation on cocaine-induced behavioral and microbiota changes in rats, but does not report any pharmacogenomic effects (gene variants) on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Facchin_2026 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy and microbiome composition changes of a butyrate/PEA formulation in IBS patients, not the pharmacokinetic parameters (CL, V, etc.) of fecal microbiota. |
| PGx | Fang_2022 | not_relevant | 0 | 0 | The paper is a review on multi-omics biomarkers for glycolipid metabolism disorders and does not report pharmacogenomic effects on the PK/PD of fecal microbiota. |
| popPK | Fang_2026 | irrelevant | 0 | 0 | The paper is a review of the gut microbiota's role in Alzheimer's disease pathophysiology and does not report pharmacokinetic parameters for fecal microbiota as a drug. |
| popPK | Feng_2026 | irrelevant | 0 | 0 | The paper is a review of pharmacomicrobiomics in colorectal cancer and does not report quantitative pharmacokinetic parameters for fecal microbiota as a drug. |
| popPK | Ferguson_2018 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of the drug enrofloxacin (and its metabolite ciprofloxacin) in steers, while the fecal microbiota is the biological subject being analyzed for resistance and composition changes, not the drug itself. |
| popPK | Foley_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of insulin (a hormone) in mice to understand the effects of gut microbiota, rather than reporting PK parameters for fecal microbiota as a drug. |
| PGx | Fortuna_2024 | not_relevant | 0 | 0 | The paper investigates the effect of a prebiotic intervention on gut microbiota and physical function, but does not report any pharmacogenomic effects (gene variants) on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Gancz_2025 | irrelevant | 0 | 0 | The paper is a lipidomic and metagenomic study of fecal microbiota transplant (FMT) effects on the gut lipidome, not a pharmacokinetic study of a drug named "fecal_microbiota" (which is not a standard drug entity in this context) reporting CL, V, or ka. |
| popPK | Gancz_2026 | irrelevant | 0 | 0 | The study is a lipidomic analysis of stool samples following fecal microbiota transplantation, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for the microbiota itself. |
| PGx | Gao_2018 | not_relevant | 0 | 0 | The paper investigates the regulation of UGT1A1 expression by gut microbiota and OMVs, but does not report a pharmacogenomic effect (gene variant/genotype) on a PK or PD parameter. |
| popPK | Gao_2026 | irrelevant | 0 | 0 | The study investigates the mechanism of action of perillaldehyde via gut microbiota modulation, not the pharmacokinetics of fecal microbiota as a drug. |
| popPK | Glenny_2021 | irrelevant | 0 | 0 | The study investigates the effect of fecal microbiota transplantation on host body weight and composition in mice, not the pharmacokinetic parameters (CL, V, etc.) of a drug. |
| PGx | González-Dávila_2022 | not_relevant | 0 | 0 | The paper investigates the causal role of gut microbiota in colonic pathology associated with a catestatin gene knockout, but it does not report a pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Guk_2021 | irrelevant | 0 | 0 | The study models the pharmacokinetics of the antibiotic moxifloxacin and the adsorbent DAV132, not the pharmacokinetics of fecal microbiota (which is the subject of the pharmacodynamic effect). |
| popPK | Guo_2017 | irrelevant | 0 | 0 | The study investigates the effects of ceftriaxone on gut microbiota and immunity, not the pharmacokinetics of fecal microbiota as a drug. |
| PGx | Guo_2021 | not_relevant | 0 | 0 | The study investigates the effect of inulin on gut microbiota and hyperuricemia in Uox-knockout mice, but does not report a pharmacogenomic effect (gene variant changing PK/PD) of a drug on fecal microbiota parameters. |
| popPK | Gutiérrez-Castrellón_2022 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the efficacy of a probiotic in treating COVID-19 symptoms and viral load, not a pharmacokinetic study of fecal microbiota as a drug. |
| popPK | Halaweish_2022 | irrelevant | 0 | 0 | The paper is a review of fecal microbiota transplantation (FMT) as a therapeutic intervention, not a pharmacokinetic study of a drug named "fecal_microbiota" with quantitative disposition parameters (CL, V, etc.). |
| popPK | Hamza_2025 | irrelevant | 0 | 0 | The paper is a clinical study on the efficacy of Fecal Microbiota Transplantation for C. difficile infection and does not report pharmacokinetic parameters (CL, V, ka, etc.) for the microbiota. |
| popPK | Hau_2026 | irrelevant | 0 | 0 | The paper is a narrative review of the gut-kidney axis and does not report quantitative pharmacokinetic parameters for fecal microbiota as a drug. |
| popPK | Hellmann_2023 | irrelevant | 0 | 0 | The study investigates correlations between patient-reported outcomes and microbial community composition in IBD, not the pharmacokinetics of a drug. |
| PGx | Higashimura_2016 | not_relevant | 0 | 0 | The study investigates the effect of a dietary supplement (agaro-oligosaccharides) on gut microbiota and colon tumorigenesis in mice, but does not report any pharmacogenomic effects (gene variants) on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Hirayama_2011 | irrelevant | 0 | 0 | The study investigates the metabolism of isoflavones by microbiota, not the pharmacokinetics of fecal microbiota as a drug. |
| popPK | Hoops_2025 | irrelevant | 0 | 0 | The paper describes a bioinformatics pipeline (MAGEnTa) for metagenomic source tracking and does not report standard pharmacokinetic parameters (CL, V, ka) for the drug. |
| popPK | Hu_2026 | irrelevant | 0 | 0 | The paper is a systematic review of gut microbiota composition changes (alpha-diversity) following antiviral therapy, not a pharmacokinetic study of fecal microbiota as a drug. |
| popPK | Huang_2026 | irrelevant | 0 | 0 | The study investigates the antimicrobial and immunomodulatory effects of the peptide K174, and while it mentions altered fecal microbiota composition, it does not report pharmacokinetic parameters for fecal microbiota as a drug. |
| PGx | Ito_2025 | not_relevant | 0 | 0 | The paper studies the fecal microbiota of whale sharks in relation to captivity status, not the pharmacogenomics of a drug. |
| popPK | Jain_2025 | irrelevant | 0 | 0 | The study analyzes fecal microbiota abundance as a biomarker for intestinal barrier integrity in biliary atresia, not as a drug subject to pharmacokinetic modeling. |
| popPK | Jang_2026 | irrelevant | 0 | 0 | The paper investigates the immunological impact of gut microbiota on sepsis outcomes in mice, not the pharmacokinetic parameters (CL, V, etc.) of a drug. |
| popPK | Jung_2021 | irrelevant | 0 | 0 | The paper studies the outer membrane of Klebsiella pneumoniae and the effects of fecal microbiota transplantation on bacterial clearance, not the pharmacokinetics of fecal microbiota as a drug. |
| popPK | Kaczmarczyk_2022 | irrelevant | 0 | 0 | The paper is a clinical trial analyzing the impact of probiotics on gut microbiota composition and metabolic markers, not a pharmacokinetic study of fecal microbiota as a drug. |
| popPK | Kaźmierczak-Siedlecka_2020 | irrelevant | 0 | 0 | The paper is a review of gut microbiota aspects in COVID-19 and does not report pharmacokinetic parameters for fecal microbiota as a drug. |
| popPK | Keskey_2020 | irrelevant | 0 | 0 | The paper is a review of the mechanisms and clinical outcomes of fecal microbiota transplant in sepsis, containing no pharmacokinetic parameters or quantitative disposition data. |
| popPK | Khoruts_2016 | irrelevant | 0 | 0 | The paper is a clinical study on the efficacy of Fecal Microbiota Transplantation for treating infection, not a pharmacokinetic study of the microbiota itself. |
| popPK | Kim_2020 | irrelevant | 0 | 0 | The paper describes a therapeutic intervention (FMT) for sepsis in mice and focuses on immunological mechanisms, not the pharmacokinetic disposition parameters of the microbiota itself. |
| popPK | Kim_2022_3 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of aspirin in mice, using fecal microbiota only as a mechanism for absorption modification, not as the subject drug. |
| PGx | Koo_2022 | not_relevant | 0 | 0 | The paper analyzes microbial strain dynamics following fecal microbiota transplantation and does not report any pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Kumbhare_2023 | not_relevant | 0 | 0 | The paper is a review of drug-microbe interactions and does not report pharmacogenomic effects on the PK/PD of fecal microbiota. |
| PGx | Lawley_2018 | not_relevant | 0 | 0 | The paper investigates bacterial gene variants and qPCR targets in infant microbiota, not human pharmacogenomics or drug PK/PD parameters. |
| popPK | Lee_2026 | irrelevant | 0 | 0 | The paper investigates the microbiome mechanism of CKD (indole/nitrate production) and does not report pharmacokinetic parameters (CL, V, etc.) for a drug named "fecal_microbiota". |
| popPK | Lee_2026_2 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy of FMT for decolonizing carbapenemase-producing Enterobacterales, not the pharmacokinetic parameters (CL, V, etc.) of the microbiota itself. |
| popPK | Lesniak_2021 | irrelevant | 0 | 0 | The study investigates the ecological dynamics of gut microbiota and C. difficile colonization in mice, not the pharmacokinetics of a drug. |
| popPK | Lesniak_2022 | irrelevant | 0 | 0 | The study investigates the ecological dynamics of fecal microbiota transplantation for preventing C. difficile infection in mice, not the pharmacokinetic parameters (CL, V, etc.) of a drug. |
| PGx | Li_2022 | not_relevant | 0 | 0 | The paper investigates microbial metabolism of a natural compound (catechin) and microbiota composition, not a pharmacogenomic effect of a gene variant on a drug's PK/PD. |
| popPK | Li_2022_2 | irrelevant | 0 | 0 | The study investigates the anti-obesity effects of theabrownin in mice, using fecal microbiota transplant as a method to restore gut flora, but does not report pharmacokinetic parameters for fecal microbiota itself. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The study investigates the behavioral and molecular effects of fecal microbiota transplantation on depression in mice, not the pharmacokinetic disposition parameters (CL, V, etc.) of the microbiota itself. |
| PGx | Li_2025 | not_relevant | 0 | 0 | The study investigates the mechanism of action of a herbal formula on hyperuricemia and gut microbiota composition, but does not report any pharmacogenomic effects (gene variants) on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Li_2026_2 | irrelevant | 0 | 0 | The paper investigates the immunomodulatory mechanism of a bacterial metabolite (IAld) in sepsis and does not report pharmacokinetic parameters (CL, V, etc.) for fecal microbiota. |
| PGx | Li_2026_3 | not_relevant | 0 | 0 | The paper investigates the effect of a probiotic strain on hyperuricemia and gut microbiota, but does not report any pharmacogenomic effects (gene variants) on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Li_2026_4 | irrelevant | 0 | 0 | The paper is a perspective on the role of gut microbiota in cervical cancer and HPV clearance, containing no pharmacokinetic data or quantitative disposition parameters for fecal_microbiota. |
| popPK | Liang_2024 | irrelevant | 0 | 0 | The study is an epidemiological investigation of the association between gut microbiota-derived equol and cardiometabolic risk markers, not a pharmacokinetic study of fecal microbiota as a drug. |
| popPK | Liu_2021 | irrelevant | 0 | 0 | The paper is a clinical trial on probiotics for GI symptoms in pregnancy and does not report pharmacokinetic parameters (CL, V, etc.) for fecal microbiota. |
| PGx | Liu_2026_2 | not_relevant | 0 | 0 | The paper investigates the role of gut microbiota and metabolites in renal fibrosis, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Liu_2026_3 | not_relevant | 0 | 0 | The paper investigates the association between gut microbiota diversity and benign prostatic hyperplasia, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Lofgren_2014 | irrelevant | 0 | 0 | The paper is an epidemiological mathematical model of C. difficile transmission and FMT efficacy, not a pharmacokinetic study of fecal microbiota as a drug. |
| popPK | Lu_2026 | irrelevant | 0 | 0 | The study investigates gut microbiota composition and metabolite levels (p-cresyl sulfate) in dialysis patients and mice, but does not report pharmacokinetic parameters (CL, V, ka, etc.) for fecal microbiota as a drug. |
| PGx | Ma_2023 | not_relevant | 0 | 0 | The paper studies the effect of fecal microbiota transplantation on chicken growth and immune cells, not the pharmacogenomic effect of a gene variant on the PK/PD of a drug. |
| popPK | Ma_2024 | irrelevant | 0 | 0 | The paper is a review of the gut-brain axis in ischemic stroke and does not report pharmacokinetic parameters for fecal microbiota. |
| popPK | Mach_2025 | irrelevant | 0 | 0 | The paper is a microbiome study of calves, not a pharmacokinetic study of a drug. |
| popPK | Madsen_2021 | irrelevant | 0 | 0 | The paper is a systematic review of fecal microbiota transplantation (FMT) as a therapeutic intervention for hepatic encephalopathy, not a pharmacokinetic study of a drug named "fecal_microbiota" with quantitative disposition parameters (CL, V, etc.). |
| popPK | Mao_2024 | irrelevant | 0 | 0 | The study investigates the therapeutic effects of fecal virome transplantation on metabolic syndrome in mice, not the pharmacokinetic parameters (CL, V, etc.) of a specific drug. |
| popPK | Millard_2025 | irrelevant | 0 | 0 | The study investigates the ecological and functional effects of fecal microbiota transplantation on C. difficile clearance, not the pharmacokinetic disposition parameters (CL, V, etc.) of the microbiota itself. |
| popPK | Mo_2024 | irrelevant | 0 | 0 | The study investigates the association between gut microbiota and obesity markers, not the pharmacokinetics of fecal microbiota as a drug. |
| popPK | Mohamed_2024 | irrelevant | 0 | 0 | The paper is a review discussing how the microbiome affects the pharmacokinetics of other drugs (e.g., tacrolimus, mycophenolate), not a study reporting PK parameters for fecal microbiota itself. |
| popPK | Mohammed_2026 | irrelevant | 0 | 0 | The paper is a review of therapeutic strategies for Crohn's disease and does not report pharmacokinetic parameters for fecal microbiota. |
| PGx | Morowitz_2011 | not_relevant | 0 | 0 | The paper analyzes microbial genomics and colonization dynamics in an infant, not the pharmacogenomics of a drug's PK/PD parameters. |
| popPK | Mote_2022 | irrelevant | 0 | 0 | The paper investigates microbiome and metabolome changes in cattle due to fescue toxicosis, not the pharmacokinetics of a drug named "fecal_microbiota". |
| popPK | Mühlen_2024 | irrelevant | 0 | 0 | The paper investigates changes in fecal microbiota composition due to infection and antibiotics, not the pharmacokinetics of a drug. |
| popPK | Natarelli_2024 | irrelevant | 0 | 0 | The paper is a review of clinical outcomes (efficacy and safety) of fecal microbiota transplantation in melanoma patients and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for the microbiota. |
| popPK | Ng_2025 | irrelevant | 0 | 0 | The study is an ex vivo mechanistic investigation of bile acid metabolism by fecal microbiota, not a pharmacokinetic study of fecal microbiota as a drug. |
| PGx | Nishida_2017 | not_relevant | 0 | 0 | The paper investigates the clinical efficacy of fecal microbiota transplantation in ulcerative colitis and does not report any pharmacogenomic effects (gene variants) on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Nooij_2021 | irrelevant | 0 | 0 | The study investigates the microbiological impact of FMT on E. coli abundance, not the pharmacokinetic parameters (CL, V, etc.) of the drug. |
| popPK | Ocansey_2019 | irrelevant | 0 | 0 | The paper is a review of mesenchymal stem cells and fecal microbiota transplantation for IBD, containing no pharmacokinetic parameters or quantitative disposition data. |
| PGx | Ohara_2018 | not_relevant | 0 | 0 | The paper reports a clinical case of fecal microbiota transplantation for constipation and does not investigate the effect of any gene variant or genotype on the pharmacokinetics or pharmacodynamics of the treatment. |
| popPK | Palombo_2021 | irrelevant | 0 | 0 | The study models the pharmacokinetics of three antibiotic drugs in the presence of fecal microbiota, not the pharmacokinetics of fecal microbiota itself as a drug. |
| popPK | Peng_2025 | irrelevant | 0 | 0 | The study investigates the effects of tangeretin on obesity and gut microbiota in mice, not the pharmacokinetics of fecal microbiota as a drug. |
| PGx | Perez_2025 | not_relevant | 0 | 0 | The paper investigates the role of the NK2R receptor in lipid metabolism and inflammation, not the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Qin_2025 | irrelevant | 0 | 0 | The paper is a mechanistic study on the protective effects of Sargassum fusiforme polysaccharides against bacterial infection in mice, focusing on microbiota and gene expression, and does not report pharmacokinetic parameters for fecal microbiota. |
| PGx | Qu_2026 | not_relevant | 0 | 0 | The paper investigates the mechanism of arsenic-induced neurotoxicity via the gut-brain axis and does not report pharmacogenomic effects on the PK or PD of a specific drug. |
| popPK | Ren_2017 | irrelevant | 0 | 0 | no_text gate: only 152 chars of text extracted (&lt; 400) |
| popPK | Ren_2026 | irrelevant | 0 | 0 | The paper is a review of microbiome interactions in COPD and does not report pharmacokinetic parameters for fecal microbiota as a drug. |
| popPK | Reygner_2020 | irrelevant | 0 | 0 | The study focuses on the stability and efficacy of fecal microbiota transplantation in a mouse model, not on the pharmacokinetic parameters (CL, V, etc.) of a specific drug. |
| PGx | Rzeczycki_2025 | not_relevant | 0 | 0 | The paper reviews the impact of gut microbiota composition and metabolites on drug transporters, not the effect of host gene variants (pharmacogenomics) on the pharmacokinetics of fecal microbiota. |
| PGx | Sami_2025 | not_relevant | 0 | 0 | The paper is a narrative review on hypertension management and does not report specific pharmacogenomic effects on the PK/PD of fecal microbiota. |
| PGx | Sawin_2015 | not_relevant | 0 | 0 | The paper investigates the prebiotic effects of Glycomacropeptide on microbiota and inflammation in mice, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Schmidt_2020 | irrelevant | 0 | 0 | The study investigates the immunological impact of C. difficile infection on arthritis in mice and does not report any pharmacokinetic parameters for fecal microbiota. |
| popPK | Seekatz_2019 | irrelevant | 0 | 0 | The study characterizes the spatial and temporal dynamics of the GI microbiota and is not a pharmacokinetic study of fecal microbiota as a drug. |
| popPK | Seong_2020 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy of Fecal Microbiota Transplantation for decolonizing multidrug-resistant organisms, not the pharmacokinetic parameters (CL, V, etc.) of a drug. |
| popPK | Sfanos_2018 | irrelevant | 0 | 0 | The study analyzes the composition of the fecal microbiota (the subject) rather than the pharmacokinetics of a drug, and contains no PK parameters. |
| popPK | Shin_2022 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy of Fecal Microbiota Transplantation (FMT) for decolonizing multidrug-resistant organisms, not the pharmacokinetic parameters (CL, V, etc.) of the microbiota itself. |
| PGx | Simonyté_2025 | not_relevant | 0 | 0 | The paper studies microbiota development and delivery mode, not pharmacogenomic effects on drug PK/PD parameters. |
| popPK | Su_2023 | irrelevant | 0 | 0 | The study investigates the effects of a traditional Chinese medicine formula on gut microbiota composition and metabolites in PCOS mice, not the pharmacokinetics of fecal microbiota as a drug. |
| popPK | Tang_2024 | irrelevant | 0 | 0 | The paper is a review of the role of gut microbiota in endometriosis pathogenesis and does not report pharmacokinetic parameters for fecal microbiota as a drug. |
| popPK | Tomkovich_2021 | irrelevant | 0 | 0 | The study investigates the impact of an osmotic laxative on C. difficile colonization in mice and does not report pharmacokinetic parameters for fecal microbiota. |
| PGx | Tran_2019 | not_relevant | 0 | 0 | The paper investigates the association between APOE genotype and gut microbiome composition, not the pharmacokinetic or pharmacodynamic parameters of a specific drug. |
| popPK | Tranberg_2013 | irrelevant | 0 | 0 | The study investigates the metabolic effects of whey protein on mice and analyzes gut microbiota composition, but it does not report pharmacokinetic parameters for fecal microbiota as a drug. |
| popPK | Ubeda_2013 | irrelevant | 0 | 0 | The paper describes the therapeutic effect of fecal microbiota on VRE colonization in mice and humans, but does not report any pharmacokinetic parameters (CL, V, ka, etc.) for the microbiota itself. |
| popPK | Ueckermann_2020 | irrelevant | 0 | 0 | The paper is a clinical case report on fecal microbiota transplantation for infection treatment and does not report pharmacokinetic parameters for a drug. |
| popPK | Uoti_2025 | irrelevant | 0 | 0 | The study characterizes fecal enzyme activity (deglucuronidation) in vitro and does not report pharmacokinetic parameters (CL, V, etc.) for fecal microbiota as a drug. |
| popPK | Varesi_2023 | irrelevant | 0 | 0 | The paper is a review of the gut-brain axis and does not report quantitative pharmacokinetic parameters for fecal microbiota as a drug. |
| popPK | Vasiliu_2023 | irrelevant | 0 | 0 | The paper is a narrative review of fecal microbiota transplantation (FMT) for psychiatric disorders and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for the drug. |
| popPK | Vijverman_2026 | irrelevant | 0 | 0 | The paper is a review of the gut-kidney axis and does not report quantitative pharmacokinetic parameters for fecal microbiota as a drug. |
| popPK | Vork_2021 | irrelevant | 0 | 0 | The study investigates the association between stool consistency and fecal microbiota composition (16S rRNA sequencing) and does not report any pharmacokinetic parameters for a drug. |
| PGx | Wan_2019 | not_relevant | 0 | 0 | The study investigates the effects of fecal microbiota transplantation and antibiotics on host metabolism in neonatal pigs, but it does not report a pharmacogenomic effect (gene variant/genotype) on the PK or PD of a specific drug. |
| popPK | Wang_2017 | irrelevant | 0 | 0 | The study investigates the therapeutic efficacy of fecal microbiota transplantation on hepatic encephalopathy and inflammation, not the pharmacokinetic disposition parameters (CL, V, etc.) of the microbiota itself. |
| popPK | Wang_2021 | irrelevant | 0 | 0 | The study investigates the effect of fecal microbiota transplantation on Alzheimer's pathology in mice, not the pharmacokinetic parameters (CL, V, etc.) of the microbiota itself. |
| popPK | Wang_2024_2 | irrelevant | 0 | 0 | The paper investigates the immunological mechanism of probiotics and their metabolite spermidine in HBV infection, not the pharmacokinetic parameters (CL, V, etc.) of the drug fecal_microbiota. |
| PGx | Wang_2024_3 | not_relevant | 0 | 0 | The study investigates the causal link between gut microbiota and poisoning outcomes using Mendelian Randomization, but does not report pharmacogenomic effects on the PK or PD parameters of the drug itself. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The study investigates the influence of gut microbiota on the pharmacokinetics of tacrolimus, not the pharmacokinetics of fecal microbiota itself. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The study investigates the effects of dietary lactoferrin on immune parameters and fecal microbiota composition in kittens, not the pharmacokinetics of fecal microbiota as a drug. |
| popPK | Wei_2025 | irrelevant | 0 | 0 | The study investigates the pharmacological effects of Crataegus pinnatifida polysaccharide on colitis and microbiota composition, not the pharmacokinetics of fecal microbiota as a drug. |
| popPK | Woodworth_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetic impact of FMT on the drug tacrolimus, not the pharmacokinetics of fecal microbiota itself. |
| popPK | Xie_2026 | irrelevant | 0 | 0 | The study investigates the effect of gut microbiota on the pharmacokinetics of probe drugs (phenacetin, midazolam, etc.) in mice, rather than reporting pharmacokinetic parameters for fecal microbiota itself as a drug. |
| popPK | Xu_2024 | irrelevant | 0 | 0 | The study investigates the therapeutic effects of Narirutin on colitis in mice and its modulation of gut microbiota, but does not report pharmacokinetic parameters for fecal microbiota. |
| popPK | Xu_2025 | irrelevant | 0 | 0 | The study investigates the mechanism of gut dysbiosis and neuroinflammation in postoperative cognitive dysfunction, not the pharmacokinetics of fecal microbiota as a drug. |
| popPK | Yan_2026 | irrelevant | 0 | 0 | The study investigates the mechanistic role of gut microbiota and leucine in atherosclerosis, not the pharmacokinetics of fecal microbiota as a drug. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The paper is a review of the interaction between MASLD and gut microbiota, discussing mechanisms and intervention strategies (like FMT) without reporting any quantitative pharmacokinetic parameters (CL, V, etc.) for fecal microbiota as a drug. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The paper is a critical appraisal of a mechanistic study on mucositis and does not report pharmacokinetic parameters for fecal microbiota. |
| popPK | Yin_2022 | irrelevant | 0 | 0 | The paper is a microbiome study characterizing gut bacteria diversity in COVID-19 patients, not a pharmacokinetic study of a drug. |
| popPK | Yuan_2026 | irrelevant | 0 | 0 | The study investigates the neuroprotective effects of semaglutide in mice, using fecal microbiota only as a profiling endpoint (16S rRNA sequencing) rather than as the subject drug for pharmacokinetic analysis. |
| popPK | Zecchinati_2025 | irrelevant | 0 | 0 | The study investigates the role of intestinal microbiota in regulating Mrp2 transporter expression in a mouse model, not the pharmacokinetics of fecal microbiota as a drug. |
| popPK | Zehra_2026 | irrelevant | 0 | 0 | The study reports gastrointestinal symptom scores (IBS-SSS) following FMT, not pharmacokinetic parameters (CL, V, ka, etc.) for the microbiota. |
| PGx | Zhang_2021 | not_relevant | 0 | 0 | The paper investigates the circadian rhythm of fecal microbiota in laying hens and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Zhang_2024 | irrelevant | 0 | 0 | The study investigates the association between gut microbiota and obesity markers via urinary isoflavones, not the pharmacokinetics of fecal microbiota as a drug. |
| PGx | Zhang_2025 | not_relevant | 0 | 0 | The paper studies the impact of fecal microbiota on CYP enzyme abundance, not the pharmacokinetic or pharmacodynamic parameters of the drug fecal_microbiota. |
| PGx | Zhang_2025_2 | not_relevant | 0 | 0 | The paper investigates the mechanism of action of oleanolic acid on hyperuricemia via gut microbiota modulation, but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| PGx | Zhang_2026_2 | not_relevant | 0 | 0 | The paper discusses the gut microbiome's role in drug metabolism but does not report a specific gene variant or genotype affecting a PK/PD parameter. |
| PGx | Zhang_2026_3 | not_relevant | 0 | 0 | The paper investigates the role of gut microbiota and circadian rhythm in hyperuricemia, not the effect of a human gene variant on the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Zhao_2021 | irrelevant | 0 | 0 | The study investigates the role of gut microbiota in liver injury using 16S rRNA sequencing and FMT, but does not report pharmacokinetic parameters (CL, V, etc.) for fecal microbiota as a drug. |
| popPK | Zhao_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the drug M10 (a myricetin derivative), not fecal microbiota, which is only used as an in vitro metabolic agent. |
| popPK | Zhao_2024 | irrelevant | 0 | 0 | The study investigates the role of gut microbiota in liver disease pathogenesis and does not report pharmacokinetic parameters (CL, V, etc.) for fecal microbiota as a drug. |
| PGx | Zhao_2026 | not_relevant | 0 | 0 | The paper investigates the mechanism of a traditional formula (Xiao-Chaihu-Tang) and its metabolite tryptophol on irinotecan-induced diarrhea via the AhR-UGT1A1-microbiota axis, but it does not report a pharmacogenomic effect (gene variant/genotype) on the PK or PD of fecal microbiota. |
| popPK | Zhao_2026_2 | irrelevant | 0 | 0 | The paper is a narrative review of gut microbiota mechanisms in exercise-induced fatigue and does not report pharmacokinetic parameters for fecal microbiota as a drug. |
| popPK | Zheng_2024 | irrelevant | 0 | 0 | The study investigates the effect of mulberry polysaccharide on osteoarthritis via gut microbiota modulation, not the pharmacokinetics of fecal microbiota as a drug. |
| popPK | Zheng_2026 | irrelevant | 0 | 0 | The study investigates the immunological and genomic effects of a probiotic on UVB-induced skin damage, not the pharmacokinetic disposition parameters of the drug. |
| popPK | Zhou_2021 | irrelevant | 0 | 0 | The study investigates intestinal barrier function and microbial dysbiosis in a mouse model, not the pharmacokinetics of fecal microbiota as a drug. |
| popPK | Zhou_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cyclosporine A (CSA) in rats, using fecal microbiota transplantation as an intervention to study host-microbiome interactions, not as the subject drug itself. |
| PGx | Zhou_2022 | not_relevant | 0 | 0 | The paper investigates the effect of gut microbiota composition (via antibiotics/transplantation) on drug PK, not the effect of a host gene variant/genotype on PK/PD. |
| PGx | Zhu_2025_2 | not_relevant | 0 | 0 | The study investigates the association between gut microbiota composition and osteoporosis, not the effect of a host gene variant on the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Zoll_2020 | irrelevant | 0 | 0 | The study investigates the metabolic effects of fecal microbiota transplantation on glucose homeostasis in mice, not the pharmacokinetic disposition parameters (CL, V, etc.) of a drug. |
| popPK | Zuo_2020 | irrelevant | 0 | 0 | The paper is a metagenomic study of gut microbiome composition in COVID-19 patients and does not report pharmacokinetic parameters for a drug. |
| PGx | Zöhrer_2021 | not_relevant | 0 | 0 | The paper investigates the association between Gilbert's Syndrome (a genetic condition) and gut microbiota composition, but does not report a pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of a specific drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfecal_microbiota%5D&amp;body=Drug%3A%20fecal_microbiota%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_fecal_microbiota%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
