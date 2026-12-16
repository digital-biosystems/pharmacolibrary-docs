<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Cyclanilide&quot;}]"></div>

# Cyclanilide

- **generic name:** Cyclanilide
- **T3DB:** [T3D4491](http://www.t3db.ca/toxins/T3D4491) · **PubChem:** [CID 11097730](https://pubchem.ncbi.nlm.nih.gov/compound/11097730)

## About

Cyclanilide is a plant growth regulator, cotton harvest aid, and fungicide that functions by interacting with auxin-regulated processes. Cyclanilide is commonly used on cotton plants to either suppress vegetative growth or accelerate senescence. Cyclanilide is also used as a bioregulator of deciduous fruit trees.

- **Category:** Pesticide, Synthetic Toxin
- **Sources and uses:** This is a man-made compound that is used as a pesticide.

<p><small>Toxicology facts: <a href="http://www.t3db.ca/toxins/T3D4491">T3DB T3D4491</a> (free for non-commercial use with attribution), quoted in part; reference markers removed; the description above is T3DB's too.</small></p>

<p><small>Also: CAS 113136-77-9</small></p>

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
| 2026-12-06 06:45 | 3:03 | 0/0/0 | 0/0/0 | 0/0/0 | 45,249/1,209 | einfracz / qwen3.8-27b | 1 | 0/1 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 9 matched, 9 returned
- **screened:** 1  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ballard_2007.pdf` | Ballard JE et al., Hepatic metabolism of MK-0457, a potent…, Drug metabolism and disposi… (2007) | pgx | 7 | [10.1124/dmd.107.015438](https://doi.org/10.1124/dmd.107.015438) | [17537870](https://www.ncbi.nlm.nih.gov/pubmed/17537870) | metadata signals extractable PGX data (CYP3A4, PK/PD-context) |

<sub>queue written 2026-12-06 06:45 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| PGx | Ballard_2007 | not_relevant | 0 | 0 | The paper discusses the metabolism of MK-0457, not cyclanilide. |
| PGx | Juvonen_2020 | not_relevant | 0 | 0 | The paper investigates CYP enzyme inhibition by unrelated compounds and does not report pharmacogenomic effects on cyclanilide PK/PD. |
| popPK | Liu_2022 | irrelevant | 0 | 0 | The paper investigates tacrine derivatives as antiproliferative agents and does not contain any data for cyclanilide. |
| popPK | Naidu_2025 | irrelevant | 0 | 0 | The paper reports anti-HIV activity and IC50 values for Alternaria alternata crude extract, but contains no toxicokinetic parameters for cyclanilide. |
| popPK | Patel_2018 | irrelevant | 0 | 0 | The paper focuses on virtual screening for COMT inhibitors for Alzheimer's disease and does not mention cyclanilide or its toxicokinetics. |
| popPK | Wu_2023 | irrelevant | 0 | 0 | The study focuses on the pharmacokinetics of a GSK-3 inhibitor (PIMPC) in rats and does not contain data for cyclanilide. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcyclanilide%5D&amp;body=Drug%3A%20cyclanilide%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_cyclanilide%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
