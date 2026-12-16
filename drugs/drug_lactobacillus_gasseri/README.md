<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Lactobacillus gasseri&quot;}]"></div>

# Lactobacillus gasseri

- **generic name:** Lactobacillus gasseri
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16543](https://go.drugbank.com/drugs/DB16543) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Lactobacillus_gasseri">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Khaledian_2026_MTT](drugs/drug_lactobacillus_gasseri/pd_Khaledian_2026_MTT.md) | MTT signal ← cell-free Lactobacillus gasseri extract · direct Emax (saturable) effect | — | Khaledian M et al., In vitro assessment of metabolic inhibi…, Cancer treatment and resear… (2026) | [10.1016/j.ctarc.2026.101525](https://doi.org/10.1016/j.ctarc.2026.101525) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 04:17 | 10:27 | 0/0/0 | 1/0/0 | 0/0/0 | 380,797/11,290 | einfracz / qwen3.8-27b | 12 | 1/11 | 12/0 | 0 |

## Coverage

- **PubMed hits:** 46 matched, 42 returned
- **screened:** 12  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Rhoades_2005.pdf` | Rhoades JR et al., Caseinoglycomacropeptide inhibits adhes…, Journal of dairy science (2005) | pd | 4 | [10.3168/jds.S0022-0302(05)73029-0](https://doi.org/10.3168/jds.S0022-0302(05)73029-0) | [16162518](https://www.ncbi.nlm.nih.gov/pubmed/16162518) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 04:16 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Anderson_2002 | irrelevant | 0 | 0 | The paper studies the contraceptive/antimicrobial properties of sodium cellulose sulfate, and Lactobacillus gasseri is only mentioned as a beneficial bacteria not inhibited in vitro; no pharmacokinetic parameters are reported. |
| popPK | Avendaño-Pérez_2015 | irrelevant | 0 | 0 | The paper is an in vitro microbiology study examining bacterial interactions and is not a pharmacokinetic study. |
| popPK | Brotman_2014 | irrelevant | 0 | 0 | The paper investigates the association between vaginal microbiota composition and HPV detection rates, not the pharmacokinetics of Lactobacillus gasseri. |
| popPK | Chamberlain_2020 | irrelevant | 0 | 0 | The study is a comparative in-vitro metabolomic analysis of bacteria and does not report pharmacokinetic parameters for Lactobacillus gasseri. |
| popPK | Chen_2026 | irrelevant | 0 | 0 | The study investigates the immunological and mechanistic effects of Lactobacillus gasseri in atopic dermatitis, not its pharmacokinetic parameters. |
| popPK | Choi_2019 | irrelevant | 0 | 0 | The paper is a microbiome study analyzing the relative abundance of gut bacteria (including L. gasseri) in mice, not a pharmacokinetic study of L. gasseri as a drug. |
| popPK | Choi_2021 | irrelevant | 0 | 0 | The study is a preclinical trial investigating the anti-obesity effects and metabolic markers (glucose, lipids, protein expression) of Lactobacillus strains in mice, containing no pharmacokinetic disposition parameters (CL, V, ka, etc.) for the bacteria. |
| popPK | Elmas_2026 | irrelevant | 0 | 0 | The paper is a review on postbiotics in functional foods and gut-brain axis mechanisms, not a pharmacokinetic study for Lactobacillus gasseri. |
| PGx | Fujiwara_2001 | not_relevant | 0 | 0 | The paper studies probiotic establishment and microflora effects, not pharmacogenomic variation affecting a pharmacokinetic or pharmacodynamic parameter. |
| popPK | Gao_2023 | irrelevant | 0 | 0 | The study investigates the immunomodulatory and anti-cancer effects of Lactobacillus gasseri LGV03 in vitro and in a zebrafish xenograft model, containing no pharmacokinetic parameters. |
| popPK | Hussein_2026 | irrelevant | 0 | 0 | The paper is a systematic review of Orostachys japonica, and Lactobacillus gasseri is mentioned only as a cell line used in in vitro assays, not as the subject drug for PK analysis. |
| popPK | Hwang_2026 | irrelevant | 0 | 0 | The paper is a clinical review of vaginal formulations (herbal and probiotic) and does not report pharmacokinetic parameters (CL, V, t1/2) for Lactobacillus gasseri. |
| popPK | Khaledian_2026 | irrelevant | 0 | 0 | The study is an in vitro cytotoxicity assay on gastric cancer cells and does not report any pharmacokinetic parameters for the drug. |
| popPK | Kęczkowska_2025 | irrelevant | 0 | 0 | This is a mechanistic review regarding Lactobacillus gasseri's biological effects on HPV infection, not a pharmacokinetic study. |
| popPK | Le_2011 | irrelevant | 0 | 0 | The paper discusses sugar metabolism and virulence in enterobacteria and does not report pharmacokinetic parameters for Lactobacillus gasseri. |
| PGx | Lee_2013 | not_relevant | 0 | 0 | The paper investigates herb-drug interactions of Ssang-hwa-tang involving CYP enzymes and does not report pharmacogenomic effects on PK/PD parameters for Lactobacillus gasseri. |
| popPK | Lee_2025 | irrelevant | 0 | 0 | The study focuses on the metabolic conversion of isoflavones by an evolved bacterial strain and does not report pharmacokinetic parameters for the organism itself. |
| popPK | Li_2026 | irrelevant | 0 | 0 | This is a review article focusing on the immunometabolic reprogramming of macrophages by probiotic extracellular vesicles; it contains no pharmacokinetic modeling or quantitative disposition parameters for Lactobacillus gasseri. |
| popPK | Liu_2021 | irrelevant | 0 | 0 | The paper describes in-vitro genetic engineering and antibacterial activity of probiotic strains, containing no pharmacokinetic data. |
| popPK | Liu_2026 | irrelevant | 0 | 0 | The paper is an in-vitro microbiome study investigating the effect of tea polyphenols on bacterial abundance and virulence gene expression, not a pharmacokinetic study of lactobacillus_gasseri. |
| popPK | Maqueda_2008 | irrelevant | 0 | 0 | The paper is a review of the genetic features of circular bacteriocins and does not report any pharmacokinetic parameters for Lactobacillus gasseri. |
| popPK | Mekkes_2014 | irrelevant | 0 | 0 | The paper is a review of probiotic effects on obesity and does not report any pharmacokinetic parameters or quantitative disposition data for Lactobacillus gasseri. |
| popPK | Michels_2021 | irrelevant | 0 | 0 | The study is an in-vitro immunological investigation of paraprobiotics in macrophages, not a pharmacokinetic study, and does not report any disposition parameters. |
| PGx | Nakae_2016 | not_relevant | 0 | 0 | The study examines gastric microbiota composition and physiological parameters in a clinical trial, but does not report pharmacogenomic effects on the PK/PD of Lactobacillus gasseri. |
| popPK | Nakayama_2014 | irrelevant | 0 | 0 | The paper investigates the immunomodulatory efficacy of the probiotic Lactobacillus gasseri against influenza in mice and does not report any pharmacokinetic parameters such as clearance, volume of distribution, or half-life. |
| popPK | Napoli_2020 | irrelevant | 0 | 0 | The study characterizes the antimicrobial and anti-inflammatory properties of a peptide produced by L. gasseri in vitro, reporting no pharmacokinetic parameters. |
| PGx | Ni_2021 | not_relevant | 0 | 0 | The paper reports protein engineering of an enzyme from Lactobacillus gasseri, not the pharmacokinetics or pharmacodynamics of the organism as a drug product influenced by human genetic variants. |
| popPK | Nicolò_2021 | irrelevant | 0 | 0 | The paper is a mechanistic immunology study investigating the effects of Lactobacillus gasseri on cell viability and cytokine production, not a pharmacokinetic study. |
| popPK | Pavlova_2026 | irrelevant | 0 | 0 | The paper is an in vitro microbiology study on biofilm formation and antibiotic susceptibility, not a pharmacokinetic study of lactobacillus_gasseri as a drug. |
| popPK | Rhoades_2005 | irrelevant | 0 | 0 | no_text gate: only 107 chars of text extracted (&lt; 400) |
| popPK | Romero_2014 | irrelevant | 0 | 0 | The paper is a microbiome study characterizing vaginal bacterial community composition and stability, not a pharmacokinetic study of lactobacillus_gasseri as a drug. |
| popPK | Sadeghloo_2024 | irrelevant | 0 | 0 | This is an in-vitro mechanistic study focusing on autophagy modulation in gastric epithelial cells, containing no pharmacokinetic parameters (CL, V, t1/2, etc.) for Lactobacillus gasseri. |
| popPK | Sashihara_2006 | irrelevant | 0 | 0 | The study focuses on the immunological efficacy of heat-killed Lactobacillus gasseri (cytokine production and IgE levels) and does not report any pharmacokinetic disposition parameters (CL, V, ka, etc.) for the bacteria. |
| popPK | Shannon_2017 | irrelevant | 0 | 0 | The study investigates the association between HPV infection and vaginal microbiota composition (specifically L. gasseri prevalence), not the pharmacokinetic parameters of the drug lactobacillus_gasseri. |
| popPK | Sharma_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a cisplatin-Lactobacillus gasseri exopolysaccharide conjugate (EPS-cisplatin) for cancer therapy, not the pharmacokinetic parameters (CL, V, etc.) of Lactobacillus gasseri itself as a drug or microorganism. |
| popPK | Stojanov_2021 | irrelevant | 0 | 0 | The paper is a formulation and engineering study describing the incorporation of Lactobacillus gasseri into nanofibers for delivery, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.). |
| popPK | Su_2026 | irrelevant | 0 | 0 | The study investigates the therapeutic efficacy and mechanisms of *Lactobacillus gasseri* in a mouse constipation model, reporting physiological and molecular parameters rather than quantitative pharmacokinetic disposition parameters (CL, V, etc.). |
| popPK | Thakur_2024 | irrelevant | 0 | 0 | The paper is a review of biosurfactant production by lactic acid bacteria (including L. gasseri) and contains no pharmacokinetic data, quantitative disposition parameters, or PK modeling for L. gasseri as a drug. |
| popPK | Tobin_2025 | irrelevant | 0 | 0 | The paper studies vaginal microbial communities and their effect on hormonal contraceptives, not the pharmacokinetics of lactobacillus_gasseri as a drug. |
| popPK | Yang_2022 | irrelevant | 0 | 0 | The study is a microbiome analysis investigating vaginal bacteria associated with HPV status, not a pharmacokinetic study of Lactobacillus gasseri. |
| popPK | Zhang_2025 | irrelevant | 0 | 0 | The study investigates the immunomodulatory mechanisms of a Lactobacillus gasseri metabolite in zebrafish and cell lines, reporting no pharmacokinetic parameters for the organism or its metabolites. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blactobacillus_gasseri%5D&amp;body=Drug%3A%20lactobacillus_gasseri%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lactobacillus_gasseri%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
