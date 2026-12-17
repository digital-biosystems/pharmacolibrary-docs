<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Argininosuccinate&quot;}]"></div>

# Argininosuccinate

- **generic name:** Argininosuccinate
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB02267](https://go.drugbank.com/drugs/DB02267) · **PubChem:** [CID 448718](https://pubchem.ncbi.nlm.nih.gov/compound/448718)
- **molar mass:** 290.2731 g/mol (C10H18N4O6) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Argininosuccinic_acid">Wikipedia</a></small></p>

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
| 2026-12-15 16:34 | 5:54 | 0/0/0 | 0/0/0 | 0/0/0 | 241,188/10,141 | einfracz / qwen3.8-27b | 5 | 3/2 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 81 matched, 69 returned
- **screened:** 5  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Salapatek_1998.pdf` | Salapatek AM et al., Myogenic NOS in canine lower esophageal…, The American journal of phy… (1998) | pd | 4 | [10.1152/ajpcell.1998.274.4.C1145](https://doi.org/10.1152/ajpcell.1998.274.4.C1145) | [9575812](https://www.ncbi.nlm.nih.gov/pubmed/9575812) | metadata signals extractable PD data (EC50) |
| `Suzuki_1994.pdf` | Suzuki T et al., Acute changes in liver gene expression…, Carcinogenesis (1994) | pgx | 7 | [10.1093/carcin/15.8.1759](https://doi.org/10.1093/carcin/15.8.1759) | [8055660](https://www.ncbi.nlm.nih.gov/pubmed/8055660) | metadata signals extractable PGX data (CYP2B7, PK/PD-context) |

<sub>queue written 2026-12-15 16:33 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Barbosa_1991 | not_relevant | 0 | 0 | The paper describes mutations in the argininosuccinate lyase gene causing an inborn error of metabolism, not the pharmacogenomic effect of a gene variant on the PK/PD of a drug. |
| popPK | Beddowes_2017 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics of arginine and citrulline in response to arginine deiminase, not the pharmacokinetic parameters of argininosuccinate. |
| PGx | Bibi_2023 | not_relevant | 0 | 0 | The paper investigates the association between ASS1 gene variants and HCC risk, not the effect of genotypes on the pharmacokinetics or pharmacodynamics of argininosuccinate as a drug. |
| PGx | Bindi_2017 | not_relevant | 0 | 0 | The paper describes a clinical case of a metabolic disorder (citrullinemia) and does not report pharmacogenomic effects on the PK or PD of a specific drug. |
| PGx | Bock_1983 | not_relevant | 0 | 0 | The paper reports the cDNA sequence of argininosuccinate synthetase and discusses potential polymorphisms, but it does not report any pharmacokinetic or pharmacodynamic parameters of argininosuccinate or any drug. |
| PGx | Boyce_1989 | not_relevant | 0 | 0 | The paper describes the molecular regulation of argininosuccinate synthetase gene expression in cell variants, not the pharmacokinetics or pharmacodynamics of argininosuccinate as a drug. |
| popPK | Cabanes-Creus_2023 | irrelevant | 0 | 0 | The paper focuses on AAV gene therapy and liver xenograft models, with no mention of argininosuccinate pharmacokinetics. |
| popPK | Chang_2021 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics and safety of arginine deiminase (ADI-PEG 20) and pembrolizumab, measuring arginine and citrulline levels, but does not report pharmacokinetic parameters (CL, V, etc.) for argininosuccinate. |
| popPK | Chase_2012 | irrelevant | 0 | 0 | no_text gate: only 31 chars of text extracted (&lt; 400) |
| popPK | Chung_2022 | irrelevant | 0 | 0 | The paper is an in-vitro and in-vivo efficacy study of an arginase mutant on cancer cells, not a pharmacokinetic study of argininosuccinate. |
| popPK | Cruz_2007 | irrelevant | 0 | 0 | The paper is a mechanistic study on nitrogen translocation in mycorrhizal fungi and does not report pharmacokinetic parameters for argininosuccinate. |
| PGx | Dennis_1989 | not_relevant | 0 | 0 | The paper describes a genetic mutation causing a metabolic enzyme deficiency (citrullinemia) in cattle, not the pharmacogenomic effect of a gene variant on the PK/PD of a drug. |
| PGx | Dillon_2004 | not_relevant | 0 | 0 | The paper reports the incidence of enzyme deficiency in tumors, not a pharmacogenomic effect on the PK or PD of argininosuccinate. |
| popPK | El-Sayed_2014 | irrelevant | 0 | 0 | The paper studies the enzyme L-arginase (which depletes arginine) and its immobilization, not the pharmacokinetics of the drug argininosuccinate. |
| PGx | Estes_2007 | not_relevant | 0 | 0 | The paper discusses the upregulation of the gene ASS1 (argininosuccinate synthase 1) in drug-resistant cell lines, but it does not report a pharmacogenomic effect of a specific genetic variant on the pharmacokinetic or pharmacodynamic parameters of the drug argininosuccinate. |
| PGx | Gao_2027 | not_relevant | 0 | 0 | The paper focuses on metabolic engineering of E. coli for L-arginine production, not human pharmacogenomics or the PK/PD of argininosuccinate as a drug. |
| popPK | Guo_2018 | irrelevant | 0 | 0 | The study investigates drug-induced liver injury biomarkers in zebrafish and human liver cells, where argininosuccinate lyase is measured as a diagnostic enzyme, not as a pharmacokinetic subject. |
| popPK | Gupta_2025 | irrelevant | 0 | 0 | The paper is a mechanistic study on cancer cell lines focusing on the gene ASS1 and metabolic pathways, not a pharmacokinetic study of the drug argininosuccinate. |
| popPK | Hall_2020 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy of pegargiminase (an enzyme) for cancer treatment and does not report pharmacokinetic parameters for argininosuccinate. |
| popPK | Hammermann_1998 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of amino acid metabolism and nitric oxide synthesis in rat alveolar macrophages, not a pharmacokinetic study of argininosuccinate. |
| popPK | Harding_2018 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of arginine depletion and tumor argininosuccinate synthetase levels, not the pharmacokinetic parameters of argininosuccinate itself. |
| PGx | Ikeda_2003 | not_relevant | 0 | 0 | The paper discusses liver transplantation for citrullinemia (argininosuccinate synthetase deficiency) but does not report pharmacogenomic effects on the PK/PD of argininosuccinate as a drug. |
| PGx | Joshi_2021 | not_relevant | 0 | 0 | The paper is a plant genetics study on watermelon seed amino acid content, not a human pharmacogenomic study of drug PK/PD. |
| PGx | Kimani_2015 | not_relevant | 0 | 0 | The paper describes genetic mutations causing a metabolic disease (citrullinemia) and their structural effects on the enzyme, but does not report pharmacogenomic effects on the PK/PD of a drug. |
| popPK | Lam_2017 | irrelevant | 0 | 0 | The study investigates the anti-tumor effects of pegylated arginase (BCT-100) and measures arginine levels, but does not report pharmacokinetic parameters for argininosuccinate. |
| PGx | Lee_2000 | not_relevant | 0 | 0 | The paper investigates urea cycle disorders and the effect of arginine supplementation on urea synthesis, but it does not report pharmacokinetic or pharmacodynamic parameters of argininosuccinate itself, nor does it link specific gene variants to the PK/PD of argininosuccinate. |
| PGx | Li_2001 | not_relevant | 0 | 0 | The paper describes a genetic mutation causing a metabolic disease (citrullinaemia) and its molecular mechanism (NMD), but does not report a pharmacogenomic effect on the PK or PD of a drug. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The study focuses on the mechanistic role of the enzyme argininosuccinate synthetase 1 in colitis and does not report pharmacokinetic parameters for argininosuccinate. |
| popPK | Longo_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of glycerol phenylbutyrate (GPB) and its metabolites (PBA, PAA, PAGN), not argininosuccinate. |
| popPK | Manca_2011 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of enzyme expression and cell proliferation, not a pharmacokinetic study of argininosuccinate. |
| popPK | Mandal_2026 | irrelevant | 0 | 0 | The paper describes an epigenetic clock for DNA methylation and contains no pharmacokinetic data for argininosuccinate. |
| PGx | Marcolino_2024 | not_relevant | 0 | 0 | The paper studies the effect of photodynamic therapy on gene expression in Leishmania parasites, not the effect of human genetic variants on the pharmacokinetics or pharmacodynamics of argininosuccinate. |
| PGx | Matsuda_1993 | not_relevant | 0 | 0 | The paper is a review of the molecular basis of urea cycle disorders and does not report pharmacogenomic effects on the PK/PD of argininosuccinate. |
| popPK | Mauldin_2012 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics and toxicity of an arginase enzyme in mice, not the pharmacokinetics of argininosuccinate. |
| PGx | Mitchell_2009 | not_relevant | 0 | 0 | The paper identifies genetic variants in urea cycle enzymes but does not report specific pharmacokinetic or pharmacodynamic parameter changes for argininosuccinate. |
| popPK | Monteleone_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of glycerol phenylbutyrate and sodium phenylbutyrate, not argininosuccinate. |
| popPK | Märtson_2023 | irrelevant | 0 | 0 | The study focuses on ciprofloxacin, fluconazole, acyclovir, and citrulline in HSCT patients, with no mention of argininosuccinate. |
| PGx | Nagamani_2012 | not_relevant | 0 | 0 | The paper describes a genetic disease (ASL deficiency) and its clinical management, but does not report a pharmacogenomic effect of a gene variant on the PK or PD of a specific drug. |
| popPK | Nasreddine_2020 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cytotoxicity and autophagy in cancer cells, not a pharmacokinetic study of argininosuccinate. |
| popPK | Ott_2013 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of arginine deiminase (ADI-PEG 20) and its effect on arginine levels, not the pharmacokinetics of argininosuccinate. |
| popPK | Salapatek_1998 | irrelevant | 0 | 0 | The study is a mechanistic electrophysiology paper on canine esophageal sphincter muscle cells investigating nitric oxide synthesis, not a pharmacokinetic study of argininosuccinate. |
| PGx | Schramm_2020 | not_relevant | 0 | 0 | The paper describes metabolic engineering of E. coli for citrulline production, not human pharmacogenomics or drug PK/PD. |
| popPK | Sebo_2026 | irrelevant | 0 | 0 | The paper studies the mechanism of metformin in mice and humans, not the pharmacokinetics of argininosuccinate. |
| PGx | Spector_1975 | not_relevant | 0 | 0 | The paper describes a genetic defect in the urea cycle enzyme argininosuccinate synthetase, not the pharmacokinetics or pharmacodynamics of a drug. |
| PGx | Suzuki_1994 | not_relevant | 0 | 0 | The paper reports changes in gene expression (mRNA levels) of argininosuccinate synthetase due to chemical exposure, not a pharmacogenomic effect of a genetic variant on the PK/PD of argininosuccinate. |
| popPK | Szlosarek_2020 | irrelevant | 0 | 0 | The study investigates pegargiminase (an enzyme) for cancer treatment and reports pharmacodynamic changes in arginine/citrulline, but does not report pharmacokinetic parameters (CL, V, etc.) for argininosuccinate. |
| PGx | Timmer_2021 | not_relevant | 0 | 0 | The paper investigates faecal microbiome composition in UCD and PKU patients, not the pharmacokinetics or pharmacodynamics of argininosuccinate. |
| PGx | Trevisson_2007 | not_relevant | 0 | 0 | The paper describes the mutational spectrum of a genetic disease (ASL deficiency) and does not report pharmacogenomic effects on the PK/PD of a drug. |
| popPK | Tsai_2021 | irrelevant | 0 | 0 | The study evaluates the efficacy and safety of ADI-PEG20 and cytarabine in AML patients, reporting pharmacodynamic changes in arginine and citrulline levels, but does not report pharmacokinetic parameters (CL, V, etc.) for argininosuccinate. |
| PGx | Vengavasi_2017 | not_relevant | 0 | 0 | The paper analyzes soybean root proteome and metabolic pathways under phosphorus stress, not human pharmacogenomics or drug PK/PD. |
| PGx | Wan_2019 | not_relevant | 0 | 0 | The study investigates the effects of antibiotics and fecal microbiota transplantation on liver metabolome and transcriptome in neonatal pigs, not the pharmacogenomic effects of a drug on argininosuccinate PK/PD. |
| popPK | Wang_2006 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of arginine deiminase (an enzyme) and its effect on arginine levels, not the pharmacokinetic parameters of argininosuccinate itself. |
| PGx | Wood_1998 | not_relevant | 0 | 0 | The paper studies arginine metabolism and hypertension in rat models, not the pharmacokinetics or pharmacodynamics of argininosuccinate as a drug. |
| PGx | Xie_2023 | not_relevant | 0 | 0 | The paper discusses plant genetics and metabolism (rice ammonium tolerance), not human pharmacogenomics or drug PK/PD parameters. |
| popPK | Yang_2010 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of arginine deiminase (ADI-PEG 20) on arginine levels in HCC patients, not the pharmacokinetics of argininosuccinate. |
| PGx | Yoo_2022 | not_relevant | 0 | 0 | The paper reports metabolic accumulation of argininosuccinate in tumors due to enzyme deficiency, not a pharmacokinetic or pharmacodynamic effect of a drug on argininosuccinate levels. |
| PGx | Zhang_2022 | not_relevant | 0 | 0 | The paper reports metabolic changes in a genetic disease (citrin deficiency) but does not report the pharmacokinetics or pharmacodynamics of a drug (argininosuccinate is a metabolite, not a drug in this context). |
| popPK | Zhao_2025 | irrelevant | 0 | 0 | The study is a mechanistic metabolomics investigation in mice focusing on muscle fatigue and arginine biosynthesis pathways, not a pharmacokinetic study of argininosuccinate. |
| popPK | unknown_2023 | irrelevant | 0 | 0 | no_text gate: only 16 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bargininosuccinate%5D&amp;body=Drug%3A%20argininosuccinate%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_argininosuccinate%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
