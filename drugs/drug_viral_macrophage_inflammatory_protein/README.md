<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Viral Macrophage-Inflammatory Protein&quot;}]"></div>

# Viral Macrophage-Inflammatory Protein

- **generic name:** Viral Macrophage-Inflammatory Protein
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15748](https://go.drugbank.com/drugs/DB15748) · **PubChem:** none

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
| 2026-12-13 06:13 | 6:10 | 0/0/0 | 0/0/0 | 0/0/0 | 222,246/12,561 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 100 matched, 90 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Gosling_2000.pdf` | Gosling J et al., Cutting edge: identification of a novel…, Journal of immunology (Balt… (2000) | pd | 4 | [10.4049/jimmunol.164.6.2851](https://doi.org/10.4049/jimmunol.164.6.2851) | [10706668](https://www.ncbi.nlm.nih.gov/pubmed/10706668) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 06:13 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Agier_2021 | irrelevant | 0 | 0 | The paper is an immunological study on mast cells and TLR7 agonists, not a pharmacokinetic study of viral_macrophage_inflammatory_protein. |
| popPK | Ahmad_2018 | irrelevant | 0 | 0 | The paper investigates the immunological effects of gadolinium chloride and zymosan on rat and mouse liver macrophages and does not report pharmacokinetic parameters for viral_macrophage_inflammatory_protein. |
| popPK | Amponnawarat_2021 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of murepavadin (an antibiotic) on mast cells, not the pharmacokinetics of viral_macrophage_inflammatory_protein. |
| popPK | Aregay_2021 | irrelevant | 0 | 0 | The paper is an immunological study of biomarkers in liver transplant patients and does not report pharmacokinetic parameters for any drug. |
| popPK | Arribas_2025 | irrelevant | 0 | 0 | The paper studies tau protein variants in a mouse model of neurodegeneration and contains no pharmacokinetic data for viral_macrophage_inflammatory_protein. |
| popPK | Baas_2008 | irrelevant | 0 | 0 | The study investigates gene expression profiles and innate immune responses in mice infected with SARS-CoV, not the pharmacokinetics of viral_macrophage_inflammatory_protein. |
| popPK | Bergmeier_2006 | irrelevant | 0 | 0 | The paper describes immunological mechanisms and vaccine strategies for HIV in macaques, containing no pharmacokinetic data for viral_macrophage_inflammatory_protein. |
| popPK | Bernardi_2026 | irrelevant | 0 | 0 | The paper discusses microglial cell-states and miRNA regulation in Alzheimer's disease and does not report pharmacokinetic parameters for viral_macrophage_inflammatory_protein. |
| popPK | Bhatia_2025 | irrelevant | 0 | 0 | The paper describes longitudinal cytokine and chemokine profiles in Hepatitis E patients, not the pharmacokinetics of viral_macrophage_inflammatory_protein (V-MIP) as a drug. |
| popPK | Breidenbach_2025 | irrelevant | 0 | 0 | The paper is an immunological study on nanoplastics and does not report pharmacokinetic parameters for viral_macrophage_inflammatory_protein. |
| popPK | Burns_2002 | irrelevant | 0 | 0 | The study investigates in vitro ligand binding kinetics of a viral protein (vCCI), not the in vivo pharmacokinetic disposition (CL, V, half-life) of the drug viral_macrophage_inflammatory_protein (vMIP). |
| popPK | Callegan_2025 | irrelevant | 0 | 0 | The paper studies Staphylococcus aureus infection in mice and does not report pharmacokinetic parameters for viral_macrophage_inflammatory_protein. |
| popPK | Cardona_2008 | irrelevant | 0 | 0 | The paper is a mechanistic study on chemokine/ligand homeostasis in knockout mice and does not report pharmacokinetic parameters for viral_macrophage_inflammatory_protein (MIP). |
| popPK | Carr_2024 | irrelevant | 0 | 0 | The paper studies HSV-1 infection and immune response in mice, not the pharmacokinetics of viral_macrophage_inflammatory_protein. |
| popPK | Catusse_2009 | irrelevant | 0 | 0 | The paper describes the mechanism of a viral chemokine (U83A) interacting with chemokine receptors and is not a pharmacokinetic study of viral_macrophage_inflammatory_protein. |
| popPK | Chen_2010 | irrelevant | 0 | 0 | The paper studies the immune response to SARS-CoV infection in mice and does not report pharmacokinetic parameters for any drug. |
| popPK | Chen_2016 | irrelevant | 0 | 0 | The paper is a transcriptomic study on HCV clearance mechanisms and does not report any pharmacokinetic parameters for viral_macrophage_inflammatory_protein or any other drug. |
| popPK | Chen_2018 | irrelevant | 0 | 0 | The paper studies ibrutinib, not viral_macrophage_inflammatory_protein. |
| popPK | Chen_2023 | irrelevant | 0 | 0 | The paper investigates the immunological function of Metrnl (IL-41) in sepsis and does not report any pharmacokinetic parameters for viral_macrophage_inflammatory_protein. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The paper investigates lecanemab and plasma proteomic signatures in Alzheimer's disease, not the pharmacokinetics of viral_macrophage_inflammatory_protein. |
| popPK | Choi_2012 | irrelevant | 0 | 0 | The paper investigates chemokine expression in dry eye disease and does not report pharmacokinetic parameters for viral_macrophage_inflammatory_protein. |
| popPK | Clucas_2007 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for the drug CP-481,715, not for viral_macrophage_inflammatory_protein (which is mentioned only as a pharmacodynamic biomarker, MIP-1alpha/CCL3). |
| popPK | Daseke_2020 | irrelevant | 0 | 0 | The paper investigates the immunological effects of exogenous IL-4 on macrophages and neutrophils after myocardial infarction, containing no pharmacokinetic data for viral_macrophage_inflammatory_protein. |
| popPK | Dyer_2009 | irrelevant | 0 | 0 | The paper describes the interaction of pneumoviruses with eosinophils and cytokine release, not the pharmacokinetics of a drug named viral_macrophage_inflammatory_protein. |
| popPK | Edukulla_2009 | irrelevant | 0 | 0 | The paper focuses on the immunological mechanism of oncolytic virotherapy in mice and does not report quantitative pharmacokinetic parameters for macrophage inflammatory protein 1-alpha (MIP-1alpha). |
| popPK | Felix_2026 | irrelevant | 0 | 0 | The paper is a preclinical immunology study examining the therapeutic effects of adoptive macrophage transfer on viral infection in mice, containing no pharmacokinetic or disposition parameters for viral_macrophage_inflammatory_protein. |
| popPK | Fendt_2005 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics of ivermectin on chemokine levels, not the pharmacokinetics of the drug "viral_macrophage_inflammatory_protein". |
| popPK | Francos-Quijorna_2017 | irrelevant | 0 | 0 | The paper studies maresin 1 (MaR1) in a spinal cord injury model, not the drug viral_macrophage_inflammatory_protein, and contains no pharmacokinetic parameters. |
| popPK | Garcia-Crespo_2013 | irrelevant | 0 | 0 | The study is an immunology paper investigating heterologous immunity to pneumonia virus of mice in mice, not a pharmacokinetic study of viral_macrophage_inflammatory_protein. |
| popPK | Gessner_2012 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study regarding fungal infection and cytokine production in mice, containing no pharmacokinetic data for the drug viral_macrophage_inflammatory_protein. |
| popPK | Glass_2004 | irrelevant | 0 | 0 | The study is a virology/immunology paper focusing on SARS-CoV infection mechanisms and clearance in mice, not pharmacokinetics of the drug viral_macrophage_inflammatory_protein. |
| popPK | Gosling_2000 | irrelevant | 0 | 0 | The paper describes the identification of a chemokine receptor (CCR10) and ligand binding, not the pharmacokinetics of viral_macrophage_inflammatory_protein (vMIP). |
| popPK | Hillyer_2005 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of chemokine binding and clearance on endothelial surfaces, not a population pharmacokinetic study of viral_macrophage_inflammatory_protein (MIP-1α) as a dosed drug subject. |
| popPK | Kanbara_2001 | irrelevant | 0 | 0 | The paper studies HIV-1 resistance to a CXCR4 antagonist (T134) and mentions viral_macrophage_inflammatory_protein (vMIP) only as a functional ligand in resistance assays, not as the subject of a pharmacokinetic study. |
| popPK | Lacasse_2025 | irrelevant | 0 | 0 | The study is a virology/pathology investigation in mice regarding viral clearance and inflammatory mechanisms, not a pharmacokinetic study of a specific drug. |
| popPK | Lechner_2012 | irrelevant | 0 | 0 | The paper studies the kinetics of chemokines and cytokines (immune markers) in response to parasitic infection and drug treatment, not the pharmacokinetics of the drug viral_macrophage_inflammatory_protein (MIP-1α). |
| popPK | Li_2012 | irrelevant | 0 | 0 | The study investigates the immunological mechanisms of rabies vaccine efficacy in mice and does not report any pharmacokinetic parameters for viral_macrophage_inflammatory_protein. |
| popPK | Lindell_2001 | irrelevant | 0 | 0 | The paper is an immunology study investigating the role of the chemokine MIP-1alpha in host defense against bacterial infection, not a pharmacokinetic study of a drug. |
| popPK | Liu_2018 | irrelevant | 0 | 0 | The paper focuses on genetic polymorphisms associated with hepatitis C virus (HCV) clearance and does not report pharmacokinetic parameters for the drug viral_macrophage_inflammatory_protein (MIP1), which is an irrelevant entity in this context. |
| popPK | Lumbroso_2018 | irrelevant | 0 | 0 | The paper is a mechanistic study on Protein S (PROS1) in inflammation resolution and efferocytosis, reporting no pharmacokinetic parameters for viral_macrophage_inflammatory_protein. |
| popPK | Maltby_2014 | irrelevant | 0 | 0 | The paper investigates immunology and hematopoiesis in mice during viral infection and does not contain any pharmacokinetic parameters for a drug named viral_macrophage_inflammatory_protein. |
| popPK | Manna_2022 | irrelevant | 0 | 0 | The paper studies bacterial-viral coinfection dynamics in mice and does not report pharmacokinetic parameters for the subject drug. |
| popPK | Mao_2026 | irrelevant | 0 | 0 | The study focuses on immunology and pathology in cystic fibrosis mouse models involving HMGB1, not the pharmacokinetics of viral_macrophage_inflammatory_protein. |
| popPK | Matsui_2011 | irrelevant | 0 | 0 | The paper is a study on the pathophysiology of leptospirosis and cytokine gene expression in animal models, and contains no pharmacokinetic data for viral_macrophage_inflammatory_protein or any other drug. |
| popPK | Merritt_2010 | irrelevant | 0 | 0 | The paper focuses on pyrrolidine CCR1 antagonists, not viral_macrophage_inflammatory_protein, and no PK data for the target drug is reported. |
| popPK | Moura_2011 | irrelevant | 0 | 0 | The study focuses on the predictive value of soluble inflammatory markers (CXCL10, CCL2, etc.) for virological response in HCV patients and does not report pharmacokinetic parameters for viral_macrophage_inflammatory_protein (MIP). |
| popPK | Narni-Mancinelli_2007 | irrelevant | 0 | 0 | The paper studies T-cell mediated antibacterial immunity via CCL3 and does not report pharmacokinetic parameters for the target drug. |
| popPK | OHalloran_2016 | irrelevant | 0 | 0 | The paper studies macrophage inflammatory mediators in the context of alcohol use disorders and does not report pharmacokinetic parameters for a drug named viral_macrophage_inflammatory_protein. |
| popPK | Orr_2016 | irrelevant | 0 | 0 | The study investigates immunological mechanisms of macrophage accumulation in adipose tissue and does not report pharmacokinetic parameters for viral_macrophage_inflammatory_protein. |
| popPK | Pashover-Schallinger_2012 | irrelevant | 0 | 0 | The paper is an immunological study on macrophage function and inflammation resolution, not a pharmacokinetic study of viral_macrophage_inflammatory_protein. |
| popPK | Percopo_2009 | irrelevant | 0 | 0 | The paper describes an immunopathology study of Pneumonia Virus of Mice, not the pharmacokinetics of the cytokine macrophage inflammatory protein-1 (MIP-1). |
| popPK | Popova_2016 | irrelevant | 0 | 0 | The paper describes an immunological study on anthrax infection in mice using chemokine-releasing microparticles, with no data on the pharmacokinetics of viral_macrophage_inflammatory_protein. |
| popPK | Pourbadie_2018 | irrelevant | 0 | 0 | The study investigates the effects of Toll-like receptor agonists on Alzheimer's disease pathology in rats and does not report pharmacokinetic parameters for viral_macrophage_inflammatory_protein. |
| popPK | Redmer_2024 | irrelevant | 0 | 0 | The paper is a mechanistic study on JUN transcription factors in prostate cancer, not a pharmacokinetic study of viral_macrophage_inflammatory_protein. |
| popPK | Reynolds_2018 | irrelevant | 0 | 0 | The paper is an immunology/pathology study regarding IL-8 and lung remodeling in mice, containing no pharmacokinetic data for viral_macrophage_inflammatory_protein. |
| popPK | Robinson_2014 | irrelevant | 0 | 0 | The paper is an immunology study in mice investigating the protective effects of estradiol against influenza A virus, containing no pharmacokinetic data for the target protein. |
| popPK | Rocliffe_2026 | irrelevant | 0 | 0 | The paper studies wound healing and CCL3 expression in mice and humans, not the pharmacokinetics of the drug viral_macrophage_inflammatory_protein. |
| popPK | Russell_2017 | irrelevant | 0 | 0 | The paper is a review of the immune response to Respiratory Syncytial Virus (RSV) and does not study the pharmacokinetics of the drug viral_macrophage_inflammatory_protein. |
| popPK | Sarr_2021 | irrelevant | 0 | 0 | The paper investigates the role of Dual oxidase 1 (DUOX1) in antiviral immunity in mice and humans, containing no pharmacokinetic data or parameters for a drug named 'viral_macrophage_inflammatory_protein'. |
| popPK | Sieber_2013 | irrelevant | 0 | 0 | The paper describes a neuroimmune study on TREM2 knockout mice following stroke, with no mention of viral_macrophage_inflammatory_protein or pharmacokinetic modeling. |
| popPK | Soboslay_2006 | irrelevant | 0 | 0 | The paper investigates cytokine and chemokine immune responses to parasitic infections, containing no pharmacokinetic data for viral_macrophage_inflammatory_protein. |
| popPK | Spengler_2013 | irrelevant | 0 | 0 | The paper studies the clearance of an infectious virus (Andes virus) in animal models, which is a virology/immunology study, not a pharmacokinetic study of a drug named "viral_macrophage_inflammatory_protein". |
| popPK | Stavrinou_2024 | irrelevant | 0 | 0 | The paper studies the adsorption of phenanthrene (a pollutant) onto coffee waste-based adsorbents and does not involve the pharmacokinetics of viral_macrophage_inflammatory_protein. |
| popPK | Stolberg_2015 | irrelevant | 0 | 0 | The paper is a study on the mechanism of pneumococcal pneumonia in mice involving fluticasone, and contains no pharmacokinetic data for viral_macrophage_inflammatory_protein. |
| popPK | Tagawa_2004 | irrelevant | 0 | 0 | The paper is an immunology study on T cells and macrophages in mice and does not involve the pharmacokinetics of viral_macrophage_inflammatory_protein. |
| popPK | Te_2021 | irrelevant | 0 | 0 | The paper is a study on the immunological response to MERS-CoV in alpacas and does not contain any pharmacokinetic data for viral_macrophage_inflammatory_protein. |
| popPK | Tian_2025 | irrelevant | 0 | 0 | The study investigates neuroinflammation in Alzheimer's disease using brain organoids and is not a pharmacokinetic study of viral_macrophage_inflammatory_protein. |
| popPK | Tian_2025_2 | irrelevant | 0 | 0 | The paper describes in vitro models of neuroinflammation in Alzheimer's disease and does not study the pharmacokinetics of viral_macrophage_inflammatory_protein. |
| popPK | Tregoning_2010 | irrelevant | 0 | 0 | The paper describes the immunological role of the chemokine MIP1alpha/CCL3 in RSV infection and does not report pharmacokinetic parameters (CL, V, etc.) for a drug. |
| popPK | Trifilo_2003 | irrelevant | 0 | 0 | The paper is an immunology study analyzing CCL3's role in T-cell migration and viral clearance in mice, containing no pharmacokinetic parameters for viral_macrophage_inflammatory_protein. |
| popPK | Troy_2022 | irrelevant | 0 | 0 | The paper describes immunological mechanisms of an immune training agent (OM85) in infants and does not report pharmacokinetic parameters for viral_macrophage_inflammatory_protein. |
| popPK | Trump_2021 | irrelevant | 0 | 0 | The paper focuses on the pathophysiology of hypertension in COVID-19 and does not report pharmacokinetic parameters for viral_macrophage_inflammatory_protein. |
| popPK | Turner_2012 | irrelevant | 0 | 0 | The study investigates the role of CCR5 in murine lupus nephritis and CCL3 clearance, but does not report pharmacokinetic parameters for viral_macrophage_inflammatory_protein. |
| popPK | Upadhyay_2026 | irrelevant | 0 | 0 | The paper focuses on immunology and chemokine receptor expression in Leishmaniasis, not the pharmacokinetics of the drug viral_macrophage_inflammatory_protein. |
| popPK | Venturini_2017 | irrelevant | 0 | 0 | The paper investigates dendritic cell subsets and cytokine levels in patients with a fungal infection (paracoccidioidomycosis) and does not study the pharmacokinetics of viral_macrophage_inflammatory_protein. |
| popPK | Wang_2025 | irrelevant | 0 | 0 | The paper describes the design and mechanistic efficacy of a peptide (vMIP-II-TAT-I) for acute myeloid leukemia, containing no pharmacokinetic data (CL, Vd, etc.) for viral_macrophage_inflammatory_protein. |
| popPK | Waugh_2014 | irrelevant | 0 | 0 | The paper focuses on the characterization of the chemokine response to viral infection (immunology) and does not contain any pharmacokinetic or disposition parameters for the viral protein. |
| popPK | Werner_2009 | irrelevant | 0 | 0 | The paper is an immunological study on fungal infection in mice and does not involve the drug viral_macrophage_inflammatory_protein or pharmacokinetic parameters. |
| popPK | Witczak_2020 | irrelevant | 0 | 0 | The paper is an immunological study on mast cell response to TLR3 ligands, not a pharmacokinetic study of viral_macrophage_inflammatory_protein. |
| popPK | Xue_2007 | irrelevant | 0 | 0 | The paper is a mechanistic study on chemokines (CCL2/CCL3) and neutrophil recruitment in a mouse corneal infection model, containing no pharmacokinetic data for viral_macrophage_inflammatory_protein. |
| popPK | Yang_2016 | irrelevant | 0 | 0 | The paper describes the design and biological characterization of dimeric CXCR4 ligands (peptides) and reports binding affinity (IC50) and functional assay data, but does not report pharmacokinetic parameters (CL, V, etc.) for viral_macrophage_inflammatory_protein (vMIP). |
| popPK | Yang_2025 | irrelevant | 0 | 0 | The paper focuses on the immunology of bone loss and SIRT1/DAAM2 signaling, containing no pharmacokinetic data for viral_macrophage_inflammatory_protein. |
| popPK | Yao_2018 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics of a virus (HCV), not the chemical drug 'viral_macrophage_inflammatory_protein', and reports no drug PK parameters. |
| popPK | Zeng_2003 | irrelevant | 0 | 0 | The paper is a mechanistic study on the immunological effects of MIP-1alpha in murine pneumonia and does not report pharmacokinetic parameters. |
| popPK | Zeremski_2011 | irrelevant | 0 | 0 | The paper is a study on chemokine levels in HCV infection, not a pharmacokinetic study of the drug viral_macrophage_inflammatory_protein. |
| popPK | Zhang_2011 | irrelevant | 0 | 0 | The study investigates cytokine profiles and viral response to antiviral therapy for Hepatitis C, not the pharmacokinetics of viral_macrophage_inflammatory_protein. |
| popPK | Zhou_2000 | irrelevant | 0 | 0 | The paper describes in vitro binding and functional assays of a peptide antagonist derived from vMIP-II, not the pharmacokinetics of viral_macrophage_inflammatory_protein as a subject drug. |
| popPK | Zhou_2026 | irrelevant | 0 | 0 | The paper investigates the mechanism of a traditional Chinese medicine in pulmonary fibrosis and does not report pharmacokinetic parameters for viral_macrophage_inflammatory_protein. |
| popPK | Żelechowska_2021 | irrelevant | 0 | 0 | The paper is an immunological study on mannan activation of mast cells and contains no pharmacokinetic data for viral_macrophage_inflammatory_protein. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bviral_macrophage_inflammatory_protein%5D&amp;body=Drug%3A%20viral_macrophage_inflammatory_protein%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_viral_macrophage_inflammatory_protein%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
