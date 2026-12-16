<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Pegozafermin&quot;}]"></div>

# Pegozafermin

- **generic name:** Pegozafermin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB19062](https://go.drugbank.com/drugs/DB19062) · **PubChem:** none

## About

_Introductory text not cached; see the linked source._

<p><small>Source: <a href="https://en.wikipedia.org/wiki/Pegozafermin">Wikipedia</a></small></p>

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
| 2026-12-13 16:39 | 2:41 | 0/0/0 | 0/0/0 | 0/0/0 | 30,894/1,627 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 13 matched, 14 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 0  ·  extracted 0  ·  needs review 0  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** True

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Tseng_2023.pdf` | Tseng CL et al., Population Pharmacokinetics and Pharmac…, Clinical pharmacology and t… (2023) | popPK | 10 | [10.1002/cpt.3046](https://doi.org/10.1002/cpt.3046) | [37696614](https://pubmed.ncbi.nlm.nih.gov/37696614) | The paper describes a population PK/PD model for pegozafermin in humans, but the specific numeric parameter values (CL, V, etc.) are not present in the provided abstract text. |

<sub>queue written 2026-12-13 16:39 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Brunel_2026 | irrelevant | 0 | 0 | The paper describes a novel FGF21/GLP-1/GIP triagonist in mice, not pegozafermin. |
| popPK | Dong_2015 | irrelevant | 0 | 0 | The study evaluates PF-05231023, not pegozafermin. |
| popPK | Holleboom_2026 | irrelevant | 0 | 0 | The paper is a narrative review discussing the mechanism of action and clinical trial outcomes (histological improvements) of FGF21 analogues, without reporting any quantitative pharmacokinetic parameters (CL, V, etc.) for pegozafermin. |
| popPK | Kim_2017 | irrelevant | 0 | 0 | The study investigates PF-05231023 (an FGF21 analogue), not pegozafermin. |
| popPK | Loomba_2023 | irrelevant | 2 | 0 | The abstract mentions dose-proportional pharmacokinetics but does not provide any quantitative PK parameters (CL, V, t1/2, etc.) in the text. |
| popPK | Thompson_2021 | irrelevant | 0 | 0 | The study investigates Pegbelfermin (PGBF), not pegozafermin, and focuses on bone safety rather than reporting specific PK parameters for pegozafermin. |
| popPK | Tseng_2023 | relevant | 10 | 0 | The paper describes a population PK/PD model for pegozafermin in humans, but the specific numeric parameter values (CL, V, etc.) are not present in the provided abstract text. |
| popPK | Weng_2015 | irrelevant | 0 | 0 | The study investigates PF-05231023 (an FGF21 analogue), not pegozafermin. |
| popPK | Weng_2018 | irrelevant | 0 | 0 | The paper reports pharmacokinetic parameters for PF-06645849 (an FGF21 analogue), not pegozafermin. |
| popPK | Xu_2015 | irrelevant | 0 | 0 | The study focuses on the pharmacodynamic effects (blood glucose levels and gene expression) of PEG-FGF21, not the pharmacokinetic parameters (CL, V, etc.) of pegozafermin. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpegozafermin%5D&amp;body=Drug%3A%20pegozafermin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_pegozafermin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
