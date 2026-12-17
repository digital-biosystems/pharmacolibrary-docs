<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Fibroblast growth factor-1&quot;}]"></div>

# Fibroblast growth factor-1

- **generic name:** Fibroblast growth factor-1
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB05599](https://go.drugbank.com/drugs/DB05599) · **PubChem:** none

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
| 2026-12-15 08:32 | 12:21 | 0/0/0 | 0/0/0 | 0/0/0 | 313,687/11,030 | einfracz / qwen3.8-27b | 8 | 5/3 | 8/0 | 0 |

## Coverage

- **PubMed hits:** 72 matched, 69 returned
- **screened:** 9  ·  **relevant:** 2
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_4 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Yang_2011.pdf` | Yang PH et al., [Pharmacokinetics of a fusion protein f…, Yao xue xue bao = Acta phar… (2011) | popPK | 9 |  | [22242451](https://pubmed.ncbi.nlm.nih.gov/22242451) | The study reports pharmacokinetic parameters (half-lives, compartmental model) for a fusion protein containing human acidic fibroblast growth factor (haFGF) in rats, with specific numeric values provided in the text. |
| `Grazul-Bilska_1995.pdf` | Grazul-Bilska AT et al., Proliferation and progesterone producti…, Canadian journal of physiol… (1995) | pd | 4 | [10.1139/y95-062](https://doi.org/10.1139/y95-062) | [7545534](https://www.ncbi.nlm.nih.gov/pubmed/7545534) | metadata signals extractable PD data (Emax) |
| `Jin_2020.pdf` | Jin W et al., Structural analysis of a glucoglucurona…, International journal of bi… (2020) | pd | 4 | [10.1016/j.ijbiomac.2020.07.069](https://doi.org/10.1016/j.ijbiomac.2020.07.069) | [32653371](https://www.ncbi.nlm.nih.gov/pubmed/32653371) | metadata signals extractable PD data (IC50) |
| `Nasiri_2017.pdf` | Nasiri M et al., SHuffle™ T7 strain is capable of produc…, Journal of biotechnology (2017) | pd | 4 | [10.1016/j.jbiotec.2017.08.015](https://doi.org/10.1016/j.jbiotec.2017.08.015) | [28827102](https://www.ncbi.nlm.nih.gov/pubmed/28827102) | metadata signals extractable PD data (EC50) |

<sub>queue written 2026-12-15 08:31 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Al-Abdulraheem_2026 | irrelevant | 0 | 0 | The paper focuses on drug repositioning for ouabain and helenalin, mentioning fibroblast growth factor 1 (FGF1) only as a protein target for docking, not as the subject drug for PK analysis. |
| popPK | Balza_2026 | irrelevant | 0 | 0 | The paper is a review of microneedle platforms for alopecia treatment and does not report pharmacokinetic parameters for fibroblast_growth_factor_1. |
| PGx | Chotani_1997 | not_relevant | 0 | 0 | The paper describes the differential regulation of FGF-1 transcripts by cellular stimuli (serum, TGF-beta, PMA) and does not report any pharmacogenomic effects of gene variants on the pharmacokinetics or pharmacodynamics of FGF-1 as a drug. |
| PGx | Czyrek_2026 | not_relevant | 0 | 0 | The paper reports on engineered protein variants of FGF1, not human genetic variants (pharmacogenomics) affecting the drug's PK/PD. |
| popPK | Dash_2015 | irrelevant | 0 | 0 | The study focuses on gene delivery of eNOS and IL-10, and FGF1 is only mentioned as a downstream gene upregulated by eNOS, not as a drug subject to pharmacokinetic analysis. |
| popPK | Emirdağ_2024 | irrelevant | 0 | 0 | The study is a mechanistic in-vitro investigation of gypsogenin derivatives where FGF-1 is measured as a biomarker of cancer progression, not as a subject drug for pharmacokinetic analysis. |
| popPK | Erzurum_2003 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cell migration and protein stability, containing no pharmacokinetic parameters. |
| popPK | Ferro_2007 | irrelevant | 0 | 0 | The study focuses on PI-88 and its analogs as inhibitors of FGF-1, not on the pharmacokinetics of FGF-1 itself. |
| PGx | Gasser_2022 | not_relevant | 0 | 0 | The paper is a review of the metabolic functions and therapeutic potential of FGF1, containing no data on gene variants affecting its pharmacokinetics or pharmacodynamics. |
| popPK | Gawlak_1993 | irrelevant | 0 | 0 | The paper describes the construction and cytotoxic activity of bFGF-toxin chimeric proteins in vitro, not the pharmacokinetics of fibroblast_growth_factor_1. |
| popPK | Gill_1977 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on cell proliferation where fibroblast growth factor is used as a positive control/comparator, not a pharmacokinetic study. |
| popPK | Giribabu_2017 | irrelevant | 0 | 0 | The study investigates the effects of a herbal extract on kidney function in diabetic rats and mentions FGF-1 only as a fibrosis marker, not as a subject drug for pharmacokinetic analysis. |
| popPK | Gohda_1992 | irrelevant | 0 | 0 | The provided evidence contains only software metadata and no scientific content regarding fibroblast_growth_factor_1 pharmacokinetics. |
| popPK | Gonçalves_1998 | irrelevant | 2 | 0 | The paper is a review of FGF-1/FGF-2 for angiogenesis and mentions pharmacokinetics but provides no original quantitative PK parameter values in the evidence. |
| popPK | Grazul-Bilska_1995 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of FGF-1's effects on cell proliferation and progesterone production, not a pharmacokinetic study reporting disposition parameters. |
| popPK | Hackett_1991 | irrelevant | 0 | 0 | The study investigates the mitogenic effects of thrombin on retinal pigment epithelial cells and mentions fibroblast growth factor only as a co-stimulant in an in-vitro proliferation assay, providing no pharmacokinetic parameters. |
| popPK | Hamada_2024 | irrelevant | 0 | 0 | The paper is a study on the antibacterial and wound healing properties of prodigiosin, using FGF-1 only as a target protein for molecular docking, not as a subject drug for pharmacokinetic analysis. |
| popPK | Hu_2001 | irrelevant | 0 | 0 | The paper is a mechanistic study on the anti-angiogenic effects of neomycin on growth factors, not a pharmacokinetic study of fibroblast_growth_factor_1. |
| PGx | Hwang_2006 | not_relevant | 0 | 0 | The paper reports an association between FGF1 variants and clinical treatment response (sustained response) to interferon/ribavirin, not a pharmacokinetic or pharmacodynamic parameter of fibroblast_growth_factor_1 itself. |
| popPK | Jin_2020 | irrelevant | 0 | 0 | The paper studies the structural and anti-cancer properties of a glucoglucuronan (LAO) and its interaction with FGF1, but does not report pharmacokinetic parameters (CL, V, etc.) for fibroblast_growth_factor_1. |
| popPK | Joseph_1996 | irrelevant | 0 | 0 | The study focuses on the antiangiogenic and chemopreventive effects of linomide, using fibroblast growth factor only as an inducer of angiogenesis, and does not report pharmacokinetic parameters for fibroblast_growth_factor_1. |
| PGx | Kobielak_2014 | not_relevant | 0 | 0 | The paper reports on protein engineering (mutations in the FGF1 protein itself) to improve stability, not on human genetic variants affecting the pharmacokinetics or pharmacodynamics of FGF1. |
| popPK | Kondapaka_1996 | irrelevant | 0 | 0 | The paper studies a tyrosine kinase inhibitor (RG-13022) in prostate cancer cells and does not report pharmacokinetic parameters for fibroblast_growth_factor_1. |
| PGx | Li_2026 | not_relevant | 0 | 0 | The paper reports the efficacy of a gene therapy (hFGF1ΔHBS) in a specific mouse model (ApoE-KO) but does not investigate how human genetic variants affect the pharmacokinetics or pharmacodynamics of the drug. |
| PGx | Lin_2021 | not_relevant | 0 | 0 | The paper investigates the mechanism of action of a therapeutic FGF1 variant in animal models, not the effect of a human gene variant on the PK/PD of FGF1. |
| popPK | Lustberg_2012 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of suramin and paclitaxel, not fibroblast_growth_factor_1, which is only mentioned as a biological target of suramin. |
| popPK | Mallo_1995 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of FGF's effect on prolactin mRNA expression in cell lines, not a pharmacokinetic study. |
| popPK | Mascarelli_1991 | irrelevant | 0 | 0 | The study is an in vitro mechanistic investigation of FGF binding and internalization in bovine Muller cells, not a pharmacokinetic study reporting disposition parameters for fibroblast_growth_factor_1. |
| popPK | Matsunaga_2008 | irrelevant | 0 | 0 | The study investigates the molecular mechanism of FGF1 release via protein-protein interaction (FGF1-S100A13) using quartz crystal microbalance, which is a mechanistic/biophysical study, not a pharmacokinetic study of drug disposition. |
| PGx | Mehta_1998 | not_relevant | 0 | 0 | The paper describes a cellular signaling defect in fibroblasts regarding FGF-1 nuclear translocation, not a pharmacogenomic effect on the PK/PD of FGF-1 as a therapeutic drug. |
| popPK | Mohiuddin_1996 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of FGF-1's effect on neurite outgrowth and gene expression, not a pharmacokinetic study. |
| popPK | Motzer_1992 | irrelevant | 0 | 0 | The study reports pharmacokinetic parameters for suramin, not fibroblast_growth_factor_1, which is only mentioned as a tumor marker analyzed in specimens. |
| popPK | Nasiri_2017 | irrelevant | 0 | 0 | The paper describes the recombinant production and characterization of FGF-1 in E. coli, not its pharmacokinetics. |
| popPK | Niu_2014 | irrelevant | 0 | 0 | The paper describes a chemical conjugation method (PEGylation) and reports bioactivity/structural data, but contains no pharmacokinetic parameters (CL, V, t1/2) for FGF-1. |
| popPK | Panek_1998 | irrelevant | 0 | 0 | The paper describes the in vitro biological characterization of a small molecule inhibitor (PD 166866) of the FGF-1 receptor, not the pharmacokinetics of fibroblast_growth_factor_1 itself. |
| popPK | Pili_1997 | irrelevant | 0 | 0 | The paper is a gene transfer and tumorigenicity study in mice, not a pharmacokinetic study, and contains no quantitative disposition parameters for FGF-1. |
| popPK | Reimers_2000 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cell junctional communication, not a pharmacokinetic study, and reports no disposition parameters. |
| popPK | Sang_2000 | irrelevant | 0 | 0 | The paper studies metalloproteinase inhibitors and their effect on cell growth, with no pharmacokinetic data for fibroblast_growth_factor_1. |
| popPK | Scarlett_2016 | irrelevant | 0 | 0 | The paper describes the pharmacodynamic efficacy of FGF1 in treating diabetes in rodents but does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Scarlett_2019 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamic mechanisms (glucose clearance, glucokinase activity) of FGF1 in a rat model, not on its pharmacokinetic disposition parameters (CL, V, etc.). |
| popPK | Sun_2001 | irrelevant | 0 | 0 | The study is a mechanistic in-vitro investigation of gene expression regulation by FGF-1, not a pharmacokinetic study of FGF-1 disposition. |
| PGx | Szlachcic_2012 | not_relevant | 0 | 0 | The paper describes a nanomedicine delivery system using an engineered FGF1 variant for targeted cancer therapy, not a pharmacogenomic study of how human genetic variants affect the PK/PD of FGF1. |
| popPK | Thomson_1993 | irrelevant | 0 | 0 | The paper is a cell biology study on bone marrow stromal cells and does not report pharmacokinetic parameters for fibroblast growth factor 1. |
| popPK | Wang_2022 | irrelevant | 0 | 0 | The paper is a review of the biological mechanisms of acid fibroblast growth factor (aFGF) in wound healing and does not report quantitative pharmacokinetic parameters for fibroblast_growth_factor_1. |
| popPK | Weant_2021 | irrelevant | 0 | 0 | The study is an in-vitro and in-vivo efficacy/toxicology study of FGF1 derivatives on corneal cells, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | Xia_2016 | irrelevant | 0 | 0 | The paper is a mechanistic study on the functional effects of a mutation in FGF-1 (mitogenic and glucose-lowering activities) and does not report quantitative pharmacokinetic parameters (CL, V, ka, etc.) for the drug. |
| PGx | Xia_2016 | not_relevant | 0 | 0 | The paper investigates a structural mutation in the FGF-1 protein itself (S116R) and its functional effects, rather than a human genetic variant affecting the pharmacokinetics or pharmacodynamics of FGF-1 as a therapeutic drug. |
| PGx | Zakrzewska_2005 | not_relevant | 0 | 0 | The paper reports on engineered protein variants (mutations) of FGF-1 to improve stability and half-life, not on human genetic polymorphisms affecting the pharmacokinetics or pharmacodynamics of FGF-1 as a drug. |
| PGx | Zakrzewska_2008 | not_relevant | 0 | 0 | The paper discusses protein engineering and stability of FGF-1, not human pharmacogenomics or genetic variants affecting PK/PD. |
| PGx | Zakrzewska_2009 | not_relevant | 0 | 0 | The paper investigates the biophysical properties and signaling mechanisms of FGF1 variants, not the pharmacokinetics or pharmacodynamics of FGF1 as a therapeutic drug in the context of human pharmacogenomics. |
| popPK | Zhang_1999 | irrelevant | 0 | 0 | The paper is a mechanistic study on tumor dissemination and metastasis in mice, not a pharmacokinetic study of FGF-1 as a drug. |
| popPK | Zhang_2020 | irrelevant | 0 | 0 | The study is a long-term toxicity and immunogenicity assessment in rabbits, not a pharmacokinetic study, and it does not report quantitative disposition parameters (CL, V, ka, etc.) for FGF-1. |
| popPK | Zhong_2019 | irrelevant | 0 | 0 | The paper is a mechanistic study on the neuroprotective effects of FGF1 in Parkinson's disease models, focusing on autophagy and ER stress pathways, and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for FGF1. |
| popPK | Zhou_2026 | irrelevant | 0 | 0 | The study focuses on gene therapy delivery and hair regeneration outcomes in mice, not on the quantitative pharmacokinetic parameters (CL, V, etc.) of fibroblast growth factor 1. |
| popPK | Zinn_2002 | irrelevant | 2 | 0 | The study focuses on in vivo imaging and tissue distribution (targeting) of radiolabeled FGF-1 rather than quantitative pharmacokinetic parameters like clearance or volume of distribution. |
| popPK | Zugmaier_1999 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of heparinoids inhibiting FGF activity, not a pharmacokinetic study of fibroblast_growth_factor_1. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfibroblast_growth_factor_1%5D&amp;body=Drug%3A%20fibroblast_growth_factor_1%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_fibroblast_growth_factor_1%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
