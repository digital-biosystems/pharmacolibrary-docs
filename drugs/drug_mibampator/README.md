<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Mibampator&quot;}]"></div>

# Mibampator

- **generic name:** Mibampator
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12717](https://go.drugbank.com/drugs/DB12717) · **PubChem:** [CID 9889366](https://pubchem.ncbi.nlm.nih.gov/compound/9889366)
- **molar mass:** 438.6 g/mol (C21H30N2O4S2) — DrugBank

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Mibampator">Wikipedia</a></small></p>

## popPK records

_not available_

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=mibampator).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: GRIA1 (modulator), GRIA2 (modulator), GRIA3 (modulator), GRIA4 (modulator).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-16 12:51 | 0:43 | 0/0/0 | 0/0/0 | 0/0/0 | 5,546/335 | einfracz / qwen4.0-35b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 2 matched, 4 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Jhee_2006.pdf` | Jhee SS et al., Multiple-dose plasma pharmacokinetic an…, Journal of clinical pharmac… (2006) | popPK | 8 | [10.1177/0091270006286899](https://doi.org/10.1177/0091270006286899) | [16554450](https://pubmed.ncbi.nlm.nih.gov/16554450) | Human multiple-dose PK study of LY451395 (mibampator) and LY450108, but only plasma:CSF ratios are given with no numeric CL/V/ka or compartmental parameter values in the evidence. |

<sub>queue written 2026-12-16 12:51 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Bourasset_2005 | irrelevant | 1 | 0 | The drug studied is S18986, not mibampator; mibampator is not mentioned in this paper. |
| popPK | Jhee_2006 | relevant | 8 | 2 | Human multiple-dose PK study of LY451395 (mibampator) and LY450108, but only plasma:CSF ratios are given with no numeric CL/V/ka or compartmental parameter values in the evidence. |
| popPK | Trzepacz_2013 | irrelevant | 0 | 0 | This is a clinical efficacy/safety trial of mibampator in Alzheimer's disease with no pharmacokinetic parameters or quantitative disposition values reported. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmibampator%5D&amp;body=Drug%3A%20mibampator%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_mibampator%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
