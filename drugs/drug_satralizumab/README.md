<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L04A&quot;,&quot;href&quot;:&quot;atc/L04A.md&quot;},{&quot;label&quot;:&quot;satralizumab&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Satralizumab_Gibiansky2021_reference&quot;,&quot;label&quot;:&quot;Gibiansky_2021_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_satralizumab/Satralizumab_Gibiansky2021_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# satralizumab

- **generic name:** satralizumab
- **ATC codes:** `L04AC19`
- **DrugBank:** [DB15762](https://go.drugbank.com/drugs/DB15762) · **PubChem:** none
- **groups:** approved, investigational

## About

Satralizumab is a humanized monoclonal antibody used to treat neuromyelitis optica spectrum disorder. It is administered as a subcutaneous injection. It is authorised in the European Union for this indication.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q58218746](https://www.wikidata.org/wiki/Q58218746), [Wikipedia](https://en.wikipedia.org/wiki/Satralizumab?oldid=1384990108) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Start here

> **Gibiansky_2021_PAGE_reference** — <span class="pk-badge pk-badge--blue">Simulated</span> NMOSD patients and healthy volunteers. [Run it in the simulator](drugs/drug_satralizumab/Satralizumab_Gibiansky2021_reference.md?tab=Simulation) · [record](drugs/drug_satralizumab/Satralizumab_Gibiansky2021_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span> | [Gibiansky_2021_PAGE_reference](drugs/drug_satralizumab/Satralizumab_Gibiansky2021_reference.md) | ▶ model + simulator | 2-compartment, oral | 7 | Leonid Gibiansky et al., Population pharmacokinetic analysis of…, PAGE (2021) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=satralizumab).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: IL6R (antibody), IL6R (binder).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 12:48 | 1:11 | 1/0/0 | 0/0/0 | 0/0/0 | 30,937/8,129 | einfracz / qwen3.8-27b | 3 | 0/1 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 3 matched, 3 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Gibiansky_2021_PAGE.pdf` | Leonid Gibiansky et al., Population pharmacokinetic analysis of…, PAGE (2021) | popPK | 10 |  |  | The paper reports a population PK model for satralizumab in humans with all numeric parameter values (CL, V, Q, Ka, Vmax, Km) explicitly listed in the text. |

<sub>queue written 2026-12-07 12:47 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Baumann_2025_PAGE | relevant | 7 | 0 | The paper describes a population pharmacokinetic analysis for satralizumab in humans but the abstract does not report specific numeric parameter values (CL, V, Q, etc.) and references a legacy model for the values. |
| popPK | SilberBaumann_2023_PAGE | irrelevant | 3 | 0 | The paper discusses the design of a PK study and references existing models, but does not report specific quantitative parameter values (e.g., median CL, V) for satralizumab in this text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsatralizumab%5D&amp;body=Drug%3A%20satralizumab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_satralizumab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 12:47 UTC</sub>
