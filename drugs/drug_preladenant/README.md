<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Preladenant&quot;}]"></div>

# Preladenant

- **generic name:** Preladenant
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB11864](https://go.drugbank.com/drugs/DB11864) · **PubChem:** [CID 10117987](https://pubchem.ncbi.nlm.nih.gov/compound/10117987)
- **molar mass:** 503.567 g/mol (C25H29N9O3) — DrugBank
- **groups:** investigational

## About

**Description.** Preladenant has been used in trials studying the treatment of Brain Diseases, Parkinson Disease, Movement Disorders, Antipsychotic Agents, and Parkinsonian Disorders, among others.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB11864">DrugBank DB11864</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Ahamadi_2014_ACoP_2_off_probability](drugs/drug_preladenant/pd_Ahamadi_2014_ACoP_2_off_probability.md) | ‘‘off’’ probability ← preladenant · direct Emax (saturable) effect | — | Malidi Ahamadi et al., Population Exposure-Response Analysis o… (2014) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Ahamadi_2016_PAGE_off_probability](drugs/drug_preladenant/pd_Ahamadi_2016_PAGE_off_probability.md) | "off" probability ← preladenant · direct Emax (saturable) effect | — | Malidi Ahamadi, Population exposure –response analysis…, PAGE (2016) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=preladenant).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: ADORA2A (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 19:59 | 0:09 | 0/0/0 | 2/0/0 | 0/0/0 | 5,971/1,192 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 12 matched, 12 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ahamadi_2014_ACoP_2.pdf` | Malidi Ahamadi et al., Population Exposure-Response Analysis o… (2014) | popPK | 9 |  |  | The paper describes a two-compartment population PK model for preladenant, but the actual numeric parameter estimates (CL, V, Q, ka) are not provided in the evidence text. |

<sub>queue written 2026-12-07 19:59 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Ahamadi_2014_ACoP_2 | relevant | 9 | 2 | The paper describes a two-compartment population PK model for preladenant, but the actual numeric parameter estimates (CL, V, Q, ka) are not provided in the evidence text. |
| popPK | Ahamadi_2016_PAGE | irrelevant | 4 | 0 | The paper describes a PK-PD model structure for preladenant in a human population, but no specific quantitative PK parameter values (e.g., CL, V, ka) are reported in the evidence provided, which only contains the abstract text of a poster. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpreladenant%5D&amp;body=Drug%3A%20preladenant%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_preladenant%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
