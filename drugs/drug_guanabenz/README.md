<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Guanabenz&quot;}]"></div>

# Guanabenz

- **generic name:** Guanabenz
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB00629](https://go.drugbank.com/drugs/DB00629) · **PubChem:** [CID 3517](https://pubchem.ncbi.nlm.nih.gov/compound/3517)
- **molar mass:** 231.08 g/mol (C8H8Cl2N4) — DrugBank
- **groups:** approved, withdrawn

## About

**Description.** Guanabenz is an alpha-2 selective adrenergic agonist used as an antihypertensive agent.

**Indication.** For management of High blood pressure

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB00629">DrugBank DB00629</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| guanabenz | parent | 231.08 | C8H8Cl2N4 | DrugBank | [3517](https://pubchem.ncbi.nlm.nih.gov/compound/3517) | VanLieshout_2023_PAGE |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="paediatric" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [VanLieshout_2023_PAGE_reference](drugs/drug_guanabenz/Guanabenz_VanLieshout2023_reference.md) | — | 1-compartment (no model) | 0 | Bart van Lieshout et al., Population pharmacokinetic analysis of…, PAGE (2023) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [VanLieshout_2023_PAGE_blood_pressure](drugs/drug_guanabenz/pd_VanLieshout_2023_PAGE_blood_pressure.md) | blood pressure ← guanabenz · inhibition effect | — | Bart van Lieshout et al., Population pharmacokinetic analysis of…, PAGE (2023) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [VanLieshout_2023_PAGE_heart_rate](drugs/drug_guanabenz/pd_VanLieshout_2023_PAGE_heart_rate.md) | heart rate ← guanabenz · inhibition effect | — | Bart van Lieshout et al., Population pharmacokinetic analysis of…, PAGE (2023) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [VanLieshout_2023_PAGE_temperature](drugs/drug_guanabenz/pd_VanLieshout_2023_PAGE_temperature.md) | temperature ← guanabenz · inhibition effect | — | Bart van Lieshout et al., Population pharmacokinetic analysis of…, PAGE (2023) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=guanabenz).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| absorption | small intestine | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| metabolism | liver | `CYP1A2` substrate | DrugBank actor |

<sub>Actors without a tissue in the table: ADRA2A (target), ADRA2B (binder).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 08:53 | 1:07 | 0/1/0 | 3/0/0 | 0/0/0 | 33,990/10,003 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 79 matched, 58 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `VanLieshout_2023_PAGE.pdf` | Bart van Lieshout et al., Population pharmacokinetic analysis of…, PAGE (2023) | popPK | 10 |  |  | The paper provides a full population PK model for guanabenz in humans with explicit numeric values for CL, V, and Ka in the results section. |

<sub>queue written 2026-12-07 08:52 UTC</sub>


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bguanabenz%5D&amp;body=Drug%3A%20guanabenz%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_guanabenz%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 08:52 UTC</sub>
