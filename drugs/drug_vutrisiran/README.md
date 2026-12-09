<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N07X&quot;,&quot;href&quot;:&quot;atc/N07X.md&quot;},{&quot;label&quot;:&quot;vutrisiran&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Vutrisiran_Sten2023_nlmixr2lib&quot;,&quot;label&quot;:&quot;Sten_2023_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_vutrisiran/Vutrisiran_Sten2023_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false}]"></div>

# vutrisiran

- **generic name:** vutrisiran
- **ATC codes:** `N07XX18`
- **DrugBank:** [DB16699](https://go.drugbank.com/drugs/DB16699) · **PubChem:** none
- **groups:** approved, investigational

## About

Vutrisiran is a small interfering RNA therapeutic used to treat hereditary transthyretin-mediated amyloidosis in adults. It is given as a subcutaneous injection. It is authorised in the European Union and the United States.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q112620160](https://www.wikidata.org/wiki/Q112620160), [Wikipedia](https://en.wikipedia.org/wiki/Vutrisiran?oldid=1355822893) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Start here

> **Sten_2023_nlmixr2lib** — <span class="pk-badge pk-badge--green">Reproduces paper</span> Healthy volunteers, n = 48. [Run it in the simulator](drugs/drug_vutrisiran/Vutrisiran_Sten2023_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_vutrisiran/Vutrisiran_Sten2023_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Reproduces paper" data-sim="yes"></span><span class="pk-badge pk-badge--green">Reproduces paper</span> | [Sten_2023_nlmixr2lib](drugs/drug_vutrisiran/Vutrisiran_Sten2023_nlmixr2lib.md) | ▶ model + simulator | 1-compartment, oral | 3 | Sten (2023) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=vutrisiran).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| distribution | blood | `ALB` target | DrugBank actor |
| metabolism | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: TTR (inhibitor), Transthyretin mRNA (antisense oligonucleotide).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 03:28 | 0:01 | 1/0/0 | 0/0/0 | 0/0/0 | 4,898/101 | einfracz / qwen3.8-27b | 2 | 2/0 | 2/0 | 0 |

## Coverage

- **PubMed hits:** 3 matched, 3 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 1  ·  extracted 1  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Mohan_2025_PAGE.pdf` | Mohan Aparna et al., A Quantitative Systems Pharmacology mod…, PAGE (2025) | popPK | 8 |  |  | The paper presents a QSP model for vutrisiran PK/PD, but specific numeric parameter values are not listed in the provided text (likely in figures or supplementary data). |

<sub>queue written 2026-12-07 03:28 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Fontana_2026 | not_relevant | 0 | 0 | Paper concerns coramitug in ATTR-CM; vutrisiran is only mentioned as background therapy (n=3) with no gene-variant effect on its PK/PD. |
| popPK | Lumen_2024 | relevant | 10 | 2 | This is a PBPK modeling study for vutrisiran (relevant as a population/mechanistic PK model), but the abstract describes qualitative ranges (30-70% reduction) rather than listing specific quantitative PK parameter values (CL, V, t1/2) in the text. |
| PGx | Lumen_2024 | not_relevant | 0 | 0 | The paper investigates the impact of organ impairment (hepatic/renal) on PK/PD, not the effect of genetic variants (pharmacogenomics). |
| popPK | Mohan_2025_PAGE | relevant | 8 | 2 | The paper presents a QSP model for vutrisiran PK/PD, but specific numeric parameter values are not listed in the provided text (likely in figures or supplementary data). |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bvutrisiran%5D&amp;body=Drug%3A%20vutrisiran%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_vutrisiran%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
