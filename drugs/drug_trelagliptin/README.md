<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Trelagliptin&quot;}]"></div>

# Trelagliptin

- **generic name:** Trelagliptin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15323](https://go.drugbank.com/drugs/DB15323) · **PubChem:** none
- **molar mass:** 357.389 g/mol (C18H20FN5O2) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Trelagliptin">Wikipedia</a></small></p>

## popPK records

_not available_

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=trelagliptin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: DPP4 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 13:18 | 0:44 | 0/0/0 | 0/0/0 | 0/0/0 | 42,212/309 | einfracz / qwen4.0-35b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 14 matched, 14 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_3 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Han_2019.pdf` | Han Y et al., An HPLC-MS/MS method for quantitation o…, Bioanalysis (2019) | popPK | 8 | [10.4155/bio-2018-0238](https://doi.org/10.4155/bio-2018-0238) | [31648536](https://pubmed.ncbi.nlm.nih.gov/31648536) | Rat pharmacokinetic study of trelagliptin reporting T1/2, Vd, AUC, bioavailability and clearance changes, but no actual numeric parameter values are provided in the evidence. |
| `Huan_2025.pdf` | Huan Z et al., Pharmacokinetics of Trelagliptin in Rat…, Current drug metabolism (2025) | popPK | 8 | [10.2174/0113892002408318251002114813](https://doi.org/10.2174/0113892002408318251002114813) | [41116279](https://pubmed.ncbi.nlm.nih.gov/41116279) | Rat pharmacokinetic study of trelagliptin reporting directional changes in AUC, MRT, t1/2, Vd, CL and Ke, but no numeric parameter values are provided in the evidence. |
| `Hu_2016.pdf` | Hu XX et al., A rapid and sensitive UHPLC-MS/MS assay…, Journal of chromatography.… (2016) | popPK | 6 | [10.1016/j.jchromb.2016.08.024](https://doi.org/10.1016/j.jchromb.2016.08.024) | [27561183](https://pubmed.ncbi.nlm.nih.gov/27561183) | Rat pharmacokinetic study of trelagliptin is described, but no numeric disposition parameters (CL, V, ka, half-life) are provided in the evidence. |

<sub>queue written 2026-12-16 13:18 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Benedetto_2026 | irrelevant | 0 | 0 | This is a review of CDSCO-approved small molecules and synthetic approaches; trelagliptin is only listed as an approved drug with no original PK parameters. |
| popPK | Han_2019 | relevant | 8 | 2 | Rat pharmacokinetic study of trelagliptin reporting T1/2, Vd, AUC, bioavailability and clearance changes, but no actual numeric parameter values are provided in the evidence. |
| popPK | Hu_2016 | relevant | 6 | 0 | Rat pharmacokinetic study of trelagliptin is described, but no numeric disposition parameters (CL, V, ka, half-life) are provided in the evidence. |
| popPK | Huan_2025 | relevant | 8 | 1 | Rat pharmacokinetic study of trelagliptin reporting directional changes in AUC, MRT, t1/2, Vd, CL and Ke, but no numeric parameter values are provided in the evidence. |
| popPK | Inoue_2019 | irrelevant | 0 | 0 | Model-based meta-analysis of glucose-lowering efficacy, not trelagliptin pharmacokinetics, with no PK parameter values. |
| popPK | Isoherranen_2025 | irrelevant | 0 | 0 | This is a minireview of PBPK modeling with no original trelagliptin-specific quantitative pharmacokinetic parameters. |
| popPK | Jain_2019 | irrelevant | 0 | 0 | The study models omarigliptin, a different drug, and provides no trelagliptin pharmacokinetic parameter values. |
| popPK | Kaku_2020 | irrelevant | 0 | 0 | This is an efficacy and safety phase 3 trial reporting HbA1c and adverse events, with no pharmacokinetic disposition parameters for trelagliptin. |
| popPK | Li_2019 | irrelevant | 1 | 0 | Trelagliptin is only a comparator for a new DPP-4 inhibitor, and no quantitative trelagliptin PK parameters are provided. |
| popPK | Shen_2020 | irrelevant | 0 | 0 | Medicinal-chemistry study of novel pyrazolopyrimidine DPP-4 inhibitors; trelagliptin is only a binding-mode comparator and no trelagliptin PK parameters are reported. |
| popPK | Wu_2022 | irrelevant | 4 | 1 | Human PBPK-DO modeling study of trelagliptin, but the evidence contains no numeric disposition parameter values (only AAFE &lt; 2 and dose-reduction statements), with model parameters presumably in tables/supplement not provided. |
| popPK | Xie_2017 | irrelevant | 1 | 0 | Trelagliptin is only a comparator in a SAR/PK-PD study of novel compounds 4a and 12a, with no trelagliptin disposition parameters reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btrelagliptin%5D&amp;body=Drug%3A%20trelagliptin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_trelagliptin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
