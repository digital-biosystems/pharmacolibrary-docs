<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Nerve Growth Factor&quot;}]"></div>

# Nerve Growth Factor

- **generic name:** Nerve Growth Factor
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12620](https://go.drugbank.com/drugs/DB12620) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Nerve_growth_factor">Wikipedia</a></small></p>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="rabbit" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rabbit</span><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub><br><sub>blocking: C5 dimensioned parameter(s) without a unit: Q22 — no SI value to build from</sub> | [Mattioli_2025_reference](drugs/drug_nerve_growth_factor/NerveGrowthFactor_Mattioli2025_reference.md) | — | 1-compartment (no model) | 1 | Mattioli SL et al., Human nerve growth factor delivery to t…, PNAS nexus (2025) | [10.1093/pnasnexus/pgaf250](https://doi.org/10.1093/pnasnexus/pgaf250) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-14 18:07 | 43:15 | 1/0/0 | 0/0/0 | 0/0/0 | 1,297,659/146,654 | einfracz / qwen3.8-27b | 30 | 19/11 | 30/0 | 0 |

## Coverage

- **PubMed hits:** 417 matched, 122 returned
- **screened:** 30  ·  **relevant:** 2
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abraham_2023 | irrelevant | 0 | 0 | The study focuses on busulfan pharmacokinetics and clonal dynamics in macaques, using nerve growth factor receptor (NGFR) only as a transgene marker, not as the subject drug for PK analysis. |
| popPK | Alhaj-Suliman_2020 | irrelevant | 0 | 0 | The paper is a meta-analysis of opioids (oxycodone, oxymorphone, tramadol) for osteoarthritis pain and does not study nerve_growth_factor. |
| popPK | Amaya-Rodriguez_2023 | irrelevant | 0 | 0 | The paper is a review of the TRPV1 channel and its ligands, mentioning nerve growth factor (NGF) only as a signaling molecule that sensitizes the channel, with no pharmacokinetic data for NGF. |
| popPK | Andoh_1997 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiology investigation of thiopental's effects on receptors in PC12 cells, with no pharmacokinetic data for nerve growth factor. |
| popPK | Asselbergs_1998 | irrelevant | 0 | 0 | The study is a molecular biology investigation of gene expression regulation in cell lines, not a pharmacokinetic study of nerve growth factor as a drug. |
| popPK | Belinskaia_2023 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on TRPA1 activation and CGRP release in rat neurons, where NGF is used as a sensitizer rather than being the subject of pharmacokinetic analysis. |
| popPK | Belova_2017 | irrelevant | 0 | 0 | The study models the pharmacokinetics of GDNF (Glial cell line-derived neurotrophic factor), not nerve_growth_factor (NGF), although NGF is mentioned only as a reference for diffusion parameters. |
| popPK | Bhatt_2021 | irrelevant | 0 | 0 | The paper is a single-cell RNA sequencing study of T cell dynamics in mouse tumor models and does not contain any pharmacokinetic data for nerve_growth_factor. |
| popPK | Boucher_2025 | irrelevant | 0 | 0 | The paper describes a dose-response (PD) model for tanezumab (an anti-NGF antibody) in osteoarthritis patients, not a pharmacokinetic study of nerve_growth_factor itself. |
| popPK | Briggs_2021 | irrelevant | 0 | 0 | The paper focuses on the pharmacokinetics and cardiac safety (QTc prolongation) of ozanimod, not nerve_growth_factor. |
| popPK | Chaoyang_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for siponimod, not nerve_growth_factor. |
| popPK | Chik_1997 | irrelevant | 0 | 0 | The study investigates the electrophysiological effects of growth factors on calcium channels in rat pinealocytes and is not a pharmacokinetic study of nerve growth factor. |
| popPK | Christodoulou_2025 | irrelevant | 0 | 0 | The paper is a review of hemp oils and cannabinoids (CBD/THC) for cancer treatment, containing no data or mention of nerve_growth_factor pharmacokinetics. |
| popPK | Corlatti_2026 | irrelevant | 0 | 0 | The paper is a review of the phytochemistry and biological activities of Helianthus (sunflower) species and contains no pharmacokinetic data for nerve_growth_factor. |
| popPK | Dahlström_2021 | irrelevant | 0 | 0 | The study investigates small molecule modulators (Ponazuril/ACD855) of NGF signaling and reports pharmacodynamic effects (EC50, LTP, ACh levels) rather than the pharmacokinetic disposition parameters (CL, V, t1/2) of nerve_growth_factor itself. |
| popPK | Dangat_2014 | irrelevant | 0 | 0 | The study measures NGF concentrations in breast milk to assess neurotrophin levels, not the pharmacokinetic disposition parameters (CL, V, etc.) of NGF as a drug. |
| popPK | Debeir_1996 | irrelevant | 0 | 0 | The study investigates the cellular mechanisms of NGF secretion in astrocytes (in vitro) and does not report pharmacokinetic parameters for NGF as a drug. |
| popPK | Del_2018 | irrelevant | 0 | 0 | The study is a mechanistic in vivo nerve regeneration experiment using NGF as a guidance factor, not a pharmacokinetic study reporting disposition parameters for NGF. |
| popPK | Dhobale_2012 | irrelevant | 0 | 0 | The study measures static plasma concentrations of NGF in preterm vs. term deliveries to assess associations with oxidative stress, rather than reporting pharmacokinetic disposition parameters (CL, V, ka) for NGF as a drug. |
| popPK | Dollé_2005 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of NGF-induced cell migration and does not report any pharmacokinetic parameters. |
| popPK | EFPIA_2016 | irrelevant | 0 | 0 | The paper is a review of Model-Informed Drug Discovery and Development (MID3) practices and does not report quantitative pharmacokinetic parameters for nerve_growth_factor. |
| popPK | EFSA_2021 | irrelevant | 0 | 0 | The paper is a risk assessment of hexabromocyclododecanes (HBCDDs) in food and does not contain pharmacokinetic data for nerve_growth_factor. |
| popPK | Estévez_1995 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cytotoxicity and apoptosis in PC12 cells, not a pharmacokinetic study of nerve growth factor. |
| popPK | Fuhrmann_1995 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of ciliary neurotrophic factor (CNTF) on chick retinal development, where nerve growth factor is only mentioned as a negative control with no pharmacokinetic data. |
| popPK | Fujiwara_2001 | irrelevant | 0 | 0 | The study investigates the cytotoxic and apoptotic effects of halenaquinone in PC12 cells, with nerve growth factor used only as a differentiation agent, and contains no pharmacokinetic parameters. |
| popPK | Gamper_2017 | irrelevant | 0 | 0 | The paper is a meta-analysis regarding NGF as a diagnostic biomarker for overactive bladder, not a pharmacokinetic study of NGF disposition. |
| popPK | Gatzinsky_2001 | irrelevant | 0 | 0 | The study is a mechanistic investigation of receptor-mediated uptake and transport in neurons, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | González-Rodríguez_2026 | irrelevant | 0 | 0 | The paper is a study on nerve regeneration using MSC secretome in rats, where NGF is measured as a biomarker of regeneration, not as a subject drug for pharmacokinetic analysis. |
| popPK | Gow_2015 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for AMG 403 (fulranumab), an anti-nerve growth factor antibody, not for nerve growth factor itself. |
| popPK | Grantham_1994 | irrelevant | 0 | 0 | The study is an in-vitro electrophysiology investigation of calcium channels in PC12 cells, not a pharmacokinetic study of nerve growth factor. |
| popPK | Gudat_1981 | irrelevant | 0 | 0 | The study investigates the pharmacodynamic effect of nerve growth factor on platelet shape change in rabbits, not its pharmacokinetic disposition parameters. |
| popPK | Horigome_1993 | irrelevant | 0 | 0 | The study investigates the mechanism of mediator release from mast cells (pharmacodynamics/receptor biology) and does not report pharmacokinetic disposition parameters such as clearance, volume, or half-life. |
| popPK | Horigome_1994 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of NGF's biological effects on mast cell survival and gene induction, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Hu_2026 | irrelevant | 0 | 0 | The paper is a review of machine learning and PBPK modeling for nanostructured drug delivery to the brain and does not report specific pharmacokinetic parameters for nerve_growth_factor. |
| popPK | Huang_1996 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cellular signaling and secretion in PC12 cells, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Inazawa_1998 | irrelevant | 0 | 0 | The study is a developmental biology experiment in ascidians where nerve growth factor is used as a negative control/comparator, not a pharmacokinetic study. |
| popPK | Innes_2025 | irrelevant | 0 | 0 | The study is a clinical efficacy trial for bedinvetmab (an anti-NGF antibody) and does not report pharmacokinetic parameters for nerve growth factor itself. |
| popPK | Ishima_2025 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of apomorphine derivatives on neurite outgrowth, where nerve growth factor (NGF) is used only as a stimulant/co-factor, not as the subject drug for pharmacokinetic analysis. |
| popPK | Jonsson_2016 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tanezumab (an anti-NGF antibody), not for nerve_growth_factor itself. |
| popPK | Koike_1989 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on neuronal survival and calcium channels, not a pharmacokinetic study of nerve growth factor. |
| popPK | Koyama_2026 | irrelevant | 0 | 0 | The paper is a review of phytochemicals for dementia and does not report pharmacokinetic parameters for nerve_growth_factor. |
| popPK | Li_2025 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics and efficacy of riluzole in colorectal cancer patients, not nerve_growth_factor. |
| popPK | Lim_1996 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on glia maturation factor and MAP kinases, not a pharmacokinetic study of nerve growth factor. |
| popPK | Lin_2024 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for fasinumab (an anti-NGF antibody), not for nerve_growth_factor itself. |
| popPK | Liu_2019 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ropinirole, not nerve_growth_factor. |
| popPK | Liu_2025 | irrelevant | 0 | 0 | The paper is a phytochemical study on sesquiterpenoids where nerve growth factor is only used as a tool in an in-vitro neurite outgrowth assay, not as the subject of a pharmacokinetic study. |
| popPK | Mahapatra_2009 | irrelevant | 0 | 0 | The study is a mechanistic in-vitro investigation of NGF muteins and receptor binding, containing no pharmacokinetic parameters. |
| popPK | Maroney_1997 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on receptor signaling and does not report pharmacokinetic parameters for nerve growth factor. |
| popPK | Martin_1990 | irrelevant | 0 | 0 | The paper is a mechanistic in vitro study on neuronal cell death and NGF signal transduction, not a pharmacokinetic study of nerve_growth_factor. |
| popPK | McCullough_1998 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of calcium channels in PC-12 cells where nerve growth factor is used only as a differentiation agent, not as the subject drug for pharmacokinetic analysis. |
| popPK | Mukherjee_1982 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of metabolic signaling (hydrogen peroxide production) in adipocytes, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Nakazawa_1991 | irrelevant | 0 | 0 | The study is an electrophysiological investigation of ion channels in PC12 cells where NGF is used only as a differentiation agent, not as the subject drug for pharmacokinetic analysis. |
| popPK | Ochodnický_2013 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of NGF production and release in urothelial cells, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Olgart_2001 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of NGF secretion by fibroblasts, not a pharmacokinetic study of NGF disposition. |
| popPK | Parran_2003 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of methylmercury's effect on NGF signaling in PC12 cells, not a pharmacokinetic study reporting disposition parameters for NGF. |
| popPK | Parran_2004 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of methylmercury's effect on NGF signaling pathways in PC12 cells, not a pharmacokinetic study of NGF. |
| popPK | Phongphuwanan_2026 | irrelevant | 0 | 0 | The study is a clinical efficacy trial for bedinvetmab (an anti-NGF antibody) and does not report pharmacokinetic parameters for nerve growth factor itself. |
| popPK | Pokushalov_2025 | irrelevant | 0 | 0 | The study investigates the pharmacodynamics and clinical efficacy of EF-M2 (Immutalon) in dogs, not the pharmacokinetics of nerve_growth_factor. |
| popPK | Pongrac_1996 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of NGF's effect on cholinergic enzyme expression, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Pujic_2013 | irrelevant | 0 | 0 | The paper describes an in vitro method for studying axonal chemotaxis and does not report any pharmacokinetic parameters for nerve growth factor. |
| popPK | Rai_2026 | irrelevant | 0 | 0 | The paper describes the development of NIRF theranostic probes for Alzheimer's disease and does not study the pharmacokinetics of nerve_growth_factor. |
| popPK | Rowlands_2001 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of prostaglandin receptors in rat dorsal root ganglion cells, where nerve growth factor is used only as a culture condition, not as the subject drug for pharmacokinetic analysis. |
| popPK | Schwab_1985 | irrelevant | 0 | 0 | The study is an in-vitro neurobiology experiment investigating axon regeneration, not a pharmacokinetic study of nerve growth factor. |
| popPK | Schwartz_1988 | irrelevant | 0 | 0 | The study investigates the regulation of NGF mRNA expression in C6 glioma cells (in vitro) and does not report any pharmacokinetic parameters such as clearance, volume, or half-life. |
| popPK | Schwartz_1990 | irrelevant | 0 | 0 | The study investigates the molecular regulation of NGF gene expression in astrocytes, not the pharmacokinetic disposition of NGF as a drug. |
| popPK | Shoji_2022 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for tanezumab (an anti-NGF antibody), not for nerve_growth_factor itself. |
| popPK | Soltoff_1998 | irrelevant | 0 | 0 | The paper is a mechanistic signaling study in PC12 cells where nerve growth factor is used only as a comparator stimulus, not as the subject of a pharmacokinetic analysis. |
| popPK | Sonti_2026 | irrelevant | 0 | 0 | The paper is an in-vitro study on lung organoids and does not report pharmacokinetic parameters for nerve_growth_factor. |
| popPK | Sparks_2026 | irrelevant | 0 | 0 | The study investigates gene and protein expression markers of nervous system innervation in adipose tissue, not the pharmacokinetic disposition of nerve growth factor. |
| popPK | Sánchez-Martín_2010 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of zinc toxicity and cell cycle arrest in PC12 cells, not a pharmacokinetic study of nerve growth factor. |
| popPK | Takagishi_2021 | irrelevant | 0 | 0 | The study investigates the therapeutic efficacy of PDGF-B modified nanoparticles in a mouse stroke model and does not report pharmacokinetic parameters for nerve_growth_factor. |
| popPK | Tanaka_1992 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of neuronal survival mechanisms involving NGF, not a pharmacokinetic study reporting disposition parameters for NGF. |
| popPK | Tanaka_1997 | irrelevant | 0 | 0 | The study is a mechanistic in-vitro investigation of neuronal survival mechanisms involving NGF deprivation, not a pharmacokinetic study of NGF disposition. |
| popPK | Tovchiga_2025 | irrelevant | 0 | 0 | The paper is a review of uric acid and Alzheimer's disease, containing no pharmacokinetic data for nerve growth factor. |
| popPK | Udeochu_2023 | irrelevant | 0 | 0 | The paper investigates the cGAS-STING pathway in Alzheimer's disease and does not report pharmacokinetic parameters for nerve growth factor. |
| popPK | Unno_2009 | irrelevant | 0 | 0 | The study investigates the mechanism of tributyltin-induced calcium mobilization in PC12 cells, where nerve growth factor is used only as a differentiation agent, not as the subject drug for pharmacokinetic analysis. |
| popPK | Vijayakumar_2024 | irrelevant | 0 | 0 | The paper studies EGFR inhibitors (afatinib, zorifertinib) for hearing loss, not the pharmacokinetics of nerve_growth_factor. |
| popPK | Wallace_1989 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of neuronal survival and cytotoxicity, not a pharmacokinetic study of nerve_growth_factor. |
| popPK | Walters_2021 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for frunevetmab (an anti-NGF monoclonal antibody), not for nerve_growth_factor itself. |
| popPK | Woodruff_1986 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of receptor binding kinetics and competition, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Wu_1984 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on choline acetyltransferase activity in PC12 cells, where nerve growth factor is only mentioned as a comparator, and no pharmacokinetic parameters are reported. |
| popPK | Yankner_1990 | irrelevant | 0 | 0 | The paper is a mechanistic in-vitro study on neurotoxicity and does not report any pharmacokinetic parameters for nerve growth factor. |
| popPK | Yu_1988 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cell differentiation and signaling pathways, not a pharmacokinetic study of nerve growth factor. |
| popPK | Zhang_2010 | irrelevant | 0 | 0 | The study focuses on single-molecule imaging of NGF axonal transport in neurons, not on pharmacokinetic disposition parameters like clearance or volume. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnerve_growth_factor%5D&amp;body=Drug%3A%20nerve_growth_factor%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_nerve_growth_factor%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-14 18:01 UTC</sub>
