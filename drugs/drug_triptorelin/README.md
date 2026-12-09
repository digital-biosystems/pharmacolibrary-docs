<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L02A&quot;,&quot;href&quot;:&quot;atc/L02A.md&quot;},{&quot;label&quot;:&quot;triptorelin&quot;}]"></div>

# triptorelin

- **generic name:** triptorelin
- **ATC codes:** `L02AE04`
- **DrugBank:** [DB06825](https://go.drugbank.com/drugs/DB06825) · **PubChem:** [CID 25074470](https://pubchem.ncbi.nlm.nih.gov/compound/25074470)
- **molar mass:** 1311.473 g/mol (C64H82N18O13) — DrugBank
- **groups:** approved, investigational, vet_approved

## About

Triptorelin is a gonadotropin-releasing hormone agonist used to treat conditions such as endometriosis, uterine fibroids, prostate cancer, and precocious puberty. It is administered by intramuscular or subcutaneous injection, often as extended-release formulations.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q1992452](https://www.wikidata.org/wiki/Q1992452), [Wikipedia](https://en.wikipedia.org/wiki/Triptorelin?oldid=1379866552) (CC BY-SA 4.0), DrugBank's routes and dosage forms and the WHO ATC classification; not checked by a person.</small>

## Molecular properties

> Molar masses support mass–molar conversion and metabolite stoichiometry. Sources: DrugBank (parent), reported values or identity-matched PubChem entries (metabolites).

| molecule | role | molar mass (g/mol) | formula | source | PubChem | records |
|---|---|---|---|---|---|---|
| triptorelin | parent | 1311.47 | C64H82N18O13 | DrugBank | [25074470](https://pubchem.ncbi.nlm.nih.gov/compound/25074470) | Müller_1997, Tornøe_2007 |

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: model_quarantined: core parameter(s) left to base-class default: Cl</sub> | [Müller_1997_group_i](drugs/drug_triptorelin/Triptorelin_Mller1997_group_i.md) | held back | 1-compartment, IV | 7 | Müller FO et al., Pharmacokinetics of triptorelin after i…, British journal of clinical… (1997) | [10.1046/j.1365-2125.1997.t01-1-00592.x](https://doi.org/10.1046/j.1365-2125.1997.t01-1-00592.x) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: model_quarantined: core parameter(s) left to base-class default: Cl</sub> | [↳ group_ii](drugs/drug_triptorelin/Triptorelin_Mller1997_group_ii.md) | held back | 1-compartment, IV | 7 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: model_quarantined: core parameter(s) left to base-class default: Cl</sub> | [↳ group_iii](drugs/drug_triptorelin/Triptorelin_Mller1997_group_iii.md) | held back | 1-compartment, IV | 7 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: model_quarantined: core parameter(s) left to base-class default: Cl</sub> | [↳ group_iv](drugs/drug_triptorelin/Triptorelin_Mller1997_group_iv.md) | held back | 1-compartment, IV | 7 |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states transit1, feedback, lhpool, lh, testos…</sub> | [Tornøe_2007_nlmixr2lib](drugs/drug_triptorelin/Triptorelin_Torne2007_nlmixr2lib.md) | — | nonlinear / manual (no model) | 0 | Tornøe CW et al., Population pharmacokinetic/pharmacodyna…, British journal of clinical… (2007) | [10.1111/j.1365-2125.2006.02820.x](https://doi.org/10.1111/j.1365-2125.2006.02820.x) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [Romero_2012_TST](drugs/drug_triptorelin/pd_Romero_2012_TST.md) | testosterone ← triptorelin · target-mediated drug disposition | — | Romero E et al., Pharmacokinetic/pharmacodynamic model o…, The Journal of pharmacology… (2012) | [10.1124/jpet.112.195560](https://doi.org/10.1124/jpet.112.195560) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=triptorelin).

| process | tissue | actors (role) | evidence |
|---|---|---|---|
| metabolism | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | kidney | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |
| excretion | liver | <sub>named in DrugBank's ADME text</sub> | DrugBank ADME |

<sub>Actors without a tissue in the table: GNRHR (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 06:26 | 0:01 | 5/0/0 | 1/0/0 | 0/0/0 | 3,865/100 | einfracz / qwen3.8-27b | 1 | 1/0 | 1/0 | 0 |

## Coverage

- **PubMed hits:** 9 matched, 9 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 5  ·  extracted 0  ·  needs review 5  ·  rejected 0  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | IrurzunArana_2018_ACoP_2 | irrelevant | 3 | 0 | The study focuses on optimizing drug delivery for testosterone effects (PKPD) and does not report quantitative disposition parameters (CL, V, Q, ka) for triptorelin itself. |
| popPK | Janda_2012_PAGE | relevant | 6 | 2 | The paper discusses a semi-mechanistic PK/PD model for triptorelin and mentions derived plasma concentration targets (e.g., 6 ng/mL), but lacks a full quantitative population-PK parameter list (CL, V, Q, ka) and relies on previous citations for the model structure. |
| popPK | Janda_2013_PAGE | relevant | 5 | 0 | The paper describes a mechanistic PK/PD model for triptorelin and its effect on testosterone in humans, but the specific numeric disposition parameter values (CL, V, etc.) are cited from a previous reference [1] or generated computationally, and are not listed in the provided text. |
| popPK | Kwok_2015 | irrelevant | 0 | 0 | The study is an in vitro cytotoxicity investigation reporting EC50 values for cell killing, not pharmacokinetic disposition parameters (CL, V, ka) or PK models for triptorelin. |
| popPK | Larivière_2008 | irrelevant | 0 | 0 | The paper is an in vitro mechanistic study of intracellular signaling (cAMP pathway) in gonadotrope cells, reporting no pharmacokinetic parameters for triptorelin. |
| popPK | Melado_2026 | irrelevant | 0 | 0 | The study compares IVF clinical outcomes using triptorelin as a trigger agent and does not report any pharmacokinetic parameters. |
| popPK | Romero_2011_PAGE | relevant | 6 | 0 | This is a pharmacometric study design paper for triptorelin in humans, but it contains no numeric PK parameter values (CL, V, etc.), focusing only on sample reduction efficiency. |
| popPK | Romero_2011_PAGE_2 | relevant | 9 | 2 | The paper describes a population PK/PD model for triptorelin, but the specific numeric parameter values (CL, V, etc.) are not explicitly listed in the provided text, only derived thresholds and qualitative model features are reported. |
| popPK | Romero_2012 | relevant | 9 | 2 | The study describes a population PK/PD model for triptorelin, but the specific quantitative PK parameters (CL, V, etc.) are not listed in the provided text, only PK/PD constants and a minimal concentration threshold. |
| popPK | Tornøe_2007 | irrelevant | 3 | 2 | The study reports PK/PD parameters for LH and testosterone, with triptorelin serving only as a stimulant in the mechanistic model of the HPG axis; triptorelin's own clearance or volume parameters are not reported in the provided evidence. |
| popPK | Wang_2026 | relevant | 9 | 2 | The paper reports a population PK model for triptorelin with allometric scaling exponents, but the specific numeric parameter values (CL, V, Q, ka estimates) are not explicitly listed in the provided text. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btriptorelin%5D&amp;body=Drug%3A%20triptorelin%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_triptorelin%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-06 22:08 UTC</sub>
