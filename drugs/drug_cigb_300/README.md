<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;CIGB 300&quot;}]"></div>

# CIGB 300

- **generic name:** CIGB 300
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16464](https://go.drugbank.com/drugs/DB16464) · **PubChem:** none

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Yi_2024_AB](drugs/drug_cigb_300/pd_Yi_2024_AB.md) | viability ← CIGB-300 · direct sigmoid Emax (Hill) effect | — | Yi Y et al., CIGB-300 internalizes and impairs viabi…, Scientific reports (2024) | [10.1038/s41598-024-75990-1](https://doi.org/10.1038/s41598-024-75990-1) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span> | [Yi_2024_CV](drugs/drug_cigb_300/pd_Yi_2024_CV.md) | proliferation ← CIGB-300 · direct sigmoid Emax (Hill) effect | — | Yi Y et al., CIGB-300 internalizes and impairs viabi…, Scientific reports (2024) | [10.1038/s41598-024-75990-1](https://doi.org/10.1038/s41598-024-75990-1) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-14 14:02 | 3:19 | 0/0/0 | 2/0/0 | 0/0/0 | 74,647/2,581 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 7 matched, 7 returned
- **screened:** 2  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Al-Zoubi_2026 | irrelevant | 0 | 0 | The paper is a review of CK2 inhibitors and does not report original quantitative pharmacokinetic parameters for CIGB-300. |
| popPK | García-Hernández_2025 | irrelevant | 0 | 0 | The study is an in-vitro proteomics analysis of CIGB-300's mechanism of action and does not report any pharmacokinetic parameters. |
| popPK | Sarduy_2015 | irrelevant | 4 | 2 | The study reports tumour uptake and biological half-life in the tumour compartment, but the systemic plasma pharmacokinetic parameters (CL, V, etc.) are explicitly stated to be in Supplementary Table 2, which is not provided. |
| popPK | Yi_2024 | irrelevant | 0 | 0 | The study focuses on in vitro cellular mechanisms and in vivo tumor growth inhibition, reporting no quantitative pharmacokinetic parameters (CL, V, ka) for cigb_300. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcigb_300%5D&amp;body=Drug%3A%20cigb_300%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cigb_300%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
