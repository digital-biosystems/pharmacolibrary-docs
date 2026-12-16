<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Efsubaglutide alfa&quot;}]"></div>

# Efsubaglutide alfa

- **generic name:** Efsubaglutide alfa
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB21757](https://go.drugbank.com/drugs/DB21757) · **PubChem:** none

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite (an abstract prints pa…</sub> | [Lou_2025_reference](drugs/drug_efsubaglutide_alfa/EfsubaglutideAlfa_Lou2025_reference.md) | — | 1-compartment (no model) | 4 | Lou YR et al., Population Pharmacokinetics of Efsubagl…, Clinical pharmacokinetics (2025) | [10.1007/s40262-025-01475-7](https://doi.org/10.1007/s40262-025-01475-7) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-12 19:04 | 1:37 | 1/0/0 | 0/0/0 | 0/0/0 | 24,111/5,128 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 7 matched, 7 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Lou_2025.pdf` | Lou YR et al., Population Pharmacokinetics of Efsubagl…, Clinical pharmacokinetics (2025) | popPK | 10 | [10.1007/s40262-025-01475-7](https://doi.org/10.1007/s40262-025-01475-7) | [39961992](https://pubmed.ncbi.nlm.nih.gov/39961992) | The paper is a population pharmacokinetic study of efsubaglutide alfa in humans, and the key quantitative parameters (Ka, V2/F, V3/F, CL/F, half-life) are explicitly listed in the provided abstract text. |
| `Wang_2025.pdf` | Wang Q et al., Exposure-Response Analysis of Efsubaglu…, Clinical pharmacokinetics (2025) | pd | 5 | [10.1007/s40262-025-01570-9](https://doi.org/10.1007/s40262-025-01570-9) | [41107649](https://www.ncbi.nlm.nih.gov/pubmed/41107649) | metadata signals extractable PD data (Exposure-Response) |

<sub>queue written 2026-12-12 19:03 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Wang_2025_2 | irrelevant | 2 | 0 | The paper is an exposure-response (efficacy/safety) analysis that does not report population pharmacokinetic parameter estimates (CL, V, ka, t1/2) or compartmental PK model values for efsubaglutide alfa. |
| popPK | Wang_2025_3 | irrelevant | 2 | 0 | The paper describes an exposure-response analysis and reports pharmacodynamic correlations rather than specific pharmacokinetic disposition parameters like clearance, volume, or half-life for efsubaglutide alfa. |
| popPK | Zheng_2026 | irrelevant | 1 | 1 | The paper is a narrative review that summarizes pharmacological and PK data but does not provide specific numeric values for clearance, volume, or compartmental parameters for efsubaglutide alfa in the evidence provided. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Befsubaglutide_alfa%5D&amp;body=Drug%3A%20efsubaglutide_alfa%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_efsubaglutide_alfa%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-12 19:03 UTC</sub>
