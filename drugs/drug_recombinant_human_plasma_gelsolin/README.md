<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Recombinant human plasma gelsolin&quot;}]"></div>

# Recombinant human plasma gelsolin

- **generic name:** Recombinant human plasma gelsolin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15746](https://go.drugbank.com/drugs/DB15746) · **PubChem:** none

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
| 2026-12-12 17:50 | 13:50 | 0/0/0 | 0/0/0 | 0/0/0 | 311,625/43,344 | einfracz / qwen3.8-27b | 9 | 5/4 | 9/0 | 0 |

## Coverage

- **PubMed hits:** 67 matched, 63 returned
- **screened:** 9  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Rufino-Palomares_2013.pdf` | Rufino-Palomares EE et al., Maslinic acid, a triterpenic anti-tumou…, Journal of proteomics (2013) | pd | 5 | [10.1016/j.jprot.2013.02.031](https://doi.org/10.1016/j.jprot.2013.02.031) | [23499989](https://www.ncbi.nlm.nih.gov/pubmed/23499989) | metadata signals extractable PD data (IC50) |
| `Ahmad_2021.pdf` | Ahmad M et al., Aggregation of gelsolin wild-type and G…, Molecular and cellular bioc… (2021) | pd | 4 | [10.1007/s11010-021-04085-6](https://doi.org/10.1007/s11010-021-04085-6) | [33598831](https://www.ncbi.nlm.nih.gov/pubmed/33598831) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-12 17:50 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahmad_2021 | irrelevant | 0 | 0 | The paper investigates in vitro aggregation properties of gelsolin peptides and mutations, containing no pharmacokinetic data or disposition parameters for recombinant human plasma gelsolin. |
| popPK | Antequera_2009 | irrelevant | 0 | 0 | The study investigates the neuroprotective effects of cytoplasmic gelsolin on amyloid-beta burden in mice and does not report pharmacokinetic parameters for recombinant human plasma gelsolin. |
| popPK | Aramburu_2022 | irrelevant | 0 | 0 | The paper is a mechanistic study on DNA clearance in sepsis and COVID-19 that mentions gelsolin only as a biological context, not a pharmacokinetic study of the drug recombinant human plasma gelsolin. |
| popPK | Benson_1996 | irrelevant | 0 | 0 | The paper is a review on the metabolism of amyloid proteins (including gelsolin) but does not report population pharmacokinetic parameters or quantitative disposition models for recombinant human plasma gelsolin. |
| popPK | Candiano_2005 | irrelevant | 0 | 0 | The paper studies the biological function and secretion of gelsolin in asthma, not its pharmacokinetic parameters as a drug. |
| PGx | Carleo_2017 | not_relevant | 0 | 0 | The paper investigates urinary peptide biomarkers in COPD patients with alpha-1 antitrypsin deficiency and does not report pharmacokinetic or pharmacodynamic parameters for the drug recombinant_human_plasma_gelsolin. |
| popPK | Cauwe_2009 | irrelevant | 0 | 0 | The paper is a mechanistic study on protein degradation by MMP-9 and does not report pharmacokinetic parameters for recombinant human plasma gelsolin. |
| popPK | Ding_2002 | irrelevant | 0 | 0 | The paper describes the use of gelsolin as a biochemical tool to sever thin filaments in rabbit muscle, not the pharmacokinetics of recombinant human plasma gelsolin. |
| popPK | Duarte_2020 | irrelevant | 0 | 0 | The paper studies the expression of gelsolin as an amyloid-beta scavenger at the choroid plexus, not the pharmacokinetics of recombinant human plasma gelsolin. |
| popPK | Fu_2026 | irrelevant | 0 | 0 | The paper investigates the role of PU.1 in rheumatoid arthritis and mentions gelsolin as a cell marker (GSN+ cells) but does not report pharmacokinetic parameters for recombinant human plasma gelsolin. |
| popPK | Garg_2018 | irrelevant | 0 | 0 | The study investigates the transcriptional regulation of endogenous plasma gelsolin by hormones in cell and mouse models, not the pharmacokinetics of recombinant plasma gelsolin. |
| popPK | Goldschmidt-Clermont_1988 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of actin (specifically its complex with Vitamin D binding protein) in rabbits, not recombinant_human_plasma_gelsolin. |
| popPK | Gregory_2012 | irrelevant | 1 | 0 | The paper reports pharmacodynamic effects (CAA progression rates) of gelsolin in transgenic mice, not quantitative population pharmacokinetic parameters (CL, V, etc.). |
| popPK | Henriques_2014 | irrelevant | 0 | 0 | The paper describes in vitro mechanistic studies on Aβ binding and cellular toxicity, containing no pharmacokinetic parameters or numerical disposition data for gelsolin. |
| popPK | Huang_2012 | irrelevant | 0 | 0 | The paper studies NBM-HD-1 as an HDAC inhibitor and mentions gelsolin only as a protein marker for acetylation status, not as the subject drug for PK analysis. |
| popPK | Ji_2015 | irrelevant | 0 | 0 | The paper is a review of gelsolin's therapeutic potential in Alzheimer's disease and does not report any quantitative pharmacokinetic parameters or disposition data for recombinant human plasma gelsolin. |
| PGx | Jiang_2023 | not_relevant | 0 | 0 | The paper studies native GSN protein and genetic mutations in the context of Alzheimer's disease, not the pharmacokinetics or pharmacodynamics of recombinant_human_plasma_gelsolin as a therapeutic drug. |
| popPK | Johansson_2004 | irrelevant | 0 | 0 | The paper describes eosinophil adhesion mechanisms and podosome formation, mentioning gelsolin as a cellular marker, but contains no pharmacokinetic data for recombinant human plasma gelsolin. |
| popPK | Johnston_1990 | irrelevant | 0 | 0 | The paper describes the purification and expression of gCap39, a different protein from gelsolin, and contains no pharmacokinetic data. |
| popPK | Joo_2015 | irrelevant | 0 | 0 | The paper is a proteomic analysis of mucus proteins identifying gelsolin's presence, not a pharmacokinetic study of recombinant human plasma gelsolin. |
| popPK | Kater_2007 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study on the rheology of sputum, not a pharmacokinetic study of drug disposition. |
| popPK | Kim_2007 | irrelevant | 0 | 0 | The paper studies HDAC inhibitors (psammaplins) and mentions gelsolin only as a target gene, not as the subject drug for pharmacokinetic analysis. |
| PGx | Kiuru-Enari_2013 | not_relevant | 0 | 0 | The text is a review of the disease Hereditary Gelsolin Amyloidosis and does not discuss pharmacogenomics or PK/PD effects of recombinant human plasma gelsolin. |
| PGx | Klampfer_2005 | not_relevant | 1 | 0 | The paper studies the effect of oncogenic Ras on the pharmacodynamic response (apoptosis) to the drug 5-FU, not recombinant_human_plasma_gelsolin. |
| popPK | Kumar_2004 | irrelevant | 0 | 0 | The paper is a biochemical study on villin and actin interactions, not a pharmacokinetic study of gelsolin. |
| popPK | Kwiatkowski_1987 | irrelevant | 0 | 0 | The paper is a molecular biology review describing the structure and function of gelsolin, containing no pharmacokinetic data. |
| PGx | Kwiatkowski_1987 | not_relevant | 0 | 0 | The paper describes the molecular biology and structure of gelsolin but does not report pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Kwiatkowski_1988 | irrelevant | 0 | 0 | The paper describes the tissue source of gelsolin synthesis (mRNA expression and biosynthetic activity) rather than pharmacokinetic disposition parameters. |
| popPK | Li_2010 | irrelevant | 0 | 0 | The paper is a mechanistic study on platelet apoptosis and does not report any pharmacokinetic parameters for recombinant human plasma gelsolin. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper describes machine learning models for predicting protein adsorption onto nanoparticles and does not report pharmacokinetic parameters for recombinant human plasma gelsolin. |
| popPK | Matsuoka_2003 | irrelevant | 0 | 0 | The study focuses on the therapeutic mechanism of amyloid reduction rather than reporting quantitative pharmacokinetic parameters (CL, V, half-life) for gelsolin. |
| popPK | Mazur-Melewska_2024 | irrelevant | 0 | 0 | The study is a proteomics analysis of EBV infection in children and does not report any pharmacokinetic parameters for recombinant human plasma gelsolin. |
| popPK | Mihalko_2014 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study investigating the inflammatory effects of gelsolin on monocytes, not a pharmacokinetic study of recombinant human plasma gelsolin. |
| popPK | Mishra_2012 | irrelevant | 0 | 0 | The paper focuses on the structural determinants of protein-protein interactions between Janus kinase 3 and gelsolin, not the pharmacokinetics of recombinant human plasma gelsolin. |
| popPK | Niu_2026 | irrelevant | 0 | 0 | The paper focuses on RGS19 and renal fibrosis in mice, not the pharmacokinetics of recombinant human plasma gelsolin. |
| popPK | Otterbein_2002 | irrelevant | 0 | 0 | The paper describes the crystal structures of vitamin D-binding protein and actin, not the pharmacokinetics of recombinant human plasma gelsolin. |
| popPK | Perks_2000 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study regarding CF sputum viscosity and IL-8, not a pharmacokinetic study of recombinant human plasma gelsolin. |
| popPK | Pike_1991 | irrelevant | 0 | 0 | The paper studies phosphatidylinositol-4-phosphate kinase activity in human neutrophils and mentions gelsolin only as an actin-regulatory protein, not as a drug being dosed for pharmacokinetic analysis. |
| popPK | Pike_1992 | irrelevant | 0 | 0 | The paper studies IL-8 effects on PIP kinase in human neutrophils and does not report any pharmacokinetic parameters for recombinant human plasma gelsolin. |
| popPK | Quirós_2016 | irrelevant | 0 | 0 | The study focuses on the nephroprotective effects of Cardiotrophin-1 on gentamicin toxicity in rats and does not report pharmacokinetic parameters for recombinant human plasma gelsolin. |
| popPK | Rajendran_2025 | irrelevant | 0 | 0 | This is a proteomic study analyzing protein expression in retinal pericytes, not a pharmacokinetic study of recombinant human plasma gelsolin. |
| popPK | Rex_2009 | irrelevant | 0 | 0 | The paper is a mechanistic study on platelet signaling and protein-protein interactions (identifying gelsolin as a binding partner), containing no pharmacokinetic data for recombinant human plasma gelsolin. |
| popPK | Rufino-Palomares_2013 | irrelevant | 0 | 0 | The study investigates the effects of maslinic acid on cytoskeletal proteins (including gelsolin) in cancer cells and does not involve recombinant_human_plasma_gelsolin or pharmacokinetics. |
| popPK | Sabol_2026 | irrelevant | 0 | 0 | The paper is a mechanistic review of gelsolin's role in tumor cell dormancy and does not contain pharmacokinetic data for recombinant human plasma gelsolin. |
| popPK | Sasakawa_2002 | irrelevant | 0 | 0 | The study examines the mechanism of action of FK228 in lymphoma cells and mice, and gelsolin is only mentioned as a gene whose mRNA expression was upregulated, not as a subject drug for PK analysis. |
| popPK | Seneviratne_2025 | irrelevant | 0 | 0 | The paper is an in-vitro biophysical study on gelsolin peptide aggregation and inhibition by plant cytokinins, not a pharmacokinetic study of the drug recombinant_human_plasma_gelsolin. |
| PGx | Shiau_2015 | not_relevant | 0 | 0 | The paper studies the effect of interleukin-4 on protein expression (including native gelsolin) in adipocytes and is unrelated to the pharmacogenomics of the drug recombinant human plasma gelsolin. |
| popPK | Simpson_2013 | irrelevant | 0 | 0 | The paper investigates a caspase-3 death-switch in colorectal cancer cells and mentions Gelsolin only as a secreted protein whose levels decreased during apoptosis; it does not study the pharmacokinetics of recombinant human plasma gelsolin. |
| popPK | Smith_1988 | irrelevant | 0 | 0 | The study measures native plasma gelsolin levels in disease states, not the pharmacokinetics of recombinant human plasma gelsolin as a drug. |
| popPK | Starodubtseva_2023 | irrelevant | 0 | 0 | The paper is a proteomics study measuring endogenous protein levels in maternal plasma, not a pharmacokinetic study of the drug recombinant_human_plasma_gelsolin. |
| popPK | Sudakov_2026 | irrelevant | 0 | 0 | The paper is a review of the biological role of extracellular actin and its clearance system, containing no quantitative pharmacokinetic parameters for recombinant human plasma gelsolin. |
| popPK | Tannetta_2014 | irrelevant | 0 | 0 | The study measures plasma concentrations of gelsolin using ELISA but does not report pharmacokinetic parameters (CL, Vd, ka) for recombinant human plasma gelsolin. |
| popPK | Vargas_2010 | irrelevant | 0 | 0 | The paper is a mechanistic study on gelsolin's role in Alzheimer's disease pathology (cytoskeletal disruption, cytotoxicity) and does not report any pharmacokinetic parameters. |
| popPK | Yamada_2012 | irrelevant | 0 | 0 | The paper is a review on the pathogenesis of cerebral amyloid angiopathy and does not contain pharmacokinetic data for recombinant_human_plasma_gelsolin. |
| PGx | Yan_2020 | not_relevant | 0 | 0 | The paper investigates genetic variants in the porcine gelsolin gene and their association with production traits (feed efficiency) in pigs, not the pharmacokinetics or pharmacodynamics of a drug called recombinant_human_plasma_gelsolin. |
| popPK | Yang_2014 | irrelevant | 0 | 0 | The paper reports changes in plasma protein concentrations due to drug treatment in a mouse model, not pharmacokinetic parameters (clearance, volume, etc.) for recombinant human plasma gelsolin as a dosed drug. |
| popPK | Yin_1981 | irrelevant | 0 | 0 | The study is a structural and immunohistochemical analysis of gelsolin's cellular distribution and function, containing no pharmacokinetic modeling or quantitative disposition parameters. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The study is a biomarker prediction model for IBD mucosal healing using gelsolin (GSN) levels and does not report any pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | unknown_2023 | irrelevant | 0 | 0 | no_text gate: only 16 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brecombinant_human_plasma_gelsolin%5D&amp;body=Drug%3A%20recombinant_human_plasma_gelsolin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_recombinant_human_plasma_gelsolin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
