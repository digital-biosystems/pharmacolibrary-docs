<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;V04C&quot;,&quot;href&quot;:&quot;atc/V04C.md&quot;},{&quot;label&quot;:&quot;relmapirazin&quot;}]"></div>

# relmapirazin

- **generic name:** relmapirazin
- **ATC codes:** `V04CH05`
- **DrugBank:** [DB19130](https://go.drugbank.com/drugs/DB19130) · **PubChem:** none
- **molar mass:** 372.294 g/mol (C12H16N6O8) — DrugBank
- **groups:** investigational

## About

Relmapirazin is a diagnostic agent used to measure kidney function, specifically glomerular filtration rate. It is given intravenously and can be detected using transdermal optical methods. Although the drug is described as FDA approved in some texts, it is currently classified as investigational.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q123914020](https://www.wikidata.org/wiki/Q123914020), [Wikipedia](https://en.wikipedia.org/wiki/Relmapirazin?oldid=1382310604) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=relmapirazin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: IL3RA (car t-cell therapy).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-24 03:22 | 0:03 | 0/0/0 | 0/0/0 | 0/0/0 | 3,872/173 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 2 matched, 2 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Dorshow_2024.pdf` | Dorshow RB et al., Clinical validation of the novel fluore…, Kidney international (2024) | popPK | 6 | [10.1016/j.kint.2024.06.012](https://doi.org/10.1016/j.kint.2024.06.012) | [38964736](https://pubmed.ncbi.nlm.nih.gov/38964736) | The study explicitly uses a "standard two-compartment pharmacokinetic assessment" for relmapirazin, but the evidence text only provides GFR values and correlation statistics, omitting the specific CL, V, or Q parameter values. |

<sub>queue written 2026-11-24 03:22 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Dorshow_2024 | relevant | 6 | 2 | The study explicitly uses a "standard two-compartment pharmacokinetic assessment" for relmapirazin, but the evidence text only provides GFR values and correlation statistics, omitting the specific CL, V, or Q parameter values. |
| PGx | Dorshow_2024 | not_relevant | 0 | 0 | The paper reports clinical validation of relmapirazin as a GFR tracer and notes independence from race, but does not report any specific gene variant/genotype effects on PK/PD parameters. |
| popPK | Dorshow_2025 | irrelevant | 1 | 1 | The study uses relmapirazin as a GFR tracer agent to measure renal function, reporting GFR and fluorescence clearance rates rather than deriving pharmacokinetic parameters (CL, V, Q, ka) for the drug itself. |
| PGx | Dorshow_2025 | not_relevant | 0 | 0 | The paper describes a method to measure GFR using relmapirazin but does not report any pharmacogenomic effects (gene variants/genotypes) on its PK/PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brelmapirazin%5D&amp;body=Drug%3A%20relmapirazin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_relmapirazin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
