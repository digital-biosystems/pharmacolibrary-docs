<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Taraxacum officinale leaf&quot;}]"></div>

# Taraxacum officinale leaf

- **generic name:** Taraxacum officinale leaf
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB14342](https://go.drugbank.com/drugs/DB14342) · **PubChem:** none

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
| 2026-12-14 18:04 | 2:53 | 0/0/0 | 0/0/0 | 0/0/0 | 71,903/1,863 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 9 matched, 9 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Zhang_2015.pdf` | Zhang N et al., Quantification of taraxasterol in rat p…, Biomedical chromatography :… (2015) | popPK | 10 | [10.1002/bmc.3473](https://doi.org/10.1002/bmc.3473) | [25873241](https://pubmed.ncbi.nlm.nih.gov/25873241) | The paper describes a pharmacokinetic study of taraxasterol (a constituent of Taraxacum officinale) in rats, but the specific quantitative PK parameters (CL, V, etc.) are not present in the provided evidence text. |

<sub>queue written 2026-12-14 18:04 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Erdem_2025 | irrelevant | 0 | 0 | The study is a mechanistic/toxicology investigation of neuroprotective effects in mice, not a pharmacokinetic study reporting quantitative disposition parameters (CL, V, etc.) for the extract. |
| popPK | Gautam_2022 | irrelevant | 0 | 0 | The paper is a review of Ayush Kwath (Tulsi, Cinnamon, Ginger, Black Pepper) for COVID-19 immunity and does not mention taraxacum_officinale_leaf or report any pharmacokinetic parameters. |
| popPK | Joseph_2023 | irrelevant | 0 | 0 | The paper discusses microplastic intake from paper cups and is unrelated to the pharmacokinetics of taraxacum_officinale_leaf. |
| popPK | Oh_2015 | irrelevant | 0 | 0 | The paper studies tea extracts (Camellia sinensis) for anti-diabetic effects, not the pharmacokinetics of taraxacum_officinale_leaf. |
| popPK | Pan_2025 | irrelevant | 0 | 0 | The paper describes an immunoassay for detecting fenfluramine in food products and does not involve taraxacum_officinale_leaf or pharmacokinetic modeling. |
| popPK | Quazi_2022 | irrelevant | 0 | 0 | The paper is an in-vitro enzyme inhibition study of a polyherbal extract (Ichnocarpus, Ficus, Crateva, Alpinia, Swertia) and does not involve taraxacum_officinale_leaf or pharmacokinetic parameters. |
| PGx | Wójciak_2024 | not_relevant | 0 | 0 | The paper studies the food science effects of dandelion extract on pork sausage quality, not pharmacogenomics or human PK/PD parameters. |
| popPK | Zhang_2015 | relevant | 10 | 0 | The paper describes a pharmacokinetic study of taraxasterol (a constituent of Taraxacum officinale) in rats, but the specific quantitative PK parameters (CL, V, etc.) are not present in the provided evidence text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btaraxacum_officinale_leaf%5D&amp;body=Drug%3A%20taraxacum_officinale_leaf%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_taraxacum_officinale_leaf%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
