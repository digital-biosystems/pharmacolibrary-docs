<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Interleukin-7&quot;}]"></div>

# Interleukin-7

- **generic name:** Interleukin-7
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11997](https://go.drugbank.com/drugs/DB11997) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Interleukin_7">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> | [Park_2025_ALC](drugs/drug_interleukin_7/pd_Park_2025_ALC.md) | Absolute Lymphocyte Count ← rhIL-7-hyFc · delayed effect through transit (transduction) compartments | — | Park S et al., Population Pharmacokinetic and Pharmaco…, Drug design, development an… (2025) | [10.2147/DDDT.S564085](https://doi.org/10.2147/DDDT.S564085) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-15 03:12 | 36:54 | 0/0/0 | 0/1/0 | 0/0/0 | 1,473,293/107,842 | einfracz / qwen3.8-27b | 58 | 45/13 | 58/0 | 0 |

## Coverage

- **PubMed hits:** 2426 matched, 211 returned
- **screened:** 53  ·  **relevant:** 4
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bui_1994.pdf` | Bui T et al., Differential disposition of soluble and…, Pharmaceutical research (1994) | popPK | 8 | [10.1023/a:1018955708443](https://doi.org/10.1023/a:1018955708443) | [8058629](https://pubmed.ncbi.nlm.nih.gov/8058629) | The study reports pharmacokinetic parameters (bioavailability, kinetics) for IL-7 in guinea pigs, but specific numeric values for clearance or volume are not present in the provided abstract text. |
| `Ariel_1997.pdf` | Ariel A et al., Induction of T cell adhesion to extrace…, European journal of immunol… (1997) | pd | 4 | [10.1002/eji.1830271015](https://doi.org/10.1002/eji.1830271015) | [9368611](https://www.ncbi.nlm.nih.gov/pubmed/9368611) | metadata signals extractable PD data (IC50) |
| `Johnson_1994.pdf` | Johnson K et al., Soluble IL-2 receptor beta and gamma su…, European cytokine network (1994) | pd | 4 |  | [8049354](https://www.ncbi.nlm.nih.gov/pubmed/8049354) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-15 03:07 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Abu-Farha_2023 | not_relevant | 0 | 0 | The paper investigates the effect of an ANGPTL8 variant on IL-7 levels as a biomarker of inflammation, not the pharmacokinetics or pharmacodynamics of IL-7 as a therapeutic drug. |
| popPK | Abubaker_2025 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on Alzheimer's disease and cytokine signaling, not a pharmacokinetic study of interleukin-7. |
| popPK | Adachi_2018 | irrelevant | 0 | 0 | The study focuses on the immunological efficacy of CAR-T cells engineered to express IL-7, not on the pharmacokinetic disposition parameters of IL-7 itself. |
| popPK | Akilimali_2017 | irrelevant | 0 | 0 | The study measures cytokine levels as biomarkers for disease prediction, not pharmacokinetic parameters (CL, V, etc.) for interleukin-7. |
| popPK | Alabdulkarim_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for amikacin, not interleukin_7. |
| popPK | Alugupalli_2003 | irrelevant | 0 | 0 | The paper is an immunological study on Borrelia hermsii clearance in mice, where IL-7 is only mentioned as a knockout gene in mice, not as a drug subject to pharmacokinetic analysis. |
| popPK | Amezcua_2019 | irrelevant | 0 | 0 | The paper is an immunology study on T-cell memory and bacterial infection, not a pharmacokinetic study of interleukin-7. |
| PGx | Amiri_2023 | not_relevant | 0 | 0 | The paper is a comparative genomic study of goat breeds focusing on selection signatures for milk production and adaptation, not a pharmacogenomic study of drug PK/PD. |
| PGx | Ampuero_2022 | not_relevant | 0 | 0 | The paper studies the association between IL7R gene variants and disease severity/outcome in pneumonia, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Aparicio_2020 | irrelevant | 0 | 0 | The study measures cytokine concentrations in human milk, not the pharmacokinetic disposition parameters (CL, V, etc.) of interleukin-7 as a drug. |
| popPK | Ariel_1997 | irrelevant | 0 | 0 | The paper describes the immunological mechanism of T-cell adhesion induced by interleukin-7, not its pharmacokinetic disposition parameters. |
| popPK | Bardol_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for clonidine and midazolam, not interleukin_7. |
| popPK | Barraza-Vergara_2023 | irrelevant | 0 | 0 | The study is an in vitro assessment of poly(methyl methacrylate) toxicity and does not report pharmacokinetic parameters for interleukin-7. |
| popPK | Behbod_2001 | irrelevant | 0 | 0 | The study focuses on the immunosuppressive effects of the Janus kinase 3 inhibitor AG-490 on heart allografts, with IL-7 mentioned only as a cytokine involved in Jak3 activation, not as the subject of pharmacokinetic analysis. |
| popPK | Belyaev_2010 | irrelevant | 0 | 0 | The paper is an immunology study on hematopoiesis during malaria infection in mice and does not report pharmacokinetic parameters for interleukin-7. |
| popPK | Biondi_2024 | irrelevant | 0 | 0 | The paper is a transcriptomic study of gene expression in COVID-19 patients and does not report pharmacokinetic parameters for interleukin-7. |
| popPK | Blackman_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for methotrexate, not interleukin_7. |
| popPK | Boettler_2006 | irrelevant | 0 | 0 | The study investigates the expression of the interleukin-7 receptor (CD127) on T cells as a marker for memory formation, not the pharmacokinetics of the drug interleukin-7. |
| popPK | Borthwick_2000 | irrelevant | 0 | 0 | The paper is an immunological study on T-cell differentiation and apoptosis, not a pharmacokinetic study of interleukin-7. |
| popPK | Boulware_2010 | irrelevant | 0 | 0 | The study measures serum cytokine levels (including IL-7) as biomarkers for disease risk, not pharmacokinetic parameters. |
| popPK | Boyman_2009 | irrelevant | 0 | 0 | The paper is a review of T-cell homeostasis and the role of IL-7 as a cytokine, containing no pharmacokinetic data or quantitative disposition parameters for IL-7. |
| PGx | Briassouli_2026 | not_relevant | 0 | 0 | The paper reviews IL2RG mutations and their impact on immune signaling and disease phenotypes, but does not report pharmacokinetic or pharmacodynamic parameters of interleukin-7 as a drug. |
| popPK | Bui_1994 | relevant | 8 | 2 | The study reports pharmacokinetic parameters (bioavailability, kinetics) for IL-7 in guinea pigs, but specific numeric values for clearance or volume are not present in the provided abstract text. |
| popPK | Burtea_2016 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for USPIO nanoparticles (imaging agents) and peptides, not for the drug interleukin-7 itself. |
| PGx | Calafiore_2016 | not_relevant | 0 | 0 | The paper focuses on genetic determinants of antioxidant content in tomato fruit, not pharmacogenomics of interleukin_7. |
| popPK | Campisciano_2019 | irrelevant | 0 | 0 | The paper is a microbiome/immunology study where IL-7 is mentioned only as a cytokine marker of immune response, not as a drug subject to pharmacokinetic analysis. |
| popPK | Cervo_2020 | irrelevant | 0 | 0 | The study is a cross-sectional epidemiological analysis of dietary inflammatory index and biomarker concentrations, not a pharmacokinetic study of interleukin-7. |
| popPK | Chidambaran_2024 | irrelevant | 0 | 0 | The study analyzes cytokine concentrations as biomarkers for pain outcomes, not as a pharmacokinetic study of interleukin-7 as a dosed drug. |
| popPK | Chidambaran_2024_2 | irrelevant | 0 | 0 | The study analyzes cytokine concentrations as biomarkers for pain outcomes, not as pharmacokinetic parameters (CL, V, etc.) for a dosed drug. |
| popPK | Ciceri_2022 | irrelevant | 0 | 0 | The study measures plasma cytokine levels (including IL-7) as biomarkers of inflammation in COVID-19 patients, not the pharmacokinetics of exogenous interleukin_7 dosing. |
| popPK | Cleto_2016 | irrelevant | 0 | 0 | The study measures serum levels of IL-7 as a biomarker of inflammation in leptospirosis patients to compare dialysis modes, rather than performing a pharmacokinetic study of IL-7 as a dosed drug. |
| popPK | Cole_2026 | irrelevant | 0 | 0 | The paper describes the use of an IL-7 fusion protein for CAR T cell manufacturing and efficacy in disease models, not the pharmacokinetic disposition of interleukin-7 itself. |
| popPK | Corrêa-Castro_2026 | irrelevant | 0 | 0 | The study measures plasma IL-7 levels as a biomarker of thymic output in a clinical context, but does not report pharmacokinetic parameters (CL, V, etc.) for IL-7 as a dosed drug. |
| popPK | Cosenza_1997 | irrelevant | 0 | 0 | The paper describes structural biology and mutational analysis of interleukin-7, not pharmacokinetic disposition parameters. |
| popPK | Cotari_2013 | irrelevant | 0 | 0 | The paper focuses on cell-to-cell variability in cytokine signaling (EC50) in T cells, not on the pharmacokinetic disposition parameters (CL, V, t1/2) of interleukin-7. |
| popPK | Coupet_2022 | irrelevant | 4 | 2 | The study reports only AUC and peak concentration for the viral vector product in non-human primates, lacking standard compartmental PK parameters (CL, V, t1/2) required for population PK modeling. |
| popPK | Crees_2023 | irrelevant | 0 | 0 | The paper is a clinical case report describing the therapeutic use of IL-7 for immune adjuvant therapy, with no pharmacokinetic modeling or quantitative disposition parameters reported. |
| PGx | Croizat_1999 | not_relevant | 0 | 0 | The paper reports associations between HbF levels and cytokine concentrations in sickle cell anemia, but does not report a pharmacogenomic effect on the PK or PD of the drug interleukin_7. |
| popPK | Cui_2024 | irrelevant | 0 | 0 | The study is a pharmacodynamic investigation of a traditional Chinese medicine formula in mice, where IL-7 is measured as a biomarker of inflammation, not as a subject drug for pharmacokinetic analysis. |
| PGx | Dai_2026 | not_relevant | 0 | 0 | The paper investigates the effect of IL-7R gene polymorphisms on the efficacy of infliximab, not on the pharmacokinetics or pharmacodynamics of interleukin-7 itself. |
| popPK | Daix_2023 | relevant | 8 | 4 | The study reports pharmacokinetic parameters (Cmax, AUC) for interleukin-7 (CYT107) in humans, but lacks derived disposition parameters like clearance (CL) or volume (V) in the provided text. |
| popPK | De_2013 | irrelevant | 0 | 0 | The paper is a study on T-cell progenitor development in mice and does not report any pharmacokinetic parameters for interleukin-7. |
| popPK | Deng_2018 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study in mice where interleukin-7 is used as a therapeutic agent, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Derippe_2022 | irrelevant | 0 | 0 | The study models the pharmacokinetics of the CAR-T cell product UCART19, using IL-7 only as a mechanistic covariate/driver for expansion rather than as the subject drug for PK parameter estimation. |
| PGx | Dower_2023 | not_relevant | 0 | 0 | The paper describes a novel peptide agonist for the IL-7 receptor and its pharmacological properties, but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Dupont_2014 | irrelevant | 0 | 0 | The study is an ex vivo mechanistic analysis of cytokine dose-response (EC50) on T-cell signaling, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Ellis_2019 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the monoclonal antibody GSK2618960 (an IL-7 receptor antagonist), not for the cytokine interleukin-7 itself. |
| popPK | Fae_2026 | irrelevant | 0 | 0 | The paper is a clinical cohort study analyzing cytokine biomarker levels and network associations with mortality in infective endocarditis, not a pharmacokinetic study of interleukin-7. |
| popPK | Fauchet_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for nemolizumab (an IL-31 receptor antagonist), not for interleukin_7. |
| popPK | Feng_2021 | irrelevant | 0 | 0 | The study focuses on the efficacy of CAR-T cells secreting IL-7, not the pharmacokinetic parameters (CL, V, etc.) of IL-7 itself. |
| popPK | Fu_2027 | irrelevant | 0 | 0 | The paper describes an immunological mechanism involving IL-7 as a cytokine, not a pharmacokinetic study of IL-7 as a drug. |
| PGx | Fuentes-Mattei_2010 | not_relevant | 0 | 0 | The paper studies the effect of air pollution on cytokine release in cell lines, not the effect of a gene variant on the pharmacokinetics or pharmacodynamics of interleukin-7 as a drug. |
| popPK | Fukatsu_2006 | irrelevant | 0 | 0 | The study is a pharmacodynamic investigation of IL-7's effect on gut-associated lymphoid tissue cell counts and IgA levels, reporting no pharmacokinetic parameters (CL, V, t1/2, etc.). |
| popPK | Funk_2025 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of NK cell-mediated clearance of senescent cells, where interleukin-7 is used as a co-stimulatory agent rather than being the subject of pharmacokinetic analysis. |
| popPK | Gallego-Hernández_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for linezolid, not interleukin_7. |
| popPK | Gasnault_2014 | irrelevant | 0 | 0 | The paper is a clinical case report focusing on immunological and clinical outcomes (T-cell counts, JCV clearance) rather than pharmacokinetic disposition parameters (CL, V, t1/2) for interleukin-7. |
| popPK | Gately_1991 | irrelevant | 0 | 0 | The paper is an in-vitro immunology study characterizing the biological activity of IL-12, with no pharmacokinetic parameters reported for IL-7. |
| PGx | Gervas-Arruga_2015 | not_relevant | 0 | 0 | The paper analyzes the association between genetic variants and bone disease/cytokine levels in Gaucher disease, but does not report pharmacogenomic effects on the PK or PD of the drug interleukin_7. |
| PGx | González-Hernández_2026 | not_relevant | 0 | 0 | The paper reports an association between a gene variant and clinical outcomes (adverse events and survival), not a change in the pharmacokinetic or pharmacodynamic parameters of the drug itself. |
| PGx | Grigorian_2012 | not_relevant | 0 | 0 | The paper is a review of MS pathogenesis involving IL-7RA genetics and N-glycosylation, not a pharmacogenomic study of the drug Interleukin-7. |
| popPK | Gusdon_2020 | irrelevant | 0 | 0 | The study measures cytokine levels (including IL-7) as biomarkers of inflammation in SAH patients, not the pharmacokinetic disposition of exogenous interleukin-7. |
| PGx | Gusdon_2020 | not_relevant | 0 | 0 | The paper reports the effect of Haptoglobin genotype on endogenous cytokine levels (including IL-7) in a disease context, not the pharmacokinetics or pharmacodynamics of exogenous interleukin-7 as a drug. |
| popPK | Han_2025 | irrelevant | 0 | 0 | The study investigates the mechanism of a traditional Tibetan medicine in rats, mentioning IL-7 only as a potential target, and contains no pharmacokinetic parameters for interleukin-7. |
| popPK | He_2013 | irrelevant | 0 | 0 | The study measures serum cytokine expression levels (signal intensities) in HBV patients, not the pharmacokinetic disposition parameters (CL, V, etc.) of interleukin-7 as a drug. |
| popPK | Helfer_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of lansoprazole, not interleukin_7. |
| popPK | Hernández-Gago_2026 | irrelevant | 0 | 0 | The paper is a systematic review of pharmacokinetics in obese pediatric patients and does not mention or report data for interleukin_7. |
| PGx | Hinrichs_2021 | not_relevant | 0 | 0 | The paper analyzes transcriptomic differences in T cells and CCL5 secretion in Sjögren's syndrome, but does not report pharmacogenomic effects on the PK or PD of interleukin-7. |
| PGx | Hirai_2026 | not_relevant | 0 | 0 | The paper investigates the association between a genetic variant and asthma severity/inflammation markers, not the pharmacokinetics or pharmacodynamics of the drug interleukin-7. |
| popPK | Hirunsomboon_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for vancomycin, not interleukin_7. |
| popPK | Hodge_2011 | irrelevant | 2 | 0 | The study focuses on immunophenotypic changes and qualitative mathematical modeling of receptor-mediated clearance mechanisms rather than reporting quantitative pharmacokinetic parameters (CL, V, ka) for interleukin-7. |
| PGx | Hoffjan_2010 | not_relevant | 0 | 0 | The paper discusses genetic susceptibility to multiple sclerosis and response to interferon beta, but does not report pharmacogenomic effects on the PK or PD of interleukin-7. |
| popPK | Hou_2018 | irrelevant | 0 | 0 | The study investigates the immunological function of IL-7 on T cells in HCV patients and does not report any pharmacokinetic parameters (CL, V, t1/2, etc.) for the drug. |
| popPK | Imanishi_2000 | irrelevant | 0 | 0 | The paper is a review of cytokine expression in infections and does not report any pharmacokinetic parameters for interleukin-7. |
| popPK | Iwai_2008 | irrelevant | 0 | 0 | The paper is an immunological study on T cell proliferation and cytokine signaling, not a pharmacokinetic study of interleukin-7. |
| popPK | Jabeen_2024 | irrelevant | 0 | 0 | The study measures cytokine expression levels (mRNA) in response to HCV treatment, not the pharmacokinetic disposition parameters (CL, V, etc.) of interleukin-7 as a drug. |
| popPK | Jamois_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of tocilizumab and soluble IL-6R, not interleukin-7. |
| popPK | Jia_2024 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a nanobody (CPA-VHH) against Clostridium perfringens alpha toxin, and Interleukin-7 (IL-7) is only mentioned as a cytokine measured via qPCR in mouse tissue, not as the subject drug for PK analysis. |
| popPK | Jin_2021 | irrelevant | 0 | 0 | The study focuses on the efficacy of CAR-T cells in a mouse model and uses IL-7 only as a culture supplement, reporting no pharmacokinetic parameters for IL-7. |
| popPK | Jogdand_2016 | irrelevant | 0 | 0 | The paper is a review of Tfh cell differentiation mechanisms and does not report any pharmacokinetic parameters for interleukin-7. |
| popPK | Johnson_1994 | irrelevant | 0 | 0 | The paper focuses on the binding kinetics of IL-2 to soluble receptor subunits, not the pharmacokinetics of interleukin-7. |
| popPK | Jones_2026 | irrelevant | 0 | 0 | The study investigates ketamine's effects on depression and uses IL-7 as a biomarker/correlate, not as the subject drug for pharmacokinetic analysis. |
| popPK | Jönsson_1993 | irrelevant | 0 | 0 | The study investigates the biological responsiveness of B-cell precursors to IL-7 in mice, not the pharmacokinetic disposition parameters (CL, V, etc.) of the drug itself. |
| popPK | Kang_2015 | irrelevant | 0 | 0 | The study focuses on the immunological efficacy of IL-7-mFc in protecting mice from influenza, not on the pharmacokinetic disposition parameters (CL, V, etc.) of the drug. |
| PGx | Kang_2015 | not_relevant | 0 | 0 | The paper describes the immunological mechanism of action of IL-7-mFc in mice but does not report any pharmacogenomic effects (gene variants) on PK or PD parameters. |
| popPK | Kasten_2010 | irrelevant | 0 | 0 | The study is a mechanistic immunology investigation in mice focusing on immune cell recruitment and cytokine production, not a pharmacokinetic study reporting quantitative disposition parameters for IL-7. |
| PGx | Ke_2019 | not_relevant | 0 | 0 | The paper investigates the pharmacodynamic effect of IL-7 on cisplatin resistance in cancer cells, not the effect of a gene variant on the PK/PD of IL-7 itself. |
| popPK | Kern_2016 | irrelevant | 0 | 0 | The study focuses on receptor occupancy and signaling (PD) of an anti-IL-7R antibody, not the pharmacokinetic disposition parameters (CL, V, etc.) of interleukin-7 itself. |
| PGx | Kielsen_2018 | not_relevant | 0 | 0 | The paper investigates the impact of a receptor genotype on clinical outcomes (GVHD, infection) and immune cell counts, not on the pharmacokinetic or pharmacodynamic parameters of the drug interleukin-7 itself. |
| PGx | Kim_2016 | not_relevant | 0 | 0 | The paper discusses natural selection signatures in livestock genomes, not pharmacogenomic effects on the PK/PD of interleukin-7. |
| popPK | Kim_2025 | relevant | 8 | 4 | The study reports non-compartmental PK parameters (Cmax, AUC, half-life) for GX-I7 (an IL-7 fusion protein) in humans, but specific numeric values for AUC and detailed half-life data are referenced in Supplementary Table S2 which is not provided. |
| popPK | Kim_2026 | irrelevant | 2 | 0 | The paper is a methodological study deriving an exact formula for competitive TMDD models, using rhIL-7-hyFc data only as a validation case without reporting specific quantitative PK parameter values (CL, V, etc.) for interleukin_7 in the provided text. |
| popPK | Kittipatarin_2010 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on T-cell signaling and dose-response, not a pharmacokinetic study reporting disposition parameters for interleukin-7. |
| popPK | Koshman_2021 | irrelevant | 0 | 0 | The study measures cytokine levels (including IL-7) as biomarkers of inflammation in dogs following LPS administration, rather than performing a pharmacokinetic study of IL-7 as a dosed drug. |
| popPK | Kottom_2026 | irrelevant | 0 | 0 | The paper is a review of immunopathogenic mechanisms and immune-based therapies for Pneumocystis pneumonia, not a pharmacokinetic study of interleukin-7. |
| PGx | Kuo_2017 | not_relevant | 0 | 0 | The paper studies methadone treatment and HIV, reporting correlations between CDH2 variants and IL-7 levels, but does not report a pharmacogenomic effect on the PK or PD of interleukin_7 itself. |
| popPK | Lalvani_1997 | irrelevant | 0 | 0 | The study is an in vitro immunology experiment optimizing T-cell restimulation protocols, not a pharmacokinetic study of interleukin-7. |
| popPK | Lara-Aguilar_2023 | irrelevant | 0 | 0 | The study is an observational analysis of senescence biomarkers and SASP factors (including IL-7 levels) in HIV/HCV patients, not a pharmacokinetic study of interleukin-7. |
| popPK | Leong_1997 | irrelevant | 0 | 0 | The study investigates the immunological effects of IL-7 in mice (cell-mediated immunity, T-cell proliferation) and does not report any pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Li_1992 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on osteocalcin gene regulation where IL-7 is only mentioned as a cytokine that failed to regulate transcription, with no pharmacokinetic data reported. |
| popPK | Li_2011 | irrelevant | 0 | 0 | The paper is a review of thymic stromal lymphopoietin (TSLP) and its relationship to IL-7, containing no pharmacokinetic data or quantitative disposition parameters for interleukin-7. |
| PGx | Li_2013 | not_relevant | 0 | 0 | The paper discusses genetic variants associated with multiple sclerosis risk and N-glycan branching, but does not report pharmacokinetic or pharmacodynamic parameters of interleukin-7 as a drug. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper is a systematic review of the pharmacokinetics of anakinra (IL-1 receptor antagonist), not interleukin-7. |
| popPK | Liao_2021 | irrelevant | 0 | 0 | The study focuses on the immunogenicity of an anti-IL-7 receptor antibody (GSK2618960), not the pharmacokinetics of interleukin-7 itself. |
| popPK | Lin_2013 | irrelevant | 0 | 0 | The paper is an immunological study on T cell memory and 4-1BB regulation, not a pharmacokinetic study of interleukin-7. |
| popPK | Linkov_2012 | irrelevant | 0 | 0 | The study measures IL-7 as a biomarker in a weight loss intervention and does not report pharmacokinetic parameters for interleukin-7. |
| popPK | Liu_2023 | irrelevant | 0 | 0 | The paper is a mechanistic study on Parkinson's disease using TR1 overexpression, where interleukin-7 is only mentioned as a differentially expressed gene in KEGG pathway analysis, not as a subject drug for pharmacokinetic modeling. |
| popPK | Lu_2000 | irrelevant | 0 | 0 | The paper is a review of apoptosis in B lymphopoiesis and does not report pharmacokinetic parameters for interleukin-7. |
| PGx | Lu_2020 | not_relevant | 0 | 0 | The paper investigates the effect of a Traditional Chinese Medicine on CPT-11-induced diarrhea and cytokine levels, but does not report any pharmacogenomic effects (gene variants) on the PK or PD of interleukin-7. |
| popPK | Lyon_2016 | irrelevant | 0 | 0 | The study measures cytokine concentrations as biomarkers for cognitive function and does not report pharmacokinetic parameters (CL, V, etc.) for interleukin-7. |
| popPK | Marshall_1998 | irrelevant | 0 | 0 | The paper is a mechanistic study on B-cell differentiation and IL-7 dose-response thresholds, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Martin-Blondel_2012 | irrelevant | 0 | 0 | The paper is a review of the pathogenesis of IRIS and mentions interleukin-7 only as a biological factor, containing no pharmacokinetic data or quantitative disposition parameters. |
| popPK | Matsue_1993 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cytokine-mediated cellular interactions and does not report pharmacokinetic parameters for interleukin-7. |
| popPK | Meng_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for gecacitinib, not interleukin_7. |
| PGx | Minutolo_2020 | not_relevant | 0 | 0 | The paper studies ascorbic acid accumulation in tomato cell cultures, not the pharmacokinetics or pharmacodynamics of the drug interleukin_7. |
| PGx | Miyamoto_2024 | not_relevant | 0 | 0 | The paper reports associations between a gene variant and clinical outcomes (irAEs, tumor response), not pharmacokinetic or pharmacodynamic parameters of interleukin-7. |
| PGx | Mkhikian_2011 | not_relevant | 0 | 0 | The paper discusses genetic variants affecting N-glycosylation and MS risk, not the pharmacokinetics or pharmacodynamics of the drug interleukin-7. |
| popPK | Mohamed_2020 | irrelevant | 0 | 0 | The study characterizes the pharmacodynamics of JAK inhibitors (upadacitinib and tofacitinib) using IL-7 as an ex vivo stimulus for pSTAT5, not the pharmacokinetics of interleukin-7 itself. |
| popPK | Moltedo_2014 | irrelevant | 0 | 0 | The paper is an immunological study on T cell homeostasis and does not report pharmacokinetic parameters for interleukin-7. |
| popPK | Muthukrishnan_2025 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for clazakizumab (an anti-IL-6 antibody), not for interleukin-7. |
| popPK | Mwitari_2013 | irrelevant | 0 | 0 | The study investigates the antimicrobial activity of plant extracts and their effect on IL-7 mRNA expression in vitro, not the pharmacokinetics of interleukin-7. |
| popPK | Neidleman_2020 | irrelevant | 0 | 0 | The paper is an immunological study of T-cell phenotypes in SARS-CoV-2 patients and does not report pharmacokinetic parameters for interleukin-7. |
| popPK | Nettis_2020 | irrelevant | 0 | 0 | The study measures serum IL-7 levels as a biomarker of inflammation following IFN-alpha challenge, but does not report pharmacokinetic parameters (CL, V, etc.) for IL-7 as a dosed drug. |
| popPK | Nguyen_2016 | irrelevant | 0 | 0 | The study measures cytokine levels (including IL-7) as biomarkers of immune response to interferon therapy, not the pharmacokinetic disposition parameters of interleukin-7 as a drug. |
| popPK | Noorsaeed_2025 | irrelevant | 0 | 0 | The paper investigates the role of Hsp90 in HIV-1 latency and mentions IL-7 only as a stimulation agent in an in-vitro model, providing no pharmacokinetic parameters for IL-7. |
| popPK | Oh_2022 | irrelevant | 0 | 0 | The study is an in vitro developmental biology investigation of IL-7's effect on porcine embryos, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Ojara_2026 | irrelevant | 0 | 0 | The paper is a review of serum biomarkers (CEA, CYFRA 21-1, CRP, IL-6, LDH) in NSCLC and does not report pharmacokinetic parameters for interleukin-7. |
| popPK | Palmal_2024 | irrelevant | 0 | 0 | The paper is a review of dengue immunology that mentions IL-7 as a cytokine marker of disease severity, but does not report any pharmacokinetic parameters for interleukin-7. |
| popPK | Palmer_2011 | irrelevant | 0 | 0 | The paper is an immunological study on macrophage responses to E. coli and LPS, not a pharmacokinetic study of interleukin-7. |
| PGx | Park_2026 | not_relevant | 0 | 0 | The paper describes the engineering and functional characterization of a novel bispecific antibody (TB4) but does not report any pharmacogenomic effects (gene variants) on its pharmacokinetics or pharmacodynamics. |
| popPK | Parretta_2005 | irrelevant | 0 | 0 | The paper is an immunological study on T-cell memory in mice and does not report pharmacokinetic parameters for interleukin-7. |
| popPK | Parrot_2026 | irrelevant | 0 | 0 | The paper is a review on nanoparticle pharmacokinetics and does not report any quantitative PK parameters for interleukin_7. |
| popPK | Pellegrini_2011 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study in mice focusing on IL-7's role in viral clearance and immune modulation, with no pharmacokinetic parameters reported. |
| popPK | Pikwer_2017 | irrelevant | 0 | 0 | The study measures CSF biomarker concentrations (including IL-7) in response to surgery/anesthesia, but does not report pharmacokinetic parameters (CL, V, etc.) for IL-7 as a drug. |
| popPK | Plumb_2012 | irrelevant | 0 | 0 | The paper is an immunological study investigating the role of IL-7 in T cell responses to influenza in mice, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Poirier_2023 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the monoclonal antibody OSE-127, not for interleukin-7 itself. |
| popPK | Prabhu_2013 | irrelevant | 0 | 0 | The study is an immunological investigation of T cell contraction and memory formation in mice, not a pharmacokinetic study of interleukin-7. |
| PGx | Puente-Marin_2023 | not_relevant | 0 | 0 | The paper reports the effect of a drug (GAD-alum) on cytokine levels (including IL-7) stratified by HLA haplotype, but it does not report the pharmacokinetics or pharmacodynamics of the drug interleukin_7 itself. |
| popPK | Pérez-López_2025 | irrelevant | 0 | 0 | The study measures circulating cytokine concentrations (biomarkers) in dogs with Duchenne muscular dystrophy, not the pharmacokinetic disposition parameters (CL, V, etc.) of interleukin-7 as a drug. |
| PGx | Rane_2017 | not_relevant | 0 | 0 | The paper studies the biological function of an IL-7 splice variant (IL-7δ5) on monocytes, not the pharmacokinetics or pharmacodynamics of IL-7 as a therapeutic drug in relation to patient genotypes. |
| popPK | Rantanen_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for methylprednisolone, not interleukin_7. |
| PGx | Rashidova_2026 | not_relevant | 0 | 0 | The paper investigates genetic associations with endogenous cytokine levels (IL-7) in obesity, not the pharmacokinetics or pharmacodynamics of a drug. |
| popPK | Reeder_2018 | irrelevant | 0 | 0 | The study investigates the immunological role of IL-7 in cytokine regulation and fungal clearance in mice, not the pharmacokinetic disposition parameters of IL-7. |
| popPK | Rhodes_2026 | irrelevant | 0 | 0 | The study analyzes IL-7 as a diagnostic biomarker for HIV infection risk using ROC curves and AUC values, not as a pharmacokinetic subject drug with disposition parameters. |
| popPK | Ringleb_2026 | irrelevant | 0 | 0 | The paper is a meta-analysis of myokine concentration changes following exercise, not a pharmacokinetic study reporting disposition parameters (CL, V, etc.) for interleukin-7. |
| popPK | Robertson_2014 | irrelevant | 0 | 0 | The paper investigates Cryptococcus neoformans capsule size and immune response in meningitis, mentioning IL-7 only as a cytokine marker, not as a pharmacokinetic subject. |
| popPK | Ruan_2016 | irrelevant | 0 | 0 | The study is an immunological/therapeutic investigation of IL-7's effect on Pneumocystis clearance in mice and does not report pharmacokinetic parameters (CL, V, t1/2, etc.). |
| PGx | Saad_2026 | not_relevant | 0 | 0 | The paper investigates the association between IL7 germline variants and the risk of immune-related adverse events (clinical outcome), not the pharmacokinetic or pharmacodynamic parameters of the drug interleukin-7 itself. |
| popPK | Salek-Ardakani_2000 | irrelevant | 0 | 0 | The study focuses on the binding of heparin to interleukin-10 (IL-10), not the pharmacokinetics of interleukin-7 (IL-7). |
| popPK | Scheetz_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of vancomycin, not interleukin_7. |
| popPK | Schulz_2024 | irrelevant | 0 | 0 | The paper is a study on knee osteoarthritis biomarkers in synovial fluid, not a pharmacokinetic study of interleukin-7 as a drug. |
| popPK | Scripture-Adams_2002 | irrelevant | 0 | 0 | The study focuses on the immunological effect of IL-7 on HIV expression in T-cells and does not report pharmacokinetic parameters such as clearance or volume. |
| popPK | Seigel_2013 | irrelevant | 0 | 0 | The study is an immunological investigation of HCV-specific T cells where interleukin-7 is used as a co-stimulatory cytokine, not as the subject of pharmacokinetic analysis. |
| popPK | Sereno_2014 | irrelevant | 0 | 0 | The study focuses on nephrotoxicity biomarkers (including IL-7 as a serum marker) in rats treated with cyclosporine and sirolimus, and does not report pharmacokinetic parameters for interleukin-7. |
| popPK | Shane_2014 | irrelevant | 0 | 0 | The paper is an immunological study on TSLP and CD8 T cells in mice, not a pharmacokinetic study of interleukin-7. |
| PGx | Shang_2026 | not_relevant | 0 | 0 | The paper is a review of APOE4's role in Alzheimer's disease pathogenesis and immune dysregulation, not a study of pharmacogenomic effects on the PK/PD of interleukin-7 as a drug. |
| popPK | Shao_2025 | irrelevant | 0 | 0 | The paper investigates the role of ILC2s and IL4 in sepsis-induced cardiac dysfunction and does not report pharmacokinetic parameters for interleukin-7. |
| popPK | Sharma_1997 | irrelevant | 0 | 0 | The study is an immunology/gene therapy experiment in mice where IL-7 is used as a transgene for tumor modification, not a pharmacokinetic study of IL-7 disposition. |
| PGx | Smith_2014 | not_relevant | 0 | 0 | The paper studies the role of IL-1β and TNF-α in cancer treatment symptoms and mentions IL-7 levels as a biomarker, but it does not report pharmacogenomic effects on the PK or PD of interleukin-7 itself. |
| PGx | Stamatis_2020 | not_relevant | 0 | 0 | The paper discusses the clinical efficacy and safety of upadacitinib in rheumatoid arthritis and mentions IL-7 inhibition in preclinical studies, but it does not report any pharmacogenomic effects (gene variants) on the PK or PD parameters of interleukin-7. |
| popPK | Steel_2011 | irrelevant | 0 | 0 | The paper is an immunological study on T cell memory in filarial infection and does not report pharmacokinetic parameters for interleukin-7. |
| popPK | Storgaard_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for gentamicin, not interleukin_7. |
| popPK | Stott_2025 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of antifungal drugs (amphotericin B, flucytosine, fluconazole) and uses interleukin-7 only as an immune biomarker for principal component analysis, not as the subject drug for PK modeling. |
| popPK | Sukhram_2026 | irrelevant | 0 | 0 | The paper is a scoping review of ketamine/esketamine pharmacokinetics and clinical outcomes in diabetes, not a study of interleukin_7. |
| popPK | Takahashi_1996 | irrelevant | 0 | 0 | The paper is a mechanistic study on Jak3 expression in kidney biopsies and does not report any pharmacokinetic parameters for interleukin-7. |
| popPK | Tang_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for vixarelimab (an anti-OSMRβ antibody), not interleukin_7. |
| PGx | Taylor_2022 | not_relevant | 0 | 0 | The paper reports genetic associations with immune-related adverse events and survival, not pharmacokinetic or pharmacodynamic parameters of the drug interleukin_7. |
| popPK | Thakre_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for glecaprevir and pibrentasvir, not interleukin_7. |
| popPK | Thompson_2002 | irrelevant | 0 | 0 | The paper describes the synthesis and in vitro kinase inhibition of a compound, not the pharmacokinetics of interleukin-7. |
| PGx | Tsareva_2011 | not_relevant | 0 | 0 | The paper studies the pharmacogenomics of copaxone (glatiramer acetate), not interleukin_7, and IL7RA is only one of many genes analyzed for treatment response. |
| popPK | Turnbull_2021 | irrelevant | 0 | 0 | The paper is a clinical case report describing the therapeutic efficacy of IL-7 in treating a fungal infection, and it does not report any pharmacokinetic parameters (clearance, volume, half-life) for the drug. |
| popPK | Vafadari_2012 | irrelevant | 0 | 0 | The study is a pharmacodynamic analysis of tofacitinib and basiliximab, using IL-7 only as a stimulus for in-vitro T-cell activation, not as the subject drug for PK modeling. |
| popPK | Villano_2026 | irrelevant | 0 | 0 | The study measures the pharmacokinetics of the oncolytic virus ASP9801 (viral DNA load), not the pharmacokinetic parameters (CL, V, etc.) of the cytokine interleukin-7 itself, which is only a transgene product measured as a pharmacodynamic biomarker. |
| popPK | Vranova_2019 | irrelevant | 0 | 0 | The study investigates the immunological role of IL-7 in psoriasis-like inflammation in mice and does not report any pharmacokinetic parameters (CL, V, t1/2, etc.) for IL-7. |
| popPK | Vázquez-Lorente_2025 | irrelevant | 0 | 0 | The study measures serum concentrations of IL-7 as an inflammatory biomarker in response to exercise, not pharmacokinetic disposition parameters (CL, V, etc.) for IL-7 as a drug. |
| popPK | Waeckel_2025 | irrelevant | 0 | 0 | The study is an in vitro flow cytometry analysis of JAK inhibitor effects on STAT phosphorylation and receptor expression, using IL-7 only as a stimulation agent, not as a subject drug for pharmacokinetic modeling. |
| popPK | Wakuda_2024 | irrelevant | 0 | 0 | The study measures plasma cytokine concentrations (IL-7) as a biomarker of response to oxytocin, not the pharmacokinetic disposition parameters (CL, V, etc.) of interleukin-7 itself. |
| PGx | Wang_2013 | not_relevant | 0 | 0 | The paper studies the effect of resveratrol on obesity and inflammation in mice, not the pharmacogenomics of interleukin_7. |
| popPK | Wang_2026 | irrelevant | 0 | 0 | The paper is a systematic review of population pharmacokinetic models for polymyxin B, not interleukin_7. |
| popPK | Wang_2026_2 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for firsekibart (an anti-IL-1β antibody), not for interleukin_7. |
| popPK | Weber_2021 | irrelevant | 0 | 0 | The paper is an immunology study on SIV infection in macaques and mentions IL-7 expression in the context of metabolic analysis, but it does not report pharmacokinetic parameters for interleukin_7. |
| popPK | Wei_2025 | irrelevant | 0 | 0 | The study focuses on the efficacy of TCR bispecific proteins for lung cancer treatment, and IL-7 is only mentioned as a co-administered cytokine in a combination therapy, not as the subject of a pharmacokinetic analysis. |
| popPK | White_2013 | irrelevant | 0 | 0 | The study focuses on the immunological effects of IL-7 on T-cell survival and function in vitro, not on the pharmacokinetic disposition parameters (CL, V, etc.) of the drug itself. |
| popPK | Williams_2020 | irrelevant | 0 | 0 | The study characterizes the pharmacokinetics of PF-06342674, an anti-IL-7Rα antibody, rather than the cytokine interleukin-7 itself. |
| PGx | Wollmann_2018 | not_relevant | 0 | 0 | The study examines correlations between cytokine levels (including IL-7) and CYP3A4 phenotype, but does not report a pharmacogenomic effect of a gene variant on the PK or PD of interleukin_7. |
| popPK | Wu_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for bosutinib, not interleukin_7. |
| popPK | Xu_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for sarilumab, not interleukin_7. |
| popPK | Yang_2026 | irrelevant | 0 | 0 | The study reports population pharmacokinetic parameters for voriconazole, not interleukin_7. |
| popPK | Zhang_2015 | irrelevant | 0 | 0 | The paper is an immunological study investigating the role of IL-7 in host defense against bacterial infection, not a pharmacokinetic study. |
| popPK | Zhang_2018 | irrelevant | 0 | 0 | The study investigates the immunomodulatory effects of IL-7 on T cells in chronic hepatitis C patients and does not report pharmacokinetic parameters (CL, V, etc.) for IL-7. |
| popPK | van_2005 | irrelevant | 0 | 0 | The paper investigates IL-7 receptor expression and T-cell function, not the pharmacokinetic disposition parameters of interleukin-7. |
| popPK | Špirić_2026 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for amikacin, not interleukin_7. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Binterleukin_7%5D&amp;body=Drug%3A%20interleukin_7%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_interleukin_7%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
