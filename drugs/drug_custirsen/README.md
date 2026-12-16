<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Custirsen&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Custirsen_Edwards2017_reference&quot;,&quot;label&quot;:&quot;Edwards_2017_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_custirsen/Custirsen_Edwards2017_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

# Custirsen

- **generic name:** Custirsen
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB05487](https://go.drugbank.com/drugs/DB05487) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Custirsen">Wikipedia</a></small></p>

## Start here

> **Edwards_2017_reference** — <span class="pk-badge pk-badge--neutral">Not simulated</span> oncology patients and healthy subjects. [Run it in the simulator](drugs/drug_custirsen/Custirsen_Edwards2017_reference.md?tab=Simulation) · [record](drugs/drug_custirsen/Custirsen_Edwards2017_reference.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="mixed" data-status="Not simulated" data-sim="yes"></span><span class="pk-badge pk-badge--neutral">Not simulated</span> | [Edwards_2017_reference](drugs/drug_custirsen/Custirsen_Edwards2017_reference.md) | ▶ model + simulator | 3-compartment, IV | 6 | Edwards AY et al., A population pharmacokinetic meta-analy…, British journal of clinical… (2017) | [10.1111/bcp.13287](https://doi.org/10.1111/bcp.13287) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-13 09:50 | 2:22 | 1/0/0 | 0/0/0 | 0/0/0 | 18,937/5,007 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 9 matched, 9 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Edwards_2017.pdf` | Edwards AY et al., A population pharmacokinetic meta-analy…, British journal of clinical… (2017) | popPK | 10 | [10.1111/bcp.13287](https://doi.org/10.1111/bcp.13287) | [28294391](https://pubmed.ncbi.nlm.nih.gov/28294391) | The paper reports a population PK model for custirsen with explicit numeric values for clearance, volumes of distribution, and intercompartmental clearances. |
| `Rabinovich-Guilatt_2015.pdf` | Rabinovich-Guilatt L et al., Impact of dosing regimen of custirsen,…, British journal of clinical… (2015) | pd | 5 | [10.1111/bcp.12633](https://doi.org/10.1111/bcp.12633) | [25782535](https://www.ncbi.nlm.nih.gov/pubmed/25782535) | metadata signals extractable PD data (concentration-effect) |

<sub>queue written 2026-12-13 09:50 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Diacon_2024 | irrelevant | 0 | 0 | The study investigates the pharmacokinetics of ganfeborole, not custirsen. |
| popPK | Li_2017 | irrelevant | 0 | 0 | The paper is about the antitubercular drug GSK656, not custirsen, and does not report PK parameters for custirsen. |
| popPK | Rabinovich-Guilatt_2015 | irrelevant | 0 | 0 | no_text gate: only 139 chars of text extracted (&lt; 400) |
| popPK | Sordello_2026 | irrelevant | 0 | 0 | The study focuses on tuberculosis drugs (e.g., bedaquiline, pretomanid) in mice and does not mention or study custirsen. |
| popPK | Tenero_2019 | irrelevant | 0 | 0 | The study evaluates GSK3036656, not custirsen, which is a completely different drug. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcustirsen%5D&amp;body=Drug%3A%20custirsen%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_custirsen%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-13 09:50 UTC</sub>
