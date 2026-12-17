<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Methylmalonic Acid&quot;}]"></div>

# Methylmalonic Acid

- **generic name:** Methylmalonic Acid
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB04183](https://go.drugbank.com/drugs/DB04183) · **PubChem:** [CID 487](https://pubchem.ncbi.nlm.nih.gov/compound/487)
- **molar mass:** 118.088 g/mol (C4H6O4) — DrugBank

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [Vernon_2014_reference](drugs/drug_methylmalonic_acid/MethylmalonicAcid_Vernon2014_reference.md) | — | 1-compartment (no model) | 0 | Vernon HJ et al., A detailed analysis of methylmalonic ac…, Journal of inherited metabo… (2014) | [10.1007/s10545-014-9730-7](https://doi.org/10.1007/s10545-014-9730-7) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 15:09 | 33:28 | 0/1/0 | 0/0/0 | 0/0/0 | 1,029,378/95,479 | einfracz / qwen3.8-27b | 18 | 15/3 | 18/0 | 0 |

## Coverage

- **PubMed hits:** 83 matched, 74 returned
- **screened:** 18  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Vernon_2014.pdf` | Vernon HJ et al., A detailed analysis of methylmalonic ac…, Journal of inherited metabo… (2014) | popPK | 9 | [10.1007/s10545-014-9730-7](https://doi.org/10.1007/s10545-014-9730-7) | [24961826](https://pubmed.ncbi.nlm.nih.gov/24961826) | The paper reports specific quantitative pharmacokinetic parameters (clearance 103 ml/min, volume 0.48 L/kg) for methylmalonic acid in a human patient. |

<sub>queue written 2026-12-15 14:55 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Armstrong_2021 | irrelevant | 0 | 0 | The paper describes a mechanistic in-vitro study of a small molecule therapy (HST5040) for metabolic disorders and does not report pharmacokinetic parameters (CL, V, etc.) for methylmalonic acid. |
| popPK | Baek_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for mRNA therapeutics (mRNA-3927, mRNA-3705, mRNA-3210), not for the drug methylmalonic acid, which is only mentioned as a biomarker/metabolite in the context of methylmalonic acidemia. |
| popPK | Bauwens_2012 | irrelevant | 0 | 0 | The study investigates radiolabeled malonic acid derivatives as SPECT tracers for pH imaging, not the pharmacokinetics of methylmalonic acid itself. |
| popPK | Bufka_2026 | irrelevant | 0 | 0 | The paper is a clinical review of Vitamin B12 deficiency and does not report pharmacokinetic parameters for methylmalonic acid. |
| popPK | Chang_2026 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Vitamin B12 (VB12) formulations, not methylmalonic acid, which is only mentioned as a metabolite associated with the disease being treated. |
| popPK | Chen_2010 | irrelevant | 2 | 0 | The study reports clinical biomarker levels (concentrations) in patients with methylmalonic acidemia rather than pharmacokinetic disposition parameters (CL, V, ka) for methylmalonic acid as a drug. |
| popPK | Cohen_2026 | irrelevant | 0 | 0 | The paper is a Delphi consensus study on Vitamin B12 replacement routes and does not report pharmacokinetic parameters for methylmalonic acid. |
| popPK | Dao_2021 | irrelevant | 0 | 0 | The study focuses on renal outcomes and GFR estimation in patients with methylmalonic acidemia, not on the pharmacokinetic parameters (CL, V, etc.) of methylmalonic acid as a drug. |
| popPK | Erickson_2024 | irrelevant | 0 | 0 | The paper focuses on AKT degraders in breast cancer cells and does not mention methylmalonic acid or its pharmacokinetics. |
| popPK | Garcia_2008 | irrelevant | 0 | 0 | The study measures methylmalonic acid as a biomarker for B-vitamin status in a cohort, not as a pharmacokinetic subject with disposition parameters. |
| popPK | Gernez_2023 | irrelevant | 0 | 0 | The paper is a review of nitrous oxide abuse where methylmalonic acid is mentioned only as an indirect biomarker for diagnosis, not as the subject of a pharmacokinetic study. |
| popPK | Gimsing_1989 | irrelevant | 0 | 0 | Methylmalonic acid is used as a diagnostic biomarker for vitamin B12 deficiency, not as the subject of a pharmacokinetic study. |
| popPK | Hauser_2011 | irrelevant | 0 | 0 | The study focuses on nutritional management and resting energy expenditure in patients with methylmalonic acidemia, not on the pharmacokinetic parameters (CL, V, etc.) of methylmalonic acid. |
| popPK | Henning_2000 | irrelevant | 0 | 0 | The study measures steady-state concentrations of methylmalonic acid as a metabolite in renal failure patients, not pharmacokinetic disposition parameters (CL, V, ka) for methylmalonic acid as a subject drug. |
| popPK | Herrmann_2005 | irrelevant | 0 | 0 | The paper reports changes in serum concentrations of methylmalonic acid (MMA) as a metabolic biomarker in response to vitamin therapy, but does not provide pharmacokinetic parameters (CL, V, ka, etc.) for MMA. |
| popPK | Hurkmans_2026 | irrelevant | 0 | 0 | The paper is a clinical case report and diagnostic study regarding macro-B12, where methylmalonic acid is used only as a diagnostic marker for functional B12 deficiency, not as the subject of a pharmacokinetic study. |
| popPK | Infante_2013 | irrelevant | 0 | 0 | Methylmalonic acid is used only as a biomarker for vitamin B12 metabolism, not as the subject drug for pharmacokinetic parameter estimation. |
| popPK | Ipcioglu_2008 | irrelevant | 0 | 0 | The study measures urinary methylmalonic acid as a biomarker for B12 status in psychiatric patients, not as a pharmacokinetic subject drug. |
| popPK | Kashyap_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and bioavailability of Vitamin B12 (cyanocobalamin), not methylmalonic acid. |
| popPK | Köse_2026 | irrelevant | 0 | 0 | The study focuses on metabolic control and microbiota in methylmalonic acidemia patients, reporting changes in metabolite levels rather than pharmacokinetic parameters (CL, V, ka) for methylmalonic acid as a drug. |
| popPK | Lambert_1997 | irrelevant | 0 | 0 | The paper reports plasma concentrations of methylmalonic acid as a biomarker of cobalamin deficiency in cirrhosis patients, but does not provide pharmacokinetic parameters (CL, V, ka, etc.) for methylmalonic acid. |
| popPK | Latz_2006 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics and pharmacodynamics of pemetrexed, using methylmalonic acid only as a biomarker/covariate for vitamin deficiency, not as the subject drug for PK parameter estimation. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper is a mechanistic study on skeletal aging and osteoporosis, not a pharmacokinetic study, and reports no disposition parameters for methylmalonic acid. |
| popPK | Ma_2025 | irrelevant | 0 | 0 | The paper is a case report on the treatment of hyperammonemia with carglumic acid in a patient with methylmalonic acidemia, and it does not report pharmacokinetic parameters for methylmalonic acid. |
| popPK | Markham_2021 | irrelevant | 0 | 0 | The study focuses on ammonia clearance via CRRT in neonates with hyperammonemia, not the pharmacokinetics of methylmalonic acid. |
| popPK | Mould_2009 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of pralatrexate, where methylmalonic acid is used only as a biomarker/covariate, not as the subject drug. |
| popPK | Mutumba_2024 | irrelevant | 0 | 0 | The paper is a nutritional intervention study measuring plasma methylmalonic acid as a biomarker of cobalamin status, not a pharmacokinetic study reporting disposition parameters (CL, V, etc.) for methylmalonic acid. |
| popPK | Nagarajan_2005 | irrelevant | 0 | 0 | The paper is a clinical case report on liver-kidney transplantation for methylmalonic acidaemia and does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for methylmalonic acid. |
| popPK | Olivieri_2026 | irrelevant | 0 | 0 | The paper is a clinical guideline for remethylation disorders and does not report pharmacokinetic parameters for methylmalonic acid. |
| popPK | Pang_2025 | irrelevant | 0 | 0 | The study focuses on the use of a radiotracer (18F-ML-10) for PET/CT imaging of atherosclerosis in mice, not on the pharmacokinetic parameters of methylmalonic acid itself. |
| popPK | Pesu_2025 | irrelevant | 0 | 0 | The study is a nutritional intervention trial where methylmalonic acid is used as a biomarker for vitamin B12 status, not as a subject drug for pharmacokinetic modeling. |
| popPK | Pivot_2001 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of pemetrexed, not methylmalonic acid. |
| popPK | Porta_2019 | irrelevant | 0 | 0 | The paper describes the clinical outcome of liver transplantation in patients with methylmalonic acidemia, reporting qualitative clearance of metabolites rather than quantitative pharmacokinetic parameters (CL, V, etc.) for methylmalonic acid. |
| popPK | Saudubray_1979 | irrelevant | 2 | 1 | The paper is a clinical review of emergency treatments (dialysis, transfusion) for neonatal metabolic errors; while it mentions the renal clearance of methylmalonic acid (15-45 ml/min), it does not report a population PK model or comprehensive disposition parameters (V, t1/2, etc.) for the drug as a subject of PK study. |
| popPK | Servais_2024 | irrelevant | 0 | 0 | The paper is a clinical practice guideline for kidney management in methylmalonic acidemia and does not report pharmacokinetic parameters for methylmalonic acid. |
| popPK | Stabler_1999 | irrelevant | 0 | 0 | The study is a cross-sectional analysis of biomarker levels (homocysteine, MMA) in diabetic patients and does not report pharmacokinetic parameters (CL, V, etc.) for methylmalonic acid. |
| popPK | Treacy_1996 | irrelevant | 0 | 0 | The paper is a clinical case report regarding the treatment of metabolic crisis in methylmalonic acidemia, not a pharmacokinetic study of methylmalonic acid. |
| popPK | Van_2002 | irrelevant | 0 | 0 | The paper is a clinical case report on a cobalamin disorder (Cbl-C) and does not report pharmacokinetic parameters for methylmalonic acid. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper is a mechanistic study on gastric cancer metastasis where methylmalonic acid is an intracellular metabolite involved in epigenetic regulation, not a pharmacokinetic study of MMA disposition. |
| popPK | Wang_2026_2 | irrelevant | 0 | 0 | The study investigates the pathophysiological mechanisms of methylmalonic acid accumulation in diabetes (metabolic remodeling) rather than its pharmacokinetic disposition parameters (CL, V, ka). |
| popPK | Whelan_1979 | irrelevant | 0 | 0 | The paper is a clinical case report describing the management and clinical course of methylmalonic acidemia, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for methylmalonic acid. |
| popPK | Xiao_2025 | irrelevant | 0 | 0 | The study is a cross-sectional epidemiological analysis of dietary indices and MMA prevalence, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | unknown_2018 | irrelevant | 0 | 0 | no_text gate: only 125 chars of text extracted (&lt; 400) |
| popPK | van_2018 | irrelevant | 1 | 0 | The study uses MMA as a diagnostic biomarker for vitamin B12 deficiency and models its relationship with eGFR, but does not report pharmacokinetic parameters (CL, V, ka) for MMA as a drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmethylmalonic_acid%5D&amp;body=Drug%3A%20methylmalonic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_methylmalonic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-15 14:55 UTC</sub>
