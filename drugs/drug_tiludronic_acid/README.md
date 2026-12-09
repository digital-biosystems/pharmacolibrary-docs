<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;M05B&quot;,&quot;href&quot;:&quot;atc/M05B.md&quot;},{&quot;label&quot;:&quot;tiludronic acid&quot;}]"></div>

# tiludronic acid

- **generic name:** tiludronic acid
- **ATC codes:** `M05BA05`
- **DrugBank:** [DB01133](https://go.drugbank.com/drugs/DB01133) · **PubChem:** [CID 60937](https://pubchem.ncbi.nlm.nih.gov/compound/60937)
- **molar mass:** 318.608 g/mol (C7H9ClO6P2S) — DrugBank
- **groups:** approved, vet_approved, withdrawn

## About

Tiludronic acid belongs to the bisphosphonate class and manages Paget's disease of bone in humans as well as specific skeletal disorders in horses. The medication is administered orally via tablet formulation for the treatment of both human and veterinary conditions. The agent has been withdrawn from current use, although it held previous approvals for veterinary applications in Europe and the United States.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q2823312](https://www.wikidata.org/wiki/Q2823312), [Wikipedia](https://en.wikipedia.org/wiki/Tiludronic_acid?oldid=1329508806) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=tiludronic_acid).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| distribution | blood | `ALB` binder | DrugBank actor |
| metabolism | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: ATP6V0A1 (inhibitor), Adenosine triphosphate (ATP) (inhibitor), Hydroxylapatite (binder), Hydroxylapatite (target), PTPN12 (inhibitor), PTPN6 (inhibitor), PTPRE (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 10:11 | 0:00 | 0/0/0 | 0/0/0 | 0/0/0 | 986/74 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 3 matched, 3 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Lockwood_1995_PAGE.pdf` | Graham Lockwood et al., The use of Population Pharmacokinetic A…, PAGE (1995) | popPK | 9 |  |  | The paper describes a population PK model (two-compartment) for tiludronate in humans, but no specific numeric parameter values (CL, V, ka, etc.) are provided in the text. |

<sub>queue written 2026-12-08 10:11 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Furlaneto_2014 | irrelevant | 0 | 0 | The study is a histopathological/efficacy trial evaluating bone loss in rats and does not report any pharmacokinetic parameters. |
| popPK | Lafuma_1997 | irrelevant | 0 | 0 | The paper is an economic evaluation/cost analysis of tiludronic acid and does not report pharmacokinetic parameters. |
| popPK | Lockwood_1995_PAGE | relevant | 9 | 0 | The paper describes a population PK model (two-compartment) for tiludronate in humans, but no specific numeric parameter values (CL, V, ka, etc.) are provided in the text. |
| popPK | Nunes_2018 | irrelevant | 0 | 0 | The study focuses on the therapeutic effects of tiludronic acid on periodontitis in rats and does not report any pharmacokinetic parameters such as clearance or half-life. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btiludronic_acid%5D&amp;body=Drug%3A%20tiludronic_acid%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tiludronic_acid%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
