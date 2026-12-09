<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01M&quot;,&quot;href&quot;:&quot;atc/J01M.md&quot;},{&quot;label&quot;:&quot;prulifloxacin&quot;}]"></div>

# prulifloxacin

- **generic name:** prulifloxacin
- **ATC codes:** `J01MA17`
- **DrugBank:** [DB11892](https://go.drugbank.com/drugs/DB11892) · **PubChem:** [CID 65947](https://pubchem.ncbi.nlm.nih.gov/compound/65947)
- **molar mass:** 461.46 g/mol (C21H20FN3O6S) — DrugBank
- **groups:** investigational

## About

Prulifloxacin is a fluoroquinolone antibiotic used to treat urinary tract infections, respiratory infections, and gastroenteritis. It is administered orally in tablet form. It is approved in Italy and Japan but has not been approved in the United States.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q3924793](https://www.wikidata.org/wiki/Q3924793), [Wikipedia](https://en.wikipedia.org/wiki/Prulifloxacin?oldid=1335561946) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> | [Tellone_2018_plasma_and_urine_ulifloxacin_levels](drugs/drug_prulifloxacin/pd_Tellone_2018_plasma_and_urine_ulifloxacin_levels.md) | plasma and urine ulifloxacin levels ← ulifloxacin · model not identified | — | Tellone V et al., New Insights on the Pharmacokinetics of…, Drugs in R&D (2018) | [10.1007/s40268-018-0245-9](https://doi.org/10.1007/s40268-018-0245-9) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=prulifloxacin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | `CYP1A2` inhibitor | DrugBank actor |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 22:41 | 0:00 | 0/0/0 | 0/1/0 | 0/0/0 | 1,168/86 | einfracz / qwen3.8-27b | 2 | 0/0 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 5 matched, 5 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Coppola_2014_PAGE.pdf` | Coppola et al., Pharmacokinetic assessment of pruliflox…, PAGE (2014) | popPK | 9 |  |  | The paper reports a population PK model for prulifloxacin (via its metabolite ulifloxacin) in humans, but the specific numeric parameter values are not present in the provided abstract, likely residing in the full text or supplementary materials not included here. |

<sub>queue written 2026-12-07 22:41 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Coppola_2014_PAGE | relevant | 9 | 2 | The paper reports a population PK model for prulifloxacin (via its metabolite ulifloxacin) in humans, but the specific numeric parameter values are not present in the provided abstract, likely residing in the full text or supplementary materials not included here. |
| popPK | Liu_2005 | irrelevant | 2 | 0 | The study focuses on brain-to-plasma ratios and in vitro uptake correlations for 11 quinolones rather than reporting quantitative population PK disposition parameters (CL, V, etc.) for prulifloxacin, and no numeric values for prulifloxacin are provided in the evidence. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bprulifloxacin%5D&amp;body=Drug%3A%20prulifloxacin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_prulifloxacin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
