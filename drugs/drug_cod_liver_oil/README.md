<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Cod liver oil&quot;}]"></div>

# Cod liver oil

- **generic name:** Cod liver oil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11321](https://go.drugbank.com/drugs/DB11321) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Cod_liver_oil">Wikipedia</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="In-vitro data (cells, tissue or microsomes), not measured in people (from the LLM popPK screen).">in vitro</span> | [He_2024_Total_score](drugs/drug_cod_liver_oil/pd_He_2024_Total_score.md) | Total score ← cod_liver_oil · model not identified | — | He Y et al., Optimization and preparation of a compo…, Frontiers in pharmacology (2024) | [10.3389/fphar.2024.1296448](https://doi.org/10.3389/fphar.2024.1296448) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 01:27 | 2:47 | 0/0/0 | 0/1/0 | 0/0/0 | 115,866/4,249 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 27 matched, 25 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Conus_2019.pdf` | Conus N et al., A randomized trial comparing omega-3 fa…, Current medical research an… (2019) | popPK | 6 | [10.1080/03007995.2018.1512479](https://doi.org/10.1080/03007995.2018.1512479) | [30106311](https://pubmed.ncbi.nlm.nih.gov/30106311) | The study reports comparative PK metrics (iAUC ratios and relative Cmax) for cod liver oil components in humans, but lacks absolute parameter values (CL, V, t1/2). |

<sub>queue written 2026-12-12 01:27 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Adam_1998 | irrelevant | 0 | 0 | The study focuses on the physiological effects of omega-3 fatty acids on renal function (creatinine, electrolytes) rather than the pharmacokinetic disposition parameters of cod liver oil. |
| popPK | Conus_2019 | relevant | 6 | 4 | The study reports comparative PK metrics (iAUC ratios and relative Cmax) for cod liver oil components in humans, but lacks absolute parameter values (CL, V, t1/2). |
| popPK | Cortese_2015 | irrelevant | 0 | 0 | The paper is an epidemiological case-control study investigating the association between cod liver oil use and multiple sclerosis risk, reporting no pharmacokinetic parameters. |
| popPK | Crosby_2017 | irrelevant | 0 | 0 | The study focuses on the physical stability of a trilostane suspension in cod liver oil, not the pharmacokinetics of cod liver oil itself. |
| popPK | DeCampli_1988 | irrelevant | 0 | 0 | The study is a histological and patency analysis in a canine vascular graft model, reporting no pharmacokinetic parameters (CL, V, ka, etc.) for cod liver oil. |
| popPK | EFSA_2021 | irrelevant | 0 | 0 | The paper is a toxicological risk assessment for hexabromocyclododecanes (HBCDDs) and does not contain pharmacokinetic data for cod liver oil. |
| popPK | EFSA_2024 | irrelevant | 0 | 0 | The paper is a toxicological risk assessment of tetrabromobisphenol A (TBBPA) in food and does not contain pharmacokinetic data for cod liver oil. |
| popPK | EFSA_2024_2 | irrelevant | 0 | 0 | The paper is a risk assessment for polybrominated diphenyl ethers (PBDEs) in food, not a pharmacokinetic study of cod liver oil. |
| popPK | Forsmo_2008 | irrelevant | 0 | 0 | The study is an epidemiological cohort study examining bone mineral density and does not report any pharmacokinetic parameters for cod liver oil. |
| popPK | Harris_2008 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of the drug fluoranthene, using cod liver oil only as a formulation vehicle rather than as the subject drug itself. |
| popPK | He_2024 | irrelevant | 0 | 0 | The paper describes the formulation optimization and preparation of a cod liver oil film, containing no pharmacokinetic studies or disposition parameters. |
| popPK | Kamiyama_2012 | irrelevant | 0 | 0 | The study is an in-vitro antioxidant assay where cod liver oil is used as a substrate for lipid oxidation, not as a subject drug for pharmacokinetic analysis. |
| popPK | Koller_1989 | irrelevant | 0 | 0 | The paper analyzes contaminant levels (cholesterol, heavy metals, vitamin A) in commercial products, not pharmacokinetic parameters. |
| popPK | Lee_2026 | irrelevant | 0 | 0 | The study is a pharmacovigilance and coding feasibility analysis of NHP use, not a pharmacokinetic study, and contains no PK parameters for cod liver oil. |
| popPK | Montfoort_1986 | irrelevant | 0 | 0 | The study analyzes the fatty acid composition and distribution in rat heart phospholipids (biochemical analysis) rather than measuring pharmacokinetic parameters like clearance or volume of distribution for cod liver oil. |
| popPK | Paltsev_2013 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of 3,3'-diindolylmethane (DIM), using cod liver oil only as a solvent/formulation vehicle, not as the subject drug. |
| popPK | Papadopoulou_2025 | irrelevant | 0 | 0 | The paper is a review of bioactive compounds from marine by-products for cosmetic applications and contains no pharmacokinetic data for cod liver oil. |
| popPK | Pereira_2021 | irrelevant | 0 | 0 | The paper is a review on marine algae for neurodegenerative diseases and does not contain any pharmacokinetic data or mention of cod liver oil. |
| popPK | Taneja_1992 | irrelevant | 0 | 0 | The study is a nutritional/toxicology experiment in mice using cod-liver oil only as a dietary component, not as a subject drug for pharmacokinetic modeling. |
| popPK | Thaiss_1990 | irrelevant | 0 | 0 | The study measures renal hemodynamic parameters (inulin clearance, PAH clearance) and prostanoid formation in response to dietary cod liver oil, not the pharmacokinetic disposition (CL, V, half-life) of the cod liver oil compounds themselves. |
| popPK | Whiting_2005 | irrelevant | 0 | 0 | The paper discusses vitamin D dietary requirements and uses cod liver oil only as a historical reference for vitamin D activity, not as a subject drug for pharmacokinetic modeling. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcod_liver_oil%5D&amp;body=Drug%3A%20cod_liver_oil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cod_liver_oil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
