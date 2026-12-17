<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D-Proline&quot;}]"></div>

# D-Proline

- **generic name:** D-Proline
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB02853](https://go.drugbank.com/drugs/DB02853) · **PubChem:** [CID 8988](https://pubchem.ncbi.nlm.nih.gov/compound/8988)
- **molar mass:** 115.1305 g/mol (C5H9NO2) — DrugBank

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
| 2026-12-15 17:15 | 4:23 | 0/0/0 | 0/0/0 | 0/0/0 | 263,449/9,990 | einfracz / qwen3.8-27b | 2 | 1/1 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 10157 matched, 75 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Henzi_1992.pdf` | Henzi V et al., L-proline activates glutamate and glyci…, Molecular pharmacology (1992) | pd | 4 |  | [1349155](https://www.ncbi.nlm.nih.gov/pubmed/1349155) | metadata signals extractable PD data (EC50) |
| `Li_2019.pdf` | Li H et al., HPLC-DAD-Directed Isolation of Linearly…, Journal of natural products (2019) | pd | 4 | [10.1021/acs.jnatprod.9b00183](https://doi.org/10.1021/acs.jnatprod.9b00183) | [31390200](https://www.ncbi.nlm.nih.gov/pubmed/31390200) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 17:14 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Azizan_2026 | irrelevant | 0 | 0 | The paper is a metabolomic study of oral candidiasis where D-proline is identified as a biomarker/metabolite, not a pharmacokinetic study of D-proline as a drug. |
| popPK | Bauer_2022 | irrelevant | 0 | 0 | The paper investigates the role of TMEM106B in C9ALS/FTD pathology and autophagy, with no mention of d_proline or pharmacokinetic parameters. |
| PGx | Behlendorf_2024 | not_relevant | 0 | 0 | The paper describes the enzymatic maturation of a bacterial protein (Prd) and its role in metabolism, not the pharmacogenomics of a drug. |
| popPK | Bodin_2010 | irrelevant | 0 | 0 | The paper describes a therapeutic strategy for amyloidosis using antibodies and a bis-d-proline compound (CPHPC) as a depleting agent, but does not report pharmacokinetic parameters for d_proline. |
| popPK | Boivin_2020 | irrelevant | 0 | 0 | The paper focuses on the molecular mechanisms of C9ORF72 repeat expansion and dipeptide repeat protein toxicity in ALS/FTD, with no pharmacokinetic data for d_proline. |
| popPK | Bräm_2026 | irrelevant | 0 | 0 | The paper describes a methodological approach for automated pharmacometric modeling using warfarin and generic PK data, with no mention of d_proline. |
| popPK | Chang_1983 | irrelevant | 0 | 0 | The paper studies opioid receptor binding and pharmacodynamics of morphiceptin analogs, not the pharmacokinetics of d-proline. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of rivaroxaban, not d-proline. |
| popPK | Chen_2026_2 | irrelevant | 0 | 0 | The paper is a methodological study on using Stochastic Differential Equations in NONMEM for model diagnostics, using simulated data, and does not report pharmacokinetic parameters for d_proline. |
| popPK | Chidambaram_2017 | irrelevant | 0 | 0 | The paper describes the synthesis and in-vitro biological activity of cadmium-proline complexes as HDAC inhibitors, not the pharmacokinetics of d-proline. |
| popPK | Childs_2023 | irrelevant | 0 | 0 | The paper studies ghrelin analogues for PET imaging, not the pharmacokinetics of d-proline. |
| popPK | Chizhmakov_1989 | irrelevant | 0 | 0 | The study investigates the pharmacological modulation of NMDA receptors by D-proline in rat hippocampal neurons (in vitro), not its pharmacokinetic disposition parameters. |
| popPK | Choi_2021 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of donepezil, not d_proline. |
| popPK | Chua_2022 | irrelevant | 0 | 0 | The paper is a review on autophagy and ALS pathogenesis and contains no pharmacokinetic data for d_proline. |
| popPK | Costa_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for lamivudine, not d_proline. |
| popPK | Cristofani_2018 | irrelevant | 0 | 0 | The paper is a mechanistic study on neurodegenerative disease proteins (C9ORF72 DPRs) and does not involve the drug d_proline or any pharmacokinetic analysis. |
| popPK | Dahan_2026 | irrelevant | 0 | 0 | The paper is a narrative review of Model-Informed Drug Development for analgesics and does not report any pharmacokinetic parameters for d_proline. |
| popPK | Davies_2026 | irrelevant | 0 | 0 | The paper is a narrative review on artificial intelligence tools in pharmaceutical science and does not report any pharmacokinetic parameters for d_proline. |
| popPK | Esposito_2025 | irrelevant | 0 | 0 | The paper is a review of PBPK/PD modeling methodologies in drug discovery and does not report specific quantitative PK parameters for d_proline. |
| popPK | Fan_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of atomoxetine, not d_proline. |
| popPK | Fang_2008 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the enzyme PEG-DAO, not the substrate D-proline, and no quantitative PK parameters for D-proline are reported. |
| popPK | Ferrari_2026 | irrelevant | 0 | 0 | The paper investigates VCP modulation in C9orf72 ALS/FTD models and does not report pharmacokinetic parameters for d_proline. |
| popPK | Forn-Cuní_2026 | irrelevant | 0 | 0 | The study focuses on bedaquiline and clarithromycin in zebrafish, with no mention of d-proline. |
| popPK | Fouché_2016 | irrelevant | 0 | 0 | The paper describes the design of a cyclic decapeptide scaffold where d-proline is used as a structural component, not as the subject drug for pharmacokinetic parameter estimation. |
| popPK | Hanke_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of iclepertin, not d_proline. |
| popPK | Henzi_1992 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiological investigation of L-proline's receptor activity, not a pharmacokinetic study of D-proline. |
| popPK | Hoeben_2026 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics and pharmacodynamics of Calaspargase Pegol (CalPEG), not d-proline. |
| popPK | Hurt_2009 | irrelevant | 0 | 0 | The study focuses on hemorrhagic shock and hepatic injury in rats, with no mention of d-proline pharmacokinetics or disposition parameters. |
| popPK | Ideno_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of lorlatinib, not d_proline. |
| popPK | Jia_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for rivaroxaban, not d_proline. |
| popPK | Jiang_2026 | irrelevant | 0 | 0 | The study focuses on the development and biodistribution of a radiotracer containing d-proline as a linker, not the pharmacokinetics of d-proline itself. |
| popPK | Karlsen_2026 | irrelevant | 0 | 0 | The paper describes a simulation framework for benchmarking covariate model building methods and does not report specific PK parameters for d-proline. |
| popPK | Karsenty_1985 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 1 alpha,25-dihydroxyvitamin D3, not d_proline. |
| popPK | Kwack_2026 | irrelevant | 0 | 0 | The study focuses on warfarin, theophylline, and tobramycin, not d_proline. |
| popPK | LeSarge_2023 | irrelevant | 0 | 0 | The paper describes the synthesis and PET imaging of PAR2-targeting peptide derivatives, not the pharmacokinetics of d-proline. |
| popPK | Li_2019 | irrelevant | 0 | 0 | The paper is a natural product isolation study where d-proline is only mentioned as a structural component of a novel alkaloid, not as a drug subject to pharmacokinetic analysis. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The paper investigates the molecular mechanisms of poly(GR) protein clearance in ALS models and does not report pharmacokinetic parameters for d_proline. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug gotistobart, not d_proline. |
| popPK | Licata_2022 | irrelevant | 0 | 0 | The paper focuses on C9orf72 ALS/FTD dipeptide repeat proteins and does not involve the drug d_proline or its pharmacokinetics. |
| popPK | Lim_2026 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of osimertinib, not d_proline. |
| popPK | Lippi_1998 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the peptide MEN 11420 (nepadutant), not the drug d_proline. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper studies the synthesis and cytotoxicity of ruthenium complexes containing proline, not the pharmacokinetics of d-proline as a drug. |
| popPK | Lv_2026 | irrelevant | 0 | 0 | The study focuses on the synthesis and in vitro antitumor activity of chiral oligopeptides containing d-proline, not the pharmacokinetics of d-proline itself. |
| popPK | Madajewski_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and efficacy of gefitinib (an EGFR inhibitor) delivered via silica nanoparticles, not d-proline. |
| popPK | Milunovic_2012 | irrelevant | 0 | 0 | The paper describes the synthesis, coordination chemistry, and in vitro antiproliferative activity of proline thiosemicarbazone conjugates, not the pharmacokinetics of d-proline. |
| popPK | Ooi_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of elafibranor and its metabolite GFT1007, not d_proline. |
| popPK | Ou_2026 | irrelevant | 0 | 0 | The paper is a clinical oncology study on pediatric leukemia risk stratification and does not report pharmacokinetic parameters for d_proline. |
| popPK | Poethko_2004 | irrelevant | 0 | 0 | The paper describes the radiochemical synthesis and biodistribution of (18)F-labeled peptides (RGD and octreotate analogs) for PET imaging, not the pharmacokinetics of the drug d_proline. |
| popPK | Quezada_2021 | irrelevant | 0 | 0 | The paper studies BET inhibitors (PFI-1, JQ1) in a C9ALS/FTD mouse model and does not report pharmacokinetic parameters for d_proline. |
| popPK | Rodvold_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of cefepime and taniborbactam, not d-proline. |
| popPK | Ruan_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and imaging efficacy of a radiolabeled tracer ([99mTc]Tc-DP-FAPI), not the pharmacokinetic parameters of d-proline itself. |
| popPK | Rueda_2026 | irrelevant | 0 | 0 | The paper focuses on protein nanoconjugates and MMAE, not d_proline. |
| popPK | Saito_2002 | irrelevant | 0 | 0 | The paper describes the isolation and structure elucidation of a cyclic peptide (CJ-15,208) containing D-proline, but does not study the pharmacokinetics of D-proline itself. |
| popPK | Schottelius_2004 | irrelevant | 0 | 0 | The paper studies the pharmacokinetics of (18)F-labeled octreotate analogs for PET imaging, not the drug d_proline. |
| popPK | Serkland_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of ocrelizumab, not d_proline. |
| popPK | Smeele_2024 | irrelevant | 0 | 0 | The paper is a review on protein homeostasis in ALS/FTD and does not contain any pharmacokinetic data for d_proline. |
| popPK | Suthahar_2026 | irrelevant | 0 | 0 | The paper is a systematic review of 5-fluorouracil pharmacokinetics, not d_proline. |
| popPK | Van_2007 | irrelevant | 0 | 0 | The paper describes the structure-based design of factor Xa inhibitors using a D-proline scaffold, but does not report pharmacokinetic parameters for D-proline itself. |
| popPK | Vicente_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for infliximab, not d_proline. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of polymyxin B, not d_proline. |
| popPK | Wanika_2026 | irrelevant | 0 | 0 | The paper is a methodological case study using simulated data to demonstrate a statistical metric (95% CDIRAs) and does not report pharmacokinetic parameters for d_proline. |
| popPK | Webster_2025 | irrelevant | 0 | 0 | The paper focuses on the molecular mechanisms of C9orf72-ALS/FTD and RuvBL1/2 expression, containing no pharmacokinetic data for d_proline. |
| popPK | Williams_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for cabozantinib, not d_proline. |
| popPK | Xu_2024 | irrelevant | 0 | 0 | The paper investigates the mechanism of C9orf72 dipeptide repeats in autophagy and is unrelated to the pharmacokinetics of d_proline. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The paper is a systematic review of vancomycin pharmacokinetics, not d_proline. |
| popPK | Xu_2026_2 | irrelevant | 0 | 0 | The paper is a review of AI methods for pharmacokinetics focusing on antiepileptic drugs (lacosamide, lamotrigine, oxcarbazepine) and does not report quantitative PK parameters for d_proline. |
| popPK | Yuan_2026 | irrelevant | 0 | 0 | The paper is a review of mycophenolate sodium pharmacokinetics and does not involve d_proline. |
| popPK | Zhang_2021 | irrelevant | 0 | 0 | The paper focuses on the molecular mechanism of protein aggregate clearance in ALS/FTD models and does not involve the drug d_proline or any pharmacokinetic analysis. |
| popPK | Zhang_2026 | irrelevant | 0 | 0 | The paper describes a software tool for pharmacokinetic diagnostics and does not report any quantitative disposition parameters for d_proline. |
| popPK | Zhang_2026_2 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of imatinib, not d_proline. |
| popPK | Zheng_2018 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study on marine peptide analogues (including d-proline residues) for angiogenesis, reporting EC50 values for cell proliferation, not pharmacokinetic parameters for the drug d-proline. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bd_proline%5D&amp;body=Drug%3A%20d_proline%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_d_proline%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
