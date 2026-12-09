<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;R01A&quot;,&quot;href&quot;:&quot;atc/R01A.md&quot;},{&quot;label&quot;:&quot;flunisolide&quot;}]"></div>

# flunisolide

- **generic name:** flunisolide
- **ATC codes:** `R01AD04`, `R03BA03`
- **DrugBank:** [DB00180](https://go.drugbank.com/drugs/DB00180) · **PubChem:** [CID 82153](https://pubchem.ncbi.nlm.nih.gov/compound/82153)
- **molar mass:** 434.4977 g/mol (C24H31FO6) — DrugBank
- **groups:** approved

## About

Flunisolide is a corticosteroid used to treat allergic rhinitis. It is given by inhalation or as a nasal spray.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q3746835](https://www.wikidata.org/wiki/Q3746835), [Wikipedia](https://en.wikipedia.org/wiki/Flunisolide?oldid=1338068789) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Dirks_2008_AP_1](drugs/drug_flunisolide/pd_Dirks_2008_AP_1.md) | AP-1 mediated transrepression (SEAP expression) ← flunisolide · direct sigmoid Emax (Hill) effect | — | Dirks NL et al., Transrepression and transactivation pot…, Die Pharmazie (2008) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Dirks_2008_GRE](drugs/drug_flunisolide/pd_Dirks_2008_GRE.md) | GRE mediated transactivation (SEAP expression) ← flunisolide · direct sigmoid Emax (Hill) effect | — | Dirks NL et al., Transrepression and transactivation pot…, Die Pharmazie (2008) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Dirks_2008_NF_jB](drugs/drug_flunisolide/pd_Dirks_2008_NF_jB.md) | NF-jB mediated transrepression (SEAP expression) ← flunisolide · direct sigmoid Emax (Hill) effect | — | Dirks NL et al., Transrepression and transactivation pot…, Die Pharmazie (2008) | — |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Derendorf_2000_CCS](drugs/drug_flunisolide/pd_Derendorf_2000_CCS.md) | cumulative suppression of endogenous cortisol release ← flunisolide · direct Emax (saturable) effect | — | Derendorf H et al., Optimized therapeutic ratio of inhaled…, Die Pharmazie (2000) | — |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Krishnaswami_2000_CCS](drugs/drug_flunisolide/pd_Krishnaswami_2000_CCS.md) | cumulative cortisol suppression ← flunisolide · direct Emax (saturable) effect | — | Krishnaswami S et al., An interactive algorithm for the assess…, AAPS pharmSci (2000) | [10.1208/ps020322](https://doi.org/10.1208/ps020322) |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Meibohm_1999_CCS](drugs/drug_flunisolide/pd_Meibohm_1999_CCS.md) | cumulative cortisol suppression (endogenous cortisol release) ← flunisolide · indirect response — drug inhibits the production of cumulative cortisol suppression (endogenous cortisol release) | — | Meibohm B et al., A pharmacokinetic/pharmacodynamic appro…, Journal of pharmacokinetics… (1999) | [10.1023/a:1020670421957](https://doi.org/10.1023/a:1020670421957) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=flunisolide).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP3A4` inducer/substrate | DrugBank actor |
| metabolism | small intestine | `CYP3A4` inducer/substrate | DrugBank actor |

<sub>Actors without a tissue in the table: NR3C1 (target), SERPINA6 (binder).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-23 22:42 | 0:04 | 0/0/0 | 3/3/0 | 0/0/0 | 3,689/175 | einfracz / qwen3.8-27b | 4 | 1/3 | 4/0 | 0 |

## Coverage

- **PubMed hits:** 36 matched, 36 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_5 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Derendorf_2000.pdf` | Derendorf H et al., Optimized therapeutic ratio of inhaled…, Die Pharmazie (2000) | pd | 5 |  | [10756545](https://www.ncbi.nlm.nih.gov/pubmed/10756545) | metadata signals extractable PD data (PK/PD) |
| `Krishnaswami_2000.pdf` | Krishnaswami S et al., An interactive algorithm for the assess…, AAPS pharmSci (2000) | pd | 5 | [10.1208/ps020322](https://doi.org/10.1208/ps020322) | [11741238](https://www.ncbi.nlm.nih.gov/pubmed/11741238) | metadata signals extractable PD data (PK/PD) |
| `Meibohm_1999.pdf` | Meibohm B et al., A pharmacokinetic/pharmacodynamic appro…, Journal of pharmacokinetics… (1999) | pd | 5 | [10.1023/a:1020670421957](https://doi.org/10.1023/a:1020670421957) | [10567952](https://www.ncbi.nlm.nih.gov/pubmed/10567952) | metadata signals extractable PD data (PK/PD) |
| `Hagan_1998.pdf` | Hagan JB et al., Inhibition of interleukin-5 mediated eo…, Clinical and experimental a… (1998) | pd | 4 | [10.1046/j.1365-2222.1998.00363.x](https://doi.org/10.1046/j.1365-2222.1998.00363.x) | [9756205](https://www.ncbi.nlm.nih.gov/pubmed/9756205) | metadata signals extractable PD data (IC50) |
| `Moore_2013.pdf` | Moore CD et al., Metabolic pathways of inhaled glucocort…, Drug metabolism and disposi… (2013) | pgx | 7 | [10.1124/dmd.112.046318](https://doi.org/10.1124/dmd.112.046318) | [23143891](https://www.ncbi.nlm.nih.gov/pubmed/23143891) | metadata signals extractable PGX data (CYP3A, PK/PD-context) |

<sub>queue written 2026-11-23 22:42 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bousquet_2002 | irrelevant | 0 | 0 | This is a meta-analysis of clinical efficacy (dose-response in asthma) and does not report any pharmacokinetic parameters for flunisolide. |
| PGx | Bousquet_2002 | not_relevant | 0 | 0 | The paper is a meta-analysis of dose-response relationships in asthma and does not report any pharmacogenomic effects or gene-variant interactions affecting PK or PD parameters. |
| popPK | Brogden_1984 | irrelevant | 0 | 0 | The paper is a review of beclomethasone dipropionate, and flunisolide is mentioned only as a comparator for efficacy, with no pharmacokinetic parameters reported for either drug. |
| PGx | Brogden_1984 | not_relevant | 0 | 0 | The paper discusses the pharmacodynamic properties and efficacy of beclomethasone dipropionate and makes a brief comparison to flunisolide, but it contains no information on pharmacogenomic effects (gene variants/genotypes) on PK or PD parameters for flunisolide. |
| popPK | Bryson_1992 | irrelevant | 0 | 0 | The paper is a review of fluticasone propionate, and flunisolide is mentioned only as a comparator drug without any specific PK parameters for it being reported. |
| PGx | Bryson_1992 | not_relevant | 0 | 0 | The paper reviews fluticasone propionate, not flunisolide, and does not report any pharmacogenomic effects on PK/PD parameters. |
| popPK | Clissold_1984 | irrelevant | 0 | 0 | The paper is a review of budesonide, and flunisolide is only mentioned as a comparator drug with no pharmacokinetic data provided. |
| PGx | Clissold_1984 | not_relevant | 0 | 0 | The paper is a review of budesonide's efficacy and does not report any pharmacogenomic effects on flunisolide's PK or PD parameters. |
| popPK | Derendorf_1997 | irrelevant | 1 | 0 | The paper is a qualitative review discussing general PK properties (residence time, clearance trends) of inhaled corticosteroids without reporting specific quantitative numeric parameter values for flunisolide. |
| PGx | Derendorf_1997 | not_relevant | 0 | 0 | The text discusses general pharmacokinetic properties of inhaled corticosteroids but does not report any genetic variants, genotypes, or pharmacogenomic effects. |
| popPK | Derendorf_1998 | irrelevant | 2 | 0 | The paper is a review that qualitatively discusses PK properties but provides no quantitative parameter values (CL, V, ka, etc.) for flunisolide. |
| PGx | Derendorf_1998 | not_relevant | 0 | 0 | The text describes general pharmacokinetic properties of flunisolide but does not mention any genetic variants or pharmacogenomic effects. |
| popPK | Derendorf_2000 | irrelevant | 0 | 0 | no_text gate: only 76 chars of text extracted (&lt; 400) |
| PGx | Derendorf_2000 | not_relevant | 0 | 0 | The paper discusses a general concept of optimizing the therapeutic ratio via retrometabolism and does not report specific pharmacogenomic data or PK/PD parameter changes for flunisolide. |
| popPK | Dirks_2008 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study of glucocorticoid transcriptional potencies, not a pharmacokinetic study, and contains no disposition parameters like clearance or volume. |
| PGx | Dirks_2008 | not_relevant | 0 | 0 | The study investigates pharmacodynamic potency (transactivation vs. transrepression) of flunisolide in cell lines but does not assess the impact of gene variants, genotypes, or phenotypes on PK/PD parameters. |
| popPK | Fan_2013 | irrelevant | 0 | 0 | The paper is a review of study designs regarding HPA axis suppression and does not report quantitative pharmacokinetic parameters for flunisolide. |
| PGx | Fan_2013 | not_relevant | 0 | 0 | The paper reviews HPA axis suppression by corticosteroids but does not discuss genetic variants, genotypes, or pharmacogenomic effects. |
| popPK | Gaeta_2022 | irrelevant | 0 | 0 | The paper is a narrative review on drug dosing in pediatric obesity that does not mention flunisolide or provide any pharmacokinetic parameters for it. |
| popPK | Hagan_1998 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study comparing glucocorticoid potencies on eosinophil viability, not a pharmacokinetic study. |
| PGx | Hagan_1998 | not_relevant | 0 | 0 | The paper reports comparative in vitro potency (PD) of glucocorticoids on eosinophil viability but does not examine any pharmacogenomic effects (gene variants/genotypes) on PK or PD parameters. |
| popPK | Hochhaus_1990 | irrelevant | 0 | 0 | The paper reports receptor binding affinities (pharmacodynamics) in human synovial tissue, not pharmacokinetic disposition parameters like clearance or volume. |
| PGx | Hochhaus_1990 | not_relevant | 0 | 0 | The paper discusses receptor binding affinities and metabolism of flunisolide but does not report any pharmacogenomic effects (gene variants) on its PK or PD parameters. |
| popPK | Kantar_2007 | relevant | 6 | 2 | The paper is a review/reappraisal that reports general pharmacokinetic parameters (bioavailability, half-life, volume) for flunisolide, but does not present original population-pharmacokinetic modeling or specific numeric estimates for clearance (CL) or intercompartmental clearance (Q). |
| PGx | Kantar_2007 | not_relevant | 0 | 0 | The paper reviews the pharmacokinetics and clinical efficacy of nebulized flunisolide in pediatric asthma but does not report any association between genetic variants and PK/PD parameters. |
| popPK | Kelly_1998 | irrelevant | 2 | 0 | This is a review article discussing relative potencies and general PK principles of inhaled corticosteroids, but it does not report specific quantitative pharmacokinetic parameter values (such as clearance or volume) for flunisolide. |
| PGx | Kelly_1998 | not_relevant | 0 | 0 | The paper discusses physicochemical properties and relative potency of inhaled corticosteroids but does not report any gene-based effects (pharmacogenomics) on flunisolide PK or PD. |
| popPK | Krishnaswami_2000 | irrelevant | 0 | 0 | no_text gate: only 116 chars of text extracted (&lt; 400) |
| PGx | Krishnaswami_2000 | not_relevant | 0 | 0 | The paper describes a clinical algorithm for assessing cortisol suppression in inhaled corticosteroid therapy and does not report pharmacogenomic effects on flunisolide pharmacokinetics or pharmacodynamics. |
| popPK | Mager_2003 | irrelevant | 0 | 0 | This is an in vitro mechanistic study measuring immunosuppressive potency (IC50), not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| PGx | Mager_2003 | not_relevant | 0 | 0 | The paper reports in vitro potency rankings for various corticosteroids but does not investigate genetic variants or pharmacogenomic effects. |
| popPK | Martin_2002 | irrelevant | 1 | 0 | The study measures systemic effects (cortisol suppression) and calculates equisystemic doses (micrograms for 10% suppression), but does not report quantitative disposition parameters (CL, V, ka, t1/2) for flunisolide itself. |
| PGx | Martin_2002 | not_relevant | 0 | 0 | The study compares systemic effects of different inhaled corticosteroids but contains no pharmacogenomic data, gene variants, or genotype-specific PK/PD analysis. |
| popPK | McCubbin_1995 | irrelevant | 1 | 0 | The study measures relative potency via physiological endpoints (allergen response, urinary cortisol) rather than quantitative pharmacokinetic disposition parameters. |
| PGx | McCubbin_1995 | not_relevant | 0 | 0 | The paper compares the relative potency of three inhaled corticosteroids but does not investigate the effect of genetic variants or genotypes on their pharmacokinetics or pharmacodynamics. |
| popPK | Meibohm_1997 | irrelevant | 0 | 0 | The study is a pharmacodynamic simulation of cortisol suppression using PK parameters from previous trials, and it does not report original quantitative PK parameters for flunisolide in the provided text. |
| PGx | Meibohm_1997 | not_relevant | 0 | 0 | The paper analyzes the effect of administration time on cortisol suppression (a PD parameter) for flunisolide, but does not report any data regarding gene variants, genotypes, or pharmacogenomic effects. |
| popPK | Meibohm_1999 | irrelevant | 0 | 0 | no_text gate: only 116 chars of text extracted (&lt; 400) |
| PGx | Meibohm_1999 | not_relevant | 0 | 0 | The paper describes a generic PK/PD model for predicting cortisol suppression from inhaled corticosteroids but does not report specific pharmacogenomic effects (gene variants) on flunisolide. |
| popPK | Moore_2013 | irrelevant | 0 | 0 | The study is a mechanistic in-vitro investigation of enzymatic metabolism (CYP3A) and does not report population pharmacokinetic parameters or quantitative disposition values for flunisolide. |
| PGx | Moore_2013 | not_relevant | 2 | 5 | The paper studies metabolic pathways of flunisolide by different CYP3A enzymes (3A4, 3A5, 3A7) in vitro, but does not report specific human genetic variants (e.g., CYP3A5*3) or their impact on pharmacokinetic/pharmacodynamic parameters in patients. |
| popPK | Möllmann_1997 | relevant | 7 | 4 | The abstract reports Cmax and half-life for flunisolide in humans, but does not provide explicit clearance, volume, or absorption rate constants, which are standard PK parameters for extraction. |
| PGx | Möllmann_1997 | not_relevant | 0 | 0 | The study evaluates PK/PD in healthy volunteers but does not investigate any gene variants, genotypes, or pharmacogenomic factors. |
| popPK | Pontremoli_2018 | irrelevant | 0 | 0 | The study is an in-vitro spectroscopic analysis of protein binding constants (KA, KD) and does not report in-vivo pharmacokinetic disposition parameters (CL, V, ka) for flunisolide. |
| PGx | Pontremoli_2018 | not_relevant | 0 | 0 | The paper investigates the binding of flunisolide to human serum albumin using spectroscopy but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Shafazand_2004 | irrelevant | 0 | 0 | The paper is a review discussing formulation and clinical efficacy/dosing, and does not report any quantitative pharmacokinetic parameters (CL, V, ka, etc.) for flunisolide. |
| PGx | Shafazand_2004 | not_relevant | 0 | 0 | The paper discusses the reformulation of flunisolide from CFC to HFA and its impact on particle size and lung deposition, but contains no information on pharmacogenomics or gene variants affecting PK/PD. |
| popPK | Spahn_1996 | irrelevant | 0 | 0 | The study investigates in vitro lymphocyte activation and receptor binding, not pharmacokinetic disposition parameters. |
| PGx | Spahn_1996 | not_relevant | 0 | 0 | The study compares glucocorticoid sensitivity in asthma phenotypes rather than reporting a specific genetic variant's effect on flunisolide pharmacokinetics or pharmacodynamics. |
| popPK | Staresinic_2000 | irrelevant | 0 | 0 | The paper is a review of fluticasone propionate and mentions flunisolide only as a comparator in cost-effectiveness analysis without providing any pharmacokinetic parameters for it. |
| PGx | Staresinic_2000 | not_relevant | 0 | 0 | The paper discusses the general efficacy and safety of fluticasone propionate, not the pharmacogenomics of flunisolide or any PK/PD parameters affected by genetic variants. |
| popPK | Thorsson_1997 | irrelevant | 0 | 0 | The study evaluates fluticasone propionate, not flunisolide. |
| PGx | Thorsson_1997 | not_relevant | 0 | 0 | The paper reports pharmacokinetics and pharmacodynamics of fluticasone propionate, not flunisolide, and does not involve gene variants. |
| popPK | Vlachou_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of amlodipine, irbesartan, and hydrochlorothiazide; flunisolide is only mentioned in a passing citation regarding PBPK software capabilities. |
| popPK | Weber_2013 | irrelevant | 1 | 0 | This is a simulation tool paper that uses flunisolide as one of several test cases to validate the code, and no specific numeric PK parameter values for flunisolide are provided in the evidence. |
| PGx | Weber_2013 | not_relevant | 0 | 0 | The paper describes a pharmacokinetic simulation tool for inhaled corticosteroids but does not investigate or report any effects of gene variants, genotypes, or phenotypes on PK/PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bflunisolide%5D&amp;body=Drug%3A%20flunisolide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_flunisolide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
