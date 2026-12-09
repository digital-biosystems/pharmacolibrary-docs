<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C01D&quot;,&quot;href&quot;:&quot;atc/C01D.md&quot;},{&quot;label&quot;:&quot;nesiritide&quot;}]"></div>

# nesiritide

- **generic name:** nesiritide
- **ATC codes:** `C01DX19`
- **DrugBank:** [DB04899](https://go.drugbank.com/drugs/DB04899) · **PubChem:** none
- **groups:** approved, investigational, withdrawn

## About

Nesiritide is a recombinant form of human brain natriuretic peptide used to treat conditions like cardiac asthma and congestive heart failure. It is administered via intravenous injection as a lyophilized powder for solution. The drug has been withdrawn due to clinical studies failing to demonstrate benefit over placebo in reducing mortality or re-hospitalizations.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q6997373](https://www.wikidata.org/wiki/Q6997373), [Wikipedia](https://en.wikipedia.org/wiki/Nesiritide?oldid=1330108346) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states bnp1, bnp2, bnp3</sub> | [Yu_2025_nlmixr2lib_doxorubicin_trastuzumab](drugs/drug_nesiritide/Nesiritide_Yu2025_nlmixr2lib_doxorubicin_trastuzumab.md) | — | nonlinear / manual (no model) | 0 | Yu (2025) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Yeung_1991_cGMP](drugs/drug_nesiritide/pd_Yeung_1991_cGMP.md) | cyclic GMP ← brain natriuretic peptide · direct Emax (saturable) effect | — | Yeung VT et al., Binding of brain and atrial natriuretic…, Journal of neurochemistry (1991) | [10.1111/j.1471-4159.1991.tb02068.x](https://doi.org/10.1111/j.1471-4159.1991.tb02068.x) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=nesiritide).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: NPR1 (binder), NPR2 (unknown), NPR3 (unknown).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-10-06 10:58 | 8:13 | 1/0/0 | 1/0/0 | 0/0/0 | 311,043/7,531 | ollama / qwen3.8:27b-mtp-q8_0 | 40 | 10/62 | 39/1 | 0 |

## Coverage

- **PubMed hits:** 292 matched, 160 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_9 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Hill_1994.pdf` | Hill NS et al., Brain natriuretic peptide: possible rol…, The American journal of phy… (1994) | pd | 4 | [10.1152/ajplung.1994.266.3.L308](https://doi.org/10.1152/ajplung.1994.266.3.L308) | [8166300](https://www.ncbi.nlm.nih.gov/pubmed/8166300) | metadata signals extractable PD data (IC50) |
| `Kambayashi_1990.pdf` | Kambayashi Y et al., Biological characterization of human br…, Biochemical and biophysical… (1990) | pd | 4 | [10.1016/s0006-291x(05)80077-4](https://doi.org/10.1016/s0006-291x(05)80077-4) | [2260971](https://www.ncbi.nlm.nih.gov/pubmed/2260971) | metadata signals extractable PD data (IC50) |
| `Khurana_1993.pdf` | Khurana ML et al., Receptor-mediated stimulatory effect of…, Endocrinology (1993) | pd | 4 | [10.1210/endo.133.5.8404664](https://doi.org/10.1210/endo.133.5.8404664) | [8404664](https://www.ncbi.nlm.nih.gov/pubmed/8404664) | metadata signals extractable PD data (EC50) |
| `Nakagawa_1995.pdf` | Nakagawa M et al., Preparation of a monoclonal antibody ag…, Clinical and experimental p… (1995) | pd | 4 | [10.1111/j.1440-1681.1995.tb02874.x](https://doi.org/10.1111/j.1440-1681.1995.tb02874.x) | [9072348](https://www.ncbi.nlm.nih.gov/pubmed/9072348) | metadata signals extractable PD data (IC50) |
| `Oehlenschlager_1989.pdf` | Oehlenschlager WF et al., Atrial and brain natriuretic peptides s…, European journal of pharmac… (1989) | pd | 4 | [10.1016/0014-2999(89)90838-8](https://doi.org/10.1016/0014-2999(89)90838-8) | [2542042](https://www.ncbi.nlm.nih.gov/pubmed/2542042) | metadata signals extractable PD data (IC50) |
| `Robert_2001.pdf` | Robert P et al., EDG1 receptor stimulation leads to card…, Journal of molecular and ce… (2001) | pd | 4 | [10.1006/jmcc.2001.1433](https://doi.org/10.1006/jmcc.2001.1433) | [11549339](https://www.ncbi.nlm.nih.gov/pubmed/11549339) | metadata signals extractable PD data (EC50) |
| `Soleh_2014.pdf` | Soleh MT et al., A rapid and cost-effective method of pr…, Biotechnology letters (2014) | pd | 4 | [10.1007/s10529-013-1341-0](https://doi.org/10.1007/s10529-013-1341-0) | [24101238](https://www.ncbi.nlm.nih.gov/pubmed/24101238) | metadata signals extractable PD data (EC50) |
| `Takagi_1993.pdf` | Takagi K et al., Relaxant effects of brain natriuretic p…, Clinical and experimental p… (1993) | pd | 4 | [10.1111/j.1440-1681.1993.tb01676.x](https://doi.org/10.1111/j.1440-1681.1993.tb01676.x) | [8387413](https://www.ncbi.nlm.nih.gov/pubmed/8387413) | metadata signals extractable PD data (EC50) |
| `Yandle_1993.pdf` | Yandle TG et al., Assay of brain natriuretic peptide (BNP…, The Journal of clinical end… (1993) | pd | 4 | [10.1210/jcem.76.4.8473392](https://doi.org/10.1210/jcem.76.4.8473392) | [8473392](https://www.ncbi.nlm.nih.gov/pubmed/8473392) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-10-06 10:55 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abdallah_2026 | irrelevant | 0 | 0 | The paper is a review on biogenic nanoparticles for antibiotic resistance and does not contain any pharmacokinetic data for nesiritide. |
| PD | Abdallah_2026 | not_relevant | 0 | 0 | The paper is a review on biogenic nanoparticles for antibiotic resistance and does not mention nesiritide or report any pharmacodynamic parameters. |
| PGx | Abuzaanona_2017 | not_relevant | 2 | 0 | The text is a review summary that mentions nesiritide and the potential for genetic impacts on PK/PD but does not report specific quantitative pharmacogenomic effects or fitted parameters. |
| PGx | Ain_2025 | not_relevant | 0 | 0 | The paper investigates the pharmacogenomic response to empagliflozin, not nesiritide. |
| popPK | Alonso-Vega_2021 | irrelevant | 0 | 0 | The paper is a study design for Chagas disease treatment using benznidazole and nifurtimox, and does not involve nesiritide. |
| PD | Alonso-Vega_2021 | not_relevant | 0 | 0 | The paper is a study protocol for a clinical trial involving benznidazole and nifurtimox, not nesiritide, and does not report any pharmacodynamic or exposure-response data. |
| popPK | Andrinopoulou_2015 | irrelevant | 0 | 0 | The paper focuses on dynamic prediction of outcomes in aortic stenosis using BNP data and does not involve nesiritide or its pharmacokinetics. |
| PD | Bachmann_2019 | not_relevant | 0 | 0 | The paper investigates the effect of testosterone on natriuretic peptide levels, not the pharmacodynamics of nesiritide. |
| popPK | Bianco_2020 | irrelevant | 0 | 0 | The study is a retrospective analysis of QT interval prolongation in COVID-19 patients and does not report pharmacokinetic parameters for nesiritide. |
| PD | Bianco_2020 | not_relevant | 0 | 0 | The paper is a retrospective clinical study on QTc prolongation in COVID-19 patients and does not report any pharmacodynamic or exposure-response analysis for nesiritide. |
| PD | Brojakowska_2023 | not_relevant | 0 | 0 | The paper investigates radiation dose-response relationships in mice, not the pharmacodynamics of the drug nesiritide. |
| popPK | Cabré_2026 | irrelevant | 0 | 0 | The paper is a narrative review of cardiovascular pharmacotherapy and does not report quantitative pharmacokinetic parameters for nesiritide. |
| PD | Cabré_2026 | not_relevant | 0 | 0 | The paper is a narrative review of cardiovascular pharmacotherapy and does not report any specific pharmacodynamic or exposure-response data for nesiritide. |
| PGx | Cao_2024 | not_relevant | 0 | 0 | The paper analyzes serum biomarkers in COVID-19 patients and does not mention nesiritide or any pharmacogenomic effects on its PK/PD. |
| PD | Cao_2026 | not_relevant | 0 | 0 | The paper studies mavacamten, not nesiritide, and reports clinical outcomes rather than a pharmacodynamic exposure-response model. |
| popPK | Cermak_1996 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiology investigation of natriuretic peptides on rat mesangial cells and does not report pharmacokinetic parameters for nesiritide. |
| popPK | Chrysant_2017 | irrelevant | 0 | 0 | The paper discusses the pharmacokinetics and pharmacodynamics of LCZ-696 (sacubitril/valsartan), not nesiritide. |
| PD | Chrysant_2017 | not_relevant | 0 | 0 | The text is a qualitative introduction/review of LCZ-696 (sacubitril/valsartan) and does not contain any numeric PD parameters, concentration-effect curves, or specific exposure-response data for nesiritide. |
| PGx | Cipriani_2022 | not_relevant | 0 | 0 | The paper investigates the prognostic significance of low QRS voltages in cardiac amyloidosis and does not mention nesiritide or any pharmacokinetic/pharmacodynamic parameters. |
| popPK | Dabour_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of doxorubicin and pharmacodynamics of GDF15/NT-proBNP, with no data or mention of nesiritide. |
| popPK | Dahrouj_2013 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of natriuretic peptides on retinal barrier function and does not report pharmacokinetic parameters for nesiritide. |
| PD | Dahrouj_2013 | not_relevant | 0 | 0 | The paper investigates the effect of natriuretic peptides (ANP, BNP, CNP) on RPE barrier function, not nesiritide. |
| PGx | Dickey_2008 | not_relevant | 0 | 0 | The paper describes the design and receptor binding properties of novel synthetic natriuretic peptides, not the pharmacogenomics of nesiritide. |
| PGx | Dickey_2010 | not_relevant | 0 | 0 | The paper investigates the molecular binding properties of engineered BNP variants to receptors, not the effect of human genetic variants on the pharmacokinetics or pharmacodynamics of nesiritide. |
| popPK | Ding_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for vancomycin, not nesiritide. |
| PD | Ding_2026 | not_relevant | 0 | 0 | The paper reports a population pharmacokinetic (PK) model for vancomycin, not nesiritide, and contains no pharmacodynamic (PD) or exposure-response analysis. |
| PD | Dou_2024 | not_relevant | 0 | 0 | The paper investigates the pharmacological effects of black ginseng on heart failure in rats and does not mention nesiritide or report any exposure-response or dose-response PD parameters for it. |
| popPK | El-Mowafy_2007 | irrelevant | 0 | 0 | The paper investigates the mechanism of resveratrol and estradiol on guanylyl cyclase in human coronary cells and does not involve nesiritide pharmacokinetics. |
| PD | El-Mowafy_2007 | not_relevant | 0 | 0 | The paper investigates the pharmacology of resveratrol and estradiol, not nesiritide. |
| popPK | Fontana_2026 | irrelevant | 0 | 0 | The paper reports pharmacokinetic/pharmacodynamic parameters for vutrisiran (an RNAi therapeutic), not nesiritide. |
| PD | Fridkin_2011 | not_relevant | 0 | 0 | The paper reports in vitro binding affinities (IC50) for somatostatin and BNP analogs, not nesiritide, and does not contain any pharmacodynamic or exposure-response analysis. |
| PD | Furukawa_2017 | not_relevant | 0 | 0 | The paper is an observational cohort study analyzing the association between endogenous BNP levels and renal function in diabetic patients, not a pharmacodynamic study of the drug nesiritide. |
| popPK | Gardner_2022 | irrelevant | 0 | 0 | The study investigates the correlation between BNP levels and growth factors in infants and does not report pharmacokinetic parameters for nesiritide. |
| popPK | Gower_2006 | irrelevant | 0 | 0 | The study investigates natriuretic peptide receptor binding and signaling in rat gastric cells, not the pharmacokinetics of nesiritide. |
| PD | Gower_2006 | not_relevant | 0 | 0 | The paper studies ANP/BNP/CNP receptor binding and signaling in gastric cells, not nesiritide pharmacodynamics. |
| popPK | Guslits_2021 | irrelevant | 0 | 0 | The study evaluates BNP as a biomarker for clinical outcome in infants with congenital diaphragmatic hernia and does not report pharmacokinetic parameters for nesiritide. |
| popPK | Hachamovitch_2015 | irrelevant | 0 | 0 | The paper is a clinical trial analyzing prognostic value of I-123 mIBG imaging for ICD candidates and does not report pharmacokinetic parameters for nesiritide. |
| PGx | Hahn_2022 | not_relevant | 0 | 0 | The paper investigates the genetic determinants of endogenous natriuretic peptide (BNP/NT-proBNP) levels, not the pharmacokinetics or pharmacodynamics of the drug nesiritide. |
| PD | Hellmann_2020 | not_relevant | 0 | 0 | The paper analyzes the effect of genetic polymorphisms on cardiac biomarker concentrations in patients treated with doxorubicin, not nesiritide, and does not report any exposure-response or dose-response PD parameters. |
| PGx | Hellmann_2020 | not_relevant | 0 | 0 | The paper investigates the pharmacogenomics of doxorubicin, not nesiritide. |
| popPK | Hernández_1994 | irrelevant | 0 | 0 | The study investigates second messenger responses (cGMP accumulation) in guinea-pig cerebellar slices and does not report pharmacokinetic parameters for nesiritide. |
| PD | Hernández_1994 | not_relevant | 0 | 0 | The paper studies natriuretic peptides (ANP, BNP, CNP) in guinea-pig cerebellar slices, not nesiritide, and does not report any PD relationship for the target drug. |
| PD | Hill_1994 | not_relevant | 0 | 0 | The paper studies brain natriuretic peptide (BNP) in rats, not the drug nesiritide, and does not report a PD relationship for nesiritide. |
| popPK | Hill_2020 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ambrisentan, not nesiritide. |
| PD | Hill_2020 | not_relevant | 0 | 0 | The paper studies ambrisentan, not nesiritide. |
| popPK | Hu_2025 | irrelevant | 0 | 0 | The study focuses on pharmacokinetic modeling of vancomycin, not nesiritide. |
| popPK | Hussain_2019 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of natriuretic peptides on pulmonary artery rings, not a pharmacokinetic study of nesiritide. |
| PD | Hussain_2019 | not_relevant | 0 | 0 | The paper reports PD parameters for ANP and BNP, but does not report any data or parameters for nesiritide. |
| popPK | Israni_2026 | irrelevant | 0 | 0 | The paper is a review of anti-inflammatory compounds and does not mention nesiritide or report any pharmacokinetic parameters. |
| PD | Israni_2026 | not_relevant | 0 | 0 | The paper is a review on natural anti-inflammatory compounds and does not mention nesiritide or report any pharmacodynamic parameters for it. |
| PGx | Jia_2023 | not_relevant | 0 | 0 | The paper studies the effect of Nprc gene deletion on exercise performance in mice and does not involve the drug nesiritide or its pharmacokinetic/pharmacodynamic parameters. |
| PGx | Jonas_2017 | not_relevant | 0 | 0 | The paper investigates the signaling mechanisms of C-type natriuretic peptide (CNP) in GH3 cells, not the pharmacokinetics or pharmacodynamics of the drug nesiritide in humans or animal models. |
| PGx | Karmacharya_2019 | not_relevant | 0 | 0 | The paper studies gut microbiota in Bengal tigers and contains no information regarding nesiritide or human pharmacogenomics. |
| popPK | Karpińska_2024 | irrelevant | 0 | 0 | The paper is an ecological study on bird distribution in forests and contains no pharmacokinetic data for nesiritide. |
| popPK | Kassem_2021 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of candesartan, not nesiritide. |
| PD | Kassem_2021 | not_relevant | 0 | 0 | The paper reports a population pharmacokinetic (PK) model for candesartan, not nesiritide, and does not include a pharmacodynamic (PD) or exposure-response model. |
| popPK | Katoli_2010 | irrelevant | 0 | 0 | The study investigates natriuretic peptide receptor pharmacology in corneal epithelium and does not report pharmacokinetic parameters for nesiritide. |
| PD | Katoli_2010 | not_relevant | 0 | 0 | The paper studies natriuretic peptides (CNP, ANP, BNP) in corneal cells, not nesiritide. |
| popPK | Khurana_1993 | irrelevant | 0 | 0 | no_text gate: only 236 chars of text extracted (&lt; 400) |
| PD | Khurana_1993 | not_relevant | 0 | 0 | The paper investigates the effect of natriuretic peptides on testosterone production in mouse Leydig cells and does not mention nesiritide or report any pharmacodynamic parameters for it. |
| popPK | Kimura_2007 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ANP and BNP, not nesiritide. |
| popPK | Koomen_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of atrasentan, not nesiritide. |
| PD | Koomen_2021 | not_relevant | 0 | 0 |  |
| popPK | Krause_2017 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for selexipag and its metabolite ACT-333679, not nesiritide. |
| popPK | Krischke_2016 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of doxorubicin, not nesiritide. |
| PD | Krischke_2016 | not_relevant | 0 | 0 | The paper studies doxorubicin, not nesiritide, and reports no extractable PD parameters for the target drug. |
| popPK | Kroll_2007 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of NT-proBNP and BNP, not nesiritide. |
| PGx | Lanfear_2010 | not_relevant | 0 | 0 | The paper is a review that mentions pharmacogenetic studies of nesiritide are "currently underway" but does not report any specific results, data, or effect sizes. |
| popPK | Lara_2026 | irrelevant | 0 | 0 | The paper is an epidemiological study on omega-3 fatty acids and atrial fibrillation biomarkers, containing no data on nesiritide pharmacokinetics. |
| popPK | Lawrence_2018 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy of treprostinil, not the pharmacokinetics of nesiritide. |
| PD | Li_2020 | not_relevant | 0 | 0 | The paper studies the quality of Astragali Radix (a herbal medicine) and does not involve nesiritide or report any pharmacodynamic parameters for it. |
| popPK | Li_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for dexamethasone, not nesiritide. |
| PD | Li_2023 | not_relevant | 0 | 0 | The paper reports population pharmacokinetics (PK) of dexamethasone, not nesiritide, and contains no pharmacodynamic (PD) or exposure-response analysis. |
| popPK | Liang_2007 | irrelevant | 0 | 0 | The study investigates the mechanistic effects of BNP on cholesterol biosynthesis in human adrenocortical cells and does not report pharmacokinetic parameters for nesiritide. |
| PD | Liang_2007 | not_relevant | 0 | 0 | The paper studies B-type natriuretic peptide (BNP) in cell culture, not the drug nesiritide, and does not report a pharmacokinetic or population pharmacodynamic model for nesiritide. |
| PGx | Liu_2022 | not_relevant | 0 | 0 | The paper investigates cardiac toxicity associated with chemotherapy (anthracyclines) and does not mention nesiritide. |
| PD | Liu_2025 | not_relevant | 0 | 0 | The paper analyzes the association between the Systemic Immune-Inflammatory Index (SII) and cardiac biomarkers in a general population cohort; it does not involve the drug nesiritide or any pharmacodynamic modeling. |
| popPK | Loss_2024 | irrelevant | 0 | 0 | The study focuses on BNP levels and clinical outcomes in pediatric heart failure and does not report pharmacokinetic parameters for nesiritide. |
| PD | Lu_2022 | not_relevant | 0 | 0 | The paper investigates the pharmacodynamics of Aidi injection (ADI) and Doxorubicin (DOX), not nesiritide. |
| PGx | Maimaitiming_2010 | not_relevant | 0 | 0 | The paper studies the association between NPPA/NPPB variants and blood pressure/kidney outcomes in a general population, and does not involve the drug nesiritide or its pharmacokinetics/pharmacodynamics. |
| popPK | Makhaeva_2025 | irrelevant | 0 | 0 | The paper studies ferrocene derivatives for Alzheimer's disease and does not mention nesiritide or any pharmacokinetic parameters. |
| PD | Makhaeva_2025 | not_relevant | 0 | 0 | The paper studies ferrocene derivatives for Alzheimer's disease and does not mention nesiritide or report any pharmacodynamic/exposure-response data for it. |
| popPK | Matera_2011 | irrelevant | 0 | 0 | The study investigates the pharmacological mechanism of BNP on bronchial tone in vitro and does not report pharmacokinetic parameters for nesiritide. |
| PD | Matera_2011 | not_relevant | 0 | 0 | The paper investigates the pharmacology of brain natriuretic peptide (BNP), not nesiritide, and does not report any exposure-response or dose-response relationship for nesiritide. |
| popPK | McArdle_1993 | irrelevant | 0 | 0 | The paper studies cGMP production in pituitary cells in response to natriuretic peptides and is not a pharmacokinetic study of nesiritide. |
| PD | McArdle_1993 | not_relevant | 0 | 0 | The paper studies C-type natriuretic peptide (CNP) and GnRH in pituitary cells, not nesiritide. |
| PD | McGregor_1990 | not_relevant | 2 | 1 | The study reports qualitative effects and PK parameters (MCR, t1/2) for a single fixed dose of BNP, but does not provide a dose-response curve or numeric PD parameters (Emax, EC50) for nesiritide. |
| PGx | Meirhaeghe_2007 | not_relevant | 0 | 0 | The paper investigates the association between a BNP gene polymorphism and type 2 diabetes risk, not the pharmacokinetics or pharmacodynamics of the drug nesiritide. |
| popPK | Mody_2023 | irrelevant | 0 | 0 | The study focuses on doxorubicin and dexrazoxane, not nesiritide. |
| PD | Mody_2023 | not_relevant | 0 | 0 | The paper reports PD parameters for doxorubicin and dexrazoxane, not nesiritide. |
| popPK | Mohammed_2025 | irrelevant | 0 | 0 | The paper investigates sphingolipids as biomarkers for doxorubicin-induced cardiotoxicity and does not study nesiritide or report any pharmacokinetic parameters for it. |
| popPK | Mohammed_2025_2 | irrelevant | 0 | 0 | The paper investigates sphingolipid biomarkers for doxorubicin-induced cardiotoxicity and does not mention nesiritide or report any pharmacokinetic parameters for it. |
| popPK | Müller_2013 | irrelevant | 0 | 0 | The paper is a statistical review of Bayesian nonparametric inference methods and contains no pharmacokinetic data for nesiritide. |
| PD | Nakagawa_1995 | not_relevant | 0 | 0 | The paper describes the preparation of a monoclonal antibody and radioimmunoassay for mouse BNP and its tissue distribution, containing no pharmacodynamic or exposure-response analysis for nesiritide. |
| popPK | Nakashima_2022 | irrelevant | 0 | 0 | The study investigates the effect of luseogliflozin on estimated plasma volume in heart failure patients and does not involve nesiritide or report its pharmacokinetic parameters. |
| popPK | Narayan_2017 | irrelevant | 0 | 0 | The study evaluates cardiotoxicity of sunitinib in renal cell carcinoma patients and does not report pharmacokinetic parameters for nesiritide. |
| PGx | Nishimura_2016 | not_relevant | 0 | 0 | The paper investigates the pharmacogenomics of PDE-5 inhibitors in pulmonary hypertension, not nesiritide. |
| PD | Oehlenschlager_1989 | not_relevant | 0 | 0 | The paper is a receptor binding study on ANP and BNP in rats and does not involve nesiritide or report any pharmacodynamic exposure-response or dose-response parameters. |
| PD | Ohyama_1992 | not_relevant | 0 | 0 | The paper studies the antagonist HS-142-1 and does not report any pharmacodynamic or exposure-response data for nesiritide. |
| PGx | Okamoto_2013 | not_relevant | 0 | 0 | The paper studies carvedilol, not nesiritide. |
| popPK | Okamoto_2025 | irrelevant | 0 | 0 | The paper investigates the renoprotective effects of SGLT2 inhibitors in Fabry disease and does not report any pharmacokinetic parameters for nesiritide. |
| popPK | Petersen_2026 | irrelevant | 0 | 0 | The paper is a plasma proteomic study of myocardial infarction patients and does not report pharmacokinetic parameters for nesiritide. |
| popPK | Pichon_2005 | irrelevant | 0 | 0 | The study focuses on BNP as a biomarker for cardiotoxicity of anthracyclines and does not report pharmacokinetic parameters for nesiritide. |
| popPK | Portella_2021 | irrelevant | 0 | 0 | The paper describes a high-content screening method for anti-Trypanosoma cruzi drugs and does not involve nesiritide or any pharmacokinetic parameters. |
| PD | Portella_2021 | not_relevant | 0 | 0 | The paper focuses on anti-Trypanosoma cruzi drug discovery and cardiotoxicity screening in hiPSC-CMs, and does not mention or analyze nesiritide. |
| popPK | Prathapan_2013 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of a plant extract on cardiac hypertrophy and does not involve nesiritide or its pharmacokinetics. |
| PD | Prathapan_2013 | not_relevant | 0 | 0 | The paper studies a plant extract (Boerhaavia diffusa) and does not report any pharmacodynamic or exposure-response data for the drug nesiritide. |
| PGx | Prickett_2018 | not_relevant | 0 | 0 | The paper studies natriuretic peptides (BNP/CNP) and their genetic variants, not the pharmacokinetics or pharmacodynamics of the drug nesiritide. |
| PGx | Prickett_2019 | not_relevant | 0 | 0 | The paper studies endogenous natriuretic peptides and cardiovascular health in healthy subjects, not the pharmacokinetics or pharmacodynamics of the drug nesiritide. |
| PGx | Prickett_2023 | not_relevant | 0 | 0 | The paper studies natriuretic peptides as biomarkers for cardiovascular risk and does not involve the drug nesiritide. |
| PGx | Prickett_2025 | not_relevant | 0 | 0 | The paper studies endogenous natriuretic peptides and metabolic health, not the pharmacokinetics or pharmacodynamics of the drug nesiritide. |
| popPK | Ranasinghe_2025 | irrelevant | 0 | 0 | The paper is a systematic review of biomarkers for diabetic cardiomyopathy and does not involve nesiritide or pharmacokinetic modeling. |
| PD | Ranasinghe_2025 | not_relevant | 0 | 0 | The paper is a systematic review and meta-analysis of biomarkers in diabetic cardiomyopathy and does not report any pharmacodynamic or exposure-response data for nesiritide. |
| popPK | Robert_2001 | irrelevant | 0 | 0 | no_text gate: only 79 chars of text extracted (&lt; 400) |
| PD | Robert_2001 | not_relevant | 0 | 0 | The paper focuses on EDG1 receptor stimulation in rat neonatal myocytes and does not mention nesiritide or report any pharmacodynamic or exposure-response data for it. |
| popPK | Robinson_2011 | irrelevant | 0 | 0 | The study investigates the mechanism of action of Gö6976 on guanylyl cyclases in vitro and does not report pharmacokinetic parameters for nesiritide. |
| PD | Robinson_2011 | not_relevant | 0 | 0 | The paper investigates the mechanism of action of Gö6976 on guanylyl cyclases and does not report any pharmacodynamic or exposure-response data for nesiritide. |
| popPK | Roman_2026 | irrelevant | 0 | 0 | The study evaluates sodium valproate, not nesiritide, and focuses on myocardial injury mechanisms rather than pharmacokinetics. |
| PD | Roman_2026 | not_relevant | 0 | 0 | The paper evaluates sodium valproate, not nesiritide, and focuses on mechanistic omics and dose-finding for toxicity rather than quantitative pharmacodynamic modeling. |
| popPK | Rothman_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and efficacy of imatinib, not nesiritide. |
| popPK | Sabina_2024 | irrelevant | 0 | 0 | The paper is a review of finerenone, a different drug, and does not contain any pharmacokinetic data for nesiritide. |
| PD | Sabina_2024 | not_relevant | 0 | 0 | The paper is a scoping review of finerenone (not nesiritide) and contains no pharmacodynamic modeling, exposure-response analysis, or numeric PD parameters. |
| PGx | Safranow_2009 | not_relevant | 0 | 0 | The paper investigates TNF-alpha levels in CAD patients and does not mention nesiritide or its pharmacokinetics/pharmacodynamics. |
| popPK | Sandeep_2020 | irrelevant | 0 | 0 | The paper evaluates right ventricular function in tetralogy of Fallot patients and does not involve nesiritide or pharmacokinetic parameters. |
| PD | Sandeep_2020 | not_relevant | 0 | 0 | The paper evaluates right ventricular-pulmonary artery coupling in post-operative Tetralogy of Fallot patients and does not involve nesiritide or any drug pharmacodynamics. |
| popPK | Soleh_2014 | irrelevant | 0 | 0 | no_text gate: only 141 chars of text extracted (&lt; 400) |
| PD | Soleh_2014 | not_relevant | 0 | 0 | The paper describes a method for producing recombinant proBNP/NT-proBNP variants for immunoassay and does not report any pharmacodynamic or exposure-response data for nesiritide. |
| popPK | Steichert_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and pharmacodynamics of enalapril/enalaprilat, not nesiritide. |
| PGx | Sun_2000 | not_relevant | 0 | 0 | The paper studies ANP knockout mice and endogenous natriuretic peptides, not the pharmacokinetics or pharmacodynamics of the drug nesiritide. |
| popPK | Sun_2005 | irrelevant | 0 | 0 | The paper describes the recombinant production and in vitro biological activity of brain natriuretic peptide (BNP), not the pharmacokinetics of nesiritide. |
| popPK | Sunnåker_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for mitiperstat, not nesiritide. |
| PD | Sunnåker_2026 | not_relevant | 0 | 0 | The paper reports a population pharmacokinetic (popPK) model for mitiperstat, not nesiritide, and contains no pharmacodynamic (PD) or exposure-response analysis. |
| popPK | Superchi_2022 | irrelevant | 0 | 0 | The paper is a scoping review of clinical trial designs for personalised medicine and does not report any pharmacokinetic parameters for nesiritide. |
| PD | Superchi_2022 | not_relevant | 0 | 0 | The paper is a scoping review of clinical trial designs for personalized medicine and does not report any pharmacodynamic or exposure-response data for nesiritide. |
| PGx | Sutter_2013 | not_relevant | 0 | 0 | The paper investigates the association between CYP2D6 polymorphisms and methamphetamine-induced cardiomyopathy, not the pharmacokinetics or pharmacodynamics of nesiritide. |
| popPK | Takagi_1993 | irrelevant | 0 | 0 | no_text gate: only 82 chars of text extracted (&lt; 400) |
| PD | Takagi_1993 | not_relevant | 0 | 0 | The paper studies brain natriuretic peptide (BNP) in guinea-pig tracheal smooth muscle, not nesiritide (CNP) in humans or a relevant clinical PD context. |
| popPK | Taylor_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of methotrexate, not nesiritide. |
| PD | Taylor_2026 | not_relevant | 0 | 0 | The paper focuses on methotrexate pharmacokinetics and its relationship to acute kidney injury, not nesiritide. |
| popPK | Terasaki_2015 | irrelevant | 0 | 0 | The paper investigates the chronic toxicity of parabens in *Ceriodaphnia dubia* and does not involve nesiritide or any pharmacokinetic parameters. |
| PD | Terasaki_2015 | not_relevant | 0 | 0 | The paper investigates the chronic toxicity of parabens in aquatic organisms, not the pharmacodynamics of nesiritide. |
| PGx | Tian_2021 | not_relevant | 0 | 0 | The paper studies BNP gene variants in pigs for high-altitude adaptation, not the pharmacogenomics of the drug nesiritide. |
| PD | Torres-Arellano_2020 | not_relevant | 0 | 0 | The paper studies the association between environmental arsenic exposure and natriuretic peptide levels in children; it does not report a pharmacodynamic or exposure-response relationship for the drug nesiritide. |
| popPK | Tsuruda_2026 | irrelevant | 0 | 0 | The study focuses on transthyretin (TTR) levels in ATTR amyloidosis and does not involve nesiritide or its pharmacokinetics. |
| popPK | Usman_2023 | irrelevant | 0 | 0 | The paper is a general review of pharmacometrics in low- and middle-income countries and does not contain any specific pharmacokinetic data or parameters for nesiritide. |
| PD | Usman_2023 | not_relevant | 0 | 0 | The paper is a general review of pharmacometrics in LMICs and does not report any specific PD or exposure-response data for nesiritide. |
| PGx | Vassalle_2007 | not_relevant | 0 | 0 | The paper investigates the effect of genetic variants on endogenous natriuretic peptide concentrations, not on the pharmacokinetics or pharmacodynamics of the drug nesiritide. |
| PGx | Vinnakota_2020 | not_relevant | 0 | 0 | The paper is a review of natriuretic peptides in cardiometabolic diseases and does not report pharmacogenomic effects on the PK or PD of nesiritide. |
| popPK | Vizza_2017 | irrelevant | 0 | 0 | The study investigates the efficacy of sildenafil in pulmonary arterial hypertension and does not report pharmacokinetic parameters for nesiritide. |
| PD | Vizza_2017 | not_relevant | 0 | 0 | The paper studies sildenafil, not nesiritide, and while it mentions EC50/EC90 values for sildenafil in a figure legend, it does not report PD parameters for the requested drug. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The paper describes the discovery and synthesis of a new antibiotic (cilagicin) and does not involve nesiritide or its pharmacokinetics. |
| PD | Wang_2022 | not_relevant | 0 | 0 | The paper describes the discovery and synthesis of a new antibiotic (cilagicin) and its mechanism of action, but does not report any pharmacodynamic or exposure-response data for nesiritide. |
| popPK | Wiley_2001 | irrelevant | 0 | 0 | The study is an in-vitro pharmacological investigation of vasodilators (NO, ANP, BNP, CNP) on coronary arteries and does not involve nesiritide or report any pharmacokinetic parameters. |
| PD | Wiley_2001 | not_relevant | 0 | 0 | The paper investigates the pharmacology of endothelin-1 and natriuretic peptides (ANP, BNP, CNP) in human coronary arteries, but does not mention or test nesiritide. |
| popPK | Wiley_2002 | irrelevant | 0 | 0 | The study investigates the vasodilatory effects of ghrelin and other peptides on human internal mammary artery and does not involve nesiritide or pharmacokinetic parameters. |
| PD | Wiley_2002 | not_relevant | 0 | 0 | The paper investigates the pharmacodynamics of ghrelin and other vasodilators, not nesiritide. |
| PGx | Winkler_2010 | not_relevant | 0 | 0 | The paper investigates the association between ApoE genotype and cardiovascular outcomes in dialysis patients, with no mention of nesiritide or its pharmacokinetic/pharmacodynamic parameters. |
| popPK | Wodschow_2023 | irrelevant | 0 | 0 | The study investigates the effects of oral ketone esters on myocardial function in post-COVID-19 patients and does not involve nesiritide or report its pharmacokinetic parameters. |
| PD | Wu_2023 | not_relevant | 0 | 0 | The paper investigates the dose-response of isoprenaline (ISO) in a mouse model, not nesiritide. |
| PD | Xiong_2025 | not_relevant | 0 | 0 | The paper investigates doxorubicin-induced cardiotoxicity and mitochondrial mechanisms, not nesiritide. |
| popPK | Xue_2025 | irrelevant | 0 | 0 | The study investigates risk factors for hypotension during CRRT and does not report pharmacokinetic parameters for nesiritide. |
| PD | Xue_2025 | not_relevant | 0 | 0 | The paper investigates risk factors for hypotension during CRRT using logistic regression and does not involve nesiritide or any pharmacodynamic modeling. |
| popPK | Yamasaki_2026 | irrelevant | 0 | 0 | The study investigates muscle oxygenation dynamics in heart failure patients and does not involve nesiritide or report any pharmacokinetic parameters. |
| PD | Yandle_1993 | not_relevant | 0 | 0 | The paper describes a BNP assay and plasma levels in various conditions but does not report a pharmacodynamic or exposure-response relationship for nesiritide. |
| popPK | Yang_2024 | irrelevant | 0 | 0 | The study investigates the mechanism of action of Guizhi-Gancao Decoction in cardiac hypertrophy and does not involve nesiritide or its pharmacokinetics. |
| PD | Yang_2024 | not_relevant | 0 | 0 | The paper investigates the pharmacodynamics of Guizhi-Gancao Decoction (GGD), not nesiritide. |
| PD | Yasuda_2000 | not_relevant | 0 | 0 | The paper studies brain natriuretic peptide (BNP) in guinea pig smooth muscle cells, not the drug nesiritide. |
| popPK | Yeung_1991 | irrelevant | 0 | 0 | The study investigates the binding and cGMP production of brain and atrial natriuretic peptides in mouse astrocytes, not the pharmacokinetics of nesiritide. |
| popPK | Yoshikawa_2026 | irrelevant | 0 | 0 | The study investigates the temporal profiles of endogenous natriuretic peptides (BNP, hANP) during hemodialysis and does not involve the administration or pharmacokinetic modeling of the drug nesiritide. |
| popPK | Youssef_2026 | irrelevant | 0 | 0 | The paper is a review on pharmacovigilance in cell and gene therapy and does not contain any pharmacokinetic data for nesiritide. |
| PD | Youssef_2026 | not_relevant | 0 | 0 | The paper is a review on pharmacovigilance in cell and gene therapy and does not contain any pharmacodynamic or exposure-response data for nesiritide. |
| PD | Yu_2026 | not_relevant | 0 | 0 | The paper investigates the mechanism of Persicae Ramulus (a herbal medicine) using network pharmacology and molecular docking, and does not mention nesiritide or report any exposure-response or dose-response PD parameters for it. |
| PGx | Zaiou_2009 | not_relevant | 0 | 0 | The paper is a general review of cardiovascular genomics and does not report specific pharmacogenomic effects on the PK or PD of nesiritide. |
| popPK | Zakaria_2022 | irrelevant | 0 | 0 | The study investigates the developmental toxicity of gold nanorods in zebrafish and does not involve nesiritide or any pharmacokinetic parameters. |
| PD | Zakaria_2022 | not_relevant | 0 | 0 | The paper studies the toxicity of gold nanorods in zebrafish, not the pharmacodynamics of the drug nesiritide. |
| PD | Zhang_2016 | not_relevant | 0 | 0 | The paper studies the pharmacodynamics of hydrogen (H2) on isoproterenol-induced hypertrophy, not nesiritide, and does not report any exposure-response or dose-response parameters for nesiritide. |
| PD | Zhang_2017 | not_relevant | 0 | 0 | The paper investigates DanHong injection, not nesiritide. |
| PGx | Zhang_2025 | not_relevant | 0 | 0 | The paper investigates the pathogenic mechanism of a TNNI3 mutation in hypertrophic cardiomyopathy and does not mention nesiritide or any pharmacokinetic/pharmacodynamic parameters. |
| PD | Zhong_2023 | not_relevant | 0 | 0 | The paper studies a traditional Chinese medicine (Qiweiqiangxin I granules), not nesiritide, and reports no exposure-response or dose-response PD parameters for nesiritide. |
| popPK | Zhu_2026 | irrelevant | 0 | 0 | The study focuses on a microneedle biosensor platform and uses irinotecan and antibiotics as model drugs, not nesiritide. |
| PD | Zhu_2026 | not_relevant | 0 | 0 | The paper focuses on a microneedle biosensor platform for monitoring pharmacokinetics (PK) of other drugs (irinotecan, antibiotics) and does not report any pharmacodynamic (PD) or exposure-response data for nesiritide. |
| PGx | Zordoky_2008 | not_relevant | 0 | 0 | The paper studies doxorubicin's effect on CYP gene expression in H9c2 cells and does not involve nesiritide or pharmacogenomics. |
| popPK | Zou_2026 | irrelevant | 0 | 0 | The study investigates SGLT2 inhibitors in pulmonary arterial hypertension and does not report pharmacokinetic parameters for nesiritide. |
| popPK | Şenkal_2020 | irrelevant | 0 | 0 | The study is a retrospective cohort analysis of ACE inhibitor/ARB exposure in COVID-19 patients and does not report pharmacokinetic parameters for nesiritide. |
| PD | Şenkal_2020 | not_relevant | 0 | 0 | The paper is a retrospective cohort study on ACE inhibitors in COVID-19 and does not involve nesiritide or any pharmacodynamic modeling. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnesiritide%5D&amp;body=Drug%3A%20nesiritide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_nesiritide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
