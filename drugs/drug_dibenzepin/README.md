<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N06A&quot;,&quot;href&quot;:&quot;atc/N06A.md&quot;},{&quot;label&quot;:&quot;dibenzepin&quot;}]"></div>

# dibenzepin

- **generic name:** dibenzepin
- **ATC codes:** `N06AA08`
- **DrugBank:** [DB13225](https://go.drugbank.com/drugs/DB13225) · **PubChem:** none
- **molar mass:** 295.386 g/mol (C18H21N3O) — DrugBank

## About

Dibenzepin is a tricyclic antidepressant used to treat depression. It is used widely throughout Europe.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q412107](https://www.wikidata.org/wiki/Q412107), [Wikipedia](https://en.wikipedia.org/wiki/Dibenzepin?oldid=1268909070) (CC BY-SA 4.0) and the WHO ATC classification; not checked by a person.</small>

## popPK records

_not available_

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from an LLM reading of the title and abstract by glm-5.3-flash, p(non-human) 1.00).">rat</span> | [Zahradník_2008_I_Ca](drugs/drug_dibenzepin/pd_Zahradn_k_2008_I_Ca.md) | I(Ca) ← dibenzepin · inhibition effect | — | Zahradník I et al., Inhibition of the cardiac L-type calciu…, The Journal of pharmacology… (2008) | [10.1124/jpet.107.132456](https://doi.org/10.1124/jpet.107.132456) |

## ADME sites

Tissue mappings from ChEMBL drug mechanisms. Compare drugs in [Sites & interactions](sites?drugs=dibenzepin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: HRH1 (target), SLC6A2 (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-11-23 20:02 | 0:13 | 0/0/0 | 0/1/0 | 0/0/0 | 6,385/1,662 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 5 matched, 4 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Gauch_1973 | irrelevant | 0 | 0 | no_text gate: only 32 chars of text extracted (&lt; 400) |
| PGx | Gauch_1973 | not_relevant | 1 | 1 | The paper title indicates a general pharmacokinetic study of dibenzepin, but the provided text contains no information regarding gene variants or pharmacogenomic influences on PK/PD parameters. |
| popPK | Miyakawa_1986 | irrelevant | 0 | 0 | The study describes electrophysiologic actions on canine Purkinje fibers, not pharmacokinetic disposition parameters. |
| PGx | Miyakawa_1986 | not_relevant | 0 | 0 | The paper studies the electrophysiologic effects of dibenzepin in normal canine Purkinje fibers without any analysis of genetic variants or pharmacogenomics. |
| popPK | Zahradník_2008 | irrelevant | 0 | 0 | The study is an in-vitro mechanistic investigation of calcium channel inhibition, reporting IC50 values rather than pharmacokinetic disposition parameters. |
| PGx | Zahradník_2008 | not_relevant | 0 | 0 | The paper reports in vitro channel inhibition properties (IC50) of dibenzepin but does not investigate genetic variants or pharmacogenomic effects. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdibenzepin%5D&amp;body=Drug%3A%20dibenzepin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dibenzepin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
