<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Recombinant human insulin-like growth factor 1&quot;}]"></div>

# Recombinant human insulin-like growth factor 1

- **generic name:** Recombinant human insulin-like growth factor 1
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB18684](https://go.drugbank.com/drugs/DB18684) · **PubChem:** none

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
| 2026-12-13 21:24 | 2:51 | 0/0/0 | 0/0/0 | 0/0/0 | 3,822/319 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 247 matched, 135 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_6 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bassett_1990.pdf` | Bassett NS et al., Plasma clearance of radiolabelled IGF-1…, Journal of developmental ph… (1990) | popPK | 9 |  | [1965440](https://pubmed.ncbi.nlm.nih.gov/1965440) | The study reports quantitative pharmacokinetic parameters (half-lives for different binding fractions) for recombinant human IGF-1 in fetal sheep. |
| `Fouque_1995.pdf` | Fouque D et al., Pharmacokinetics of recombinant human i…, Kidney international (1995) | popPK | 9 | [10.1038/ki.1995.130](https://doi.org/10.1038/ki.1995.130) | [7752586](https://pubmed.ncbi.nlm.nih.gov/7752586) | The study reports quantitative PK parameters (clearance, volume, half-life) for rhIGF-1, but the specific numeric values are not present in the provided abstract text. |
| `Kletzl_2017.pdf` | Kletzl H et al., First-in-man study with a novel PEGylat…, Growth hormone & IGF resear… (2017) | popPK | 9 | [10.1016/j.ghir.2017.01.001](https://doi.org/10.1016/j.ghir.2017.01.001) | [28110155](https://pubmed.ncbi.nlm.nih.gov/28110155) | The study reports PK parameters (half-life) for a PEGylated rhIGF-I derivative (RO5046013) in humans, but specific quantitative values for clearance, volume, or unmodified rhIGF-I are not present in the provided text. |
| `Mizuno_2001.pdf` | Mizuno N et al., Kinetic analysis of the disposition of…, Pharmaceutical research (2001) | popPK | 9 | [10.1023/a:1010991313633](https://doi.org/10.1023/a:1010991313633) | [11587493](https://pubmed.ncbi.nlm.nih.gov/11587493) | The paper describes a pharmacokinetic study of IGF-1 in humans with a compartmental model, but the specific numeric parameter values are not present in the provided evidence text. |
| `Rabkin_1996.pdf` | Rabkin R et al., Pharmacokinetics of insulin-like growth…, Kidney international (1996) | popPK | 9 | [10.1038/ki.1996.164](https://doi.org/10.1038/ki.1996.164) | [8691735](https://pubmed.ncbi.nlm.nih.gov/8691735) | The study reports pharmacokinetic parameters (MCR, Vd) for recombinant human IGF-1 in humans, but the specific numeric values are not present in the provided abstract text. |
| `Khwaja_2014.pdf` | Khwaja OS et al., Safety, pharmacokinetics, and prelimina…, Proceedings of the National… (2014) | popPK | 8 | [10.1073/pnas.1311141111](https://doi.org/10.1073/pnas.1311141111) | [24623853](https://pubmed.ncbi.nlm.nih.gov/24623853) | The paper describes a Phase 1 PK study of recombinant human IGF-1 in humans, but the provided evidence contains only qualitative descriptions of the kinetic profile (nonlinear, distribution) without any specific numeric parameter values (CL, V, t1/2, etc.). |

<sub>queue written 2026-12-13 21:24 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Allegaert_2017 | irrelevant | 0 | 0 | The paper is a review discussing the general need for PK models in neonates and mentions IGF-1 only as an example of a repurposing project, without providing any quantitative PK parameters. |
| popPK | Almind_1993 | irrelevant | 0 | 0 | The paper investigates genetic polymorphisms in the insulin receptor substrate-1 (IRS-1) gene in diabetes patients and does not report pharmacokinetic parameters for recombinant human insulin-like growth factor 1. |
| popPK | Arjunan_2023 | irrelevant | 0 | 0 | The paper is a review of the molecular mechanisms of IGF-1 in neurodegenerative diseases and does not report quantitative pharmacokinetic parameters. |
| popPK | Bandyopadhyay_2021 | irrelevant | 0 | 0 | The paper is a review of Alzheimer's disease pathogenesis and does not report pharmacokinetic parameters for recombinant human insulin-like growth factor 1. |
| popPK | Banno_2015 | irrelevant | 0 | 0 | The paper is a review on drug repositioning for gynecologic tumors and mentions IGF-1 only in the context of metformin's mechanism of action, without reporting any pharmacokinetic parameters for recombinant human IGF-1. |
| popPK | Becerra_2014 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and efficacy of figitumumab (an IGF-1R antibody), not recombinant human insulin-like growth factor 1 (IGF-1). |
| popPK | Bissa_2023 | irrelevant | 0 | 0 | The study focuses on the immunological effects of IGF-1 on T-cell markers and vaccine efficacy in macaques, not on pharmacokinetic parameters. |
| popPK | Bryan_2017 | irrelevant | 0 | 0 | The paper is a review of the insulin-IGF signaling network in Huntington's disease and does not report quantitative pharmacokinetic parameters for recombinant human IGF-1. |
| popPK | Byrd_2017 | irrelevant | 0 | 0 | The study focuses on insulin glargine, and IGF-1 is only mentioned as a receptor target for binding affinity assays, not as the subject drug for PK analysis. |
| popPK | Camidge_2009 | irrelevant | 0 | 0 | The paper is a review of the IGF axis and therapeutic strategies (primarily antibodies) for cancer, not a pharmacokinetic study of recombinant human IGF-1. |
| popPK | Castillo-Quan_2015 | irrelevant | 0 | 0 | The paper is a review on the genetics and pharmacology of longevity and does not report any pharmacokinetic parameters for recombinant human insulin-like growth factor 1. |
| popPK | Castro-Feijóo_2025 | irrelevant | 0 | 0 | The paper is a Delphi consensus on long-acting growth hormone (LAGH) and does not report quantitative pharmacokinetic parameters for recombinant human insulin-like growth factor 1 (rhIGF-1). |
| popPK | Chanson_1993 | irrelevant | 0 | 0 | The paper is a review of the pharmacokinetics of octreotide, not recombinant human insulin-like growth factor 1 (IGF-1), which is only mentioned as a biomarker for treatment response. |
| popPK | Chatelain_2017 | irrelevant | 0 | 0 | The study investigates Growth Hormone (GH) and its effect on IGF-1, not the pharmacokinetics of recombinant human insulin-like growth factor 1 (rhIGF-1) as the subject drug. |
| popPK | Cheng_2022 | irrelevant | 0 | 0 | The study analyzes the pharmacokinetics of PEG-rhGH (growth hormone), not recombinant human insulin-like growth factor 1 (IGF-1), which is only measured as a pharmacodynamic endpoint. |
| popPK | Childs_2021 | irrelevant | 0 | 0 | The paper is a mechanistic study on atherosclerosis in mice focusing on senescent cells and IGF-1 signaling, not a pharmacokinetic study of recombinant human IGF-1. |
| popPK | Chin_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of humanin (HN) and its analogues, not recombinant human insulin-like growth factor 1 (rhIGF-1). |
| popPK | Church_2016 | irrelevant | 0 | 0 | The paper is a mechanistic study on spinal cord injury and TLR4 signaling in mice, with no pharmacokinetic data for recombinant human insulin-like growth factor 1. |
| popPK | Clark_1994 | irrelevant | 0 | 0 | The study reports renal function parameters (creatinine clearance, BUN) and survival outcomes, not the pharmacokinetic disposition parameters (CL, V, t1/2) of the drug itself. |
| popPK | Clot_2001 | irrelevant | 0 | 0 | The study measures IGF-1 concentrations in response to growth hormone therapy but does not report pharmacokinetic parameters (CL, V, ka) for recombinant IGF-1. |
| popPK | Czepielewski_2019 | irrelevant | 0 | 0 | The study evaluates recombinant human growth hormone (r-hGH), not recombinant human insulin-like growth factor 1 (rhIGF-1). |
| popPK | Doi_2022 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of xentuzumab (an antibody), not recombinant human insulin-like growth factor 1 (rhIGF-1), which is only mentioned as a biomarker. |
| popPK | Douyon_2002 | irrelevant | 0 | 0 | The paper is a review of endocrine changes in obesity and starvation, mentioning IGF-1 levels qualitatively but providing no pharmacokinetic parameters for recombinant human IGF-1. |
| popPK | Dzik_2024 | irrelevant | 0 | 0 | The study is a mechanistic investigation of autophagy and mitochondrial metabolism in ALS mice, not a pharmacokinetic study of recombinant human insulin-like growth factor 1. |
| popPK | Elsharkawy_2005 | irrelevant | 0 | 0 | The paper is a review on liver fibrosis and hepatic stellate cell apoptosis, mentioning IGF-1 only as a growth factor in the context of cell regulation, not as a subject of pharmacokinetic analysis. |
| popPK | Escalante_2002 | irrelevant | 0 | 0 | The paper is a review of bone metabolism in eating disorders and mentions recombinant human IGF-1 only as a proposed treatment, without reporting any pharmacokinetic parameters. |
| popPK | Fouque_1995 | relevant | 9 | 2 | The study reports quantitative PK parameters (clearance, volume, half-life) for rhIGF-1, but the specific numeric values are not present in the provided abstract text. |
| popPK | Friedlaender_1995 | irrelevant | 0 | 0 | The study focuses on the therapeutic efficacy and molecular mechanisms (mRNA expression) of IGF-1 in a renal failure model, not on the pharmacokinetic disposition parameters (CL, V, t1/2) of the drug. |
| popPK | Fuchs_1997 | irrelevant | 0 | 0 | The study is a pharmacodynamic/toxicology investigation of IGF-1's effect on nephropathy and does not report any pharmacokinetic parameters (CL, V, t1/2, etc.). |
| popPK | Galeano_2026 | irrelevant | 0 | 0 | The paper is a narrative review on diabetic gastroparesis and insulin therapy, not a pharmacokinetic study of recombinant human insulin-like growth factor 1 (rhIGF-1). |
| popPK | Geiger_2018 | irrelevant | 2 | 0 | The study focuses on nanocarrier delivery and efficacy in a disease model, reporting qualitative improvements in residence time and therapeutic outcomes rather than quantitative population pharmacokinetic parameters (CL, V, ka) for IGF-1. |
| popPK | Gilfoyle_2018 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of TransCon Growth Hormone (GH), not recombinant human insulin-like growth factor 1 (IGF-1), which is only measured as a pharmacodynamic biomarker. |
| popPK | González-Sales_2015 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tesamorelin, not recombinant human insulin-like growth factor 1 (IGF-1). |
| popPK | Goto_2012 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of figitumumab (an IGF-1R antibody), not recombinant human insulin-like growth factor 1 (IGF-1) itself. |
| popPK | Guan_2015 | irrelevant | 1 | 0 | This is a review article discussing IGF-1 derivatives and neuropeptides without providing original quantitative pharmacokinetic parameter values for recombinant human IGF-1. |
| popPK | Gubbi_2018 | irrelevant | 0 | 0 | The paper is a narrative review of IGF1's role in brain aging and neurodegeneration, containing no pharmacokinetic data or quantitative disposition parameters. |
| popPK | Han_2016 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study investigating the role of IGF-1 in phagocytosis and inflammation, not a pharmacokinetic study reporting disposition parameters. |
| popPK | He_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of YPEG-rhGH (recombinant human growth hormone), not recombinant human insulin-like growth factor 1 (rhIGF-1), which is only measured as a pharmacodynamic biomarker. |
| popPK | Hecquet_1990 | irrelevant | 2 | 0 | The study is an in vitro/explant diffusion model of IGF-1 uptake in breast cancer tissue, not a systemic pharmacokinetic study reporting standard disposition parameters (CL, V, t1/2) for the drug in a physiological context. |
| popPK | Home_2012 | irrelevant | 0 | 0 | The paper is a review of rapid-acting insulin analogues (lispro, aspart, glulisine) and does not report pharmacokinetic parameters for recombinant human insulin-like growth factor 1. |
| popPK | Hort_2019 | irrelevant | 0 | 0 | The paper is a review of animal models for vascular cognitive impairment and mentions IGF-1 only as a vascular factor, without reporting any pharmacokinetic parameters for recombinant human IGF-1. |
| popPK | Houdijk_1997 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of recombinant human growth hormone (rhGH), not recombinant human insulin-like growth factor 1 (rhIGF-1), which is only measured as a pharmacodynamic biomarker. |
| popPK | Hu_2023 | irrelevant | 0 | 0 | The study focuses on the mechanism of IGFBP-7 in septic AKI and does not report pharmacokinetic parameters for recombinant human insulin-like growth factor 1. |
| popPK | Hu_2026 | irrelevant | 0 | 0 | The paper is a review of the kidney-muscle axis in CKD and discusses IGF-1 as a mediator, but it does not report quantitative pharmacokinetic parameters (CL, V, etc.) for recombinant human IGF-1. |
| popPK | Huang_2021 | irrelevant | 0 | 0 | The paper is a review of pituitary disorders in kidney disease and mentions IGF-1 levels qualitatively but does not report pharmacokinetic parameters for recombinant human IGF-1. |
| popPK | Ike_1997 | irrelevant | 0 | 0 | The study reports renal function outcomes (GFR, PAH clearance) and binding protein changes, but does not provide pharmacokinetic disposition parameters (CL, V, t1/2) for IGF-1 itself. |
| popPK | Iwasaki_1993 | irrelevant | 0 | 0 | The study investigates the effects of octreotide on kidney hypertrophy in diabetic rats and reports IGF-1 concentrations as a biomarker, but does not report pharmacokinetic parameters (CL, V, t1/2) for recombinant human IGF-1. |
| popPK | Iwasaki_2023 | irrelevant | 0 | 0 | The paper is a mechanistic study on IGF1R signaling and beta-cell senescence in mice, not a pharmacokinetic study of recombinant human IGF-1. |
| popPK | Jiang_2021 | irrelevant | 0 | 0 | The study focuses on the mechanism of Dexmedetomidine in acute lung injury and mentions IGF-1 only as a signaling pathway agonist in cell experiments, not as a subject of pharmacokinetic analysis. |
| popPK | Johansson_2015 | irrelevant | 0 | 0 | The paper is a mechanistic study on microglial function in Alzheimer's disease models and does not report pharmacokinetic parameters for recombinant human insulin-like growth factor 1. |
| popPK | Jordan_2010 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of human growth hormone (hGH), not recombinant human insulin-like growth factor 1 (IGF-1), which is only mentioned as a biomarker. |
| popPK | Kaplan_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of veligrotug (an anti-IGF-1R antibody), not the pharmacokinetics of recombinant human insulin-like growth factor 1 (IGF-1) itself. |
| popPK | Kaur_2025 | irrelevant | 0 | 0 | The paper is a review of IGF-1's role in Alzheimer's disease pathology and does not report quantitative pharmacokinetic parameters. |
| popPK | Khwaja_2014 | relevant | 8 | 0 | The paper describes a Phase 1 PK study of recombinant human IGF-1 in humans, but the provided evidence contains only qualitative descriptions of the kinetic profile (nonlinear, distribution) without any specific numeric parameter values (CL, V, t1/2, etc.). |
| popPK | Kim_2020 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of p-Coumaric acid, with IGF-1 serving only as a pharmacodynamic biomarker rather than the subject drug. |
| popPK | Kletzl_2017 | relevant | 9 | 2 | The study reports PK parameters (half-life) for a PEGylated rhIGF-I derivative (RO5046013) in humans, but specific quantitative values for clearance, volume, or unmodified rhIGF-I are not present in the provided text. |
| popPK | Kong_2015 | irrelevant | 0 | 0 | The study measures IGF-1 as a biomarker of bevacizumab's effect, not as the subject drug for PK parameter estimation. |
| popPK | Kramer_2018 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of MOD-4023 (a long-acting human growth hormone), not recombinant human insulin-like growth factor 1 (rhIGF-1). |
| popPK | Krishnan_2022 | irrelevant | 0 | 0 | The study focuses on the transport of IGF-1 fusion proteins in cartilage explants and does not report systemic pharmacokinetic parameters (CL, V, ka) for recombinant human IGF-1. |
| popPK | Kuang_2017 | irrelevant | 0 | 0 | The study investigates the neuroprotective effects of Ligustilide in Alzheimer's disease models and mentions IGF-1 only as part of a signaling pathway, not as a subject drug for pharmacokinetic analysis. |
| popPK | Kwon_2018 | irrelevant | 0 | 0 | The paper investigates the immunological mechanism of ginsenoside F1 involving IGF-1 signaling, not the pharmacokinetics of recombinant human IGF-1. |
| popPK | Lepenies_2010 | irrelevant | 0 | 0 | The study measures serum concentrations of IGF-1 in patients with chronic kidney disease to assess renal function and proteinuria, but does not report pharmacokinetic disposition parameters (CL, V, ka, etc.) for recombinant IGF-1 as a dosed drug. |
| popPK | Li_2007 | irrelevant | 0 | 0 | The study is a mechanistic investigation of IGF-1 deficiency on cardiomyocyte function and survival, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Li_2018 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of a modified IGF-1 construct's biological activity and does not report quantitative pharmacokinetic parameters. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The paper is a review of LRP1 mechanisms in Alzheimer's disease and does not report pharmacokinetic parameters for recombinant human insulin-like growth factor 1. |
| popPK | Lieberman_2001 | irrelevant | 0 | 0 | The paper is a review of clinical trial strategies for prostate cancer chemoprevention and does not report pharmacokinetic parameters for recombinant human insulin-like growth factor 1. |
| popPK | Lilly_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of docetaxel and the effects of lycopene, with IGF-1 mentioned only as a biomarker/signaling pathway, not as the subject drug for PK parameter estimation. |
| popPK | Limijadi_2026 | irrelevant | 0 | 0 | The paper is a narrative review on marine nutraceuticals and does not report quantitative pharmacokinetic parameters for recombinant human insulin-like growth factor 1. |
| popPK | Lin_1995 | irrelevant | 0 | 0 | The study is a mechanistic investigation of IGF-1's effect on renal regeneration and receptor activation, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Fc-growth hormone fusion protein, not recombinant human insulin-like growth factor 1 (IGF-1), which is only measured as a pharmacodynamic biomarker. |
| popPK | Madan_2022 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of paltusotine, not recombinant human insulin-like growth factor 1 (IGF-1), which is only measured as a pharmacodynamic biomarker. |
| popPK | Mannino_2013 | irrelevant | 0 | 0 | The study investigates genetic associations with circulating IGF-1 levels and insulin sensitivity, not the pharmacokinetic disposition parameters (CL, V, ka) of recombinant human IGF-1 as a drug. |
| popPK | Mantik_2023 | irrelevant | 0 | 0 | The paper is a review of anti-diabetic drugs for dementia and does not report pharmacokinetic parameters for recombinant human IGF-1. |
| popPK | Manzo_1993 | irrelevant | 0 | 0 | The study measures renal function (creatinine clearance) as a physiological endpoint, not the pharmacokinetic disposition parameters (CL, V, t1/2) of the IGF-1 drug itself. |
| popPK | Martín-Rodríguez_2025 | irrelevant | 0 | 0 | The paper is a narrative review on physical activity and cognitive function in aging, with no pharmacokinetic data for recombinant human insulin-like growth factor 1. |
| popPK | Mashayekhi-Sardoo_2019 | irrelevant | 0 | 0 | The paper is a review of anticancer drugs (cisplatin, methotrexate, etc.) and mentions IGF-1 only as a biological factor affected by diabetes, not as the subject of a pharmacokinetic study. |
| popPK | Mehls_1992 | irrelevant | 0 | 0 | The paper is a review discussing the mechanism of action of growth hormone and IGF-1 in renal transplantation, but it does not report quantitative pharmacokinetic parameters (CL, V, etc.) for recombinant human IGF-1. |
| popPK | Mehls_1994 | irrelevant | 0 | 0 | The paper is a review of growth hormone treatment in chronic renal failure and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for recombinant human insulin-like growth factor 1. |
| popPK | Mikkonen_2017 | irrelevant | 0 | 0 | The paper studies proteasome expression in C. elegans and does not report pharmacokinetic parameters for recombinant human insulin-like growth factor 1. |
| popPK | Mizuno_2001 | relevant | 9 | 2 | The paper describes a pharmacokinetic study of IGF-1 in humans with a compartmental model, but the specific numeric parameter values are not present in the provided evidence text. |
| popPK | Nakamura_2019 | irrelevant | 0 | 0 | The study is a tissue engineering/regeneration study using IGF-1 as a growth factor in scaffolds, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Nishimura_2021 | irrelevant | 0 | 0 | The study focuses on insulin icodec, not recombinant human insulin-like growth factor 1 (rhIGF-1). |
| popPK | Nutting_1995 | irrelevant | 0 | 0 | The study investigates the effect of octreotide on calcium balance in Duchenne muscular dystrophy and does not report pharmacokinetic parameters for recombinant human insulin-like growth factor 1. |
| popPK | Ojaghi_2024 | irrelevant | 0 | 0 | The study investigates glucose homeostasis in naked mole-rats using IGF-1 as a challenge agent, not as the subject drug for PK parameter estimation. |
| popPK | Oomen_2002 | irrelevant | 0 | 0 | The study evaluates the effect of growth hormone replacement on urinary albumin excretion and reports IGF-1 concentrations as a biomarker, but does not report pharmacokinetic parameters (CL, V, ka, etc.) for recombinant human IGF-1. |
| popPK | Osborn_2002 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of albutropin (a growth hormone-albumin fusion), not recombinant human insulin-like growth factor 1 (IGF-1), which is only mentioned as a pharmacodynamic biomarker. |
| popPK | Papagiannopoulos-Vatopaidinos_2025 | irrelevant | 0 | 0 | The study measures IGF-1 levels as a biomarker in a fasting study, not the pharmacokinetics of recombinant human IGF-1 as a drug. |
| popPK | Parent_2023 | irrelevant | 0 | 0 | no_text gate: only 53 chars of text extracted (&lt; 400) |
| popPK | Piccolo_2024 | irrelevant | 0 | 0 | The study investigates the physiological response to lipid emulsion in fetal sheep and only reports a change in circulating IGF-1 levels, not pharmacokinetic parameters (CL, V, etc.) for recombinant human IGF-1. |
| popPK | Pires_2019 | irrelevant | 0 | 0 | The study investigates the mechanistic role of IGF-1 receptor signaling in cardiac autophagy in mice and does not report pharmacokinetic parameters for recombinant human IGF-1. |
| popPK | Porcu_2017 | irrelevant | 0 | 0 | The study measures circulating and follicular fluid concentrations of IGF-1 in response to nutritional treatment, but does not report pharmacokinetic parameters (CL, V, ka, etc.) for recombinant human IGF-1. |
| popPK | Rabkin_1996 | relevant | 9 | 2 | The study reports pharmacokinetic parameters (MCR, Vd) for recombinant human IGF-1 in humans, but the specific numeric values are not present in the provided abstract text. |
| popPK | Razazpour_2026 | irrelevant | 0 | 0 | The paper is a narrative review on exercise and memory mechanisms, mentioning IGF-1 only as a systemic factor, and contains no pharmacokinetic data for recombinant human IGF-1. |
| popPK | Revuelta_2022 | irrelevant | 0 | 0 | The paper discusses Alzheimer's disease and KV1.3 channel blockade, mentioning IGF-1 only as a marker of microglial phagocytic response, and contains no pharmacokinetic data for recombinant human insulin-like growth factor 1. |
| popPK | Rizzolo_2022 | irrelevant | 0 | 0 | The study focuses on the effects of FGF15 overexpression on drug-metabolizing enzymes in mice and does not report pharmacokinetic parameters for recombinant human insulin-like growth factor 1. |
| popPK | Ronis_2007 | irrelevant | 0 | 0 | The paper is a symposium proceedings on alcohol-induced endocrine disruption and does not report pharmacokinetic parameters for recombinant human IGF-1. |
| popPK | Sahoo_2026 | irrelevant | 0 | 0 | The paper is a review of the neuroprotective mechanisms of physical exercise and mentions IGF-1 only as a neurotrophic factor, not as a subject of pharmacokinetic analysis. |
| popPK | Santosa_2020 | irrelevant | 0 | 0 | The study measures endogenous IGF-1 levels as a biomarker for nutritional status in leprosy patients, not the pharmacokinetics of exogenous recombinant IGF-1. |
| popPK | Sarfstein_2022 | irrelevant | 0 | 0 | The paper is a mechanistic study on gene expression regulation (UGT2B15) by IGF1 in cell lines and animals, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Sciacca_2012 | irrelevant | 0 | 0 | The paper is a review discussing insulin analogs and cancer risk, not a pharmacokinetic study of recombinant human IGF-1. |
| popPK | Sevigny_2008 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy of MK-677 on Alzheimer's disease progression and reports only percentage changes in serum IGF-1 levels, not pharmacokinetic parameters (CL, V, t1/2) for recombinant human IGF-1. |
| popPK | Shaukat_2023 | irrelevant | 0 | 0 | The paper is a review of Nigella sativa and Thymoquinone for diabetes, and IGF-1 is only mentioned as a target of upregulation, not as the subject of a PK study. |
| popPK | Shin_2022 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of a Grabody B-fused antibody for brain delivery, not the disposition parameters of recombinant human IGF-1 itself. |
| popPK | Singh-Mallah_2017 | irrelevant | 0 | 0 | The study investigates the mechanistic effects of a cGP metabolite on mammary involution and IGF-1 function in rats, but does not report pharmacokinetic parameters (CL, V, t1/2) for recombinant human IGF-1. |
| popPK | Singh_2019 | irrelevant | 0 | 0 | The paper is a review of resveratrol, and IGF-1 is only mentioned as a signaling molecule modulated by resveratrol, not as the subject drug for PK analysis. |
| popPK | Sterner_1994 | irrelevant | 0 | 0 | The study measures serum IGF-1 levels as a nutritional marker in rats with renal failure, not the pharmacokinetic disposition parameters (CL, V, etc.) of recombinant human IGF-1. |
| popPK | Sun_2026 | irrelevant | 0 | 0 | The paper is a narrative review of IGF-1 in neurodegenerative diseases and does not report quantitative pharmacokinetic parameters (CL, V, etc.) for recombinant human IGF-1. |
| popPK | Tang_2021 | irrelevant | 0 | 0 | The paper is a review of Chinese medicines for diabetic nephropathy and does not report pharmacokinetic parameters for recombinant human insulin-like growth factor 1. |
| popPK | Thorsted_2016 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of recombinant human growth hormone (rhGH), not recombinant human insulin-like growth factor 1 (rhIGF-1), which is only used as a pharmacodynamic biomarker. |
| popPK | Tsau_1991 | irrelevant | 0 | 0 | The study measures IGF-1 concentrations in tissue and urine as a biomarker of renal growth, not the pharmacokinetic disposition parameters (CL, V, t1/2) of exogenous recombinant IGF-1. |
| popPK | Tymen_2013 | irrelevant | 0 | 0 | The paper is an immunology study on wound healing in mice and does not report pharmacokinetic parameters for recombinant human insulin-like growth factor 1. |
| popPK | Vaught_1996 | irrelevant | 0 | 0 | The paper describes neuroprotective efficacy and mechanism of action (EC50) in animal models, but does not report pharmacokinetic disposition parameters (CL, V, t1/2) for rhIGF-1. |
| popPK | Venepalli_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of IGF-Methotrexate (IGF-MTX), a conjugate, rather than recombinant human insulin-like growth factor 1 (rhIGF-1) itself. |
| popPK | Voisin_2023 | irrelevant | 0 | 0 | The paper investigates the role of macrophages and IGF1 in Staphylococcus aureus infection and does not report pharmacokinetic parameters for recombinant human insulin-like growth factor 1. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper is a mechanistic study on IGF-1 signaling and hair follicle aging in mice, containing no pharmacokinetic parameters or disposition data. |
| popPK | Wang_2025_2 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a PEGylated human growth hormone (ZHB111), not recombinant human insulin-like growth factor 1 (rhIGF-1). |
| popPK | Warfel_2017 | irrelevant | 0 | 0 | The study focuses on metabolic phenotypes in CPT1b knockout mice and mentions IGF-1 levels only as a secondary observation, without providing any pharmacokinetic parameters (CL, V, ka, etc.) for recombinant human IGF-1. |
| popPK | Williams_2008 | irrelevant | 2 | 0 | The paper is a review that explicitly states there are "little published data pertaining to pharmacokinetic properties" and does not provide any quantitative PK parameter values. |
| popPK | Xiao_2019 | irrelevant | 0 | 0 | The study investigates the physiological effects of IGF-1 deletion on hypertension and renal function in mice, not the pharmacokinetic disposition parameters (CL, V, t1/2) of recombinant human IGF-1 as a drug. |
| popPK | Xin_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for teprotumumab (an antibody), not for recombinant human insulin-like growth factor 1 (rhIGF-1). |
| popPK | Xue_2022 | irrelevant | 0 | 0 | The study focuses on the delivery of SN38 using IGF-1 as a targeting ligand, not the pharmacokinetics of recombinant human IGF-1 itself. |
| popPK | Yakar_2001 | irrelevant | 0 | 0 | The study is a mechanistic investigation of insulin sensitivity in a mouse model and does not report quantitative pharmacokinetic parameters (CL, V, t1/2) for recombinant human IGF-1. |
| popPK | Yao_2017 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of pasireotide, not recombinant human insulin-like growth factor 1 (IGF-1), which is only mentioned as a biomarker. |
| popPK | Yu_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of the octreotide analog TE-8214, using IGF-1 only as a pharmacodynamic biomarker, not as the subject drug. |
| popPK | Zembron-Lacny_2020 | irrelevant | 0 | 0 | The study is a clinical trial on cryotherapy and muscle injury markers, not a pharmacokinetic study of recombinant human IGF-1. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The study focuses on FVIII pharmacokinetics in rats, while IGF-1 is only used as a model protein for in vitro release studies without any PK parameter reporting. |
| popPK | Zhao_2009 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of IGF-1 receptor function on amyloid beta clearance, not a pharmacokinetic study of recombinant human IGF-1. |
| popPK | Zhou_2000 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of octreotide acetate, not recombinant human insulin-like growth factor 1 (IGF-1), which is only used as a pharmacodynamic biomarker. |
| popPK | Zhou_2023 | irrelevant | 0 | 0 | The study investigates the role of CD11b in axonal debris clearance and mentions IGF-1 as a signaling molecule in microglial phagocytosis, but it does not report pharmacokinetic parameters (CL, V, t1/2) for recombinant human IGF-1. |
| popPK | Zujewski_2002 | irrelevant | 0 | 0 | The paper is a review of breast cancer chemoprevention agents (SERMs and retinoids) and mentions IGF-1 only as a biomarker modulated by fenretinide, without reporting any pharmacokinetic parameters for recombinant human IGF-1. |
| popPK | de_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of BIM23B065, not recombinant human insulin-like growth factor 1 (IGF-1), which is only measured as a biomarker. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brecombinant_human_insulin_like_growth_factor_1%5D&amp;body=Drug%3A%20recombinant_human_insulin_like_growth_factor_1%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_recombinant_human_insulin_like_growth_factor_1%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
