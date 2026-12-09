<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;efineptakin alfa&quot;}]"></div>

# efineptakin alfa

- **generic name:** efineptakin alfa
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB16395](https://go.drugbank.com/drugs/DB16395) · **PubChem:** none
- **groups:** investigational

## About

**Description.** Efineptakin alfa (also known as NT-I7) is a long-acting human interleukin-7 (IL-7) fusion protein that promotes T-cell development, contributing to the immune response. Compared to endogenous IL-7, NT-I7 is more stable and potent, has a longer half-life, and has better bioavailability. This drug is currently being investigated in the areas of oncology, immunology, and infectious disease.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB16395">DrugBank DB16395</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states depot2, isf, endosome, complex, comple…</sub> | [Byun_2024_nlmixr2lib_tmdd](drugs/drug_efineptakin_alfa/EfineptakinAlfa_Byun2024_nlmixr2lib_tmdd.md) | — | nonlinear / manual (no model) | 0 | Byun (2024) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states abs_site, endosome</sub> | [Jeon_2025_nlmixr2lib](drugs/drug_efineptakin_alfa/EfineptakinAlfa_Jeon2025_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Jeon (2025) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states depot2, precursor1, precursor2, precur…</sub> | [Park_2025_nlmixr2lib](drugs/drug_efineptakin_alfa/EfineptakinAlfa_Park2025_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Park S et al., Population Pharmacokinetic and Pharmaco…, Drug design, development an… (2025) | [10.2147/DDDT.S564085](https://doi.org/10.2147/DDDT.S564085) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Park_2025_PAGE_3_ALC](drugs/drug_efineptakin_alfa/pd_Park_2025_PAGE_3_ALC.md) | absolute lymphocyte count ← rhIL-7-hyFc · delayed effect through transit (transduction) compartments | — | Seohyeon Park et al., Population Pharmacokinetic and Pharmaco…, PAGE (2025) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 10:23 | 0:00 | 3/0/0 | 1/0/0 | 0/0/0 | 2,544/88 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 1 |

## Coverage

- **PubMed hits:** 3 matched, 3 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 3  ·  extracted 0  ·  needs review 3  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Jung_2022_PAGE.pdf` | Heeyoon Jung et al., rhIL-7-hyFc dose optimization for chemo…, PAGE (2022) | popPK | 9 |  |  | The paper describes a population PK model for efineptakin alfa in humans, but the specific numeric parameter values (CL, V, Q, etc.) are not provided in the text or tables, appearing only as qualitative results or within the non-provided simulation context. |

<sub>queue written 2026-12-07 10:23 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Jung_2022_PAGE | relevant | 9 | 2 | The paper describes a population PK model for efineptakin alfa in humans, but the specific numeric parameter values (CL, V, Q, etc.) are not provided in the text or tables, appearing only as qualitative results or within the non-provided simulation context. |
| popPK | Park_2025_PAGE_3 | relevant | 10 | 3 | The paper describes a population PK-PD model for efineptakin alfa in humans, but specific numeric PK parameter values (e.g., CL, V) are not listed in the text, only model structure and EC50 are provided. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Befineptakin_alfa%5D&amp;body=Drug%3A%20efineptakin_alfa%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_efineptakin_alfa%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
