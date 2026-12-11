<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Cabamiquine&quot;}]"></div>

# Cabamiquine

- **generic name:** Cabamiquine
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB21477](https://go.drugbank.com/drugs/DB21477) · **PubChem:** none
- **molar mass:** 462.569 g/mol (C27H31FN4O2) — DrugBank
- **groups:** investigational

## About

**Description.** Cabamiquine is a small molecule drug. Cabamiquine is under investigation in clinical trial NCT05974267 (Efficacy, Safety, and PK of M5717 in Combination With Pyronaridine as Chemoprevention in Adults and Adolescents With Asymptomatic Plasmodium Falciparum Infection (CAPTURE-2)). Cabamiquine has a monoisotopic molecular weight of 462.24 Da.

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB21477">DrugBank DB21477</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| cabamiquine | parent | 462.569 | C27H31FN4O2 | DrugBank | — | Courlet_2023 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states gallbladder, kill_onset, parasite_live…</sub> | [Courlet_2023_nlmixr2lib](drugs/drug_cabamiquine/Cabamiquine_Courlet2023_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Courlet P et al., Semi-mechanistic population pharmacokin…, Antimicrobial agents and ch… (2023) | [10.1128/aac.00891-23](https://doi.org/10.1128/aac.00891-23) |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states gallbladder</sub> | [↳ nlmixr2lib_pk](drugs/drug_cabamiquine/Cabamiquine_Courlet2023_nlmixr2lib_pk.md) | — | nonlinear / manual (no model) | 0 |  |  |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 08:11 | 0:01 | 2/0/0 | 0/0/0 | 0/0/0 | 5,152/102 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 7 matched, 7 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Courlet_2023_PAGE | irrelevant | 2 | 0 | The paper focuses on PK/PD modeling of antimalarial efficacy (MICs, success rates) and does not report quantitative population pharmacokinetic disposition parameters (CL, V, etc.) for cabamiquine in the provided text. |
| popPK | Wicha_2023_PAGE | irrelevant | 0 | 0 | The paper describes an in vitro pharmacodynamic (PD) study assessing parasite kinetics and drug interactions, not a pharmacokinetic (PK) study measuring disposition parameters like clearance or volume. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcabamiquine%5D&amp;body=Drug%3A%20cabamiquine%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cabamiquine%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
