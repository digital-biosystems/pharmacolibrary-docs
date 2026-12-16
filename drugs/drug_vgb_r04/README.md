<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;VGB-R04&quot;}]"></div>

# VGB-R04

- **generic name:** VGB-R04
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB18615](https://go.drugbank.com/drugs/DB18615) · **PubChem:** none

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
| 2026-12-13 06:07 | 1:15 | 0/0/0 | 0/0/0 | 0/0/0 | 10,942/612 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 7 matched, 7 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_2 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Dou_2025_2.pdf` | Dou D et al., Preclinical Evaluation of AAV8-R338L Ge…, Pharmaceutical research (2025) | popPK | 8 | [10.1007/s11095-025-03918-z](https://doi.org/10.1007/s11095-025-03918-z) | [41073832](https://pubmed.ncbi.nlm.nih.gov/41073832) | The study is a preclinical PK evaluation of VGB-R04 in mice and monkeys, but no quantitative parameter values (CL, V, ka, etc.) or specific concentration data are present in the provided text, which only describes qualitative trends (e.g., "peak concentration... one hour"). |
| `Dou_2025.pdf` | Dou D et al., Pharmacokinetics, Biodistribution, Immu…, Molecular pharmaceutics (2025) | popPK | 7 | [10.1021/acs.molpharmaceut.5c00918](https://doi.org/10.1021/acs.molpharmaceut.5c00918) | [40960094](https://pubmed.ncbi.nlm.nih.gov/40960094) | The study reports the development of a population PK/PD model for vgb_r04 in mice and cynomolgus monkeys, but the specific numeric parameter values (CL, V, Q, etc.) are not explicitly listed in the provided text, which focuses on qualitative trends and model validation methods. |

<sub>queue written 2026-12-13 06:07 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Dou_2025 | relevant | 7 | 2 | The study reports the development of a population PK/PD model for vgb_r04 in mice and cynomolgus monkeys, but the specific numeric parameter values (CL, V, Q, etc.) are not explicitly listed in the provided text, which focuses on qualitative trends and model validation methods. |
| popPK | Dou_2025_2 | relevant | 8 | 0 | The study is a preclinical PK evaluation of VGB-R04 in mice and monkeys, but no quantitative parameter values (CL, V, ka, etc.) or specific concentration data are present in the provided text, which only describes qualitative trends (e.g., "peak concentration... one hour"). |
| PGx | Dou_2025_2 | not_relevant | 0 | 0 | The paper is a preclinical study of pharmacokinetics and safety in animals, containing no human pharmacogenomic data regarding gene variants affecting PK or PD parameters. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bvgb_r04%5D&amp;body=Drug%3A%20vgb_r04%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_vgb_r04%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
