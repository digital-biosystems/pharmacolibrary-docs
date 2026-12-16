<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;rhIGFBP-3&quot;}]"></div>

# rhIGFBP-3

- **generic name:** rhIGFBP-3
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB05897](https://go.drugbank.com/drugs/DB05897) · **PubChem:** none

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
| 2026-12-13 21:26 | 1:11 | 0/0/0 | 0/0/0 | 0/0/0 | 1,762/202 | einfracz / qwen3.8-27b | 5 | 2/3 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 27 matched, 113 returned
- **screened:** 7  ·  **relevant:** 2
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Frystyk_1999.pdf` | Frystyk J et al., The pharmacokinetics of free insulin-li…, Growth hormone & IGF resear… (1999) | popPK | 10 | [10.1054/ghir.1999.0100](https://doi.org/10.1054/ghir.1999.0100) | [10373348](https://pubmed.ncbi.nlm.nih.gov/10373348) | The study reports quantitative pharmacokinetic parameters (clearance, volume of distribution, half-life) for rhIGF-I (rhigfbp_3) in healthy human subjects. |
| `Adams_1995.pdf` | Adams S et al., Pharmacokinetics and bioavailability of…, Progress in growth factor r… (1995) | popPK | 9 | [10.1016/0955-2235(95)00003-8](https://doi.org/10.1016/0955-2235(95)00003-8) | [8817678](https://pubmed.ncbi.nlm.nih.gov/8817678) | The paper reports PK parameters (CL, AUC, bioavailability) for the rhIGF-I/IGFBP-3 complex in rats and monkeys, but specific numeric values for clearance or volume are not present in the provided text. |
| `Löfqvist_2009.pdf` | Löfqvist C et al., A pharmacokinetic and dosing study of i…, Pediatric research (2009) | popPK | 8 | [10.1203/pdr.0b013e31819d9e8c](https://doi.org/10.1203/pdr.0b013e31819d9e8c) | [19190540](https://pubmed.ncbi.nlm.nih.gov/19190540) | The study reports the half-life of rhIGFBP-3 (0.87 hours) in preterm infants, which is a quantitative disposition parameter, though full compartmental parameters (CL, V) are not explicitly listed in the abstract. |

<sub>queue written 2026-12-13 21:26 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Adams_1995 | relevant | 9 | 2 | The paper reports PK parameters (CL, AUC, bioavailability) for the rhIGF-I/IGFBP-3 complex in rats and monkeys, but specific numeric values for clearance or volume are not present in the provided text. |
| popPK | Alami_2008 | irrelevant | 0 | 0 | The study focuses on the antitumor efficacy and mechanism of action (Akt pathway) of rhIGFBP-3, not on its pharmacokinetic disposition parameters. |
| popPK | Angelloz-Nicoud_1998 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of IGFBP-3 fragments on cell proliferation, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Arab_2026 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cytotoxicity and gene expression in HeLa cells, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Arany_1996 | irrelevant | 2 | 0 | The study reports tissue distribution and qualitative clearance observations (percentages of dose) rather than quantitative compartmental pharmacokinetic parameters (CL, V, ka) for rhigfbp_3. |
| popPK | Bae_2012 | irrelevant | 0 | 0 | The paper investigates the mechanistic role of neutrophil proteinase 3 in diabetes and its effect on IGFBP3 degradation, but it does not report any pharmacokinetic parameters (CL, V, etc.) for rhigfbp_3. |
| popPK | Barreca_1995 | irrelevant | 0 | 0 | The study focuses on the effect of octreotide on IGF-I and IGFBP-3 levels and complex formation in acromegalic patients, not on the pharmacokinetic parameters (CL, V, etc.) of rhigfbp_3. |
| popPK | Barreca_1998 | irrelevant | 0 | 0 | The paper is a clinical case report on short stature and IGF levels, not a pharmacokinetic study of rhigfbp_3. |
| popPK | Barreca_2006 | irrelevant | 0 | 0 | The paper is a case report on Costello syndrome describing IGF system abnormalities, not a pharmacokinetic study of rhigfbp_3. |
| popPK | Bastian_1993 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of IGF-I and LR3IGF-I, not rhigfbp_3. |
| popPK | Baumrucker_2003 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of protein-protein binding (lactoferrin and IGFBP-3) and does not report pharmacokinetic disposition parameters for rhigfbp_3. |
| popPK | Bereket_1996 | irrelevant | 0 | 0 | The study investigates the effect of acidosis on IGF system concentrations and protease activity, not the pharmacokinetic disposition parameters (CL, V, etc.) of rhIGFBP-3. |
| popPK | Bereket_1998 | irrelevant | 0 | 0 | The study measures peritoneal transport/clearance of IGFBP-3 during dialysis, not systemic pharmacokinetic parameters (CL, V, ka) for rhIGFBP-3 as a dosed drug. |
| popPK | Blat_1994 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of IGF bioavailability using chick embryo fibroblasts and does not report pharmacokinetic parameters (CL, V, etc.) for rhIGFBP-3. |
| popPK | Blum_1990 | irrelevant | 0 | 0 | The paper is a diagnostic study evaluating IGFBP-3 levels in growth disorders and does not report quantitative pharmacokinetic parameters (CL, V, ka) for rhIGFBP-3. |
| popPK | Blumsohn_1994 | irrelevant | 0 | 0 | The study measures bone turnover markers and IGF-1/IGFBP-3 levels in pubertal girls but does not report pharmacokinetic parameters (CL, V, etc.) for rhigfbp_3. |
| popPK | Boroujerdi_1997 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of recombinant IGF-I, not rhigfbp_3, which is only mentioned as a binding protein in the model. |
| popPK | Braulke_1999 | irrelevant | 0 | 0 | The paper is a mechanistic study on IGFBP-3 metabolism in mouse fibroblasts and does not report pharmacokinetic parameters for rhigfbp_3. |
| popPK | Camacho-Hübner_1999 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of rhIGF-I, not rhigfbp_3 (IGFBP-3), which is only measured as a biomarker. |
| popPK | Camacho-Hübner_2006 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for rhIGF-I (the active drug component), not for rhIGFBP-3, which is a binding protein/co-administered agent in the complex. |
| popPK | Chantelau_2005 | irrelevant | 0 | 0 | The paper is a clinical case report on diabetic retinopathy and IGF-I levels, not a pharmacokinetic study of rhigfbp_3. |
| popPK | Chen_2000 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of octreotide, and IGFBP-3 is only measured as a pharmacodynamic biomarker, not as the subject drug. |
| popPK | Childs_2021 | irrelevant | 0 | 0 | The paper is a mechanistic study on atherosclerosis in mice focusing on the biological role of Igfbp3, not a pharmacokinetic study of rhigfbp_3. |
| popPK | Chin_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of humanin and its analogues, not rhigfbp_3. |
| popPK | Christ_2001 | irrelevant | 0 | 0 | The study measures VLDL apoB kinetics and reports IGFBP-3 concentrations as a biomarker, but does not perform pharmacokinetic modeling or report disposition parameters (CL, V, etc.) for rhIGFBP-3. |
| popPK | Christians_2015 | irrelevant | 0 | 0 | The study measures circulating levels of IGFBP-3 in mice to assess metabolic effects of Pappa2 deletion, but does not report pharmacokinetic parameters (CL, V, ka, etc.) for rhIGFBP-3. |
| popPK | Chung_2017 | relevant | 9 | 4 | The paper reports a population PK model for rhIGF-1/rhIGFBP-3 in preterm infants, but specific parameter estimates (CL, V) are in supplementary material, with only half-life (~2h) and concentration metrics (Cavg, Cmax) provided in the text. |
| popPK | Cinaz_1996 | irrelevant | 0 | 0 | The study measures serum concentrations of IGFBP-3 in diabetic children to assess pubertal development and disease status, but does not report pharmacokinetic parameters (CL, V, ka) for rhIGFBP-3 as a dosed drug. |
| popPK | Claussen_1997 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of proteolysis by cathepsin D and does not report pharmacokinetic parameters for rhigfbp_3. |
| popPK | Clot_2001 | irrelevant | 0 | 0 | The study reports steady-state plasma concentrations of IGFBP-3 in response to growth hormone therapy, not pharmacokinetic disposition parameters (CL, V, ka) for rhIGFBP-3 as a dosed drug. |
| popPK | Davenport_1990 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of IGF-I and the regulation of IGFBP-3 levels, not the pharmacokinetic parameters of the drug rhigfbp_3. |
| popPK | De_2001 | irrelevant | 0 | 0 | The study focuses on IGF-I clearance and IGFBP-3 levels/proteolysis in the context of IL-6 overexpression, not the pharmacokinetic parameters (CL, V, etc.) of the drug rhigfbp_3. |
| popPK | De_2002 | irrelevant | 0 | 0 | The paper is a mechanistic study on the role of IL-6 in growth failure and IGF-I/IGFBP-3 levels in mice, not a pharmacokinetic study of rhigfbp_3. |
| popPK | Donaghy_1996 | irrelevant | 0 | 0 | The paper is a review of IGF bioactivity and IGFBP regulation in growth hormone resistant states, containing no quantitative pharmacokinetic parameters for rhigfbp_3. |
| popPK | Dubaquié_2001 | irrelevant | 0 | 0 | The study focuses on IGF-I variants and their interaction with IGFBP-3, not the pharmacokinetics of rhIGFBP-3 itself as the subject drug. |
| popPK | Elias_1996 | irrelevant | 0 | 0 | The study measures steady-state concentrations of IGFBP-3 as a biomarker for retinopathy, not pharmacokinetic disposition parameters (CL, V, ka) for rhigfbp_3. |
| popPK | Fervenza_1998 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of IGF-I, not rhigfbp_3, which is only mentioned as a binding protein whose levels changed. |
| popPK | Firth_1998 | irrelevant | 0 | 0 | The paper is a structural biology study focusing on ligand binding affinities (Ka) and cell surface association of IGFBP-3 variants, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Firth_2002 | irrelevant | 2 | 0 | The study focuses on the functional effect of IGFBP-3 analogs on IGF-I hypoglycemia in rats and mentions clearance qualitatively, but does not report quantitative PK parameters (CL, V, t1/2) for rhIGFBP-3 itself. |
| popPK | Fowlkes_1994 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of protein degradation by matrix metalloproteinases, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Fowlkes_1994_2 | irrelevant | 0 | 0 | The study is a mechanistic investigation of proteolysis (degradation) of IGFBP-3 by matrix metalloproteinases in rat serum, not a pharmacokinetic study reporting quantitative disposition parameters like clearance or volume. |
| popPK | Frystyk_1999_2 | irrelevant | 0 | 0 | The study investigates the correlation between serum-free IGF-I and creatinine clearance in chronic renal failure, focusing on IGF-I bioavailability and IGFBP levels, rather than the pharmacokinetic disposition parameters (CL, V, ka) of rhIGFBP-3 as a dosed drug. |
| popPK | Gentilini_1998 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of IGFBP-3 expression and biological effects in hepatic stellate cells, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Grimes_1996 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of IGFBP-3 clearance by breast cancer cells, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, t1/2) for the drug rhigfbp_3. |
| popPK | Guevara-Aguirre_1997 | irrelevant | 0 | 0 | The study focuses on the efficacy of rhIGF-I treatment in children with GH receptor deficiency and does not report pharmacokinetic parameters for rhigfbp_3. |
| popPK | Hansen_2002 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of growth hormone (GH), not rhigfbp_3, although IGFBP-3 is mentioned as a covariate. |
| popPK | Harris-White_2005 | irrelevant | 0 | 0 | The paper is a review of LRP-1 in Alzheimer's disease and mentions IGFBP-3 only as a ligand, containing no pharmacokinetic data for rhigfbp_3. |
| popPK | Harris_2008 | irrelevant | 0 | 0 | The study investigates the association between IGF-I/IGFBP-3 levels and HPV natural history, not the pharmacokinetics of rhigfbp_3. |
| popPK | Higaki_1997 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of rhIGF-I (insulin-like growth factor-I), not rhIGFBP-3 (insulin-like growth factor binding protein-3), which is only mentioned as a binding partner. |
| popPK | Higaki_1997_2 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of rhIGF-I (insulin-like growth factor-I), not rhigfbp_3 (IGF-binding protein 3). |
| popPK | Holdaway_1999 | irrelevant | 0 | 0 | The study measures steady-state serum concentrations of IGFBP-3 in disease states, not pharmacokinetic disposition parameters (CL, V, ka) for a dosed drug. |
| popPK | Holloway_1994 | irrelevant | 0 | 0 | The study investigates the metabolic and bone turnover effects of recombinant human growth hormone (rhGH) and reports changes in IGFBP-3 levels, but does not provide pharmacokinetic parameters (CL, V, etc.) for rhigfbp_3. |
| popPK | Houdijk_1997 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of recombinant human growth hormone (rhGH), and IGFBP-3 is only measured as a pharmacodynamic biomarker, not as the subject drug. |
| popPK | Janssen_1997 | irrelevant | 0 | 0 | The study measures serum concentrations of IGFBP-3 in diabetic patients to assess disease associations, but does not report pharmacokinetic parameters (CL, V, ka) for rhIGFBP-3 as a dosed drug. |
| popPK | Jarkovská_2005 | irrelevant | 0 | 0 | The study measures plasma levels of ghrelin and IGFBP-3 in renal failure patients but does not report pharmacokinetic parameters (CL, V, etc.) for rhigfbp_3. |
| popPK | Jerome_2006 | irrelevant | 0 | 0 | The paper is a mechanistic study on the antitumor activity of rhIGFBP-3 and does not report pharmacokinetic parameters. |
| popPK | Kalinsky_2018 | irrelevant | 0 | 0 | The study focuses on the AKT inhibitor MK-2206, and IGFBP-3 is only mentioned as a secondary biomarker, not as the subject drug for PK modeling. |
| popPK | Keller_2007 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of recombinant human growth hormone (rhGH), not rhigfbp_3, which is only measured as a pharmacodynamic biomarker. |
| popPK | Kim_2025 | irrelevant | 0 | 0 | The paper is a mechanistic study on TBK1 signaling in head and neck cancer and does not report pharmacokinetic parameters for rhigfbp_3. |
| popPK | Kong_2002 | irrelevant | 0 | 0 | The study investigates the regulation of the acid-labile subunit (ALS) and IGF-I in rats, not the pharmacokinetics of rhIGFBP-3. |
| popPK | Kritsch_2000 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of IGF-I (clearance of free IGF-I vs. IGF-I/BP-3 complex), not the pharmacokinetic parameters of rhIGFBP-3 itself. |
| popPK | Kuan_2009 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamic effect of rhIGF-I on GFR and reports qualitative changes in IGFBP-3 levels, but does not provide quantitative pharmacokinetic parameters (CL, V, etc.) for rhigfbp_3. |
| popPK | Kutsal_2016 | irrelevant | 0 | 0 | The study measures serum levels of IGFBP-3 as a nutritional marker in renal patients, not pharmacokinetic disposition parameters (CL, V, etc.) for rhIGFBP-3 as a drug. |
| popPK | Laron_1994 | irrelevant | 0 | 0 | The study reports clinical outcomes and metabolic changes in Laron syndrome patients treated with IGF-I, but does not provide pharmacokinetic parameters (CL, V, etc.) for rhIGFBP-3. |
| popPK | Laursen_1994 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of human growth hormone (GH), and while it measures IGFBP-3 levels, it does not report PK parameters (CL, V, etc.) for rhIGFBP-3 as the subject drug. |
| popPK | Laursen_1995 | irrelevant | 0 | 0 | The study measures serum levels of IGFBP-3 as a metabolic response to growth hormone administration, but does not report pharmacokinetic parameters (CL, V, ka) for rhIGFBP-3 as the subject drug. |
| popPK | Lee_2013 | irrelevant | 0 | 0 | The study measures serum levels of IGFBP-3 as a biomarker for insulin sensitivity in PCOS, not pharmacokinetic disposition parameters (CL, V, etc.) of rhIGFBP-3 as a drug. |
| popPK | Lepenies_2010 | irrelevant | 0 | 0 | The study measures steady-state serum concentrations of IGFBP-3 in patients with chronic kidney disease to assess renal function, rather than performing a pharmacokinetic study to determine disposition parameters (CL, V, etc.) for rhIGFBP-3. |
| popPK | Ley_2013 | irrelevant | 2 | 0 | The study reports pharmacokinetics for the complex rhIGF-I/rhIGFBP-3, not rhigfbp_3 as a standalone subject drug, and no specific numeric PK parameters (CL, V, etc.) for rhigfbp_3 are provided in the evidence. |
| popPK | Lieberman_2001 | irrelevant | 0 | 0 | The paper is a review on prostate cancer chemoprevention trial design and does not report pharmacokinetic parameters for rhigfbp_3. |
| popPK | Liu_2005 | irrelevant | 0 | 0 | The study is a mechanistic/therapeutic investigation of apoptosis and tumor growth, not a pharmacokinetic study, and reports no disposition parameters (CL, V, etc.) for rhIGFBP-3. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of Fc-GH, not rhigfbp_3, which is only mentioned as a biomarker (IGFBP-3) in the pharmacodynamic results. |
| popPK | Mauras_1999 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of rhIGF-I, not rhIGFBP-3, which is only measured as a binding protein. |
| popPK | Mehls_1992 | irrelevant | 0 | 0 | The paper discusses the therapeutic effects of recombinant human growth hormone (rhGH) on IGF-I and IGFBP-3 levels in children with chronic renal failure, but it does not report pharmacokinetic parameters (CL, V, etc.) for rhigfbp_3 as the subject drug. |
| popPK | Miell_1992 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for rhIGF-I, not rhIGFBP-3, which is only measured as a biomarker. |
| popPK | Monaco_1997 | irrelevant | 0 | 0 | The study measures serum concentrations of IGF-binding proteins in rats but does not report pharmacokinetic parameters (CL, V, ka) for rhigfbp_3. |
| popPK | Mrózek_2012 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of exemestane and the effect of treatment on IGFBP-3 levels, not the pharmacokinetic parameters of rhIGFBP-3 itself. |
| popPK | Murakami_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ganitumab, not rhigfbp_3, which is only mentioned as a pharmacodynamic biomarker. |
| popPK | Nguyen_2011 | irrelevant | 0 | 0 | The study investigates the metabolic effects of hIGFBP-3 overexpression on glucose regulation and insulin secretion, not the pharmacokinetic disposition parameters (CL, V, etc.) of the protein. |
| popPK | Niu_2017 | irrelevant | 0 | 0 | The paper describes an analytical method for detecting anti-drug antibodies (ADA) and does not report any pharmacokinetic parameters for rhIGFBP-3. |
| popPK | Oleksik_2001 | irrelevant | 0 | 0 | The study investigates the effects of raloxifene on the GH-IGF axis and reports serum concentrations of IGFBP-3, but does not provide pharmacokinetic parameters (CL, V, ka, etc.) for rhIGFBP-3. |
| popPK | Ortenlöf_2023 | irrelevant | 0 | 0 | The study investigates the distribution and mechanism of IGF-1 uptake in the brain of rabbit pups, not the systemic pharmacokinetic parameters (CL, V, etc.) of rhIGFBP-3. |
| popPK | Phillips_1993 | irrelevant | 0 | 0 | The study investigates endogenous IGFBP clearance in rats following hepatectomy, not the pharmacokinetics of the recombinant drug rhIGFBP-3. |
| popPK | Price_1995 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on the regulation of IGFBP-3 expression in cell lines, not a pharmacokinetic study of rhigfbp_3. |
| popPK | Price_2004 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on cell proliferation and IGFBP expression, not a pharmacokinetic study of rhigfbp_3. |
| popPK | Rabkin_1996 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of IGF-1, not rhigfbp_3, which is only measured as a binding protein/comparator. |
| popPK | Rasmussen_2010 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of a long-acting growth hormone (NNC126-0083), not rhIGFBP-3, which is only measured as a pharmacodynamic biomarker. |
| popPK | Rosenfeld_1999 | irrelevant | 0 | 0 | The paper is a review of the IGFBP superfamily and does not report quantitative pharmacokinetic parameters for rhigfbp_3. |
| popPK | Salamat-Miller_2023 | irrelevant | 0 | 0 | The paper is an in vitro physical and chemical compatibility study of rhIGF-1/rhIGFBP-3 with other medications, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Samaras_1995 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of IGFBP-3's effect on cell function, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Schmid_1996 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of IGFBP-5 and IGFBP-3 in rat osteoblast cultures, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for rhIGFBP-3. |
| popPK | Schwab_1997 | irrelevant | 0 | 0 | The study measures plasma concentrations of IGFBP-3 in stroke patients to assess pathophysiology, but does not report pharmacokinetic parameters (CL, V, ka) for rhIGFBP-3 as a dosed drug. |
| popPK | Shim_2004 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of IGFBP-3's role in apoptosis, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Simon_1996 | irrelevant | 0 | 0 | The study reports clinical outcomes and IGF-BP3 levels in response to growth hormone treatment, but does not provide pharmacokinetic parameters (CL, V, etc.) for rhigfbp_3. |
| popPK | Singh_2019 | irrelevant | 0 | 0 | The paper is a review of resveratrol, and rhigfbp_3 (IGFBP-3) is only mentioned as a signaling molecule modulated by resveratrol, not as the subject drug for PK analysis. |
| popPK | Skjaerbaek_1998 | irrelevant | 0 | 0 | The study investigates the proteolysis (degradation) of IGFBP-3 in response to growth hormone, not the pharmacokinetic disposition parameters (CL, V, t1/2) of rhIGFBP-3 as a drug. |
| popPK | Smith_1992 | irrelevant | 0 | 0 | The paper is a mechanistic in vitro study on Sertoli cell regulation of IGFBP-3 expression and clearance, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for rhIGFBP-3 as a drug. |
| popPK | Spilcke-Liss_2011 | irrelevant | 0 | 0 | The study is an epidemiological analysis of the association between serum IGFBP-3 levels and carotid intima-media thickness, not a pharmacokinetic study of rhigfbp_3. |
| popPK | Stanhope_2010 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of recombinant human growth hormone (rhGH), not rhigfbp_3 (IGFBP-3), which is only measured as a pharmacodynamic biomarker. |
| popPK | Tönshoff_1997 | irrelevant | 0 | 0 | The paper is a review of the somatotropic hormone axis in chronic renal failure and does not report pharmacokinetic parameters for rhigfbp_3. |
| popPK | Underwood_1996 | irrelevant | 0 | 0 | The paper is a review discussing nutritional regulation of IGF-I and IGFBPs, not a pharmacokinetic study of rhigfbp_3, and contains no quantitative PK parameters for the subject drug. |
| popPK | Vaccarello_1993 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for recombinant IGF-I, not rhIGFBP-3, which is only mentioned as a binding protein with unchanged levels. |
| popPK | Williams_2008 | irrelevant | 2 | 0 | The paper is a review that explicitly states there are "little published data pertaining to pharmacokinetic properties" and does not provide any quantitative PK parameter values for rhIGFBP-3 or the complex. |
| popPK | Yarwood_1997 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of recombinant human IGF-I, not rhIGFBP-3, which is only measured as a secondary biomarker. |
| popPK | Yildiz_2008 | irrelevant | 0 | 0 | The study measures serum concentrations of IGFBP-3 as a biomarker for renal function, not pharmacokinetic disposition parameters (CL, V, etc.) for rhigfbp_3. |
| popPK | Zandbergen_2006 | irrelevant | 0 | 0 | The study investigates the effect of losartan on IGF-I system biomarkers (including IGFBP-3) in diabetic patients, but does not report pharmacokinetic parameters (CL, V, etc.) for rhIGFBP-3. |
| popPK | Zdravkovic_2001 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of NN703 (tabimorelin), and IGFBP-3 is only measured as a pharmacodynamic biomarker, not as the subject drug. |
| popPK | van_1993 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of growth hormone (GH), not rhigfbp_3, which is only measured as a growth-related biomarker. |
| popPK | van_1996 | irrelevant | 0 | 0 | The study measures serum concentrations of IGFBP-3 in response to growth hormone therapy but does not report pharmacokinetic parameters (CL, V, ka) for rhigfbp_3. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brhigfbp_3%5D&amp;body=Drug%3A%20rhigfbp_3%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_rhigfbp_3%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
