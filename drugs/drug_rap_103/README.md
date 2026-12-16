<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;RAP-103&quot;}]"></div>

# RAP-103

- **generic name:** RAP-103
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB28444](https://go.drugbank.com/drugs/DB28444) · **PubChem:** none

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
| 2026-12-13 17:34 | 4:56 | 0/0/0 | 0/0/0 | 0/0/0 | 96,057/2,019 | einfracz / qwen3.8-27b | 3 | 2/1 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 55 matched, 10 returned
- **screened:** 3  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Noda_2018.pdf` | Noda M et al., Neuropathic pain inhibitor, RAP-103, is…, Neurochemistry international (2018) | pd | 4 | [10.1016/j.neuint.2017.12.005](https://doi.org/10.1016/j.neuint.2017.12.005) | [29248693](https://www.ncbi.nlm.nih.gov/pubmed/29248693) | metadata signals extractable PD data (IC50) |
| `Padi_2012.pdf` | Padi SSV et al., Attenuation of rodent neuropathic pain…, Pain (2012) | pd | 4 | [10.1016/j.pain.2011.09.022](https://doi.org/10.1016/j.pain.2011.09.022) | [22033364](https://www.ncbi.nlm.nih.gov/pubmed/22033364) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-13 17:34 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Abiru_2026 | irrelevant | 0 | 0 | The study is a behavioral pharmacology experiment in planarians (in vivo/in vitro behavioral assays) and does not report any pharmacokinetic parameters (CL, V, ka, etc.) for RAP-103. |
| popPK | Jefferson_2014 | irrelevant | 0 | 0 | The paper is a systematic review of neuraminidase inhibitors (oseltamivir and zanamivir) for influenza and does not contain pharmacokinetic data for rap_103. |
| popPK | Kuhn_2024 | irrelevant | 0 | 0 | The paper is an in-vitro mechanistic study on cofilin-actin rod pathology in neurons, not a pharmacokinetic study, and contains no disposition parameters for rap_103. |
| popPK | Loganathan_2023 | irrelevant | 0 | 0 | The paper is a review of non-coding RNAs and contains no pharmacokinetic data for rap_103. |
| popPK | Noda_2018 | irrelevant | 0 | 0 | The paper reports in vitro mechanistic data (IC50 values for receptor binding) and behavioral outcomes, but contains no pharmacokinetic parameters (CL, V, ka, etc.) for RAP-103. |
| popPK | Padi_2012 | irrelevant | 0 | 0 | The paper reports pharmacodynamic efficacy (pain attenuation) and in vitro IC50 values, but contains no quantitative pharmacokinetic parameters (CL, V, ka, etc.) for RAP-103. |
| popPK | unknown_2020 | irrelevant | 0 | 0 | The paper is a systematic review of factors associated with high-dose opioid prescribing in primary care and does not report pharmacokinetic parameters for rap_103. |
| popPK | unknown_2023 | irrelevant | 0 | 0 | no_text gate: only 16 chars of text extracted (&lt; 400) |
| popPK | unknown_2024 | irrelevant | 0 | 0 | no_text gate: only 52 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brap_103%5D&amp;body=Drug%3A%20rap_103%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_rap_103%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
