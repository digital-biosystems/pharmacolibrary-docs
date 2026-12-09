<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Afabicin&quot;}]"></div>

# Afabicin

- **generic name:** Afabicin
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** [DB15268](https://go.drugbank.com/drugs/DB15268) · **PubChem:** none
- **molar mass:** 485.433 g/mol (C23H24N3O7P) — DrugBank
- **groups:** investigational

## About

**Description.** Afabicin is under investigation in clinical trial NCT03723551 (Study to Assess Safety, Tolerability and Efficacy of Afabicin in The Treatment of Participants With Bone or Joint Infection Due to Staphylococcus).

<p><small>Source: <a href="https://go.drugbank.com/drugs/DB15268">DrugBank DB15268</a> · <a href="https://creativecommons.org/licenses/by-nc/4.0/">CC BY-NC 4.0</a></small></p>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| afabicin | parent | 485.433 | C23H24N3O7P | DrugBank | — | Saporta_2024, Saporta_2026 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states afabicin_desphosphono, bact_s, bact_d,…</sub> | [Saporta_2024_nlmixr2lib_invitro](drugs/drug_afabicin/Afabicin_Saporta2024_nlmixr2lib_invitro.md) | — | nonlinear / manual (no model) | 0 | Saporta R et al., Model-based translation of results from…, The Journal of antimicrobia… (2024) | [10.1093/jac/dkae334](https://doi.org/10.1093/jac/dkae334) |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states afabicin_desphosphono, bact_s, bact_d,…</sub> | [↳ nlmixr2lib_invitro_mouse](drugs/drug_afabicin/Afabicin_Saporta2024_nlmixr2lib_invitro_mouse.md) | — | nonlinear / manual (no model) | 0 |  |  |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states prol, transit1, transit2, transit3, ci…</sub> | [Saporta_2026_nlmixr2lib_invitro_mouse](drugs/drug_afabicin/Afabicin_Saporta2026_nlmixr2lib_invitro_mouse.md) | — | nonlinear / manual (no model) | 0 | Saporta R et al., Model-based quantification of immune re…, Antimicrobial agents and ch… (2026) | [10.1128/aac.00959-25](https://doi.org/10.1128/aac.00959-25) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 0.90).">mouse</span> | [Saporta_2023_PAGE_bacterial_killing_dynamics](drugs/drug_afabicin/pd_Saporta_2023_PAGE_bacterial_killing_dynamics.md) | bacterial killing dynamics ← afabicin desphosphono · direct sigmoid Emax (Hill) effect | — | Raphaël Saporta et al., Translation of the in vitro antimicrobi…, PAGE (2023) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span> | [Saporta_2025_PAGE_CFU](drugs/drug_afabicin/pd_Saporta_2025_PAGE_CFU.md) | bacterial count ← afabicin · direct sigmoid Emax (Hill) effect | — | Raphaël Saporta et al., Model-based characterisation of antibio…, PAGE (2025) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 07:51 | 0:10 | 3/0/0 | 2/0/0 | 0/0/0 | 7,382/2,026 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 0 |

## Coverage

- **PubMed hits:** 4 matched, 4 returned
- **screened:** 0  ·  **relevant:** 0
- **records:** 3  ·  extracted 0  ·  needs review 3  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Saporta_2023_PAGE | irrelevant | 3 | 1 | The paper models in vitro antimicrobial PKPD for afabicin desphosphono and references a mouse PK model for afabicin, but the specific quantitative PK parameters (CL, V) for afabicin are not present in the provided evidence (referenced as 'previously developed' and likely in a separate source or not detailed here). |
| popPK | Saporta_2025_PAGE | relevant | 10 | 3 | The study is a population PK/PD modeling analysis of afabicin in mice and humans, but specific numeric PK parameter values (CL, V, Q, ka) are not explicitly listed in the text evidence, likely residing in the supplementary material or figures. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bafabicin%5D&amp;body=Drug%3A%20afabicin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_afabicin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary</sub>
