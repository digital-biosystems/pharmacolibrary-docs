<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;S01L&quot;,&quot;href&quot;:&quot;atc/S01L.md&quot;},{&quot;label&quot;:&quot;faricimab&quot;}]"></div>

# faricimab

- **generic name:** faricimab
- **ATC codes:** `S01LA09`
- **DrugBank:** [DB15303](https://go.drugbank.com/drugs/DB15303) · **PubChem:** none
- **groups:** approved, investigational

## About

It is given as an intravitreal injection directly into the eye by an ophthalmologist. The drug is authorised in the European Union and widely used for these ophthalmic conditions.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q60785557](https://www.wikidata.org/wiki/Q60785557), [Wikipedia](https://en.wikipedia.org/wiki/Faricimab?oldid=1337497391) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C5 dimension mismatch on a structural parameter — unit dimension conflicts with…</sub><br><sub>blocking: C9 clearance/volume outside physiological window (implausible magnitude — unit/…</sub> | [Diack_2024_2_reference](drugs/drug_faricimab/Faricimab_Diack2024v2_reference.md) | — | 1-compartment (no model) | 5 (+2 cov.) | Diack C et al., Ocular Pharmacokinetics of Faricimab Fo…, Translational vision scienc… (2024) | [10.1167/tvst.13.11.14](https://doi.org/10.1167/tvst.13.11.14) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Diack_2024_PAGE_Ang_2](drugs/drug_faricimab/pd_Diack_2024_PAGE_Ang_2.md) | Ang-2 AH concentrations ← faricimab VH · indirect response — drug inhibits the production of Ang-2 AH concentrations | — | Cheikh Diack et al., Ocular Pharmacodynamics of Intravitreal…, PAGE (2024) | — |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Diack_2024_PAGE_VEGF_A](drugs/drug_faricimab/pd_Diack_2024_PAGE_VEGF_A.md) | VEGF-A AH concentrations ← faricimab VH · indirect response — drug inhibits the production of VEGF-A AH concentrations | — | Cheikh Diack et al., Ocular Pharmacodynamics of Intravitreal…, PAGE (2024) | — |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=faricimab).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: ANGPT2 (target), VEGFA (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-07 06:09 | 0:18 | 0/1/0 | 2/0/0 | 0/0/0 | 10,845/3,172 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 7 matched, 7 returned
- **screened:** 1  ·  **relevant:** 1
- **records:** 1  ·  extracted 0  ·  needs review 0  ·  rejected 1  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Full-text requests

_1 abstract-screened relevant papers lack full text. Retrieve via the DOI, save to `papers/` as `&lt;save as&gt;.pdf`, and rerun extraction._

| save as | citation | domain | score | DOI | PubMed | why wanted |
|---|---|---|---|---|---|---|
| `Diack_2024_PAGE.pdf` | Cheikh Diack et al., Ocular Pharmacodynamics of Intravitreal…, PAGE (2024) | popPK | 5 |  |  | The paper describes a population PK model and reports only a single qualitative half-life value (7.5 days) without the specific numeric clearance, volume, or intercompartmental clearance parameters required for quantitative disposition extraction. |

<sub>queue written 2026-12-07 06:09 UTC</sub>

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Diack_2024 | irrelevant | 2 | 1 | The paper describes a pharmacodynamic (PD) model of biomarkers (Ang-2, VEGF-A) rather than reporting quantitative pharmacokinetic (PK) parameters (CL, V, t1/2) for faricimab itself, which it references from a separate submitted manuscript. |
| popPK | Diack_2024_PAGE | irrelevant | 5 | 1 | The paper describes a population PK model and reports only a single qualitative half-life value (7.5 days) without the specific numeric clearance, volume, or intercompartmental clearance parameters required for quantitative disposition extraction. |
| popPK | Egger_2026 | irrelevant | 0 | 0 | The study reports clinical efficacy outcomes (visual acuity, retinal thickness, treatment intervals) for faricimab in nAMD, but does not report any pharmacokinetic parameters (clearance, volume, half-life, or population PK model). |
| popPK | Tanaka_2026 | irrelevant | 0 | 0 | This is a clinical study investigating local macular hemodynamic changes (blood flow) and anatomy, not a pharmacokinetic study reporting quantitative disposition parameters like clearance or volume. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfaricimab%5D&amp;body=Drug%3A%20faricimab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_faricimab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-10-07 21:17 UTC</sub>
