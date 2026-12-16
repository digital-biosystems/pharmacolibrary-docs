<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Maritime pine extract&quot;}]"></div>

# Maritime pine extract

- **generic name:** Maritime pine extract
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15786](https://go.drugbank.com/drugs/DB15786) · **PubChem:** none

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">in vitro</span> | [Taner_2013_NRU](drugs/drug_maritime_pine_extract/pd_Taner_2013_NRU.md) | cell viability (neutral red uptake) ← PYC · inhibition effect | — | Taner G et al., Assessment of the cytotoxic, genotoxic,…, Food and chemical toxicolog… (2013) | [10.1016/j.fct.2013.06.053](https://doi.org/10.1016/j.fct.2013.06.053) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 04:35 | 7:56 | 0/0/0 | 1/0/0 | 0/0/0 | 236,428/10,180 | einfracz / qwen3.8-27b | 9 | 0/9 | 9/0 | 0 |

## Coverage

- **PubMed hits:** 32 matched, 39 returned
- **screened:** 8  ·  **relevant:** 1
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Liu_2016.pdf` | Liu Z et al., Pycnogenol Ameliorates Asthmatic Airway…, DNA and cell biology (2016) | popPK | 7 | [10.1089/dna.2016.3264](https://doi.org/10.1089/dna.2016.3264) | [27643741](https://pubmed.ncbi.nlm.nih.gov/27643741) | Study reports pharmacokinetic parameters (bioavailability) for Pycnogenol (maritime pine extract) in mice, but detailed quantitative disposition parameters (CL, V, half-life) are not explicitly listed in the text. |
| `Schoretsanitis_2019.pdf` | Schoretsanitis G et al., Clinically Significant Drug-Drug Intera…, CNS drugs (2019) | pgx | 8 | [10.1007/s40263-019-00683-7](https://doi.org/10.1007/s40263-019-00683-7) | [31776871](https://www.ncbi.nlm.nih.gov/pubmed/31776871) | metadata signals extractable PGX data (CYP2D6, PK/PD-context) |

<sub>queue written 2026-12-13 04:34 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Araghi-Niknam_2000 | irrelevant | 0 | 0 | The study focuses on the physiological effect of the extract on platelet aggregation, not on its pharmacokinetic disposition parameters. |
| popPK | Arias-Rodil_2015 | irrelevant | 0 | 0 | The study concerns stem taper and volume modeling for maritime pine trees (Pinus pinaster) in forestry, not pharmacokinetics of a drug extract. |
| popPK | Ashraf_2022 | irrelevant | 0 | 0 | The study focuses on the in-vitro anticancer mechanisms (epigenetic modulation and apoptosis) of the extract, with no pharmacokinetic parameters reported. |
| popPK | Asset_1999 | irrelevant | 0 | 0 | The study assesses the anti-atherogenic properties and lipoprotein metabolism effects of Pinus pinaster oil in mice, but does not report quantitative pharmacokinetic disposition parameters (CL, V, t1/2) for the extract. |
| popPK | Bayer_2024 | irrelevant | 3 | 1 | This is a review paper that summarizes general PK findings and refers to specific numeric values in Table 2 (not provided in the evidence), lacking direct quantitative PK parameters (CL, V, Q) or readable concentration-time data. |
| popPK | Belcaro_2005 | irrelevant | 0 | 0 | The study evaluates the clinical efficacy of local Pycnogenol application on wound healing and does not report any pharmacokinetic parameters (CL, V, ka, etc.). |
| popPK | Budde_2014 | irrelevant | 0 | 0 | The paper studies the genetic basis of serotiny in maritime pine trees (botany), not the pharmacokinetics of maritime pine extract in animals or humans. |
| PGx | Dubos_2003 | not_relevant | 0 | 0 | The paper focuses on plant physiology and gene expression in maritime pine seedlings under water stress, unrelated to human pharmacogenomics or drug kinetics. |
| popPK | Hossain_2024 | irrelevant | 0 | 0 | The paper reports antiviral efficacy (IC50, viral load reduction) of maritime pine extract (Pycnogenol) against Dengue virus, not pharmacokinetic parameters (CL, V, ka, etc.) of the extract itself. |
| PGx | Huang_2015 | not_relevant | 0 | 0 | The paper describes the pharmacodynamic effects of Pycnogenol on bone density in rats but does not investigate any genetic variants or genotypes, so it is not a pharmacogenomic study. |
| popPK | Jessberger_2017 | irrelevant | 0 | 0 | The study investigates cellular pharmacodynamic effects (gene expression and protein markers) rather than reporting pharmacokinetic parameters (CL, V, Ka) for the drug. |
| popPK | Kurlbaum_2011 | irrelevant | 1 | 0 | The study focuses on plasma protein binding of compounds, not quantitative population pharmacokinetic parameters like clearance or volume. |
| popPK | Kurlbaum_2013 | irrelevant | 2 | 0 | The paper reports in-vitro mechanistic data on erythrocyte uptake and partitioning of a metabolite, not systemic population pharmacokinetic parameters like clearance or volume. |
| popPK | Liu_2016 | relevant | 7 | 3 | Study reports pharmacokinetic parameters (bioavailability) for Pycnogenol (maritime pine extract) in mice, but detailed quantitative disposition parameters (CL, V, half-life) are not explicitly listed in the text. |
| popPK | Liu_2020 | relevant | 4 | 0 | The study investigates the pharmacokinetics of pine bark extract (which contains maritime pine extract) in humans, but the specific numeric parameter values are not included in the provided evidence. |
| PGx | Llebrés_2020 | not_relevant | 0 | 0 | The paper studies protein variants in the plant Pinus pinaster, not the pharmacogenomics of consuming maritime pine extract as a drug. |
| PGx | López-Hinojosa_2021 | not_relevant | 0 | 0 | The paper reports gene expression in maritime pine plants, not a pharmacogenomic effect on a drug's pharmacokinetic or pharmacodynamic parameters. |
| PGx | Manjarrez_2024 | not_relevant | 0 | 0 | The paper studies the biology of the maritime pine tree (drought tolerance) and is not a pharmacogenomic study of a drug. |
| PGx | Manjarrez_2024_2 | not_relevant | 0 | 0 | The paper studies the molecular basis of drought tolerance in maritime pine (Pinus pinaster) plants via transcriptome analysis, not the pharmacogenomics of maritime pine extract as a drug in humans. |
| popPK | Modi_2024 | irrelevant | 0 | 0 | The paper is a review of mitochondria-targeted antioxidants for TBI and does not contain pharmacokinetic data for maritime pine extract. |
| popPK | Mülek_2017 | irrelevant | 3 | 0 | The study reports qualitative distribution of constituents into tissue compartments without providing quantitative PK parameters like clearance, volume, or half-life, and no specific concentration values are listed in the evidence. |
| popPK | Ono_2020 | irrelevant | 2 | 0 | The study focuses on in-vitro mechanisms and identifies metabolites qualitatively in mice, but reports no quantitative pharmacokinetic parameter values (e.g., CL, V, ka) for the extract. |
| popPK | Pagano_2021 | irrelevant | 0 | 0 | The paper is a pharmaceutical formulation study (film development, mechanical characterization, and in vitro release) and does not report pharmacokinetic parameters (CL, V, t1/2) in vivo. |
| popPK | Schoretsanitis_2019 | irrelevant | 0 | 0 | The paper is a review of drug-drug interactions and explicitly states there are no comments or data available for the French maritime pine bark extracts. |
| PGx | Schoretsanitis_2019 | not_relevant | 0 | 0 | The paper focuses on ADHD drug-drug interactions and does not mention maritime pine extract or any pharmacogenomic effects on its PK/PD parameters. |
| popPK | Schäfer_2007 | irrelevant | 0 | 0 | The study focuses on the in-vitro inhibitory activity of alpha-glucosidase and does not report pharmacokinetic parameters. |
| popPK | Shariati_2021 | irrelevant | 0 | 0 | The study evaluates diuretic and antioxidant properties (physiological effects) rather than pharmacokinetic parameters like clearance or volume of distribution for maritime pine extract. |
| popPK | Sunil_2019 | irrelevant | 0 | 0 | The paper is a review of taxifolin (a compound found in maritime pine extract) focused on biological activities and mechanisms, explicitly stating that pharmacokinetic research is suggested for the future rather than providing original PK parameter values. |
| popPK | Taner_2013 | irrelevant | 0 | 0 | The study is an in vitro cytotoxicity and genotoxicity assessment, not a pharmacokinetic study, and reports no disposition parameters for maritime pine extract. |
| popPK | Tbatou_2025 | irrelevant | 0 | 0 | The study evaluates the chemical composition, antioxidant activity, and diuretic effects of a *Pinus pinaster* bark extract, but does not report any pharmacokinetic parameters (CL, V, ka, etc.) for maritime pine extract. |
| popPK | Tbatou_2026 | irrelevant | 0 | 0 | The study assesses nephroprotective efficacy in rats and uses in silico tools for general ADMET/toxicity predictions, but does not report quantitative population pharmacokinetic parameters (CL, V, ka, etc.) for the extract. |
| popPK | Torras_2005 | irrelevant | 0 | 0 | The study investigates antimicrobial activity against microorganisms, not the pharmacokinetic disposition of the extract in a host organism. |
| popPK | Uhlenhut_2012 | irrelevant | 0 | 0 | The study focuses on in vitro mechanisms (iNOS suppression and cellular uptake) rather than quantitative pharmacokinetic disposition parameters (CL, V, ka) for maritime pine extract. |
| popPK | Verlaet_2019 | irrelevant | 0 | 0 | The study investigates the immunomodulatory activity and gastrointestinal metabolism of Pycnogenol in vitro, but does not report any pharmacokinetic parameters (clearance, volume, half-life, etc.). |
| popPK | Wei_1997 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of antioxidant effects in bovine pulmonary artery endothelial cells, not a pharmacokinetic study. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmaritime_pine_extract%5D&amp;body=Drug%3A%20maritime_pine_extract%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_maritime_pine_extract%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
