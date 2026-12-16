<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;TRX1&quot;}]"></div>

# TRX1

- **generic name:** TRX1
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB05863](https://go.drugbank.com/drugs/DB05863) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/TRX1">Wikipedia</a></small></p>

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
| 2026-12-13 00:48 | 8:54 | 0/0/0 | 0/0/0 | 0/0/0 | 288,579/9,465 | einfracz / qwen3.8-27b | 9 | 3/6 | 9/0 | 0 |

## Coverage

- **PubMed hits:** 51 matched, 47 returned
- **screened:** 9  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ng_2006.pdf` | Ng CM et al., Pharmacokinetics/pharmacodynamics of no…, Pharmaceutical research (2006) | popPK | 10 | [10.1007/s11095-005-8814-3](https://doi.org/10.1007/s11095-005-8814-3) | [16308668](https://pubmed.ncbi.nlm.nih.gov/16308668) | The study reports the PK/PD model for TRX1 in humans, but the specific numeric parameter values (CL, V, ka, etc.) are not present in the provided text, which only contains the abstract. |
| `Glassman_2017.pdf` | Glassman PM et al., Physiologically-based modeling to predi…, mAbs (2017) | popPK | 9 | [10.1080/19420862.2016.1261775](https://doi.org/10.1080/19420862.2016.1261775) | [27892793](https://pubmed.ncbi.nlm.nih.gov/27892793) | The paper describes a physiologically-based PK model for TRX1, but the provided evidence contains no numeric parameter values. |
| `Zheng_2011.pdf` | Zheng Y et al., Translational pharmacokinetics and phar…, Clinical pharmacology and t… (2011) | pd | 5 | [10.1038/clpt.2010.311](https://doi.org/10.1038/clpt.2010.311) | [21191378](https://www.ncbi.nlm.nih.gov/pubmed/21191378) | metadata signals extractable PD data (PK/PD) |
| `Ganapathy_2018.pdf` | Ganapathy R et al., Thraatchathi Chooranam, protects cardio…, Frontiers in bioscience (El… (2018) | pd | 4 | [10.2741/e831](https://doi.org/10.2741/e831) | [29293467](https://www.ncbi.nlm.nih.gov/pubmed/29293467) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 00:48 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Aboud_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of valsartan, not the drug trx1 (which is mentioned here as a protein pathway/target for cardioprotection, not as the subject drug). |
| PGx | Addinsall_2018 | not_relevant | 0 | 0 | The paper studies the physiological role of Seps1 and its impact on Trx1 expression and muscle function, not the pharmacokinetics or pharmacodynamics of Trx1 as a drug or target. |
| popPK | Akhlaq_2023 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of drug synergy and efficacy, containing no pharmacokinetic parameters (CL, V, ka) for trx1 or its inhibitor. |
| popPK | Baker_2013 | irrelevant | 1 | 0 | The study evaluates PX-12, a thioredoxin-1 inhibitor, rather than reporting pharmacokinetic parameters for thioredoxin-1 (Trx-1) itself. |
| popPK | Carvalho_2008 | irrelevant | 0 | 0 | The paper describes the molecular mechanism of mercury toxicity on the thioredoxin 1 protein (Trx1) in vitro and in cells, not the pharmacokinetics of a drug named trx1. |
| popPK | Diab_2020 | irrelevant | 0 | 0 | The study is an in vitro mechanistic/cytotoxicity analysis focusing on gene expression and cell viability, not pharmacokinetic parameters of trx1. |
| PGx | Diab_2020 | not_relevant | 0 | 0 | The paper studies the modulation of TRX1 expression by dexamethasone and its effect on paclitaxel sensitivity, but it does not report how a genetic variant in TRX1 changes the PK or PD of the drug itself. |
| popPK | Dugbartey_2026 | irrelevant | 0 | 0 | The paper is a study on kidney preservation and Trx-1 gene expression in pigs, not a pharmacokinetic study of a drug called trx1. |
| popPK | Ganapathy_2018 | irrelevant | 0 | 0 | The paper investigates the cellular effects of an Indian traditional medicine on H9C2 cardiomyocytes and mentions TRX1 (thioredoxin 1, a protein) in the context of oxidative stress mechanisms, not as a drug subject to pharmacokinetic analysis. |
| popPK | Glassman_2017 | relevant | 9 | 0 | The paper describes a physiologically-based PK model for TRX1, but the provided evidence contains no numeric parameter values. |
| popPK | Heim_2016 | irrelevant | 0 | 0 | The paper focuses on the mechanistic interaction between Thioredoxin-1 (Trx1) and the drug Tregalizumab (an antibody), showing that Trx1 reduces CD4 binding affinity, but it does not report population pharmacokinetic parameters (CL, V, ka) for Trx1 itself. |
| popPK | Ji_2020 | irrelevant | 0 | 0 | The paper investigates the neuroinflammatory role of the protein Trx1 in a Parkinson's disease mouse model, not the pharmacokinetics of a drug named trx1. |
| popPK | Liang_2016 | irrelevant | 0 | 0 | The paper studies the molecular interaction of EGCG with bacterial thioredoxin (Trx) as an antimicrobial mechanism, not the pharmacokinetics of a drug named 'trx1'. |
| popPK | Muma_2026 | irrelevant | 0 | 0 | The study measures urinary biomarkers including TRX-1 for kidney injury assessment but does not report any pharmacokinetic parameters (CL, V, etc.) for TRX-1. |
| popPK | Ng_2006 | relevant | 10 | 0 | The study reports the PK/PD model for TRX1 in humans, but the specific numeric parameter values (CL, V, ka, etc.) are not present in the provided text, which only contains the abstract. |
| popPK | Ramanathan_2007 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of PX-12, an inhibitor of Trx-1, not Trx-1 itself as the drug, and Trx-1 is a target protein rather than a pharmacokinetic subject. |
| popPK | Ramanathan_2012 | irrelevant | 0 | 0 | The study reports pharmacodynamic biomarker levels (Trx-1 protein concentration), not pharmacokinetic parameters (CL, V, t1/2) for the drug PX-12. |
| PGx | Rasheed_2020 | not_relevant | 0 | 0 | The paper investigates the regulatory effects of resveratrol and pesticides on thioredoxin 1 (Trx1) expression and CYP2D6 activity, but it does not report a pharmacokinetic or pharmacodynamic parameter of a drug named "trx1" modulated by a specific gene variant. |
| popPK | Roman_2020 | irrelevant | 0 | 0 | The paper is a review of survival and aging studies involving thioredoxin (Trx) transgenic and knockout mice, focusing on lifespan and pathology rather than pharmacokinetic parameters like clearance or volume of distribution for a drug named trx1. |
| popPK | Sun_2008 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on redox signaling and cell death, reporting no pharmacokinetic parameters for Trx1. |
| popPK | Sun_2026 | irrelevant | 0 | 0 | The study investigates the neuroprotective and immunomodulatory mechanisms of Thioredoxin-1 (Trx1) in a Parkinson's disease mouse model, focusing on protein expression and immune cell populations rather than pharmacokinetic disposition parameters (e.g., clearance, volume of distribution). |
| popPK | Teixeira_2020 | irrelevant | 0 | 0 | The paper is a preclinical study on Parkinson's disease using levodopa and stem cell secretome in rats; Trx1 is only mentioned as a candidate molecule in the secretome, not as a subject drug for PK analysis. |
| popPK | Warder_2008 | irrelevant | 0 | 0 | The paper identifies thioredoxin-1 (Trx-1) as a pharmacodynamic protein substrate for methionine aminopeptidase-2 (MetAP2), not as a drug for which pharmacokinetic parameters are measured. |
| popPK | Wei_2023 | irrelevant | 0 | 0 | The study is a mechanistic investigation of the anticancer effects of calycosin-7-glucoside targeting the TRX1 protein, and does not report pharmacokinetic parameters for a drug named trx1. |
| popPK | Wu_2019 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study investigating protein expression and interaction (TRX1/TXNIP), not a pharmacokinetic study of a drug named trx1. |
| popPK | Xu_2024 | irrelevant | 0 | 0 | The paper is a mechanistic study on the effects of Exocarpium Citri Grandis on acute lung injury in mice and cells, with no pharmacokinetic data for trx1 (thioredoxin 1). |
| popPK | Yan_2010 | irrelevant | 0 | 0 | This is a theoretical/methodological study comparing mathematical model structures using simulated data, not an empirical study reporting quantitative PK parameters for a specific drug as a subject. |
| popPK | Yang_2004 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of thioredoxin (Trx-1) protein activity and expression in A549 cells, not a pharmacokinetic study of the drug trx1. |
| popPK | Yin_2021 | irrelevant | 0 | 0 | The paper is a mechanistic in vitro study on retinal cells investigating oxidative stress and protein expression, not a pharmacokinetic study of the drug trx1. |
| popPK | You_2014 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on the effects of SAHA on HeLa cells and Trx1 protein levels, containing no pharmacokinetic data. |
| popPK | You_2014_2 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of PX-12's cytotoxic effects and signaling pathways in A549 cells, with no pharmacokinetic parameters reported. |
| popPK | You_2016 | irrelevant | 0 | 0 | The paper is a mechanistic in vitro study of thioredoxin 1 (a protein) expression and cell death, not a pharmacokinetic study of a drug named trx1. |
| popPK | Zeng_2023 | irrelevant | 0 | 0 | The paper investigates the molecular mechanism of Trx-1 in Parkinson's disease, not its pharmacokinetic disposition parameters. |
| popPK | Zhang_2018 | irrelevant | 0 | 0 | The study investigates the neuroprotective effects of Thioredoxin-1 (a protein) in a mouse model of Parkinson's disease and reports no pharmacokinetic parameters for the drug trx1. |
| popPK | Zheng_2011 | irrelevant | 1 | 0 | The paper uses TRX1 only as a historical comparator for a different drug (MTRX1011A) and does not provide new original quantitative PK parameter values for TRX1 in the evidence. |
| PGx | Zheng_2011 | not_relevant | 0 | 0 | The paper discusses a structural mutation (N434H) in MTRX1011A to modify FcRn binding, which is a pharmacokinetic engineering decision, not a pharmacogenomic effect driven by a patient's gene variant/genotype. |
| popPK | Zheng_2015 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of arsenic trioxide's effects on cell death and redox status, not a pharmacokinetic study reporting disposition parameters for trx1. |
| popPK | Zhu_2025 | irrelevant | 0 | 0 | The paper studies the neurotoxicity of polystyrene nanoplastics in C. elegans and is not a pharmacokinetic study for the drug trx1. |
| popPK | Świerczek_2024 | irrelevant | 0 | 0 | This is a general review of pharmacometrics in autoimmune diseases and does not report quantitative PK parameters for the drug trx1. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btrx1%5D&amp;body=Drug%3A%20trx1%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_trx1%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
