<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Avexitide&quot;}]"></div>

# Avexitide

- **generic name:** Avexitide
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14806](https://go.drugbank.com/drugs/DB14806) · **PubChem:** none
- **molar mass:** 3369.8 g/mol (C149H234N40O47S) — DrugBank
- **groups:** approved, investigational, withdrawn

## About

**Description.** Avexitide is under investigation in clinical trial NCT02996812 (Evaluation of Single Ascending Doses of Subcutaneous Exendin 9-39 in Patients With Post-Bariatric Hypoglycemia).

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB14806">DrugBank DB14806</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (pig), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">pig</span> | [Singh_1994_125I_Y39_exendin_4_binding](drugs/drug_avexitide/pd_Singh_1994_125I_Y39_exendin_4_binding.md) | 125I-[Y39]exendin-4 binding ← Exendin(9-39)NH2 · target-mediated drug disposition | — | Singh G et al., Use of 125I-[Y39]exendin-4 to character…, Regulatory peptides (1994) | [10.1016/0167-0115(94)90158-9](https://doi.org/10.1016/0167-0115(94)90158-9) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=avexitide).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: GLP1R (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 03:05 | 3:52 | 0/0/0 | 1/0/0 | 0/0/0 | 172,273/8,304 | einfracz / qwen3.8-27b | 1 | 1/0 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 68 matched, 64 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_7 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Tan_2020.pdf` | Tan M et al., Safety, efficacy and pharmacokinetics o…, Diabetes, obesity & metabol… (2020) | popPK | 5 | [10.1111/dom.14048](https://doi.org/10.1111/dom.14048) | [32250530](https://pubmed.ncbi.nlm.nih.gov/32250530) | The study reports qualitative PK findings (higher/sustained plasma concentrations) for avexitide in humans, but the specific quantitative disposition parameters (CL, V, t1/2) are not present in the provided text. |
| `Craig_2018.pdf` | Craig CM et al., Efficacy and pharmacokinetics of subcut…, Diabetes, obesity & metabol… (2018) | pd | 5 | [10.1111/dom.13078](https://doi.org/10.1111/dom.13078) | [28776922](https://www.ncbi.nlm.nih.gov/pubmed/28776922) | metadata signals extractable PD data (exposure-response) |
| `Ma_2005.pdf` | Ma X et al., Glucagon stimulates exocytosis in mouse…, Molecular endocrinology (Ba… (2005) | pd | 4 | [10.1210/me.2004-0059](https://doi.org/10.1210/me.2004-0059) | [15459251](https://www.ncbi.nlm.nih.gov/pubmed/15459251) | metadata signals extractable PD data (EC50) |
| `Schepp_1994.pdf` | Schepp W et al., Exendin-4 and exendin-(9-39)NH2: agonis…, European journal of pharmac… (1994) | pd | 4 | [10.1016/0922-4106(94)90085-x](https://doi.org/10.1016/0922-4106(94)90085-x) | [7851494](https://www.ncbi.nlm.nih.gov/pubmed/7851494) | metadata signals extractable PD data (EC50) |
| `Schepp_1996.pdf` | Schepp W et al., Oxyntomodulin: a cAMP-dependent stimulu…, Digestion (1996) | pd | 4 | [10.1159/000201367](https://doi.org/10.1159/000201367) | [8913701](https://www.ncbi.nlm.nih.gov/pubmed/8913701) | metadata signals extractable PD data (EC50) |
| `Skoglund_2000.pdf` | Skoglund G et al., Glucagon-like peptide 1 stimulates insu…, Diabetes (2000) | pd | 4 | [10.2337/diabetes.49.7.1156](https://doi.org/10.2337/diabetes.49.7.1156) | [10909973](https://www.ncbi.nlm.nih.gov/pubmed/10909973) | metadata signals extractable PD data (EC50) |
| `Wheeler_1995.pdf` | Wheeler MB et al., Functional expression of the rat pancre…, Endocrinology (1995) | pd | 4 | [10.1210/endo.136.10.7664683](https://doi.org/10.1210/endo.136.10.7664683) | [7664683](https://www.ncbi.nlm.nih.gov/pubmed/7664683) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-12 03:05 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ayachi_2005 | irrelevant | 0 | 0 | The paper studies the mechanism of glicentin/GLP-1 on smooth muscle cells, not the pharmacokinetics of avexitide. |
| popPK | Baggio_2000 | irrelevant | 0 | 0 | The paper studies glucose metabolism and incretin effects in mice using exendin-9-39, not the pharmacokinetics of avexitide. |
| popPK | Bojanowska_2011 | irrelevant | 0 | 0 | The paper studies exendin-4 and AM 251 in rats, not avexitide. |
| popPK | Brom_2012 | irrelevant | 0 | 0 | The study investigates radiolabeled exendins (GLP-1 analogs) for targeting insulinomas in mice, and avexitide is not the subject drug. |
| popPK | Burcelin_2001 | irrelevant | 0 | 0 | The paper studies GLP-1 and glucose homeostasis in mice and does not involve avexitide or its pharmacokinetics. |
| popPK | Chambers_2011 | irrelevant | 0 | 0 | The paper focuses on metabolic and endocrine changes (glucose, insulin, GLP-1) following gastric surgery in rats and does not mention avexitide or report any pharmacokinetic parameters for it. |
| popPK | Craig_2018 | irrelevant | 0 | 0 | The paper studies exendin-9-39, not avexitide. |
| popPK | Craig_2026 | irrelevant | 1 | 0 | This is a clinical efficacy and safety study reporting hypoglycemia event rates and QOL outcomes, containing no quantitative pharmacokinetic parameters (CL, V, half-life, etc.) for avexitide. |
| popPK | Dakin_2001 | irrelevant | 0 | 0 | The paper studies oxyntomodulin's effect on food intake in rats and does not involve avexitide. |
| popPK | Deganutti_2022 | irrelevant | 0 | 0 | The paper is an in-vitro/mechanistic study focusing on GLP-1R structure and G-protein coupling dynamics, not avexitide pharmacokinetics, and does not report PK parameters for the drug. |
| popPK | Gasbjerg_2021 | irrelevant | 0 | 0 | The paper is a review of exendin(9-39)NH2, which is a GLP-1 receptor antagonist, not avexitide (a GIP antagonist); the drugs are different. |
| popPK | Ghadieh_2018 | irrelevant | 0 | 0 | The study focuses on exenatide (not avexitide) and its mechanism of action on CEACAM1 expression, not on the pharmacokinetics of avexitide. |
| popPK | Ghanem_2016 | irrelevant | 0 | 0 | The paper is a preclinical study on CEACAM2 and GLP-1 in mice and does not involve the drug avexitide. |
| popPK | Gremlich_1995 | irrelevant | 0 | 0 | The paper focuses on the cloning and characterization of the GIP receptor, not on the pharmacokinetics of avexitide. |
| popPK | Ionut_2008 | irrelevant | 0 | 0 | The study investigates the metabolic effects of exenatide in dogs and does not report pharmacokinetic parameters for avexitide. |
| popPK | Kimura_2017 | irrelevant | 0 | 0 | The study focuses on the imaging of exendin(9-39) derivatives for insulinoma detection and does not involve the drug avexitide. |
| popPK | Kimura_2017_2 | irrelevant | 0 | 0 | The paper studies an exendin-4 derivative for imaging, not avexitide pharmacokinetics. |
| popPK | Li_2018 | irrelevant | 0 | 0 | The study investigates glutazumab, a different drug, and does not contain data for avexitide. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper investigates the effects of *Limosilactobacillus reuteri* and chenodeoxycholic acid on Parkinson's disease models and contains no data for avexitide. |
| popPK | Ma_2005 | irrelevant | 0 | 0 | The paper focuses on the mechanism of glucagon action on pancreatic alpha-cells and does not study avexitide or report its pharmacokinetic parameters. |
| popPK | Meurer_1999 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of exendin(9-39), not avexitide. |
| popPK | Ng_2018 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for exendin-(9-39), not avexitide. |
| popPK | Nyström_2005 | irrelevant | 0 | 0 | The paper investigates the pharmacodynamic vascular effects of GLP-1 in rats and does not study avexitide or report any pharmacokinetic parameters. |
| popPK | Näslund_2002 | irrelevant | 0 | 0 | The study investigates LY315902 (a GLP-1 analogue), not avexitide. |
| popPK | Page_2018 | irrelevant | 0 | 0 | The paper is a study on the interaction of GLP-1 and Ghrelin in glucose tolerance using ghrelin and Exendin-9(39), containing no mention or data for avexitide. |
| popPK | Qi_2025 | irrelevant | 0 | 0 | The paper is a study on neuroinflammation in mice and does not involve avexitide or its pharmacokinetics. |
| popPK | Rylova_2016 | irrelevant | 0 | 0 | The paper focuses on GLP-1 receptor ligands (Exendin-4, Ex(9-39)) for imaging and does not study the drug avexitide. |
| popPK | Salling_2012 | irrelevant | 0 | 0 | The study investigates the cardioprotective effects of curaglutide in an isolated rat heart model, not the pharmacokinetics of avexitide. |
| popPK | Schepp_1994 | irrelevant | 0 | 0 | The study investigates exendin-4's pharmacological activity on rat parietal cells and is unrelated to avexitide or its pharmacokinetics. |
| popPK | Schepp_1996 | irrelevant | 0 | 0 | The paper studies oxyntomodulin in rat parietal cells, not avexitide pharmacokinetics. |
| popPK | Serre_1998 | irrelevant | 0 | 0 | The paper studies exendin-(9-39) as a GLP-1 receptor antagonist in murine beta-cells, not the pharmacokinetics of avexitide. |
| popPK | Shah_2019 | irrelevant | 0 | 0 | The study measures insulin clearance in humans and does not involve avexitide. |
| popPK | Singh_1994 | irrelevant | 0 | 0 | The study focuses on receptor binding characteristics of exendin-4 in guinea pigs, not the pharmacokinetics of avexitide. |
| popPK | Skoglund_2000 | irrelevant | 0 | 0 | The paper investigates GLP-1 effects on insulin gene transcription in rat cells and does not involve avexitide or any pharmacokinetic modeling. |
| popPK | Suga_2000 | irrelevant | 0 | 0 | The study investigates the electrophysiological mechanism of GLP-1 in rat pancreatic beta-cells and does not involve avexitide or pharmacokinetic parameters. |
| popPK | Tan_2020 | relevant | 5 | 0 | The study reports qualitative PK findings (higher/sustained plasma concentrations) for avexitide in humans, but the specific quantitative disposition parameters (CL, V, t1/2) are not present in the provided text. |
| popPK | Thorens_1993 | irrelevant | 0 | 0 | The paper studies exendin-4 and exendin-(9-39) in vitro, not avexitide. |
| popPK | Wang_1995 | irrelevant | 0 | 0 | The paper studies the pharmacodynamics of GLP-1 in rats, not the pharmacokinetics of avexitide. |
| popPK | Waser_2011 | irrelevant | 0 | 0 | The paper investigates the binding affinity of exendin(9-39) to GLP-1 receptors using radiolabelled tracers in vitro, and does not report pharmacokinetic parameters for avexitide. |
| popPK | Wheeler_1995 | irrelevant | 0 | 0 | The paper investigates the GIP receptor in rat cells, not the pharmacokinetics of avexitide. |
| popPK | Wu_2026 | irrelevant | 0 | 0 | The paper studies semaglutide and pioglitazone in mice and cell lines, with no mention of avexitide or its pharmacokinetics. |
| popPK | Xu_2017 | irrelevant | 0 | 0 | The study focuses on the pharmacological effects of morroniside on GLP-1 receptors in rats and in vitro models, not the pharmacokinetics of avexitide. |
| popPK | Zhou_2021 | irrelevant | 0 | 0 | The paper studies GLP-1 receptor agonists (AX18), not avexitide. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bavexitide%5D&amp;body=Drug%3A%20avexitide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_avexitide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
