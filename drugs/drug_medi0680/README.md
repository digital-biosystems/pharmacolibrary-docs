<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;MEDI0680&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Medi0680_Song2022_reference&quot;,&quot;label&quot;:&quot;Song_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_medi0680/Medi0680_Song2022_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# MEDI0680

- **generic name:** MEDI0680
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15768](https://go.drugbank.com/drugs/DB15768) · **PubChem:** none

## Start here

> **Song_2022_reference** — <span class="pk-badge pk-badge--neutral">Not simulated</span> patients with advanced malignancies. [Run it in the simulator](drugs/drug_medi0680/Medi0680_Song2022_reference.md?tab=Simulation) · [record](drugs/drug_medi0680/Medi0680_Song2022_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Song_2022_reference](drugs/drug_medi0680/Medi0680_Song2022_reference.md) | ▶ model + simulator | 1-compartment, IV | 2 | Song X et al., Pharmacokinetics and pharmacodynamics o…, Cancer chemotherapy and pha… (2022) | [10.1007/s00280-022-04396-5](https://doi.org/10.1007/s00280-022-04396-5) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Song_2022_RO](drugs/drug_medi0680/pd_Song_2022_RO.md) | receptor occupancy ← MEDI0680 · direct Emax (saturable) effect | — | Song X et al., Pharmacokinetics and pharmacodynamics o…, Cancer chemotherapy and pha… (2022) | [10.1007/s00280-022-04396-5](https://doi.org/10.1007/s00280-022-04396-5) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 15:29 | 0:41 | 1/0/0 | 1/0/0 | 0/0/0 | 42,274/4,809 | einfracz / qwen3.8-27b | 1 | 1/0 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 5 matched, 5 returned
- **screened:** 2  ·  **relevant:** 1
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Song_2022.pdf` | Song X et al., Pharmacokinetics and pharmacodynamics o…, Cancer chemotherapy and pha… (2022) | popPK | 10 | [10.1007/s00280-022-04396-5](https://doi.org/10.1007/s00280-022-04396-5) | [35133489](https://pubmed.ncbi.nlm.nih.gov/35133489) | The paper reports a population PK model for MEDI0680 with specific numeric values for clearance (0.27 L/day) and central volume of distribution (3.14 L) in the abstract. |

<sub>queue written 2026-12-13 15:29 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Naing_2019 | irrelevant | 2 | 0 | The paper is a Phase I clinical trial focused on safety and efficacy; while it mentions PK was evaluated, no quantitative PK parameters (CL, V, t1/2) for MEDI0680 are provided in the text or tables. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmedi0680%5D&amp;body=Drug%3A%20medi0680%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_medi0680%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-13 15:29 UTC</sub>
