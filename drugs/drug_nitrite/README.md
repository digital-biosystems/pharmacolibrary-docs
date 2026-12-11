<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Nitrite&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Nitrite_Ahmed2014_reference&quot;,&quot;label&quot;:&quot;Ahmed_2014_ACoP_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_nitrite/Nitrite_Ahmed2014_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Ahmed_2014_ACoP_2_DBP&quot;,&quot;label&quot;:&quot;Ahmed_2014_ACoP_2 \u00b7 DBP&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_nitrite/pd_Ahmed_2014_ACoP_2_DBP.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Ahmed_2014_ACoP_2_MAP&quot;,&quot;label&quot;:&quot;Ahmed_2014_ACoP_2 \u00b7 MAP&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_nitrite/pd_Ahmed_2014_ACoP_2_MAP.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Ahmed_2014_ACoP_2_SBP&quot;,&quot;label&quot;:&quot;Ahmed_2014_ACoP_2 \u00b7 SBP&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_nitrite/pd_Ahmed_2014_ACoP_2_SBP.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

# Nitrite

- **generic name:** Nitrite
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB12529](https://go.drugbank.com/drugs/DB12529) · **PubChem:** [CID 946](https://pubchem.ncbi.nlm.nih.gov/compound/946)
- **molar mass:** 46.0055 g/mol (NO2) — DrugBank
- **groups:** approved, withdrawn

## About

**Description.** Nitrite is under investigation for the treatment of Heart Failure.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB12529">DrugBank DB12529</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| nitrite | parent | 46.0055 | NO2 | DrugBank | [946](https://pubchem.ncbi.nlm.nih.gov/compound/946) | Ahmed_2014_ACoP_2, VegaVilla_2013 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states nitrite_p, nitrite_r, nitrate_p, nitra…</sub> | [VegaVilla_2013_nlmixr2lib_sodium_qsp](drugs/drug_nitrite/Nitrite_VegaVilla2013_nlmixr2lib_sodium_qsp.md) | — | nonlinear / manual (no model) | 0 | VegaVilla (2013) | — |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="yes"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: T3_output_variable</sub><br><sub>blocking: T3_topology_template</sub> | [Ahmed_2014_ACoP_2_reference](drugs/drug_nitrite/Nitrite_Ahmed2014_reference.md) | ▶ model + simulator | 1-compartment, oral | 2 | Mariam Ahmed et al., Population PK/PD Modeling of Dietary Ni… (2014) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Ahmed_2014_ACoP_2_DBP](drugs/drug_nitrite/pd_Ahmed_2014_ACoP_2_DBP.md) | diastolic blood pressure ← nitrite · direct linear effect | ▶ model + simulator | Mariam Ahmed et al., Population PK/PD Modeling of Dietary Ni… (2014) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Ahmed_2014_ACoP_2_MAP](drugs/drug_nitrite/pd_Ahmed_2014_ACoP_2_MAP.md) | mean arterial pressure ← nitrite · direct linear effect | ▶ model + simulator | Mariam Ahmed et al., Population PK/PD Modeling of Dietary Ni… (2014) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Ahmed_2014_ACoP_2_SBP](drugs/drug_nitrite/pd_Ahmed_2014_ACoP_2_SBP.md) | systolic blood pressure ← nitrite · direct linear effect | ▶ model + simulator | Mariam Ahmed et al., Population PK/PD Modeling of Dietary Ni… (2014) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 19:50 | 3:17 | 1/1/0 | 3/0/0 | 0/0/0 | 17,251/7,967 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 949 matched, 123 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 1  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Ahmed_2014_ACoP_2.pdf` | Mariam Ahmed et al., Population PK/PD Modeling of Dietary Ni… (2014) | popPK | 9 |  |  | The study reports quantitative population PK parameters (CL, V) for nitrite in humans, with values clearly present in the text. |

<sub>queue written 2026-12-07 19:47 UTC</sub>


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnitrite%5D&amp;body=Drug%3A%20nitrite%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_nitrite%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 19:47 UTC</sub>
