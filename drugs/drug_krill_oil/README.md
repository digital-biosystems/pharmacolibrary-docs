<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Krill oil&quot;}]"></div>

# Krill oil

- **generic name:** Krill oil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16615](https://go.drugbank.com/drugs/DB16615) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Krill_oil">Wikipedia</a></small></p>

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
| 2026-12-14 16:16 | 5:09 | 0/0/0 | 0/0/0 | 0/0/0 | 184,700/2,833 | einfracz / qwen3.8-27b | 7 | 6/1 | 7/0 | 0 |

## Coverage

- **PubMed hits:** 14 matched, 14 returned
- **screened:** 6  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Lang_2021.pdf` | Lang M et al., Purification, identification, and molec…, Journal of food biochemistry (2021) | pd | 4 | [10.1111/jfbc.13872](https://doi.org/10.1111/jfbc.13872) | [34296449](https://www.ncbi.nlm.nih.gov/pubmed/34296449) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-14 16:16 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Burri_2015 | irrelevant | 0 | 0 | The paper is a review of animal studies on the health benefits and mechanisms of krill oil, not a pharmacokinetic study reporting quantitative disposition parameters like clearance or volume. |
| popPK | Ho_2026 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of sesamin (SES) using krill oil as a formulation excipient, not the pharmacokinetics of krill oil itself. |
| popPK | Kim_2020 | irrelevant | 0 | 0 | The paper is a network meta-analysis of lipid-modifying effects (clinical outcomes) and does not report pharmacokinetic parameters (CL, V, ka, etc.) for krill oil. |
| popPK | Kumar_2019 | irrelevant | 0 | 0 | The paper is a review of the immunological effects of fatty acids and does not report pharmacokinetic parameters for krill oil. |
| popPK | Lang_2021 | irrelevant | 0 | 0 | no_text gate: only 120 chars of text extracted (&lt; 400) |
| popPK | Lapointe_2019 | irrelevant | 2 | 0 | The study describes a krill oil formulation (OM3-PL/FFA) but the provided evidence contains only qualitative descriptions of PK properties (e.g., "approximately proportional", "comparable") without any specific numeric parameter values (CL, V, ka, etc.). |
| popPK | Mödinger_2019 | irrelevant | 2 | 2 | The study reports PK parameters (AUC, Cmax, Tmax) for choline and its metabolites (betaine, DMG, TMAO) derived from krill oil, but does not report disposition parameters (CL, V, ka) for krill oil itself or its specific lipid components. |
| popPK | Papadopoulou_2025 | irrelevant | 0 | 0 | The paper is a review of marine by-products for cosmetic applications and does not contain pharmacokinetic data for krill oil. |
| popPK | Phongpradist_2023 | irrelevant | 0 | 0 | The paper is a cosmetic chemistry study characterizing black soldier fly oil, with krill oil used only as a comparator for antioxidant and enzyme inhibition assays, containing no pharmacokinetic data. |
| popPK | Poli_2024 | irrelevant | 0 | 0 | The paper is a review on the impact of food processing on drug pharmacokinetics and does not report any quantitative PK parameters for krill oil. |
| popPK | Poulsen_2012 | irrelevant | 0 | 0 | The study investigates the toxicokinetics of the pollutant p,p'-DDE in Antarctic krill, not the pharmacokinetics of the drug krill oil. |
| popPK | Zheng_2017 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of cancer cell growth inhibition and chemical structure, containing no pharmacokinetic parameters. |
| popPK | Zhou_2021 | irrelevant | 0 | 0 | The paper is a lipidomic characterization and in vitro/in vivo anti-inflammatory study of krill oil phospholipids, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bkrill_oil%5D&amp;body=Drug%3A%20krill_oil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_krill_oil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
