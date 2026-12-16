<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;ALT-P7&quot;}]"></div>

# ALT-P7

- **generic name:** ALT-P7
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB17220](https://go.drugbank.com/drugs/DB17220) · **PubChem:** none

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
| 2026-12-13 11:39 | 3:08 | 0/0/0 | 0/0/0 | 0/0/0 | 109,657/1,463 | einfracz / qwen3.8-27b | 2 | 0/2 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 3 matched, 10 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Jung_2026.pdf` | Jung W et al., Effect of berahyaluronidase alfa on sub…, Journal of controlled relea… (2026) | popPK | 10 | [10.1016/j.jconrel.2026.115308](https://doi.org/10.1016/j.jconrel.2026.115308) | [42641930](https://pubmed.ncbi.nlm.nih.gov/42641930) | The study reports population pharmacokinetic modeling and quantitative disposition parameters for ALT-P7, but the specific numeric values are not present in the provided abstract text. |

<sub>queue written 2026-12-13 11:39 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Cao_2026 | irrelevant | 0 | 0 | The paper focuses on HPV integration and transcriptional regulation, containing no pharmacokinetic data for alt_p7. |
| popPK | De_2022 | irrelevant | 0 | 0 | The paper is a narrative review of marine-derived compounds in breast cancer and mentions ALT-P7 only in the context of clinical efficacy (ORR/DCR), providing no pharmacokinetic parameters. |
| popPK | EFSA_2020 | irrelevant | 0 | 0 | The paper is a risk assessment of aflatoxins in food and does not contain pharmacokinetic data for the drug alt_p7. |
| popPK | Jung_2026 | relevant | 10 | 0 | The study reports population pharmacokinetic modeling and quantitative disposition parameters for ALT-P7, but the specific numeric values are not present in the provided abstract text. |
| popPK | Merelli_2026 | irrelevant | 0 | 0 | The paper describes an agent-based computational model for renal cell carcinoma treatment response and does not report pharmacokinetic parameters for alt_p7. |
| popPK | Novotná_2023 | irrelevant | 0 | 0 | The paper reports pharmacokinetic data for DON prodrugs (e.g., P11, DRP-104), not for the drug alt_p7. |
| popPK | Pressiat_2022 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of caspofungin, not alt_p7. |
| popPK | Tran_2026 | irrelevant | 0 | 0 | The paper is a genomic resource study (VN1K) and does not report pharmacokinetic parameters for alt_p7. |
| popPK | unknown_2017 | irrelevant | 0 | 0 | no_text gate: only 20 chars of text extracted (&lt; 400) |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Balt_p7%5D&amp;body=Drug%3A%20alt_p7%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_alt_p7%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
