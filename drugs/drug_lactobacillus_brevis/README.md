<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Lactobacillus brevis&quot;}]"></div>

# Lactobacillus brevis

- **generic name:** Lactobacillus brevis
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB18532](https://go.drugbank.com/drugs/DB18532) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Levilactobacillus_brevis">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Alizadeh_2020_Caco_2_cancer_cell_survival_MTT_assay](drugs/drug_lactobacillus_brevis/pd_Alizadeh_2020_Caco_2_cancer_cell_survival_MTT_assay.md) | Caco-2 cancer cell survival (MTT assay) biomarker turnover ← fermented extract of Lactobacillus brevis A3 | — | Alizadeh Behbahani B et al., Gamma-aminobutyric acid production by L…, Food science & nutrition (2020) | [10.1002/fsn3.1838](https://doi.org/10.1002/fsn3.1838) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 10:34 | 10:49 | 0/0/0 | 1/0/0 | 0/0/0 | 319,967/8,175 | einfracz / qwen3.8-27b | 11 | 0/11 | 11/0 | 0 |

## Coverage

- **PubMed hits:** 33 matched, 32 returned
- **screened:** 11  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Bounouala_2017.pdf` | Bounouala FZ et al., Casein Hydrolysates by Lactobacillus br…, Journal of agricultural and… (2017) | pd | 4 | [10.1021/acs.jafc.7b03203](https://doi.org/10.1021/acs.jafc.7b03203) | [28965394](https://www.ncbi.nlm.nih.gov/pubmed/28965394) | metadata signals extractable PD data (IC50) |
| `Cui_2022.pdf` | Cui L et al., Antioxidant peptides derived from hydro…, Food research international… (2022) | pd | 4 | [10.1016/j.foodres.2022.111339](https://doi.org/10.1016/j.foodres.2022.111339) | [35651087](https://www.ncbi.nlm.nih.gov/pubmed/35651087) | metadata signals extractable PD data (IC50) |
| `Oh_2017.pdf` | Oh BT et al., Probiotic-mediated blueberry (Vaccinium…, Journal of bioscience and b… (2017) | pd | 4 | [10.1016/j.jbiosc.2017.05.011](https://doi.org/10.1016/j.jbiosc.2017.05.011) | [28690159](https://www.ncbi.nlm.nih.gov/pubmed/28690159) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 10:33 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Alizadeh_2020 | irrelevant | 0 | 0 | The study focuses on in vitro optimization of GABA production, antioxidant, and antimicrobial properties of Lactobacillus brevis, containing no pharmacokinetic or disposition parameters. |
| popPK | Amirheidari_2026 | irrelevant | 0 | 0 | The study is a clinical trial evaluating the efficacy of a Lactobacillus brevis mouthwash on oral pathogens and ulcers, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, t1/2) for the bacteria itself. |
| popPK | Barla_2016 | irrelevant | 0 | 0 | The paper is an in-vitro microbiological study characterizing Lactobacillus brevis strains for GABA and ACE-inhibitory peptide production, reporting no pharmacokinetic parameters (CL, V, ka, etc.). |
| PGx | Behr_2007 | not_relevant | 0 | 0 | The paper focuses on proteomic responses to hop stress in Lactobacillus brevis, not on pharmacogenomic effects on the PK or PD of a drug. |
| popPK | Blažíčková_2024 | irrelevant | 0 | 0 | The study focuses on the biological and antibacterial effects of thymol derivatives on cancer cells and bacteria, not the pharmacokinetics of Lactobacillus brevis. |
| popPK | Bounouala_2017 | irrelevant | 0 | 0 | The paper focuses on in vitro protease activity and peptide identification from casein hydrolysis, not the pharmacokinetics of Lactobacillus brevis. |
| popPK | Chen_2022 | irrelevant | 0 | 0 | The paper is an in-vitro study on the bioactivity of a fermented plant extract, not a pharmacokinetic study of the drug Lactobacillus brevis. |
| popPK | Cui_2022 | irrelevant | 0 | 0 | The study investigates antioxidant properties of milk peptides derived by Lactobacillus fermentation, not the pharmacokinetics of Lactobacillus brevis. |
| popPK | Garcia-Canaveras_2021 | irrelevant | 0 | 0 | The paper studies the enzyme LbNOX derived from Lactobacillus brevis as a therapeutic tool for CAR T-cells and does not report pharmacokinetic parameters for Lactobacillus brevis itself. |
| popPK | García-Lafuente_2001 | irrelevant | 0 | 0 | The paper investigates colonic permeability modulation by bacteria, not the pharmacokinetic disposition parameters (CL, V, t1/2) of lactobacillus_brevis as a drug. |
| PGx | Goodman_2020 | not_relevant | 0 | 0 | The paper reports a genetic association affecting metabolic traits in a general population context, not the pharmacokinetics or pharmacodynamics of a specific drug or probiotic. |
| popPK | Haji_2026 | irrelevant | 0 | 0 | The paper investigates in vitro aflatoxin B1 detoxification by Lactobacillus brevis and does not report pharmacokinetic parameters for the bacteria itself. |
| PGx | Hayashi_2023 | not_relevant | 0 | 0 | The study investigates the therapeutic effects of a probiotic strain on a disease model and does not report any pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| PGx | Hua_2020 | not_relevant | 0 | 0 | The study involves protein engineering (consensus mutagenesis) of an enzyme in Lactobacillus brevis to improve thermostability, not human pharmacogenomics of a drug's PK/PD. |
| popPK | Jeong_2020 | irrelevant | 0 | 0 | The study investigates the immunomodulatory effects of Lactobacillus brevis and does not report any pharmacokinetic parameters (e.g., clearance, volume of distribution) for the organism. |
| popPK | Jeong_2021 | irrelevant | 0 | 0 | The study investigates the sleep-promoting effects and receptor binding of Lactobacillus brevis-fermented GABA, not the pharmacokinetic parameters (CL, V, t1/2) of Lactobacillus brevis itself. |
| PGx | Kang_2026 | not_relevant | 0 | 0 | The paper investigates the therapeutic mechanism of MitoLbNOX in optic atrophy and does not report a pharmacogenomic effect on the PK or PD parameters of Lactobacillus brevis. |
| popPK | Kozics_2025 | irrelevant | 0 | 0 | The study evaluates the in vitro antibacterial effects of essential oils on L. brevis, reporting MICs and growth data rather than pharmacokinetic disposition parameters for the bacteria itself. |
| popPK | Lee_2012 | irrelevant | 0 | 0 | The study is an in vitro and animal evaluation of red ginseng/fermented red ginseng as a cosmetic ingredient using Lactobacillus brevis as a fermentation agent, not a pharmacokinetic study of Lactobacillus brevis. |
| popPK | Li_2026 | irrelevant | 0 | 0 | The paper is a review on probiotic extracellular vesicles and macrophage immunometabolism, containing no pharmacokinetic data for Lactobacillus brevis. |
| popPK | Obrador_2026 | irrelevant | 0 | 0 | The paper is a review on radiomitigators and radiation recovery, containing no data or mentions of Lactobacillus brevis pharmacokinetics. |
| popPK | Oh_2017 | irrelevant | 0 | 0 | The study investigates the antimicrobial and antioxidant properties of blueberry fermented with Lactobacillus brevis, rather than the pharmacokinetic parameters (e.g., CL, V, t1/2) of the bacteria itself as a drug. |
| popPK | Olechno_2025 | irrelevant | 0 | 0 | The paper is a review on mucoadhesive drug delivery systems for oral candidiasis and contains no pharmacokinetic data for *Lactobacillus brevis*. |
| popPK | Patterson_2019 | irrelevant | 0 | 0 | The study investigates the metabolic and behavioral effects of *Lactobacillus brevis* strains in mice (GABA production, insulin, cholesterol) but does not report pharmacokinetic parameters (CL, V, ka, half-life) for the bacteria itself. |
| popPK | Pavlova_2015 | irrelevant | 0 | 0 | The study evaluates the pharmacokinetics of enrofloxacin in chickens, with Lactobacillus brevis serving only as a co-administered probiotic agent rather than the subject drug. |
| PGx | Rodríguez_2007 | not_relevant | 0 | 0 | The paper focuses on the molecular identification and discrimination of Lactobacillus species using recA gene sequencing, not on pharmacogenomic effects on pharmacokinetic or pharmacodynamic parameters. |
| popPK | Tkaczenko_2026 | irrelevant | 0 | 0 | This is a narrative review on beetroot fermentation and its phytochemicals, not a pharmacokinetic study of the probiotic Lactobacillus brevis. |
| popPK | Wang_2017 | irrelevant | 0 | 0 | The study evaluates the chemical and biological properties of plant extracts fermented by Lactobacillus brevis, not the pharmacokinetic parameters of the bacteria itself. |
| popPK | Ye_2024 | irrelevant | 0 | 0 | The study investigates the sedative mechanisms (serotonergic system, EEG) of GABALAGEN, a fermented collagen product made using L. brevis, but does not report any pharmacokinetic parameters (CL, V, ka) for L. brevis or the compound itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blactobacillus_brevis%5D&amp;body=Drug%3A%20lactobacillus_brevis%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lactobacillus_brevis%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
