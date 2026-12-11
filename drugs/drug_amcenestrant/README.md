<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Amcenestrant&quot;}]"></div>

# Amcenestrant

- **generic name:** Amcenestrant
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB21753](https://go.drugbank.com/drugs/DB21753) · **PubChem:** none
- **groups:** investigational

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states transit1, transit2, transit3, effect1,…</sub> | [Cerou_2024_nlmixr2lib](drugs/drug_amcenestrant/Amcenestrant_Cerou2024_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Cerou M et al., Joint modeling of tumor dynamics and pr…, CPT: pharmacometrics & syst… (2024) | [10.1002/psp4.13128](https://doi.org/10.1002/psp4.13128) |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states transit1, transit2, transit3, effect1,…</sub> | [↳ nlmixr2lib_ameera12](drugs/drug_amcenestrant/Amcenestrant_Cerou2024_nlmixr2lib_ameera12.md) | — | nonlinear / manual (no model) | 0 |  |  |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Cerou_2023_PAGE_TS](drugs/drug_amcenestrant/pd_Cerou_2023_PAGE_TS.md) | Tumor size (TS) ← amcenestrant · disease-progression model | — | Marc Cerou et al., Semi mechanistic joint modeling of tumo…, PAGE (2023) | — |
| <span class="pk-badge pk-badge--red">Rejected</span> | [Cerou_2022_PAGE_sum_of_target_lesions_diameters](drugs/drug_amcenestrant/pd_Cerou_2022_PAGE_sum_of_target_lesions_diameters.md) | tumor size ← amcenestrant · disease-progression model | — | Marc Cerou et al., Semi-mechanistic pharmacokinetic-pharma…, PAGE (2022) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 10:00 | 0:12 | 2/0/0 | 1/1/0 | 0/0/0 | 8,208/1,472 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 4 matched, 4 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Cerou_2022_PAGE.pdf` | Marc Cerou et al., Semi-mechanistic pharmacokinetic-pharma…, PAGE (2022) | popPK | 6 |  |  | The paper describes a population pharmacokinetic model (2-compartment, 4 transit) for amcenestrant, but the specific numeric parameter values are not provided in the evidence text. |

<sub>queue written 2026-12-07 10:00 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Cerou_2022_PAGE | relevant | 6 | 0 | The paper describes a population pharmacokinetic model (2-compartment, 4 transit) for amcenestrant, but the specific numeric parameter values are not provided in the evidence text. |
| popPK | Cerou_2023_PAGE | irrelevant | 0 | 0 | The paper focuses on a semi-mechanistic joint model of tumor dynamics and progression-free survival (PFS) rather than reporting quantitative pharmacokinetic disposition parameters (CL, V, etc.) for amcenestrant. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bamcenestrant%5D&amp;body=Drug%3A%20amcenestrant%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_amcenestrant%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
