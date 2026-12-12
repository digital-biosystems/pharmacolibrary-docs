<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Benactyzine&quot;}]"></div>

# Benactyzine

- **generic name:** Benactyzine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB09023](https://go.drugbank.com/drugs/DB09023) · **PubChem:** [CID 9330](https://pubchem.ncbi.nlm.nih.gov/compound/9330)
- **molar mass:** 327.4174 g/mol (C20H25NO3) — DrugBank
- **groups:** approved, withdrawn

## About

**Description.** Benactyzine is an anticholinergic drug used as an antidepressant in the treatment of depression and associated anxiety.

Benactyzine is no longer widely used in medicine, although it is still a useful drug for scientific research. It does not possess any antihistamine properties.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB09023">DrugBank DB09023</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=benactyzine).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: CHRM5 (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-11 20:17 | 1:01 | 0/0/0 | 0/0/0 | 0/0/0 | 28,588/1,313 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 14 matched, 14 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Beach_1988.pdf` | Beach JE et al., Reversal of inhibition of prolactin sec…, The Journal of pharmacology… (1988) | pd | 4 |  | [3404446](https://www.ncbi.nlm.nih.gov/pubmed/3404446) | metadata signals extractable PD data (IC50) |

<sub>queue written 2026-12-11 20:16 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Beach_1988 | irrelevant | 0 | 0 | The study measures the apparent affinity (Ki) of benactyzine in cultured pituitary cells, which is a pharmacodynamic/mechanistic assay, not a pharmacokinetic study reporting disposition parameters like clearance or volume. |
| popPK | FOURNIER_1962 | irrelevant | 0 | 0 | no_text gate: only 126 chars of text extracted (&lt; 400) |
| popPK | Flavin_1987 | irrelevant | 0 | 0 | The paper is a medicinal chemistry study investigating the conformational binding of benactyzine analogues to muscarinic receptors, not a pharmacokinetic study. |
| popPK | Hrvat_2020 | irrelevant | 0 | 0 | The paper is a review of treatments for nerve agent poisoning (atropine, oximes, bioscavengers) and does not discuss benactyzine or its pharmacokinetics. |
| popPK | Mukai_1981 | irrelevant | 0 | 0 | The study is an in vitro pharmacological mechanism investigation (smooth muscle relaxation in guinea pig ileum) and does not report any pharmacokinetic disposition parameters. |
| popPK | Newman_1995 | irrelevant | 0 | 0 | The study is a behavioral pharmacology study in squirrel monkeys measuring dose-response relationships for anxiety, and it does not report any quantitative pharmacokinetic parameters (e.g., clearance, volume of distribution) for benactyzine. |
| popPK | Overton_1977 | irrelevant | 0 | 0 | The paper reports behavioral dose-response and substitution data, not pharmacokinetic parameters. |
| popPK | Sipos_1999 | irrelevant | 0 | 0 | The study is a behavioral pharmacology experiment measuring locomotor activity, not a pharmacokinetic study reporting quantitative disposition parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbenactyzine%5D&amp;body=Drug%3A%20benactyzine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_benactyzine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
