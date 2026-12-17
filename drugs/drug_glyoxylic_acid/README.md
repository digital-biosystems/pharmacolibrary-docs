<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Glyoxylic acid&quot;}]"></div>

# Glyoxylic acid

- **generic name:** Glyoxylic acid
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB04343](https://go.drugbank.com/drugs/DB04343) · **PubChem:** [CID 760](https://pubchem.ncbi.nlm.nih.gov/compound/760)
- **molar mass:** 74.0355 g/mol (C2H2O3) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Glyoxylic_acid">Wikipedia</a></small></p>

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
| 2026-12-15 16:48 | 6:27 | 0/0/0 | 0/0/0 | 0/0/0 | 187,546/9,926 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 67 matched, 67 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Corley_2011.pdf` | Corley RA et al., Extension of a PBPK model for ethylene…, Toxicology and applied phar… (2011) | popPK | 8 | [10.1016/j.taap.2010.10.011](https://doi.org/10.1016/j.taap.2010.10.011) | [21074520](https://pubmed.ncbi.nlm.nih.gov/21074520) | The paper describes a PBPK model for glyoxylic acid, but the specific quantitative parameter values (clearance, volume, etc.) are not explicitly listed in the provided abstract text, likely residing in the full model description or supplementary data. |
| `Tomlinson_1980.pdf` | Tomlinson DR et al., A method for the measurement of growth…, The Histochemical journal (1980) | pd | 4 | [10.1007/BF01012019](https://doi.org/10.1007/BF01012019) | [7002885](https://www.ncbi.nlm.nih.gov/pubmed/7002885) | metadata signals extractable PD data (concentration-effect) |
| `Valencia_2004.pdf` | Valencia JV et al., Advanced glycation end product ligands…, Analytical biochemistry (2004) | pd | 4 | [10.1016/j.ab.2003.09.013](https://doi.org/10.1016/j.ab.2003.09.013) | [14654047](https://www.ncbi.nlm.nih.gov/pubmed/14654047) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 16:48 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ammini_2003 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of dichloroacetate (DCA) and its metabolite glyoxylate, not glyoxylic acid as the subject drug. |
| popPK | An_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of paroxetine, not glyoxylic acid. |
| popPK | Arias_2026 | irrelevant | 0 | 0 | The paper focuses on a novel therapeutic compound for Primary Hyperoxaluria Type 1 and does not report pharmacokinetic parameters for glyoxylic acid. |
| PGx | Board_2005 | not_relevant | 2 | 0 | The paper discusses the metabolism of dichloroacetic acid (DCA) to glyoxylic acid and GSTZ polymorphisms, but does not report pharmacokinetic or pharmacodynamic parameters for glyoxylic acid itself as a drug. |
| popPK | Booth_2004 | irrelevant | 0 | 0 | The study is an in-vitro metabolic study of ethylene glycol and glycolic acid, where glyoxylic acid is a metabolite, not the subject drug for PK parameter extraction. |
| popPK | Breeggemann_2024 | irrelevant | 0 | 0 | The paper is a narrative review on genetic testing for kidney stone disease and does not report pharmacokinetic parameters for glyoxylic acid. |
| popPK | Breen_2024 | irrelevant | 0 | 0 | The paper studies itaconic acid and its effects on mycobacteria, not the pharmacokinetics of glyoxylic acid. |
| popPK | Carneiro_2011 | irrelevant | 0 | 0 | The paper is a metabolic footprinting study in E. coli regarding the glyoxylate shunt, not a pharmacokinetic study of glyoxylic acid as a drug. |
| popPK | Chan_2015 | irrelevant | 0 | 0 | The paper is a structural chemistry and synthesis study of a marine alkaloid, and glyoxylic acid is mentioned only as a synthetic reagent, not as a subject of pharmacokinetic analysis. |
| popPK | Corley_2011 | relevant | 8 | 2 | The paper describes a PBPK model for glyoxylic acid, but the specific quantitative parameter values (clearance, volume, etc.) are not explicitly listed in the provided abstract text, likely residing in the full model description or supplementary data. |
| popPK | Cornago_1990 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of radiosensitizing effects in cell lines, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Dimitroulas_2017 | irrelevant | 0 | 0 | The study investigates genetic polymorphisms of AGXT2 and their association with dimethylarginine levels in rheumatoid arthritis, not the pharmacokinetics of glyoxylic acid. |
| popPK | Draheim_2004 | irrelevant | 0 | 0 | The study investigates the anti-inflammatory mechanism of a PDE4 inhibitor (AWD 12-281) in human cells and does not report pharmacokinetic parameters for glyoxylic acid. |
| popPK | Duan_2022 | irrelevant | 0 | 0 | The paper focuses on the discovery of an inhibitor (daphnetin) for Mycobacterium tuberculosis isocitrate lyase and does not report pharmacokinetic parameters for glyoxylic acid. |
| popPK | Fantl_1987 | irrelevant | 0 | 0 | The study investigates the chemical modification of hemoglobin using glyoxylic acid as a reagent, not the pharmacokinetics of glyoxylic acid itself. |
| popPK | Frantz_1996 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ethylene glycol, and glyoxylic acid is explicitly noted as not detected in the urine samples, so no PK parameters for glyoxylic acid are reported. |
| popPK | Gambaro_2000 | irrelevant | 0 | 0 | The paper is a case report on liver-kidney transplantation for primary hyperoxaluria and does not report pharmacokinetic parameters for glyoxylic acid. |
| popPK | Geng_2016 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro antioxidant/enzymatic activity of a polycondensate of catechin and glyoxylic acid, not the pharmacokinetics of glyoxylic acid itself. |
| popPK | Gonzalez-Leon_1997 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of dichloroacetate (DCA), not glyoxylic acid, which is only mentioned as a metabolite. |
| popPK | Gould_2006 | irrelevant | 0 | 0 | The paper describes the enzymatic function of isocitrate lyase in Mycobacterium tuberculosis and does not report pharmacokinetic parameters for glyoxylic acid. |
| popPK | Gupta_2022 | irrelevant | 0 | 0 | The paper is a clinical review of primary hyperoxaluria type 1 treatment and does not report pharmacokinetic parameters for glyoxylic acid. |
| popPK | Hoppe_2022 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of nedosiran, an RNA interference agent, not glyoxylic acid. |
| popPK | Jacobsen_1984 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of glycolate (a metabolite of ethylene glycol), not glyoxylic acid (glyoxylate), which is only mentioned as having negligible concentrations. |
| popPK | Jahn_2018 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of dichloroacetate (DCA), not glyoxylic acid, and does not report quantitative PK parameters for glyoxylic acid. |
| popPK | James_1998 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of dichloroacetate (DCA) in rats, not glyoxylic acid, which is only mentioned as a metabolite. |
| popPK | James_2016 | irrelevant | 0 | 0 | The paper focuses on the pharmacogenetics of dichloroacetate (DCA) and its metabolism to glyoxylate, not on the pharmacokinetic parameters of glyoxylic acid itself. |
| popPK | James_2017 | irrelevant | 0 | 0 | The paper is a review of dichloroacetate (DCA) and its metabolism to glyoxylate, but it does not report quantitative pharmacokinetic parameters (CL, V, etc.) for glyoxylic acid itself. |
| popPK | Jarzebska_2019 | irrelevant | 0 | 0 | The paper is a review on methylarginines and cardiovascular targets, with no pharmacokinetic data for glyoxylic acid. |
| popPK | Jiang_2017 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of dichloroacetic acid (DCA), not glyoxylic acid. |
| popPK | Jouvet_1991 | irrelevant | 0 | 0 | The paper is a clinical case report on liver-renal transplantation for hyperoxaluria and does not report pharmacokinetic parameters for glyoxylic acid. |
| popPK | Kwon_2025 | irrelevant | 0 | 0 | The study focuses on styrene exposure and its metabolites (mandelic acid and phenylglyoxylic acid), not glyoxylic acid pharmacokinetics. |
| popPK | Ladefoged_1989 | irrelevant | 0 | 0 | The paper is a clinical review of primary hyperoxaluria and transplantation outcomes, containing no pharmacokinetic parameters or quantitative disposition data for glyoxylic acid. |
| popPK | Latta_1996 | irrelevant | 0 | 0 | The paper is a clinical case report on liver transplantation for primary hyperoxaluria type 1 and does not report pharmacokinetic parameters (CL, V, etc.) for glyoxylic acid. |
| popPK | Li_2010 | irrelevant | 0 | 0 | The paper studies Mycobacterium tuberculosis mRNA markers in tuberculosis patients and does not report pharmacokinetic parameters for glyoxylic acid. |
| popPK | Li_2011 | irrelevant | 0 | 0 | The study focuses on the biotransformation of dichloroacetate (DCA) to glyoxylate (glyoxylic acid) and reports enzyme kinetics (Km, specific activity) rather than the pharmacokinetic disposition parameters (CL, V, t1/2) of glyoxylic acid itself. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The study investigates the therapeutic effects of Zanthoxylum bungeanum on atherosclerosis in mice and mentions glyoxylate metabolism as a pathway, but does not report pharmacokinetic parameters for glyoxylic acid. |
| popPK | Ma_1995 | irrelevant | 0 | 0 | The paper studies 6-hydroxydopamine analogs and uses glyoxylic acid only as a reagent in a histofluorometric staining method, not as the subject drug for pharmacokinetic analysis. |
| popPK | Maisenbacher_2013 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of dichloroacetate (DCA), not glyoxylic acid, and glyoxylic acid is only mentioned as a metabolite of DCA. |
| popPK | Martínez-Galindo_2026 | irrelevant | 0 | 0 | The paper is a clinical review of primary hyperoxaluria and does not report quantitative pharmacokinetic parameters for glyoxylic acid. |
| popPK | Milliner_2001 | irrelevant | 0 | 0 | The paper is a clinical comparison of primary hyperoxaluria types I and II focusing on stone formation and renal outcomes, not a pharmacokinetic study of glyoxylic acid. |
| popPK | Miramón_2012 | irrelevant | 0 | 0 | The paper studies the interaction between Candida albicans and neutrophils, focusing on fungal stress responses, and does not report pharmacokinetic parameters for glyoxylic acid. |
| popPK | Monico_1999 | irrelevant | 0 | 0 | The paper is a clinical case report on hyperoxaluria and urolithiasis in children, not a pharmacokinetic study of glyoxylic acid. |
| popPK | Monico_2002 | irrelevant | 0 | 0 | The paper investigates the etiology of hyperoxaluria in children and does not report pharmacokinetic parameters (CL, V, etc.) for glyoxylic acid. |
| popPK | Nogueira_2023 | irrelevant | 0 | 0 | The study uses glyoxylic acid as a reagent to modify bovine serum albumin for in vitro characterization and feeding trials, not as a subject drug for pharmacokinetic analysis. |
| popPK | Pelosi_2012 | irrelevant | 0 | 0 | The paper is a microbiology study on Mycobacterium smegmatis gene function and does not report pharmacokinetic parameters for glyoxylic acid. |
| popPK | Prasad_2019 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study using glyoxylic acid as a chemical reagent for synthesis, not a pharmacokinetic study of glyoxylic acid. |
| popPK | Riquelme_2020 | irrelevant | 0 | 0 | The paper is a review on immunometabolism in Pseudomonas aeruginosa infection and does not report pharmacokinetic parameters for glyoxylic acid. |
| popPK | Riquelme_2020_2 | irrelevant | 0 | 0 | The paper discusses bacterial adaptation to immune signaling metabolites (including glyoxylate) in pulmonary infections, not the pharmacokinetics of glyoxylic acid. |
| popPK | Rizzetto_2010 | irrelevant | 0 | 0 | The paper is a systems biology study on yeast-immune interactions and does not report pharmacokinetic parameters for glyoxylic acid. |
| popPK | Rosowsky_1991 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro biological activity of folic acid analogues, using glyoxylic acid only as a reagent in the synthesis process, and contains no pharmacokinetic data. |
| popPK | Schürmann_1990 | irrelevant | 0 | 0 | The paper is a clinical case report on liver transplantation for primary hyperoxaluria and does not report pharmacokinetic parameters for glyoxylic acid. |
| popPK | Siegal_2011 | irrelevant | 0 | 0 | The paper is a case report and review of liver-kidney transplantation for primary hyperoxaluria type-1, focusing on clinical management and organ dysfunction rather than reporting quantitative pharmacokinetic parameters (CL, V, etc.) for glyoxylic acid. |
| popPK | Squirewell_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamics and metabolism of dichloroacetate (DCA), with glyoxylic acid (glyoxylate) mentioned only as a metabolite, and no PK parameters for glyoxylic acid are reported. |
| popPK | Stacpoole_2011 | irrelevant | 0 | 0 | The paper is a review of dichloroacetate (DCA) and its metabolite glyoxylate, not a pharmacokinetic study of glyoxylic acid as the subject drug, and contains no quantitative PK parameters for glyoxylic acid. |
| popPK | Tomlinson_1980 | irrelevant | 0 | 0 | The paper describes a histological method using glyoxylic acid as a reagent for fluorescence microscopy, not a pharmacokinetic study of glyoxylic acid. |
| popPK | Ushimoto_2025 | irrelevant | 0 | 0 | The study focuses on calcium oxalate crystal dynamics and oxidative stress markers (HO-1) in a mouse model, not the pharmacokinetic parameters (CL, V, etc.) of glyoxylic acid. |
| popPK | Valencia_2004 | irrelevant | 0 | 0 | The study is an in-vitro biochemical characterization of advanced glycation end products (AGEs) formation kinetics, not a pharmacokinetic study of glyoxylic acid. |
| popPK | Wall_2005 | irrelevant | 0 | 0 | The paper is a microbiology study on the virulence of Rhodococcus equi and the glyoxylate bypass, not a pharmacokinetic study of glyoxylic acid. |
| PGx | Wu_2025 | not_relevant | 0 | 0 | The paper investigates the effect of antidiabetic drugs on kidney stone risk using Mendelian Randomization and rat models, but does not report pharmacogenomic effects on the PK or PD parameters of glyoxylic acid itself. |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of an mRNA therapy (hAGT mRNA) and its protein product (AGT), not the pharmacokinetic parameters of glyoxylic acid itself. |
| PGx | Zhang_2013 | not_relevant | 0 | 0 | The paper investigates the metabolism of styrene, not glyoxylic acid. |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | The paper studies the pharmacology of a fungal gene (ATP2) in Candida albicans and macrophage clearance, not the pharmacokinetics of glyoxylic acid. |
| popPK | Zhao_2026 | irrelevant | 0 | 0 | The study focuses on the therapeutic efficacy of IL-10 engineered macrophages in a mouse model of nephrocalcinosis and does not report pharmacokinetic parameters for glyoxylic acid. |
| popPK | de_1976 | irrelevant | 0 | 0 | The paper uses glyoxylic acid as a reagent in a histofluorescence method (SPG) to visualize adrenergic innervation, not as a drug subject to pharmacokinetic analysis. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bglyoxylic_acid%5D&amp;body=Drug%3A%20glyoxylic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_glyoxylic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
