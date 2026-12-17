<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Argan oil&quot;}]"></div>

# Argan oil

- **generic name:** Argan oil
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14310](https://go.drugbank.com/drugs/DB14310) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Argan_oil">Wikipedia</a></small></p>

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
| 2026-12-14 11:54 | 5:03 | 0/0/0 | 0/0/0 | 0/0/0 | 106,921/2,729 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 15 matched, 15 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Sharifi_2022.pdf` | Sharifi N et al., Argan oil as a pretreatment of human ha…, Journal of cosmetic dermato… (2022) | pd | 5 | [10.1111/jocd.14885](https://doi.org/10.1111/jocd.14885) | [35226791](https://www.ncbi.nlm.nih.gov/pubmed/35226791) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-14 11:54 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Almuhayawi_2024 | irrelevant | 0 | 0 | The study focuses on in vitro antimicrobial activity and in silico molecular docking, not on quantitative pharmacokinetic disposition parameters (CL, V, etc.) for argan oil. |
| popPK | Azizi_2026 | irrelevant | 0 | 0 | The paper reports in-vitro antioxidant/antidiabetic activities and in-silico molecular docking, not pharmacokinetic parameters. |
| popPK | Bennani_2007 | irrelevant | 0 | 0 | The study is an in-vitro cytotoxicity/antiproliferative assay and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for argan oil. |
| popPK | Drissi_2006 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of antiproliferative effects on cancer cell lines, not a pharmacokinetic study. |
| popPK | El_2024 | irrelevant | 0 | 0 | The study focuses on ethnopharmacology and in vitro antioxidant assays, containing no pharmacokinetic data or disposition parameters. |
| popPK | Hebi_2018 | irrelevant | 0 | 0 | The study investigates the antihyperglycemic and antioxidant effects of an aqueous extract of Argania spinosa fruit in rats, but does not report any pharmacokinetic parameters (CL, V, ka, etc.) for argan oil. |
| popPK | Jordan_2012 | irrelevant | 0 | 0 | The study focuses on the formulation and in-vitro anticancer activity of argan oil nanoemulsions, reporting no pharmacokinetic parameters. |
| PGx | Kassem_2026 | not_relevant | 0 | 0 | The paper describes a genome assembly of the Argania spinosa tree and identifies lipid metabolism genes, but it does not report pharmacogenomic effects on the pharmacokinetics or pharmacodynamics of argan oil in humans or animals. |
| popPK | Lee_2021 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on resorcinol (a component of argan oil) in cell lines, reporting no pharmacokinetic parameters for argan oil. |
| popPK | Makbal_2021 | irrelevant | 0 | 0 | The study focuses on the toxicity, antioxidant, and anti-inflammatory properties of argan fruit shell extract, not the pharmacokinetics of argan oil. |
| popPK | Mechqoq_2021 | irrelevant | 0 | 0 | The paper is a review of ethnobotany, phytochemistry, and biological properties of the Argan tree, containing no pharmacokinetic studies or quantitative disposition parameters. |
| popPK | Msanda_2021 | irrelevant | 0 | 0 | The paper is a floristic and biogeographical study of the Argan tree ecosystem, containing no pharmacokinetic data or parameters for argan oil. |
| popPK | Sharifi_2022 | irrelevant | 0 | 0 | The study investigates the cosmetic and antioxidant properties of argan oil on hair, not its pharmacokinetics. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bargan_oil%5D&amp;body=Drug%3A%20argan_oil%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_argan_oil%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
