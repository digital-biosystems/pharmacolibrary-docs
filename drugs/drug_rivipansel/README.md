<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Rivipansel&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Rivipansel_Tammara2017_nlmixr2lib&quot;,&quot;label&quot;:&quot;Tammara_2017_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_rivipansel/Rivipansel_Tammara2017_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# Rivipansel

- **generic name:** Rivipansel
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12778](https://go.drugbank.com/drugs/DB12778) · **PubChem:** none
- **molar mass:** 1447.42 g/mol (C58H74N6O31S3) — DrugBank
- **groups:** investigational

## About

**Description.** Rivipansel has been used in trials studying the other, basic science, and treatment of Pain Crisis, Renal impairment, Anemia, Sickle Cell, Sickle Cell Disease, and Sickle Cell Disorders, among others.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB12778">DrugBank DB12778</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| rivipansel | parent | 1447.42 | C58H74N6O31S3 | DrugBank | — | Nayak_2021, Tammara_2017 |

## Start here

> **Tammara_2017_nlmixr2lib** — <span class="pk-badge pk-badge--blue">Simulated</span> Pooled cohort across three rivipansel phase I studies (studies 101 and 102 in healthy adult volunteers, study 103 NCT00911495 in adults with SCD not in vaso-occlusive crisis) and the rivipansel phase II study (NCT01119833; Telen 2015 Blood 125:2656-2664) in adolescents and adults with SCD hospitaliz, n = 109. [Run it in the simulator](drugs/drug_rivipansel/Rivipansel_Tammara2017_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_rivipansel/Rivipansel_Tammara2017_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Simulated" data-sim="yes"></span><span class="pk-badge pk-badge--blue">Simulated</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Tammara_2017_nlmixr2lib](drugs/drug_rivipansel/Rivipansel_Tammara2017_nlmixr2lib.md) | ▶ model + simulator | 3-compartment, IV | 6 | Tammara (2017) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states urine</sub> | [Nayak_2021_nlmixr2lib](drugs/drug_rivipansel/Rivipansel_Nayak2021_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Nayak S et al., Population Pharmacokinetic Analysis of…, Drugs in R&D (2021) | [10.1007/s40268-021-00346-3](https://doi.org/10.1007/s40268-021-00346-3) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=rivipansel).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: SELE (inhibitor), SELL (inhibitor), SELP (inhibitor).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 15:15 | 0:00 | 2/0/0 | 0/0/0 | 0/0/0 | 1,595/92 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 8 matched, 6 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 2  ·  extracted 1  ·  needs review 1  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Tammara_2019_PAGE.pdf` | Brinda Tammara et al., Dose Selection Process for Younger Chil…, PAGE (2019) | popPK | 10 |  |  | The paper describes a population PK model for rivipansel, but the specific numeric parameter values (CL, Vss, etc.) are not listed in the provided text; only simulation targets (e.g., Cmin &gt;10 µg/mL) and dose regimens are mentioned. |

<sub>queue written 2026-12-07 15:15 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Tammara_2019_PAGE | relevant | 10 | 2 | The paper describes a population PK model for rivipansel, but the specific numeric parameter values (CL, Vss, etc.) are not listed in the provided text; only simulation targets (e.g., Cmin &gt;10 µg/mL) and dose regimens are mentioned. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brivipansel%5D&amp;body=Drug%3A%20rivipansel%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_rivipansel%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
