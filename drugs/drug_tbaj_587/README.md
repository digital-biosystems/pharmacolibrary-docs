<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;tbaj-587&quot;}]"></div>

# tbaj-587

- **generic name:** tbaj-587
- **ATC codes:** none (no WHO ATC code)
- **DrugBank:** none · **PubChem:** none
- **groups:** not captured

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| M2 | metabolite | — (mass units only) | — | — | — | — |
| M3 | metabolite | — (mass units only) | — | — | — | — |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite (an abstract prints pa…</sub><br><sub>blocking: disposition incomplete — only clearance/elimination extracted — the engineer ne…</sub> | [Leding_2025_PAGE_reference](drugs/drug_tbaj_587/Tbaj587_Leding2025_reference.md) | — | general linear (no model) | 1 | Albin Leding et al., Early phase 2a dose recommendation for…, PAGE (2025) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states central_m3, peripheral1_m3, peripheral…</sub> | [Leding_2026_nlmixr2lib](drugs/drug_tbaj_587/Tbaj587_Leding2026_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Leding (2026) | — |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span> | [Grandoni_2022_PAGE_F](drugs/drug_tbaj_587/pd_Grandoni_2022_PAGE_F.md) | fast-growing bacteria (F) subpopulation biomarker turnover ← TBAJ-587 | — | Silvia Grandoni et al., Antitubercular effects of TBAJ-587 a ne…, PAGE (2022) | — |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span> | [Grandoni_2022_PAGE_S](drugs/drug_tbaj_587/pd_Grandoni_2022_PAGE_S.md) | slow-growing bacteria (S) subpopulation biomarker turnover ← TBAJ-587 | — | Silvia Grandoni et al., Antitubercular effects of TBAJ-587 a ne…, PAGE (2022) | — |

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 11:11 | 0:17 | 2/0/0 | 2/0/0 | 0/0/0 | 7,954/2,586 | einfracz / qwen3.8-27b | 0 | 0/0 | 0/0 | 1 |

## Coverage

- **PubMed hits:** 0 matched, 0 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 2  ·  extracted 0  ·  needs review 2  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Grandoni_2022_PAGE.pdf` | Silvia Grandoni et al., Antitubercular effects of TBAJ-587 a ne…, PAGE (2022) | popPK | 9 |  |  | The paper is a pharmacokinetic and antibacterial modeling study for tbaj_587, but specific quantitative disposition parameters (CL, V, Q) are not listed in the text; only in vivo exposure ($C_{ss,avg}$) and efficacy parameters (IC50, Emax) are provided, with PK model details likely in supplementary material or figures. |

<sub>queue written 2026-12-07 11:11 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Boaretti_2026_PAGE | relevant | 8 | 0 | The paper describes a population PK/PBPK model for TBAJ-587 in rabbits and reports that parameter estimates (including clearance and absorption rates) were generated, but the specific numeric values are not present in the provided text. |
| popPK | Ernest_2022_PAGE | relevant | 9 | 1 | The study describes a pharmacokinetic model for TBAJ-587 in rabbits, but the specific quantitative parameter values (CL, V, etc.) are not listed in the text; the abstract only summarizes concentration outcomes and model descriptions. |
| popPK | Grandoni_2022_PAGE | relevant | 9 | 2 | The paper is a pharmacokinetic and antibacterial modeling study for tbaj_587, but specific quantitative disposition parameters (CL, V, Q) are not listed in the text; only in vivo exposure ($C_{ss,avg}$) and efficacy parameters (IC50, Emax) are provided, with PK model details likely in supplementary material or figures. |
| popPK | Leding_2026_PAGE | irrelevant | 2 | 0 | The paper focuses on translational pharmacodynamic (PD) modeling and efficacy prediction, using PK data from a separate reference without reporting specific quantitative PK parameter values (CL, V, Q) in the provided text. |
| popPK | Yang_2024_PAGE | irrelevant | 1 | 0 | This is a translational modeling poster describing the prediction of clinical efficacy using mouse PK data and a referenced human PK model, but it does not report any specific quantitative population pharmacokinetic parameter values (e.g., CL, V) for TBAJ-587. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btbaj_587%5D&amp;body=Drug%3A%20tbaj_587%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tbaj_587%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-07 03:21 UTC</sub>
