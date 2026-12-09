<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N06D&quot;,&quot;href&quot;:&quot;atc/N06D.md&quot;},{&quot;label&quot;:&quot;aducanumab&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Aducanumab_Kandadi2022_nlmixr2lib&quot;,&quot;label&quot;:&quot;Kandadi_2022_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_aducanumab/Aducanumab_Kandadi2022_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Aducanumab_Kandadi2018_reference&quot;,&quot;label&quot;:&quot;Kandadi_2018_ACoP_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_aducanumab/Aducanumab_Kandadi2018_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Kandadi_2022_SUVR&quot;,&quot;label&quot;:&quot;Kandadi_2022 \u00b7 SUVR&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_aducanumab/pd_Kandadi_2022_SUVR.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

# aducanumab

- **generic name:** aducanumab
- **ATC codes:** `N06DX03`
- **DrugBank:** [DB12274](https://go.drugbank.com/drugs/DB12274) · **PubChem:** none
- **groups:** approved, investigational

## About

Aducanumab is a monoclonal antibody anti-dementia drug indicated for Alzheimer's disease. It is administered via intravenous infusion. Biogen abandoned the drug for financial reasons after it was approved in the United States.

<small>Summary written by `qwen3.8-27b` from [Wikidata Q15708278](https://www.wikidata.org/wiki/Q15708278), [Wikipedia](https://en.wikipedia.org/wiki/Aducanumab?oldid=1384988284) (CC BY-SA 4.0), DrugBank's routes and dosage forms, the WHO ATC classification and the EMA medicines list; not checked by a person.</small>

## Start here

> **Kandadi_2022_nlmixr2lib** — <span class="pk-badge pk-badge--green">Reproduces with caveats</span> Early Alzheimer's disease (80% mild cognitive impairment due to AD) in the phase III ENGAGE (221AD301) and EMERGE (221AD302) trials; prodromal or mild AD in PRIME (221AD103); mild to moderate AD in 221AD101 and in the Japanese PROPEL (221AD104) study, n = 2961. [Run it in the simulator](drugs/drug_aducanumab/Aducanumab_Kandadi2022_nlmixr2lib.md?tab=Simulation) · [record](drugs/drug_aducanumab/Aducanumab_Kandadi2022_nlmixr2lib.md)

<sub>Chosen automatically: the best-status record that runs in the browser, preferring a healthy, human population and values taken from the paper.</sub>

## Parameters across studies

<div class="pk-forest-row"><svg class="pk-forest" xmlns="http://www.w3.org/2000/svg" width="560" height="80" viewBox="0 0 560 80" role="img" aria-label="CL across studies"><text x="190" y="14" font-size="12" font-weight="600">CL (L/h, log scale)</text><line x1="190.0" y1="18" x2="190.0" y2="58" stroke="#ddd"/><text x="190.0" y="72" font-size="10" text-anchor="middle">0.01</text><line x1="540.0" y1="18" x2="540.0" y2="58" stroke="#ddd"/><text x="540.0" y="72" font-size="10" text-anchor="middle">0.1</text><text x="184" y="34.0" font-size="11" text-anchor="end">Kandadi_2022 · CL</text><circle cx="279.6" cy="30.0" r="4" fill="#66bb6a"><title>Kandadi_2022 · CL: 0.01803 L/h</title></circle><text x="184" y="50.0" font-size="11" text-anchor="end">Kandadi_2018_ACoP · CL</text><circle cx="281.0" cy="46.0" r="4" fill="#ef6c00"><title>Kandadi_2018_ACoP · CL: 0.0182 L/h</title></circle></svg></div>

<sub>One dot per record, coloured by status; values converted from the record's SI value to one unit per parameter. Rejected records are left out.</sub>

## popPK records

| status | detail | model | model structure | params | citation | doi |
|---|---|---|---|---|---|---|
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Reproduces with caveats" data-sim="yes"></span><span class="pk-badge pk-badge--green">Reproduces with caveats</span><br><sub>caveat: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.</sub> | [Kandadi_2022_nlmixr2lib](drugs/drug_aducanumab/Aducanumab_Kandadi2022_nlmixr2lib.md) | ▶ model + simulator | 2-compartment, IV | 4 | Kandadi Muralidharan K et al., Population pharmacokinetics and standar…, CPT: pharmacometrics & syst… (2022) | [10.1002/psp4.12728](https://doi.org/10.1002/psp4.12728) |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: missing key parameters — none reported by this paper</sub> | [↳ reference](drugs/drug_aducanumab/Aducanumab_Kandadi2022_reference.md) | — | parent + metabolite (no model) | 0 (+4 cov.) |  |  |
| <span class="pk-rf" hidden data-species="human" data-age="adult" data-status="Needs review" data-sim="yes"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: T1_t_half_terminal</sub> | [Kandadi_2018_ACoP_reference](drugs/drug_aducanumab/Aducanumab_Kandadi2018_reference.md) | ▶ model + simulator | 1-compartment, IV | 4 | Kumar Kandadi et al., Population Pharmacokinetics of Aducanum… (2018) | — |
| <span class="pk-rf" hidden data-species="unknown" data-age="unknown" data-status="Needs review" data-sim="no"></span><span class="pk-badge pk-badge--orange">Needs review</span><br><sub>blocking: missing key parameters — none reported by this paper</sub><br><sub>blocking: nlmixr2lib_structure_unsupported: states app_plasma, bace_plasma, app_bace_plas…</sub> | [Lin_2022_nlmixr2lib_qsp](drugs/drug_aducanumab/Aducanumab_Lin2022_nlmixr2lib_qsp.md) | — | nonlinear / manual (no model) | 0 | Lin (2022) | — |
| <span class="pk-rf" hidden data-species="human" data-age="unknown" data-status="Rejected" data-sim="no"></span><span class="pk-badge pk-badge--red">Rejected</span><br><sub>blocking: C8 unreachable/orphan compartment or unlinked metabolite</sub> | [Lim_2025_reference](drugs/drug_aducanumab/Aducanumab_Lim2025_reference.md) | — | 2-compartment (no model) | 3 | Lim S et al., Sex differences in efficacy/safety of a…, Translational and clinical… (2025) | [10.12793/tcp.2025.33.e19](https://doi.org/10.12793/tcp.2025.33.e19) |

## Pharmacodynamics (PD)

| status | detail | about | model | citation | doi |
|---|---|---|---|---|---|
| <span class="pk-badge pk-badge--blue">Simulated</span> | [Kandadi_2022_SUVR](drugs/drug_aducanumab/pd_Kandadi_2022_SUVR.md) | composite SUVR ← aducanumab · indirect response — drug stimulates the loss of composite SUVR | ▶ model + simulator | Kandadi Muralidharan K et al., Population pharmacokinetics and standar…, CPT: pharmacometrics & syst… (2022) | [10.1002/psp4.12728](https://doi.org/10.1002/psp4.12728) |
| <span class="pk-badge pk-badge--neutral">Not simulated</span> | [VanMaanen_2025_PAGE_SUVR_Centiloid](drugs/drug_aducanumab/pd_VanMaanen_2025_PAGE_SUVR_Centiloid.md) | amyloid plaque ← aducanumab · indirect response — drug stimulates the loss of amyloid plaque | — | Eline Van Maanen et al., Joint Exposure-Response Analysis of PET…, PAGE (2025) | — |
| <span class="pk-badge pk-badge--blue">Simulated</span> | [van_2025_CL](drugs/drug_aducanumab/pd_van_2025_CL.md) | amyloid plaque burden ← aducanumab · indirect response — drug stimulates the production of amyloid plaque burden | model (no simulator) | van Maanen E et al., Modeling amyloid plaque turnover dynami…, Alzheimer's & dementia (New… (2025) | [10.1002/trc2.70169](https://doi.org/10.1002/trc2.70169) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Muralidharan_2022_ARIA_E](drugs/drug_aducanumab/pd_Muralidharan_2022_ARIA_E.md) | first incidence of ARIA-E ← aducanumab · time-to-event model | — | Muralidharan KK et al., A Time-to-Event Exposure-Response Model…, Journal of clinical pharmac… (2022) | [10.1002/jcph.2047](https://doi.org/10.1002/jcph.2047) |
| <span class="pk-badge pk-badge--orange">Needs review</span> | [Muralidharan_2022_ARIA_E_2](drugs/drug_aducanumab/pd_Muralidharan_2022_ARIA_E_2.md) | time to ARIA-E resolution ← aducanumab · time-to-event model | — | Muralidharan KK et al., A Time-to-Event Exposure-Response Model…, Journal of clinical pharmac… (2022) | [10.1002/jcph.2047](https://doi.org/10.1002/jcph.2047) |

## ADME sites

Tissue mappings from DrugBank molecular actors and paper-derived PGx genes. Compare drugs in [Sites & interactions](sites?drugs=aducanumab).

| process | tissue | actors (role) | evidence |
|---|---|---|---|

<sub>Actors without a tissue in the table: APP (target).</sub>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

<details class="pk-pipeline"><summary>Pipeline details</summary>

## Extraction summary

| extracted at | time | popPK e/r/o | PD e/r/o (paper) | PGx e/r/o | tokens in/out | LLM | papers | GROBID/JATS | OA/non-OA | NONMEM |
|---|---|---|---|---|---|---|---|---|---|---|
| 2026-12-08 05:03 | 0:01 | 3/2/0 | 5/0/0 | 0/0/0 | 1,273/88 | einfracz / qwen3.8-27b | 3 | 0/3 | 3/0 | 0 |

## Coverage

- **PubMed hits:** 6 matched, 6 returned
- **screened:** 2  ·  **relevant:** 2
- **records:** 5  ·  extracted 1  ·  needs review 2  ·  rejected 2  ·  stale 0
- **scholar-agent fallback query used:** not captured

## Screened and excluded

| domain | paper | verdict | relevance | extractability | reason |
|---|---|---|---|---|---|
| popPK | Frey_2016_PAGE | irrelevant | 4 | 0 | The study focuses on gantenerumab dosing using a PK/PD meta-analysis where aducanumab data is used as external input, but no quantitative PK parameters for aducanumab are reported in the evidence. |
| popPK | Lim_2025 | relevant | 6 | 4 | Review citing population PK models of aducanumab with some numeric covariate effects (CL +13.4%, V1 +14.6%, V2 +12.9% in males), but full parameter values live in cited references/supplementary material. |
| popPK | Monine_2018_ACoP | relevant | 4 | 1 | The paper reports a population PK model for aducanumab (human Phase 1 data), but the evidence only contains a relative clearance ratio (2-3x) and AUC ratio, lacking absolute numeric values for CL, V, or t1/2. |
| popPK | Muralidharan_2022 | irrelevant | 3 | 0 | This is an exposure-response safety (ARIA-E) time-to-event model using aducanumab concentrations, not a PK disposition model; no numeric PK parameters (CL, V, half-life) appear in the evidence. |
| popPK | van_2025 | irrelevant | 2 | 2 | This is a plaque-turnover exposure-response model, not a PK model; aducanumab is only one of several mAbs with a plaque-elimination slope, and no aducanumab PK parameters (CL, V, half-life) are reported; detailed values live in supplementary tables not provided. |


</details>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Baducanumab%5D&amp;body=Drug%3A%20aducanumab%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_aducanumab%2F%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this page</a></sub>  
<sub>Pharmacolibrary · newest extraction 2026-12-08 05:02 UTC</sub>
