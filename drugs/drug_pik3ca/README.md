<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;PIK3CA&quot;}]"></div>

# PIK3CA

- **generic name:** PIK3CA
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14954](https://go.drugbank.com/drugs/DB14954) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/P110%25CE%25B1">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacogenomics (PGx)

| status | gene | affects | mechanism | detail | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **PIK3CA** | `Q100` — no parameter target — an association/risk finding, not a parameter shift | target | [Park_2023](drugs/drug_pik3ca/pgx_Park_2023_PIK3CA_Q100.md) | Park YS et al., Mutant PIK3CA as a negative predictive…, Cancer biology & therapy (2023) | [10.1080/15384047.2023.2246208](https://doi.org/10.1080/15384047.2023.2246208) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **PIK3CA** | `Q88` · AUC | target | [Sa_2020](drugs/drug_pik3ca/pgx_Sa_2020_PIK3CA_Q88.md) | Sa JK et al., Comprehensive pharmacogenomic character…, Genome medicine (2020) | [10.1186/s13073-020-0717-8](https://doi.org/10.1186/s13073-020-0717-8) |
| <span class="pk-badge pk-badge--neutral" title="Gene–drug association without a quantitative parameter effect.">qualitative</span> | **RNF11** | `Q88` · AUC | target | [Sa_2020](drugs/drug_pik3ca/pgx_Sa_2020_RNF11_Q88.md) | Sa JK et al., Comprehensive pharmacogenomic character…, Genome medicine (2020) | [10.1186/s13073-020-0717-8](https://doi.org/10.1186/s13073-020-0717-8) |

<details class="pk-legend"><summary>PGx evidence and model availability</summary><table><tbody><tr><td><span class="pk-badge pk-badge--green">quantitative</span></td><td>Phenotype/genotype-specific effect on a named model parameter (θ).</td></tr><tr><td><span class="pk-badge pk-badge--neutral">qualitative</span></td><td>Gene–drug association without a quantitative parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">guideline estimate</span></td><td>CPIC/DPWG-derived estimate, not a primary-paper estimate.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">safety allele</span></td><td>Adverse-reaction risk allele; no quantitative PK/PD parameter effect.</td></tr><tr><td><span class="pk-badge pk-badge--orange">needs review</span></td><td>the extraction is incomplete or inconsistent.</td></tr><tr><td><span class="pk-badge pk-badge--red">rejected</span></td><td>not accepted.</td></tr><tr><td><span class="pk-badge pk-badge--green">▶ simulatable</span></td><td>Phenotype-specific browser simulation and downloadable PGx model available.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">model only</span></td><td>PGx model available; browser simulation unavailable.</td></tr></tbody></table></details>

<details class="legend">
<summary>PGx field definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>gene</code></td><td>Associated gene; papers with multiple genes contribute multiple records.</td></tr><tr><td><code>affects</code></td><td>Target PK/PD parameter (Q-code and name); θ scales its baseline value. Q100 denotes a non-parameter association; safety denotes adverse-reaction risk. PA identifiers indicate ClinPGx/PharmGKB guideline-derived records.</td></tr><tr><td><code>mechanism</code></td><td>Metabolism, transport, target, formation, safety_allele, or unknown.</td></tr><tr><td><code>detail</code></td><td>Source-paper identifier and full-record link.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## ADME sites

Tissue mappings from paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=pik3ca).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: PIK3CA (target), RNF11 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 10:34 | 59:18 | 0/0/0 | 0/0/0 | 0/0/3 | 1,661,801/47,021 | einfracz / qwen3.8-27b | 63 | 12/51 | 63/0 | 0 |

## Coverage

- **PubMed hits:** 599 matched, 217 returned
- **screened:** 50  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bonazzoli_2019.pdf` | Bonazzoli E et al., PI3K oncogenic mutations mediate resist…, Gynecologic oncology (2019) | pd | 5 | [10.1016/j.ygyno.2019.01.002](https://doi.org/10.1016/j.ygyno.2019.01.002) | [30630630](https://www.ncbi.nlm.nih.gov/pubmed/30630630) | metadata signals extractable PD data (IC50) |
| `Qu_2025.pdf` | Qu EK et al., Fritaipaines A - J, isosteroidal alkalo…, Fitoterapia (2025) | pd | 4 | [10.1016/j.fitote.2025.106546](https://doi.org/10.1016/j.fitote.2025.106546) | [40246086](https://www.ncbi.nlm.nih.gov/pubmed/40246086) | metadata signals extractable PD data (IC50) |
| `Goetz_2017.pdf` | Goetz MP et al., First-in-Human Phase I Study of the Tam…, Journal of clinical oncolog… (2017) | pgx | 8 | [10.1200/JCO.2017.73.3246](https://doi.org/10.1200/JCO.2017.73.3246) | [28854070](https://www.ncbi.nlm.nih.gov/pubmed/28854070) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |

<sub>queue written 2026-12-12 10:30 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abramson_2017 | irrelevant | 0 | 0 | The subject drug of this study is SAR245408 (a PI3K inhibitor) and SAR256212 (an antibody); PIK3CA is the gene target, not the drug being analyzed for pharmacokinetics. |
| popPK | Abramson_2019 | irrelevant | 0 | 0 | The study evaluates taselisib and taxanes, not pik3ca, and reports no quantitative PK parameters for pik3ca. |
| popPK | Aghajanian_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of GSK2141795 (an AKT inhibitor) in patients, not pik3ca, which is only mentioned as a genomic alteration in the patient population. |
| popPK | AlKharboush_2026 | irrelevant | 0 | 0 | The paper describes an in-vitro mechanistic study of a kinase inhibitor (KIM-161) targeting PI3KCA, reporting IC50 and docking scores but no pharmacokinetic parameters for pik3ca. |
| popPK | André_2025 | irrelevant | 0 | 0 | The paper is a biomarker study analyzing ctDNA mutations for resistance to ribociclib, where PIK3CA is mentioned only as a gene with mutations, not as the subject drug for pharmacokinetic evaluation. |
| PGx | Arasiewicz_2026 | not_relevant | 0 | 0 | This is a review of targeted therapies for vascular anomalies and does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of the drug pik3ca. |
| PGx | Atıcı_2024 | not_relevant | 0 | 0 | The study investigates intrinsic cellular mechanisms of PI3K isoform dependency and does not report pharmacokinetic or pharmacodynamic effects of a drug like pik3ca. |
| popPK | Balaguer-Lluna_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drugs inavolisib and ipatasertib in mice, not for the drug pik3ca (which is a protein/gene target, not a small-molecule drug with standard PK parameters in this context). |
| popPK | Balcerek_2024 | irrelevant | 0 | 0 | The paper is a clinical case report about meningiomas associated with cyproterone acetate use and mentions a PIK3CA gene variant found in a tumor, but it does not report pharmacokinetic parameters for the drug pik3ca. |
| popPK | Banerji_2018 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of AZD5363, a drug used to treat PIK3CA-mutated cancers, rather than a drug named pik3ca. |
| popPK | Berglund_2013 | irrelevant | 0 | 0 | This is a mechanistic study of PIK3CA's role in epithelial architecture, not a pharmacokinetic study of the drug pik3ca. |
| popPK | Bermúdez_2026 | irrelevant | 0 | 0 | The paper is an in vitro mechanistic modeling and drug combination synergy study in colorectal cancer cell lines, reporting no pharmacokinetic parameters for pik3ca or any other drug. |
| popPK | Bhatia_2026 | irrelevant | 0 | 0 | The paper is a review of inavolisib, a PI3K inhibitor, and does not contain pharmacokinetic data for the gene/protein PIK3CA. |
| popPK | Bhave_2025 | irrelevant | 0 | 0 | The study focuses on imlunestrant and mentions PIK3CA only as a biomarker in tumor sequencing, not as a subject drug for PK analysis. |
| popPK | Bianchini_2026 | irrelevant | 0 | 0 | The paper investigates the prognostic value of PIK3CA mutations in circulating tumor DNA (ctDNA) in breast cancer patients, not the pharmacokinetics of a drug named pik3ca. |
| popPK | Blagden_2014 | irrelevant | 2 | 1 | The study subjects are patients with PIK3CA-mutated cancers, and the drug studied is CH5132799 (a PI3K inhibitor), not pik3ca itself, which is the target gene/protein. |
| popPK | Bolivar_2019 | irrelevant | 0 | 0 | The paper is a genomics study on PIK3CA mutations in endometrial cancer, not a pharmacokinetic study of a drug named pik3ca. |
| popPK | Bonazzoli_2019 | irrelevant | 0 | 0 | no_text gate: only 104 chars of text extracted (&lt; 400) |
| popPK | Bowles_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of PX-866 and docetaxel, where PIK3CA is a molecular target or biomarker, not the drug itself. |
| popPK | Broniscer_2009 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of erlotinib and its metabolite OSI-420, not pik3ca; PIK3CA is mentioned only as a biomarker/mutation status. |
| popPK | Burmeister_2025 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of the drug alpelisib (a PI3K inhibitor), not pik3ca (the gene/protein target). |
| PGx | Butler_2016 | not_relevant | 0 | 0 | The paper is a review mapping schizophrenia susceptibility genes to chromosomes and does not report pharmacogenomic effects on the PK or PD of the drug pik3ca. |
| popPK | Cai_2026 | irrelevant | 0 | 0 | The paper is a review of UPP1 (uridine phosphorylase 1) in cancer and does not contain pharmacokinetic data for the drug pik3ca. |
| popPK | Chandak_2025 | irrelevant | 0 | 0 | The paper discusses alpelisib (a PI3K inhibitor) rather than pik3ca (the target protein), and contains no quantitative pharmacokinetic parameter values. |
| popPK | Chang_2026 | irrelevant | 0 | 0 | The paper is a bioinformatic analysis of transcriptomic data for cancer prognosis, not a pharmacokinetic study of pik3ca. |
| PGx | Chen_2015 | not_relevant | 0 | 0 | The paper identifies PIK3CA as a potential protein target of Tanshinone IIA using network pharmacology but does not report any pharmacogenomic effects on PK or PD parameters. |
| PGx | Chen_2023 | not_relevant | 0 | 0 | The paper investigates the mechanism of action of resveratrol on DKD targets and does not report any pharmacogenomic effects on PK or PD parameters of pik3ca. |
| popPK | Christenson_2026 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the efficacy and immunophenotypic effects of copanlisib (a PI3K inhibitor targeting the PIK3CA pathway) and nivolumab, and does not report any pharmacokinetic parameters for pik3ca. |
| popPK | Chuluyan_2026 | irrelevant | 0 | 0 | This paper is a review of pancreatic ductal adenocarcinoma (PDAC) molecular subtypes and treatment strategies, not a pharmacokinetic study of pik3ca. |
| popPK | Ciriaco_2022 | irrelevant | 0 | 0 | The study investigates ctDNA clearance as a biomarker for cancer response, not the pharmacokinetic parameters (CL, V, etc.) of the drug Pikas (pik3ca). |
| popPK | Citi_2018 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic analysis of everolimus sensitivity correlated with PIK3CA mutations, not a pharmacokinetic study of the drug pik3ca (which is a protein/gene, not a drug, and is here a biomarker/comparator context). |
| PGx | Claridge_2022 | not_relevant | 0 | 0 | The paper describes the impact of PIK3CA mutations on alternative splicing and gene expression in cancer cells, not on pharmacokinetic or pharmacodynamic parameters of a specific drug. |
| popPK | Collins_2022 | irrelevant | 0 | 0 | The paper investigates the mechanism of immune evasion by PIK3CA mutations in cancer, containing no pharmacokinetic data for pik3ca. |
| popPK | DA_2023 | irrelevant | 0 | 0 | This is a general review of renal cell carcinoma hallmarks and therapies, mentioning PIK3CA mutations and targeted therapies, but providing no specific pharmacokinetic data or quantitative parameters for the drug pik3ca. |
| popPK | Darrigues_2021 | irrelevant | 0 | 0 | The paper investigates circulating tumor DNA (ctDNA) as a biomarker for treatment response to palbociclib, with no pharmacokinetic data for pik3ca. |
| popPK | Davies_2012 | irrelevant | 0 | 0 | The paper is a preclinical pharmacodynamics and antitumor activity study for AZD5363, not a pharmacokinetic study for pik3ca. |
| popPK | De_2018 | irrelevant | 0 | 0 | The paper is a review of palbociclib pharmacokinetics, not pik3ca (which is a gene/protein mentioned as a biomarker). |
| PGx | De_2020 | not_relevant | 0 | 0 | The paper discusses PIK3CA as a somatic mutation target for efficacy prediction, not as a drug subject to pharmacokinetic or pharmacodynamic parameter changes via pharmacogenomics. |
| popPK | De_2025 | irrelevant | 0 | 0 | The paper is a short perspective/review on Capivasertib (an AKT inhibitor) and does not provide original quantitative population-pharmacokinetic parameters for Pik3ca. |
| popPK | Dolly_2016 | irrelevant | 0 | 0 | The study investigates apitolisib (a PI3K/mTOR inhibitor), not the drug pik3ca (PIK3CA is a gene/protein target, not a drug in this context). |
| PGx | Dong_2020 | not_relevant | 0 | 0 | The paper analyzes the association of PIK3CA mutations with tumor heterogeneity in gastric cancer and does not report pharmacokinetic or pharmacodynamic parameters of a drug. |
| popPK | Dong_2025 | irrelevant | 0 | 0 | The paper focuses on the isolation of compounds from Foeniculum vulgare and their anti-inflammatory activity, mentioning PIK3CA only as a potential protein target in network pharmacology, not as the subject drug for pharmacokinetic modeling. |
| PGx | Döring_2023 | not_relevant | 0 | 0 | The paper investigates the molecular signature of calcitonin-producing pancreatic neuroendocrine neoplasms, not the pharmacogenomics of the drug pik3ca. |
| popPK | Fang_2026 | irrelevant | 0 | 0 | The paper is a pharmacodynamic study of PI3K alpha inhibitors (like CYH33 and alpelisib) in cancer tumoroids, not a pharmacokinetic study of the drug pik3ca (which is a gene/protein, not a small molecule drug in this context), and contains no PK parameters. |
| popPK | Fernandez-Teruel_2024 | irrelevant | 0 | 0 | The paper reports population pharmacokinetic parameters for capivasertib (an AKT inhibitor), not pik3ca (a protein/kinase or potentially a different drug not mentioned as the subject). |
| popPK | Fernandez_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for capivasertib (an AKT inhibitor), not for pik3ca (the target protein). |
| popPK | Ferrer_2025 | irrelevant | 0 | 0 | The paper is a study on oolong tea extracts and their antioxidant/electrochemical properties, with PIK3CA mentioned only as a protein target for docking, not as a drug subject of pharmacokinetic analysis. |
| PGx | Figlioli_2016 | not_relevant | 0 | 0 | The paper investigates genetic risk factors for the development of differentiated thyroid carcinoma, not the pharmacokinetic or pharmacodynamic effects of PIK3CA variants on drug metabolism or response. |
| popPK | Flacco_2026 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on senescence and SASP in oral fibroblasts, not a pharmacokinetic study for pik3ca. |
| popPK | Freelander_2021 | irrelevant | 0 | 0 | The paper is a clinical review of biomarkers and treatment strategies for breast cancer, containing no pharmacokinetic data or disposition parameters for pik3ca. |
| popPK | Fuso_2025 | irrelevant | 0 | 0 | The paper is a review on Tumor Treating Fields (TTFields) mechanisms and biomarkers; pik3ca is mentioned only as a genetic mutation status associated with response, not as a drug subject to pharmacokinetic analysis. |
| popPK | Gao_2025 | irrelevant | 0 | 0 | The study investigates the mechanism of action of the traditional Chinese medicine Huayu Wan on NSCLC cells, specifically targeting the Pik3ca protein as a molecular target, but contains no pharmacokinetic data for pik3ca. |
| PGx | Garcia_2020 | not_relevant | 0 | 0 | The paper studies the genetic etiology of hemimegalencephaly via somatic variants in the PI3K/mTOR pathway, not the pharmacogenomics of a drug like pik3ca (or a drug targeting it) on PK/PD parameters. |
| popPK | Garon_2023 | irrelevant | 0 | 0 | The paper is a clinical trial exploratory analysis of genomic alterations (including PIK3CA mutations) in lung cancer patients, not a pharmacokinetic study of the drug PIK3CA. |
| PGx | Garreta_2022 | not_relevant | 1 | 0 | The paper reports a case study of alpelisib efficacy in CLOVES syndrome caused by PIK3CA mutations, but does not report pharmacogenomic effects on PK or PD parameters. |
| popPK | Goetz_2017 | irrelevant | 0 | 0 | The study reports pharmacokinetics for Z-endoxifen (a tamoxifen metabolite), not for the subject drug pik3ca, which is only mentioned as a genetic mutation detected in patients. |
| PGx | Goetz_2017 | not_relevant | 0 | 0 | The paper concerns the metabolite Z-Endoxifen of Tamoxifen, not the drug Pik3ca, and does not report pharmacogenomic effects on Pik3ca PK/PD. |
| popPK | Goplen_2026 | irrelevant | 0 | 0 | The paper is a clinical trial focusing on the pharmacodynamic and molecular signatures of bortezomib and temozolomide in glioblastoma, with no pharmacokinetic data or parameters reported for pik3ca (which is only mentioned as a genomic alteration in one patient). |
| popPK | Gungor_2015 | irrelevant | 0 | 0 | The study is a pharmacokinetic/pharmacodynamic trial of the AKT inhibitor GSK2141795, not a pharmacokinetic study of the drug pik3ca (which is a gene/protein, not a small molecule drug with standard PK parameters in this context, and is not the subject of the PK measurements). |
| PGx | Guo_2020 | not_relevant | 2 | 3 | The paper is a review discussing how concurrent mutations in PIK3CA (among others) predict the clinical response (efficacy) of EGFR-TKI drugs in lung cancer, rather than reporting pharmacogenomic effects on the PK or PD parameters of a drug named "pik3ca" (PIK3CA is a gene, not the drug in question). |
| popPK | Han_2019 | irrelevant | 2 | 0 | This is a radiopharmaceutical tracer study (PET imaging) that reports %ID/g biodistribution and qualitative clearance pathways in mice, but does not provide quantitative pharmacokinetic parameters (CL, V, ka, t1/2) for the drug itself. |
| PGx | Hassanain_2023 | not_relevant | 1 | 0 | The paper discusses somatic PIK3CA mutations as cancer drivers/resistance factors in HCC, not pharmacogenomic effects on the PK/PD parameters of the drug PIK3CA (which is a gene/protein, not a drug). |
| PGx | He_2025 | not_relevant | 0 | 0 | The paper analyzes SUMOylation and PIK3CA mutations in breast cancer but does not report specific pharmacokinetic or pharmacodynamic parameters of the drug pik3ca. |
| popPK | Hou_2025 | irrelevant | 0 | 0 | The paper focuses on the discovery of a PI3K inhibitor (A32) targeting PIK3CA, but does not provide pharmacokinetic parameters for the protein/compound itself as a subject drug. |
| PGx | Hrebien_2019 | not_relevant | 0 | 0 | The paper analyzes ctDNA dynamics as a surrogate for progression-free survival in breast cancer treated with capivasertib, but does not report pharmacokinetic or pharmacodynamic parameters of the drug pik3ca (which is a gene/protein target, not a drug) influenced by genetic variants. |
| PGx | Hu_2024 | not_relevant | 0 | 0 | The paper is a network pharmacology and bioinformatics study predicting targets for bladder cancer; it does not report pharmacogenomic effects on the PK or PD of pik3ca. |
| popPK | Hyman_2019 | irrelevant | 0 | 0 | PIK3CA is a gene/mutation status used for patient selection in a clinical trial of the drugs alpelisib and infigratinib, not the subject drug itself. |
| popPK | Immanuel_2018 | irrelevant | 0 | 0 | The paper is an in-vitro study on glioblastoma cell lines focusing on metabolism and gene expression (mentioning PIK3CA as a gene), not on the pharmacokinetics of pik3ca as a drug. |
| PGx | Jain_2025 | not_relevant | 0 | 0 | The study evaluates the diagnostic utility of a liquid biopsy panel for bladder cancer and does not investigate pharmacokinetic or pharmacodynamic effects of pik3ca or its inhibitors. |
| popPK | Jeannot_2021 | irrelevant | 0 | 0 | The paper is a clinical study on HPV DNA as a biomarker for cervical cancer relapse and does not involve the pharmacokinetics of pik3ca (which is mentioned only as a mutation marker). |
| popPK | Jeyaraj_2025 | irrelevant | 0 | 0 | The paper focuses on molecular docking and ADME prediction of phytochemicals targeting AKT1/AKT2, not the pharmacokinetics of the drug pik3ca. |
| popPK | Jhaveri_2024 | irrelevant | 0 | 0 | The study evaluates inavolisib (a PIK3CA inhibitor) as the subject drug, not PIK3CA itself, which is the target protein or biomarker. |
| popPK | Johnson_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ribociclib and everolimus, not pik3ca (which is a gene/protein targeted by the therapy, not the drug itself). |
| popPK | Johnson_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ribociclib and everolimus, with pik3ca mentioned only as a genetic mutation status in the patient cohort. |
| PGx | Jung_2017 | not_relevant | 0 | 0 | The paper describes a tumor xenograft model and drug efficacy, not a pharmacogenomic effect on PK/PD parameters of pik3ca. |
| popPK | Juric_2017 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of the drug taselisib (a PI3K inhibitor), not the protein/target pik3ca, and pik3ca is only mentioned as a genetic mutation in the tumor samples. |
| popPK | Juric_2026 | irrelevant | 0 | 0 | The paper studies CDK4/6 and CDK2 inhibitors (e.g., palbociclib, PF-07104091) in breast cancer, not the drug pik3ca, and reports no pik3ca pharmacokinetic parameters. |
| popPK | Kashiyama_2014 | irrelevant | 0 | 0 | The study investigates the antitumor activity and mechanism of action of the drug DS-7423, not the pharmacokinetics of pik3ca (which is a gene/protein, not a drug). |
| PGx | Kassem_2021 | not_relevant | 0 | 0 | The study reports the presence of PIK3CA mutations in breast cancer patients but does not measure or report any pharmacokinetic or pharmacodynamic effects of these variants on a drug's response. |
| PGx | Ke_2018 | not_relevant | 0 | 0 | The paper evaluates diagnostic accuracy of NGS for thyroid cancer classification, not pharmacogenomic effects on PK/PD parameters of a drug. |
| PGx | Keup_2023 | not_relevant | 0 | 0 | The paper discusses the clinical utility of liquid biopsies and tumor variants like PIK3CA for targeted therapy selection, but does not report on the pharmacokinetics or pharmacodynamics of the drug PIK3CA itself. |
| popPK | Kim_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of copanlisib (a PI3K inhibitor), not pik3ca (the gene/protein target). |
| popPK | Kim_2026 | irrelevant | 1 | 3 | The study evaluates the PK of the drug alpelisib (a PI3Kα inhibitor) in patients with PIK3CA-altered cancer, rather than measuring PK parameters for pik3ca itself. |
| popPK | Knebel_2026 | irrelevant | 0 | 0 | The paper is a clinical study on ctDNA biomarker monitoring for cancer resistance and does not report pharmacokinetic parameters for pik3ca. |
| PGx | Koundouros_2020 | not_relevant | 0 | 0 | The paper investigates the metabolic effects (eicosanoid production) of PIK3CA mutations, not the pharmacokinetics or pharmacodynamics of a specific drug (pik3ca is a gene/protein, not a drug in this context, and no standard PK/PD drug response is reported). |
| popPK | Kuboki_2024 | irrelevant | 0 | 0 | The study evaluates sotorasib and panitumumab, and while PIK3CA mutations are noted as biomarkers, there is no pharmacokinetic modeling or quantitative disposition data for pik3ca as the subject drug. |
| PGx | Kutilin_2021 | not_relevant | 0 | 0 | The paper analyzes copy number variations in ovarian cancer for classification, not the effect of genotypes on the pharmacokinetics or pharmacodynamics of the drug pik3ca. |
| PGx | Lee_2019 | not_relevant | 0 | 0 | The paper describes somatic mutations in cancer models, not the pharmacogenomic impact of host germline variants on the pharmacokinetics or pharmacodynamics of the drug pik3ca. |
| popPK | Leenhardt_2021 | irrelevant | 1 | 0 | The paper discusses alpelisib (a PIK3CA inhibitor) and its target, but does not report pharmacokinetic parameters for pik3ca itself (which is a protein/gene, not a drug subject in this context). |
| PGx | Leest_2023 | not_relevant | 0 | 0 | The paper evaluates a diagnostic platform (UltraSEEK Lung Panel) for detecting mutations in ctDNA, including PIK3CA, but does not report pharmacogenomic effects on the PK or PD of the drug PIK3CA. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The paper is a natural product study focusing on the isolation and antitumor mechanism of mycotoxins; PIK3CA is mentioned only as a molecular docking target, not as a subject drug for pharmacokinetic analysis. |
| popPK | Li_2025_2 | irrelevant | 0 | 0 | The paper focuses on the mechanistic role of EphB4 in prostate cancer models and does not report quantitative pharmacokinetic parameters for pik3ca. |
| PGx | Lian_2024 | not_relevant | 0 | 0 | The paper analyzes somatic mutations in TNBC tumors, including PIK3CA, but does not report pharmacokinetic or pharmacodynamic parameters of a drug affected by genotypes. |
| popPK | Lim_2024 | irrelevant | 5 | 4 | The study reports NCA parameters (Cmax, AUC, t1/2) for alpelisib, a PIK3CA *inhibitor*, not the pharmacokinetics of the target gene/protein or a drug named pik3ca, and lacks compartmental PK parameters (CL, V). |
| popPK | Liu_2011 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of the Akt inhibitor MK2206's effects on thyroid cancer cell lines and does not report pharmacokinetic parameters (CL, V, etc.) for pik3ca. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | This is a network pharmacology study where PIK3CA is identified as a protein target of pilose antler, not a study of the pharmacokinetics of the drug pik3ca. |
| PGx | Liu_2022_2 | not_relevant | 0 | 0 | The paper discusses a PIK3CA mutation as a cancer driver and tests drug sensitivity in organoids, but does not report a pharmacokinetic or pharmacodynamic parameter for the drug PI3KCA (which is a gene, not a drug); the query likely conflates the gene name with a drug target, but no pharmacogenomic effect on a PK/PD parameter for a specific drug is reported. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | This is a biomarker study using ctDNA for esophageal cancer prognosis, reporting mutation frequencies and survival outcomes, not pharmacokinetic parameters for the drug Pik3ca. |
| popPK | Lu_2025 | irrelevant | 0 | 0 | The paper is a clinical biomarker study focusing on ctDNA dynamics and PIK3CA co-mutations as prognostic markers, not a pharmacokinetic study. |
| PGx | Lu_2025 | not_relevant | 0 | 0 | The paper analyzes ctDNA dynamics and biomarkers for RET inhibitors (pralsetinib) and does not report pharmacokinetic or pharmacodynamic effects of a drug on PIK3CA or any other target. |
| PGx | Lu_2026 | not_relevant | 0 | 0 | The paper is a narrative review on vascular anomalies and targeted therapies; it does not report pharmacokinetic or pharmacodynamic parameters of the drug pik3ca, nor specific gene-drug interaction data. |
| popPK | Ma_2015 | irrelevant | 0 | 0 | The study is a clinical trial of MK-2206 (an AKT inhibitor) and PIK3CA is only mentioned as a biomarker/amplification marker, not as a subject drug with PK parameters. |
| popPK | Ma_2017 | irrelevant | 0 | 0 | The study reports pharmacokinetics for pyrotinib, not pik3ca (which is a gene/protein mentioned only as a biomarker). |
| popPK | Madhava_2022 | irrelevant | 0 | 0 | The study focuses on the design and synthesis of PIK3CA inhibitors (quinazolinones) and their in vitro anti-cancer activity, not the pharmacokinetics of the drug pik3ca. |
| PGx | Madrid-Paredes_2015 | not_relevant | 0 | 0 | The text is a review of biomarkers for resistance to anti-HER2 therapies (drugs targeting HER2), not a study on the pharmacokinetics or pharmacodynamics of the drug Pik3ca itself. |
| PGx | Madrid-Paredes_2015_2 | not_relevant | 0 | 0 | The paper is a review of resistance mechanisms in breast cancer and does not report any pharmacogenomic effect on the pharmacokinetics or pharmacodynamics of the drug pik3ca. |
| popPK | Maira_2012 | irrelevant | 0 | 0 | The paper describes the pharmacodynamic and preclinical efficacy of the PI3K inhibitor NVP-BKM120 (buparlisib), not the pharmacokinetics of the drug pik3ca (which is a gene/protein, not a standard drug name, or likely a confusion with a specific compound not matching this study's subject). |
| popPK | Marinucci_2026 | irrelevant | 0 | 0 | The paper describes a proteomic and drug efficacy study in colorectal cancer organoids involving silmitasertib and trametinib, with no pharmacokinetic data for pik3ca. |
| PGx | Martens_2024 | not_relevant | 0 | 0 | The paper focuses on using PIK3CA variants as biomarkers for disease monitoring via ctDNA, not on pharmacogenomic effects on the PK/PD of a drug. |
| PGx | Milan_2024 | not_relevant | 1 | 2 | The paper is a narrative review of somatic mutations (PIK3CA) associated with prognosis/survival in rectal cancer, not the pharmacokinetics or pharmacodynamics of a drug named pik3ca. |
| popPK | Morin_2022 | irrelevant | 0 | 0 | The subject drug is specified as pik3ca (a gene/protein), but the paper reports pharmacokinetic parameters for alpelisib, a PIK3CA inhibitor drug, not the gene or protein itself. |
| popPK | Mustafi_2021 | irrelevant | 0 | 0 | The paper is a mechanistic study on PIK3CA-mutated breast cancer focusing on the epigenetic effects of vitamin C and buparlisib (a PI3K inhibitor), not a pharmacokinetic study of the PIK3CA protein itself. |
| popPK | Myers_2026 | irrelevant | 0 | 0 | The paper focuses on BMX-001 and does not contain pharmacokinetic data for pik3ca. |
| popPK | Naji_2025 | irrelevant | 0 | 0 | The paper is a phytochemical and pharmacological study of a plant extract (Corallocarpus glomeruliflorus) that mentions PIK3CA only as a target for molecular docking, and it does not contain any pharmacokinetic parameters for the drug pik3ca. |
| PGx | Nakamura_2026 | not_relevant | 0 | 0 | The paper characterizes PIK3CA mutation frequency in cancer subtypes but does not report the effect of a variant on the pharmacokinetic or pharmacodynamic parameters of a drug. |
| PGx | Nassar_2020 | not_relevant | 0 | 0 | The paper reports the frequency of somatic mutations in cancer patients but does not assess the effect of these variants on the pharmacokinetics or pharmacodynamics of PIK3CA. |
| popPK | Nicolazzo_2023 | irrelevant | 0 | 0 | The paper is a genomic and survival analysis study in colorectal cancer patients; PIK3CA is mentioned only as a detected mutation in tumor DNA, not as the subject drug for pharmacokinetic analysis. |
| PGx | Noji_2024 | not_relevant | 0 | 0 | The paper reports ctDNA as a biomarker for treatment response in head and neck cancer; it mentions PIK3CA amplifications as resistance mechanisms, but does not report a pharmacogenomic effect on the PK or PD parameters of the drug pik3ca (which is not a standard drug name, likely a confusion with PI3K inhibitors, and no genetic variant effect on drug disposition/response is quantified). |
| popPK | Oduro-Kwateng_2026 | irrelevant | 0 | 0 | The paper is a network pharmacology study on Candida albicans metabolites targeting HIV latency genes (including PIK3CA) and does not report pharmacokinetic parameters for the drug pik3ca. |
| PGx | Ofuchi_2026 | not_relevant | 0 | 0 | The paper reports somatic mutation frequencies in cancer tissues, not pharmacogenomic effects on the PK/PD of the drug pik3ca. |
| popPK | Omuro_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of carboxyamidotriazole orotate (CTO) and temozolomide, with PIK3CA only mentioned in the context of genetic mutations and resistance mechanisms. |
| popPK | Ouyang_2023 | irrelevant | 0 | 0 | The paper describes the pharmacokinetics of the drug HS-10352 (a PI3K inhibitor) in patients with PIK3CA-mutated cancer, not the pharmacokinetic parameters of the gene/protein PIK3CA itself. |
| PGx | Ozdilli_2025 | not_relevant | 0 | 0 | The paper is a bioinformatics study of the mTOR pathway and does not report pharmacokinetic or pharmacodynamic parameters for the drug pik3ca. |
| popPK | Ozeki_2025 | relevant | 6 | 2 | The study reports sparse steady-state plasma concentration data (mean Ctrough and 1-4h levels) for ART-001 in humans, but lacks formal disposition parameters like clearance, volume, or half-life derived from compartmental modeling. |
| popPK | Pal_2012 | irrelevant | 0 | 0 | The paper is a review of PI3K/Akt pathway inhibitors and does not report quantitative population pharmacokinetic parameters (CL, V, Q, ka, etc.) for pik3ca. |
| PGx | Palmieri_2020 | not_relevant | 0 | 0 | The paper discusses PIK3CA mutations as tumor biomarkers, not as pharmacogenomic variants affecting the PK/PD of a drug named pik3ca. |
| popPK | Pan_2026 | irrelevant | 0 | 0 | The paper studies a novel HER2 inhibitor (CPD 1) and mentions PIK3CA only as a mutation status in cancer cells, not as the subject drug for PK analysis. |
| popPK | Pant_2023 | irrelevant | 0 | 0 | The study subject is vevorisertib, an AKT inhibitor, not pik3ca (which is a genetic mutation/target, not a drug substance with its own PK parameters). |
| popPK | Papp_2018 | irrelevant | 0 | 0 | The paper is a genomic and epigenomic analysis of ovarian cancer cell lines; PIK3CA is discussed as a mutated gene, but there are no pharmacokinetic parameters for pik3ca. |
| PGx | Papp_2018 | not_relevant | 5 | 5 | The drug GNE-493 targets the PIK3CA gene, not a specific pharmaceutical compound named pik3ca. |
| PGx | Park_2016 | not_relevant | 0 | 0 | The paper reports clinical outcomes (efficacy) of targeted therapies based on genomic mutations, not the effect of a gene variant on a pharmacokinetic or pharmacodynamic parameter of the drug pik3ca. |
| PGx | Park_2022 | not_relevant | 0 | 0 | The study correlates PIK3CA mutations with immune phenotypes in NSCLC but does not report any pharmacokinetic or pharmacodynamic effects on a specific drug. |
| popPK | Park_2025 | irrelevant | 0 | 0 | The paper focuses on circulating tumor DNA (ctDNA) diagnostics and PIK3CA mutation prevalence in breast cancer, containing no pharmacokinetic data for the drug pik3ca. |
| popPK | Park_2026 | irrelevant | 0 | 0 | The paper is a clinical retrospective study on sirolimus and alpelisib treatment for vascular anomalies, focusing on lesion volume changes and safety, with no pharmacokinetic modeling or parameter estimation for pik3ca. |
| PGx | Park_2026 | not_relevant | 0 | 0 | The study reports the efficacy and safety of sirolimus in pediatric vascular anomalies, including a mention of switching to alpelisib for PIK3CA-mutant cases, but it does not investigate or report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of pik3ca (or sirolimus). |
| popPK | Park_2026_2 | irrelevant | 0 | 0 | The paper is a clinical oncology study on ctDNA biomarkers in breast cancer and does not report any pharmacokinetic parameters for the drug pik3ca. |
| popPK | Patnaik_2016 | irrelevant | 0 | 0 | The study reports pharmacokinetics for copanlisib (a PI3K inhibitor), not pik3ca (which is a gene/protein target, not a drug); therefore, no PK parameters for the requested subject drug are present. |
| popPK | Piper_2024 | irrelevant | 0 | 0 | The paper is an in vitro mechanistic study reporting IC50 values for PI3K inhibitors, not a pharmacokinetic study reporting disposition parameters (CL, V, etc.) for pik3ca. |
| PGx | Qin_2025 | not_relevant | 0 | 0 | The paper discusses resveratrol's effect on the PIK3CA protein in the context of cancer suppression, not how a genetic variant in PIK3CA alters the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Qu_2025 | irrelevant | 0 | 0 | no_text gate: only 121 chars of text extracted (&lt; 400) |
| popPK | Quagliariello_2026 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on cardiotoxicity using alpelisib as a drug, not a pharmacokinetic study reporting disposition parameters for pik3ca. |
| popPK | Raju_2025 | irrelevant | 0 | 0 | The study focuses on chalcone derivatives targeting PIK3CA (the gene/protein), not the pharmacokinetics of a drug named pik3ca. |
| popPK | Ravi_2022 | irrelevant | 0 | 0 | The paper is a genomics study identifying resistance mechanisms via circulating tumor DNA; PIK3CA is mentioned only as a gene altered in the tumor, not as the subject drug for pharmacokinetic analysis. |
| popPK | Remy_2025 | irrelevant | 2 | 0 | The paper studies the pharmacokinetics of alpelisib (a PIK3CA inhibitor), not the drug pik3ca itself, and no specific PK parameters for pik3ca are reported. |
| popPK | Rodrigues_2023 | irrelevant | 0 | 0 | The paper is a genomic sequencing study of canine tumors identifying PIK3CA mutations; it does not report pharmacokinetic parameters for the drug pik3ca. |
| popPK | Royer_2023 | irrelevant | 2 | 1 | The paper is a review of alpelisib (a PI3K inhibitor), not a pharmacokinetic study of the drug pik3ca (the gene/protein), and only provides a single half-life value for the comparator drug. |
| popPK | Sai_2023 | irrelevant | 0 | 0 | The paper studies plant alkaloids and mentions PIK3CA as a protein target for molecular docking, not as a drug subject to pharmacokinetic analysis. |
| popPK | Salphati_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for inavolisib, a drug targeting PIK3CA, not for pik3ca itself. |
| popPK | Sarker_2015 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of the drug pictilisib (GDC-0941), not the protein or gene target PIK3CA, and does not report population PK parameters for a drug named pik3ca. |
| popPK | Scheipl_2016 | irrelevant | 0 | 0 | The study is a preclinical screen of EGFR inhibitors in chordoma cell lines and does not report pharmacokinetic parameters for pik3ca. |
| popPK | Schram_2025 | irrelevant | 0 | 0 | The paper studies the drug RMC-5552, not pik3ca, and while it mentions PIK3CA mutations as biomarkers, it does not report pharmacokinetic parameters for pik3ca. |
| PGx | Sferruzzi-Perri_2016 | not_relevant | 0 | 0 | This paper investigates the role of the Pik3ca gene in placental development and resource allocation, not its role as a drug or its pharmacokinetic/pharmacodynamic parameters. |
| PGx | Shajani-Yi_2018 | not_relevant | 0 | 0 | The paper reports the frequency of TP53 and PIK3CA mutations in tumors, not the effect of genetic variants on the PK or PD of PIK3CA itself or a drug. |
| PGx | Shao_2018 | not_relevant | 0 | 0 | The study investigates TKI resistance and cancer stem cells in NSCLC; it does not report pharmacogenomic effects on PK/PD parameters of the drug pik3ca. |
| popPK | Sharma_2021 | irrelevant | 0 | 0 | The study is a Phase I/II clinical trial focused on efficacy and safety of the PI3K inhibitor alpelisib; PIK3CA is the gene/target being studied for biomarker status, not the drug for which pharmacokinetic parameters are reported. |
| popPK | Sharma_2023 | irrelevant | 0 | 0 | The paper is a review on nanomedicine in colorectal cancer and does not report pharmacokinetic parameters for the drug pik3ca. |
| PGx | Shukla_2025 | not_relevant | 0 | 0 | The paper discusses AI-driven annotation of PIK3CA variants but does not report a pharmacogenomic effect of PIK3CA on the pharmacokinetics or pharmacodynamics of a specific drug. |
| popPK | Sivaram_2019 | irrelevant | 0 | 0 | The study is a preclinical immunology paper investigating tumor immunogenicity in mice, not a pharmacokinetic study of pik3ca. |
| popPK | Smith_2024 | irrelevant | 0 | 0 | The paper is a review of preclinical efficacy (tumor response) in pediatric cancer models and does not report any pharmacokinetic parameters for pik3ca. |
| PGx | Suzuki_2004 | not_relevant | 0 | 0 | The paper analyzes genomic alterations in glioblastoma patients and does not assess the impact of genetic variants on the pharmacokinetics or pharmacodynamics of the drug pik3ca. |
| PGx | Taieb_2019 | not_relevant | 1 | 0 | The paper is a review of mCRC biomarkers that explicitly lists PIK3CA as a biomarker not recommended for clinical practice, without reporting any pharmacogenomic effects on PK/PD parameters of drugs. |
| popPK | Tamura_2018 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of taselisib, a PI3K inhibitor, not pik3ca, which is the target protein/gene. |
| popPK | Teruel_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for capivasertib (an AKT inhibitor), not pik3ca, which is a target protein mentioned only in the context of tumor mutations. |
| PGx | Tian_2017 | not_relevant | 0 | 0 | The paper studies gene expression associated with wool traits in sheep, not the pharmacokinetics or pharmacodynamics of the drug pik3ca in humans. |
| popPK | Tlili_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacological effects of plant extracts on the PI3K/AKT/mTOR signaling pathway in THP-1 cells and does not report any pharmacokinetic parameters (CL, V, Q, ka, t1/2) for the drug pik3ca (which is a gene/protein, not a small molecule drug in this context). |
| popPK | Tolaney_2015 | irrelevant | 0 | 0 | The paper studies pilaralisib, a different drug, and only mentions PIK3CA mutations as biomarkers, not pharmacokinetic parameters for pik3ca itself. |
| popPK | Tosca_2023 | relevant | 10 | 4 | The paper develops and reports quantitative two-compartment PK parameters (CL, V1, V2, Q, ka) for MEN1611 (a PI3K inhibitor targeting PIK3CA mutations) in mice, although specific estimated values for these parameters are primarily located in the supplementary material or figures not fully detailed in the provided text (only derived PK-PD parameters are tabulated). |
| popPK | Unuofin_2026 | irrelevant | 0 | 0 | The paper is a review of breast cancer epidemiology and treatment, mentioning PIK3CA only as a genetic mutation associated with the disease, not as a drug with pharmacokinetic parameters. |
| PGx | Uscanga-Perales_2019 | not_relevant | 0 | 0 | The paper describes genetic variants in cancer driver genes (including PIK3CA) within tumor tissue, but it does not report a pharmacogenomic effect of these variants on the pharmacokinetics or pharmacodynamics of any specific drug. |
| popPK | Vaklavas_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic data for camizestrant and capivasertib, while PIK3CA is only mentioned as a tumor genetic alteration or signaling pathway target, not as the subject drug for PK modeling. |
| popPK | Vasseur_2024 | irrelevant | 0 | 0 | This is a clinical efficacy and biomarker study evaluating ctDNA changes in breast cancer patients, not a pharmacokinetic study of the drug pik3ca. |
| popPK | Vrdoljak_2026 | irrelevant | 0 | 0 | The study is a clinical trial assessing the impact of dosing timing on hyperglycemia for alpelisib (a PIK3CA inhibitor) and explicitly states that no pharmacokinetic sampling was performed. |
| popPK | Wali_2026 | irrelevant | 0 | 0 | The paper is a review of natural products as kinase inhibitors in lung cancer and does not contain pharmacokinetic data for pik3ca. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The paper is a bioinformatics study on glioma prognosis and PIK3CA is only listed as a gene with high mutation frequency, not as a drug for PK analysis. |
| popPK | Wang_2023 | irrelevant | 0 | 0 | The paper is a bioinformatics and in vitro mechanistic study on Parkinson's disease gene expression (PIK3CA as a gene, not a drug) and contains no pharmacokinetic data. |
| popPK | Wang_2023_2 | irrelevant | 0 | 0 | The paper is a study on the synthesis and in silico/in vitro anti-cancer activity of artemisinin-isatin hybrids, mentioning PIK3CA only as a docking target and containing no pharmacokinetic parameters. |
| popPK | Wang_2024 | irrelevant | 0 | 0 | The paper is an in-vitro carcinogenicity study of environmental pollutants using mouse organoids, and Pik3ca is mentioned only as a gene in signaling pathways, not as the subject drug for PK analysis. |
| PGx | Wang_2025 | not_relevant | 2 | 3 | The paper uses PIK3CA as a mutation marker in the MCLRP model to predict drug sensitivity, but does not report a pharmacogenomic effect of a PIK3CA variant on the PK or PD parameters of a drug named pik3ca (which is a protein/gene, not a drug). |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper analyzes ctDNA genomic alterations (including PIK3CA mutations) as biomarkers for response to bireociclib, but contains no pharmacokinetic parameters for pik3ca (which is not the drug). |
| popPK | Wei_2022 | irrelevant | 0 | 0 | The drug is CYH33 (a PI3Kα inhibitor) used to treat patients with PIK3CA-mutated tumors, not a pharmacokinetic study of the gene/protein PIK3CA itself. |
| PGx | Xi_2023 | not_relevant | 0 | 0 | The paper focuses on non-invasive genomic profiling of somatic mutations for cancer diagnosis, not on pharmacogenomic effects on PK or PD parameters of PIK3CA inhibitors. |
| PGx | Xiao_2024 | not_relevant | 0 | 0 | The paper discusses PIK3CA as a gene associated with resistance to osimertinib, but does not report a pharmacogenomic effect of PIK3CA variants on the PK or PD of PIK3CA. |
| popPK | Xie_2026 | irrelevant | 0 | 0 | This is an in silico network pharmacology and transcriptomics study focused on Centella asiatica constituents and neurodegenerative disease targets, not a pharmacokinetic study of the drug pik3ca (PIK3CA is identified as a gene/target, not a dosed drug). |
| popPK | Xiong_2026 | irrelevant | 0 | 0 | The paper is a study on extracellular vesicles for spinal cord injury repair in mice where PIK3CA is a signaling target, not a subject drug for pharmacokinetic analysis. |
| popPK | Xue_2025 | irrelevant | 0 | 0 | The paper studies the herbal extract Aralia chinensis (TSAC) and its interactions with the PIK3CA protein target, but does not report pharmacokinetic parameters for a drug named pik3ca. |
| popPK | Yagisawa_2024 | irrelevant | 0 | 0 | The study reports clinical efficacy and safety outcomes for trastuzumab deruxtecan, not pharmacokinetic parameters for the drug pik3ca. |
| PGx | Yang_2019 | not_relevant | 0 | 0 | The paper evaluates the diagnostic accuracy of cfDNA for detecting gene mutations in breast cancer and does not report pharmacokinetic or pharmacodynamic parameters of any drug. |
| PGx | Yau_2019 | not_relevant | 2 | 2 | This is a general review of precision medicine in colorectal cancer that mentions PIK3CA as a potential target but does not report specific pharmacogenomic effects on PK or PD parameters. |
| popPK | Yi_2024 | irrelevant | 0 | 0 | The paper is a genomic analysis of breast cancer patients and does not contain any pharmacokinetic data or parameters for pik3ca (which is a gene/protein here, not a dosed drug subject of PK study). |
| PGx | Younis_2022 | not_relevant | 0 | 0 | The paper discusses PIK3CA as a biomarker for colorectal cancer risk in a Saudi population, not as a drug subject to pharmacogenomic analysis of PK/PD parameters. |
| popPK | Yu_2025 | irrelevant | 0 | 0 | The paper is a pharmacodynamic and molecular docking study of Arctigenin where PIK3CA is a molecular target, not the drug being studied for pharmacokinetics. |
| PGx | Zecchin_2013 | not_relevant | 0 | 0 | The paper focuses on pharmacogenomic interactions between BRAF variants and proteasome inhibitors, not on the PK or PD of pik3ca. |
| PGx | Zhang_2015 | not_relevant | 0 | 0 | The paper reports the frequency of oncogenic mutations in patients, not a pharmacogenomic effect on a PK/PD parameter. |
| popPK | Zhang_2023 | irrelevant | 0 | 0 | The paper is a network pharmacology and metabolomics study using UPLC-Q-TOF-MS to analyze plant extracts; PIK3CA is mentioned only as a target gene for potential drug interactions, not as a drug subject to pharmacokinetic analysis. |
| popPK | Zhang_2024 | irrelevant | 0 | 0 | The paper is a network pharmacology and mechanistic study of dauricine in Caenorhabditis elegans, not a pharmacokinetic study of pik3ca. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The paper studies the PK of a novel triazole compound, not pik3ca, which is mentioned only as a protein target/gene. |
| popPK | Zhang_2025_2 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for capivasertib (an AKT inhibitor), not pik3ca, which is a protein target and not the subject drug. |
| popPK | Zhu_2017 | irrelevant | 0 | 0 | The paper studies neurotoxicity mechanisms and gene expression (DEC1, PIK3CA) in MPTP mouse models and cell lines, not the pharmacokinetics of the drug pik3ca. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpik3ca%5D&amp;body=Drug%3A%20pik3ca%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_pik3ca%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
