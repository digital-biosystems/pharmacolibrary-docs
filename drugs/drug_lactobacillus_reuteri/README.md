<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Lactobacillus reuteri&quot;}]"></div>

# Lactobacillus reuteri

- **generic name:** Lactobacillus reuteri
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14224](https://go.drugbank.com/drugs/DB14224) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Lactobacillus_reuteri">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Wang_2010_motor_complex_pressure_wave_amplitudes](drugs/drug_lactobacillus_reuteri/pd_Wang_2010_motor_complex_pressure_wave_amplitudes.md) | motor complex pressure wave amplitudes ← Lactobacillus reuteri · direct Emax (saturable) effect | — | Wang B et al., Luminal administration ex vivo of a liv…, FASEB journal : official pu… (2010) | [10.1096/fj.09-153841](https://doi.org/10.1096/fj.09-153841) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 08:54 | 22:12 | 0/0/0 | 1/0/0 | 0/0/0 | 604,641/16,400 | einfracz / qwen3.8-27b | 20 | 10/10 | 20/0 | 0 |

## Coverage

- **PubMed hits:** 63 matched, 73 returned
- **screened:** 19  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Cui_2022.pdf` | Cui L et al., Antioxidant peptides derived from hydro…, Food research international… (2022) | pd | 4 | [10.1016/j.foodres.2022.111339](https://doi.org/10.1016/j.foodres.2022.111339) | [35651087](https://www.ncbi.nlm.nih.gov/pubmed/35651087) | metadata signals extractable PD data (IC50) |
| `Satia_2021.pdf` | Satia I et al., Limosilactobacillus reuteri DSM-17938 f…, Clinical and experimental a… (2021) | pd | 4 | [10.1111/cea.13976](https://doi.org/10.1111/cea.13976) | [34192396](https://www.ncbi.nlm.nih.gov/pubmed/34192396) | metadata signals extractable PD data (Emax) |

<sub>queue written 2026-12-15 08:53 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahn_2020 | irrelevant | 0 | 0 | The paper is a meta-analysis of probiotic effects on IBD symptoms (colon length, cytokines) in mice, not a pharmacokinetic study of Lactobacillus reuteri. |
| popPK | Alem_2019 | irrelevant | 0 | 0 | The study is an in-vitro cytotoxicity and gene expression analysis of tilorone and L. reuteri supernatants on cell lines, containing no pharmacokinetic parameters. |
| popPK | Auchtung_2025 | irrelevant | 0 | 0 | The paper is a microbiome study examining the effects of antibiotics on gut microbial communities in mice and bioreactors, and does not report pharmacokinetic parameters for Lactobacillus reuteri. |
| popPK | Azcarate-Peril_2018 | irrelevant | 0 | 0 | The study focuses on gut microbiome modulation in poultry to clear Salmonella infections, with no pharmacokinetic parameters reported for Lactobacillus reuteri. |
| popPK | Brown_2017 | irrelevant | 0 | 0 | The study investigates the immunological role of Lactobacillus reuteri in protecting against respiratory infection in mice, not its pharmacokinetic parameters. |
| popPK | Bujaldón_2026 | irrelevant | 0 | 0 | The study is a microbiome analysis of periodontal health and does not report pharmacokinetic parameters (CL, V, ka, etc.) for L. reuteri. |
| popPK | Caglar_2009 | irrelevant | 0 | 0 | The study investigates oral colonization and detection of the bacterium in saliva, not pharmacokinetic disposition parameters (CL, V, ka) of the drug. |
| PGx | Charoenwongpaiboon_2023 | not_relevant | 0 | 0 | The paper reports on the engineering of an enzyme (inulosucrase) from Lactobacillus reuteri for industrial stability, not a pharmacogenomic effect on the PK/PD of the organism as a therapeutic agent. |
| popPK | Cherian_2015 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of metronidazole derivatives, using Lactobacillus reuteri only as the source of a structural motif (reutericyclin) and not as the subject drug. |
| popPK | Choi_2019 | irrelevant | 0 | 0 | The paper is a microbiome study analyzing 16S rRNA gene sequencing of gut bacteria in mice, not a pharmacokinetic study of Lactobacillus reuteri as a drug. |
| popPK | Choi_2026 | irrelevant | 0 | 0 | The study is a microbiome and host response analysis in chicks, not a pharmacokinetic study, and reports no quantitative disposition parameters (CL, V, ka, etc.) for the probiotic. |
| popPK | Cui_2022 | irrelevant | 0 | 0 | The study investigates the production of antioxidant peptides by Lactobacillus reuteri in vitro, not the pharmacokinetics of the bacterium itself. |
| popPK | Etezadinia_2024 | irrelevant | 0 | 0 | The study is an in-vitro evaluation of probiotic mouthwash resistance and antibacterial effects, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, ka) for Lactobacillus reuteri. |
| popPK | Gao_2023 | irrelevant | 0 | 0 | The study focuses on the immunomodulatory and anti-cancer effects of Lactobacillus strains, not on the pharmacokinetic disposition parameters (CL, V, etc.) of L. reuteri. |
| popPK | Garcia-Crespo_2013 | irrelevant | 0 | 0 | The study focuses on immunological protection and heterologous immunity against viral infection, not the pharmacokinetic disposition parameters (CL, V, ka) of the bacteria. |
| popPK | Grospiron_2026 | irrelevant | 0 | 0 | The study is a poultry production trial evaluating growth performance and meat quality, not a pharmacokinetic study of Lactobacillus reuteri. |
| popPK | Hamade_2023 | irrelevant | 2 | 0 | The study measures the clearance of a genetically engineered probiotic (LR-IFN-β) as a therapeutic agent in a radiation injury model, but does not report standard pharmacokinetic parameters (CL, V, ka) for L. reuteri itself. |
| popPK | Han_2026 | irrelevant | 0 | 0 | The study focuses on the therapeutic efficacy of a hydrogel delivering L. reuteri for skin injury, not on the pharmacokinetic disposition parameters (CL, V, etc.) of L. reuteri. |
| popPK | Hassan_2023 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of L-asparaginase enzyme activity and apoptosis induction in cancer cells, not a pharmacokinetic study of Lactobacillus reuteri. |
| popPK | Hu_2011 | irrelevant | 0 | 0 | The study analyzes the production of ACE-inhibitory peptides in sourdough by Lactobacillus reuteri, not the pharmacokinetics of the bacterium itself. |
| PGx | Huang_2026 | not_relevant | 0 | 0 | The paper reports phenotypic differences between bacterial strains and their metabolic effects in animal models, but does not report any human gene variants or genotypes affecting the pharmacokinetics or pharmacodynamics of L. reuteri. |
| PGx | Ivanich_2025 | not_relevant | 0 | 0 | The paper studies the effect of a ketogenic diet on gut microbiota and brain metabolites in APOE4 mice, not the pharmacokinetics or pharmacodynamics of Lactobacillus reuteri as a drug. |
| popPK | Jach_2026 | irrelevant | 0 | 0 | The paper is a narrative review on probiotic-plant bioactive synergy and antimicrobial mechanisms, containing no pharmacokinetic parameters (CL, V, ka, etc.) for Lactobacillus reuteri. |
| popPK | Ju_2020 | irrelevant | 0 | 0 | The paper describes the fermentation of L. reuteri to produce 1,3-propanediol, which is a metabolic engineering study, not a pharmacokinetic study of the bacterium as a drug. |
| PGx | Kasai_2024 | not_relevant | 0 | 0 | The paper investigates the clinical efficacy of Lactobacillus reuteri in preventing Group B Streptococci transmission, not the pharmacogenomics of the probiotic itself. |
| popPK | Khiavi_2026 | irrelevant | 0 | 0 | The study is an in-vitro cytotoxicity and mechanistic analysis of Lactobacillus reuteri extract on cancer cells, not a pharmacokinetic study. |
| popPK | Kim_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of acetaminophen in mice, using Lactobacillus reuteri as a probiotic co-administered to alter gut microbiota, rather than measuring the PK parameters of L. reuteri itself. |
| popPK | Kittichaiworakul_2026 | irrelevant | 0 | 0 | The study investigates the metabolic and microbiome effects of Piper sarmentosum extract in rats, and Lactobacillus reuteri is only mentioned as a beneficial microbe in the introduction, not as a subject drug for pharmacokinetic analysis. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The study investigates the therapeutic mechanism of L. reuteri in Parkinson's disease (microbiome/metabolomics) and does not report pharmacokinetic parameters (CL, V, ka, etc.) for the organism. |
| popPK | Li_2026_2 | irrelevant | 0 | 0 | The paper is a review of probiotic-derived extracellular vesicles and macrophage immunometabolism, containing no pharmacokinetic data or quantitative disposition parameters for Lactobacillus reuteri. |
| popPK | Li_2026_3 | irrelevant | 0 | 0 | The paper is a review of polysaccharide hydrogels for colorectal cancer treatment and does not contain pharmacokinetic data for Lactobacillus reuteri. |
| popPK | Li_2026_4 | irrelevant | 0 | 0 | The study focuses on the immunomodulatory mechanisms and metabolite (indole-3-carboxaldehyde) of L. reuteri in sepsis, not on the pharmacokinetic disposition parameters (CL, V, etc.) of the bacteria itself. |
| popPK | Liu_2020 | irrelevant | 0 | 0 | The study focuses on the fermentation of rice acid and screening of lactic acid bacteria for flavor and antioxidant properties, not on the pharmacokinetics of Lactobacillus reuteri. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The study focuses on the microbiome and metabolomics of Ascaris suum infection in pigs, using Lactobacillus reuteri only as a tool in in vitro co-exposure experiments, not as a subject drug for pharmacokinetic analysis. |
| popPK | Martoni_2015 | irrelevant | 0 | 0 | The study measures changes in bile acid and FGF-19 levels (biomarkers) rather than reporting pharmacokinetic parameters (CL, V, ka) for the probiotic itself. |
| PGx | Mera_2007 | not_relevant | 0 | 0 | The paper analyzes the structural and functional properties of an enzyme (PduO) in Lactobacillus reuteri, not the pharmacokinetics or pharmacodynamics of L. reuteri as a therapeutic agent. |
| PGx | Miao_2024 | not_relevant | 0 | 0 | The paper investigates the role of gut microbiota (including L. reuteri) in the pathogenesis of membranous nephropathy via the AhR pathway, but does not report a pharmacogenomic effect on the PK or PD of L. reuteri as a therapeutic agent. |
| PGx | Montelius_2013 | not_relevant | 0 | 0 | The paper investigates the effect of spinach thylakoids on gut microbiota and metabolic parameters, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of Lactobacillus reuteri. |
| PGx | Montgomery_2020 | not_relevant | 0 | 0 | The paper investigates the role of Lactobacillus reuteri in modulating autoimmune disease susceptibility (EAE) in mice, not its pharmacokinetic or pharmacodynamic parameters as a therapeutic agent. |
| popPK | Muñoz_2024 | irrelevant | 0 | 0 | The paper describes the discovery of a new antibiotic (lolamicin) and its effects on the gut microbiome, not the pharmacokinetics of Lactobacillus reuteri. |
| popPK | Nishi_2026 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the efficacy of L. reuteri lozenges for oral mucositis, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Obrador_2026 | irrelevant | 0 | 0 | The paper is a review of radiomitigators for radiation injury and does not contain any pharmacokinetic data for Lactobacillus reuteri. |
| popPK | Ou_2019 | irrelevant | 0 | 0 | The study is a clinical trial investigating the effect of probiotics on HPV clearance and does not report any pharmacokinetic parameters for Lactobacillus reuteri. |
| popPK | Pan_2026 | irrelevant | 0 | 0 | The study investigates the immunological mechanism of L. reuteri in host defense against S. aureus infection, not the pharmacokinetic disposition parameters (CL, V, etc.) of the organism. |
| PGx | Poonyam_2019 | not_relevant | 0 | 0 | The paper reports CYP2C19 genotyping effects on PPI efficacy, not pharmacogenomic effects on the PK/PD of Lactobacillus reuteri. |
| PGx | Ramsay_2022 | not_relevant | 0 | 0 | The paper studies microbiome correlations with growth and peptides in pigs, not pharmacogenomic effects on the PK/PD of Lactobacillus reuteri. |
| popPK | Ranmeechai_2026 | irrelevant | 0 | 0 | The study is an in-vitro fermentation and bioactivity assay (antimicrobial, enzyme inhibition, antioxidant) and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for L. reuteri. |
| PGx | Rubio-Cervantes_2026 | not_relevant | 0 | 0 | The paper investigates the effect of dietary factors (particle size, calcium, phytase) on gut microbiota composition in broiler chickens, not the effect of host gene variants on the pharmacokinetics or pharmacodynamics of Lactobacillus reuteri. |
| PGx | Röth_2019 | not_relevant | 0 | 0 | The paper describes the metabolic pathway of Lactobacillus reuteri and its effect on host cells, but does not report a pharmacogenomic effect (gene variant) on the PK or PD of L. reuteri as a drug. |
| popPK | Sahu_2026 | irrelevant | 0 | 0 | The paper is a review of Candida albicans pathogenesis and antifungal therapies, containing no pharmacokinetic data for Lactobacillus reuteri. |
| popPK | Satia_2021 | irrelevant | 0 | 0 | The study is a clinical trial assessing the efficacy of the probiotic on cough symptoms and immune markers, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Slanzon_2022 | irrelevant | 0 | 0 | The study is a microbiome analysis of fecal samples in calves and does not report pharmacokinetic parameters for Lactobacillus reuteri. |
| popPK | Sun_2024 | irrelevant | 0 | 0 | The study investigates the therapeutic effects of resveratrol on Parkinson's disease in mice, mentioning Lactobacillus reuteri only as a gut microbiome component that increased in abundance, not as a drug subject to pharmacokinetic analysis. |
| popPK | Szymczak_2023 | irrelevant | 0 | 0 | The paper is a review of fisetin (a flavonoid) delivery systems and contains no data for lactobacillus_reuteri. |
| popPK | Tavares_2026 | irrelevant | 0 | 0 | The paper is a systematic review of neonatal hyperbilirubinemia treatments where Lactobacillus reuteri is used as a probiotic adjuvant, not as a subject drug for pharmacokinetic parameter estimation. |
| popPK | Toh_2020 | irrelevant | 0 | 0 | The study is a clinical trial assessing the efficacy of probiotics in preventing multi-resistant organism colonisation, not a pharmacokinetic study reporting disposition parameters for Lactobacillus reuteri. |
| popPK | Trepka_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and toxicity of fluoropyrimidines (capecitabine/5-FU) and the role of gut microbiome (specifically preTA operon) in drug metabolism, not the PK of Lactobacillus reuteri. |
| popPK | Tzortzis_2004 | irrelevant | 0 | 0 | The study is an in-vitro investigation of antimicrobial activity and does not report any pharmacokinetic parameters for Lactobacillus reuteri. |
| PGx | Vanhaecke_2008 | not_relevant | 0 | 0 | The paper investigates the metabolism of a dietary carcinogen (PhIP) by gut bacteria, not the pharmacokinetics or pharmacodynamics of Lactobacillus reuteri as a drug. |
| popPK | Wang_2010 | irrelevant | 0 | 0 | The study investigates the physiological effect of Lactobacillus reuteri on intestinal motility in an ex vivo model, not its pharmacokinetic disposition parameters. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The study focuses on the cardioprotective and anti-inflammatory mechanisms of L. reuteri and GABA, not on the pharmacokinetic disposition parameters (CL, V, ka, etc.) of the organism. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The study focuses on the efficacy of probiotic microneedles for wound healing and does not report pharmacokinetic parameters (CL, V, ka, etc.) for Lactobacillus reuteri. |
| popPK | Wolff_2019 | irrelevant | 0 | 0 | The study is a microbiome trial measuring bacterial ratios in urine, not a pharmacokinetic study reporting disposition parameters (CL, V, ka, etc.) for Lactobacillus reuteri. |
| popPK | Yang_2022 | irrelevant | 0 | 0 | The paper focuses on the within-host evolution and immune evasion of gut bacteria (Enterococcus gallinarum and Lactobacillus reuteri) and does not report any pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The paper is a methodological critique of a mechanistic study on chemotherapy-induced mucositis and does not report any pharmacokinetic parameters for Lactobacillus reuteri. |
| popPK | Yenuganti_2021 | irrelevant | 0 | 0 | The study is an in-vitro evaluation of anticancer effects and gene expression, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of resveratrol, and Lactobacillus reuteri is only mentioned as a microbe whose growth was affected in an in vitro fermentation experiment, not as the subject drug for PK analysis. |
| PGx | Zhao_2018 | not_relevant | 0 | 0 | The paper analyzes carbohydrate metabolism and transport in Lactobacillus reuteri, not the pharmacokinetics or pharmacodynamics of a drug administered to a host. |
| popPK | van_2003 | irrelevant | 0 | 0 | The paper reports in-vitro enzyme kinetics (Michaelis-Menten parameters) for an inulosucrase enzyme from L. reuteri, not pharmacokinetic parameters (CL, V, ka) for the organism as a drug. |
| popPK | van_2004 | irrelevant | 0 | 0 | The paper describes the biochemical and molecular characterization of a levansucrase enzyme from Lactobacillus reuteri, not the pharmacokinetics of the organism as a drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blactobacillus_reuteri%5D&amp;body=Drug%3A%20lactobacillus_reuteri%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lactobacillus_reuteri%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
