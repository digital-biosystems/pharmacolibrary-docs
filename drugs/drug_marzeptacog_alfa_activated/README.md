<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Marzeptacog alfa (activated)&quot;}]"></div>

# Marzeptacog alfa (activated)

- **generic name:** Marzeptacog alfa (activated)
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15278](https://go.drugbank.com/drugs/DB15278) · **PubChem:** none
- **groups:** investigational

## About

**Description.** Marzeptacog alfa (activated) is under investigation in clinical trial NCT01439971 (Phase 1 Safety, Pharmacokinetics And Pharmacodynamics Study Of Recombinant Factor VIIa Variant (813d) In Adult Subjects With Hemophilia).

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB15278">DrugBank DB15278</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: modelled infusion duration or rate</sub> | [Faraj_2022_nlmixr2lib_marzeptacogalfa](drugs/drug_marzeptacog_alfa_activated/MarzeptacogAlfaActivated_Faraj2022_nlmixr2lib_marzeptacogalf.md) | — | nonlinear / manual (no model) | 0 | Faraj A et al., Phase III dose selection of marzeptacog…, CPT: pharmacometrics & syst… (2022) | [10.1002/psp4.12872](https://doi.org/10.1002/psp4.12872) |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 12:25 | 0:00 | 1/0/0 | 0/0/0 | 0/0/0 | 1,691/92 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 11 matched, 6 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 1  ·  extracted 0  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Faraj_2021_PAGE.pdf` | Alan Faraj et al., Phase-3 dose selection of marzeptacog a…, PAGE (2021) | popPK | 8 |  |  | The paper is a simulation study for the subject drug using a pre-existing population PK model, but it reports only simulation-derived prediction intervals, probability of success, and power, not the underlying numeric parameter estimates (CL, V, ka) for marzeptacog alfa (activated) itself. |

<sub>queue written 2026-12-07 12:25 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Faraj_2021_PAGE | relevant | 8 | 2 | The paper is a simulation study for the subject drug using a pre-existing population PK model, but it reports only simulation-derived prediction intervals, probability of success, and power, not the underlying numeric parameter estimates (CL, V, ka) for marzeptacog alfa (activated) itself. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmarzeptacog_alfa_activated%5D&amp;body=Drug%3A%20marzeptacog_alfa_activated%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_marzeptacog_alfa_activated%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
