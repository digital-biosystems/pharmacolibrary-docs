<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01X&quot;,&quot;href&quot;:&quot;atc/J01X.md&quot;},{&quot;label&quot;:&quot;teicoplanin&quot;}]"></div>

# teicoplanin

- **generic name:** teicoplanin
- **ATC codes:** `J01XA02`
- **DrugBank:** [DB06149](https://go.drugbank.com/drugs/DB06149) · **PubChem:** none
- **molar mass:** 1879.67 g/mol (C88H97Cl2N9O33) — DrugBank
- **groups:** approved, investigational, withdrawn

## About

Teicoplanin is a glycopeptide antibiotic used to prevent and treat serious infections caused by Gram-positive bacteria. It is usually given by injection, although it is available in oral form; because it is poorly absorbed by mouth, the oral route is not effective for systemic treatment. Routine blood level monitoring is performed to guide dose selection. The drug is widely used in Europe and parts of Asia and South America, but it is not approved in the United States.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q2731762](https://www.wikidata.org/wiki/Q2731762), [Wikipedia](https://en.wikipedia.org/wiki/Teicoplanin?oldid=1369644635) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the Pharmacolibrary list of drugs whose blood levels are measured; not checked by a person.</small>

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
| 2026-12-07 03:23 | 0:00 | 0/0/0 | 0/0/0 | 0/0/0 | 2,045/96 | einfracz / qwen3.8-27b | 5 | 0/0 | 5/0 | 0 |

## Coverage

- **PubMed hits:** 97 matched, 20 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `GarcíaOrueta_2025_PAGE.pdf` | Gastón García-Orueta et al., Optimal study design for pharmacokineti…, PAGE (2025) | popPK | 5 |  |  | The paper reports optimal study design and simulation results for teicoplanin PK, but specific quantitative parameter values (CL, V, etc.) are referenced as coming from a separate prospective cohort study (Butragueño-Laiseca et al., 2025) and are not provided in the evidence. |

<sub>queue written 2026-12-07 03:23 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | GarcíaOrueta_2025_PAGE | relevant | 5 | 0 | The paper reports optimal study design and simulation results for teicoplanin PK, but specific quantitative parameter values (CL, V, etc.) are referenced as coming from a separate prospective cohort study (Butragueño-Laiseca et al., 2025) and are not provided in the evidence. |
| popPK | Ratcliffe_2026_PAGE | irrelevant | 2 | 0 | This is a methodological study evaluating scaling decision tables using data from other studies; it does not report original PK parameters or a model for teicoplanin, and no specific numeric CL/V values for teicoplanin are present in the text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bteicoplanin%5D&amp;body=Drug%3A%20teicoplanin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_teicoplanin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
