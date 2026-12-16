<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Betamethasone phosphate&quot;,&quot;href&quot;:&quot;drugs/drug_betamethasone_phosphate/&quot;},{&quot;label&quot;:&quot;Krzyzanski_2021 \u00b7 estimate_rse_of_typical_value&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Betamethasone phosphate — `BetamethasonePhosphate_Krzyzanski2021_estimate_rse_of_typica`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Betamethasone phosphate" model-id="BetamethasonePhosphate_Krzyzanski2021_estimate_rse_of_typica" status="rejected" stale="false" population="healthy nonpregnant Indian women" measured-compound="betamethasone" parameterization="apparent" topology="general_linear"></div>

## Citation
Krzyzanski W, Milad MA, Jobe AH, Peppard T, Bies RR, Jusko WJ. Population pharmacokinetic modeling of intramuscular and oral dexamethasone and betamethasone in Indian women. Journal of pharmacokinetics and pharmacodynamics 48(2):261–272 (2021).
  ·  DOI: [10.1007/s10928-020-09730-z](https://doi.org/10.1007/s10928-020-09730-z)

## Population and dosing

**Population:** healthy nonpregnant Indian women · condition healthy · age group adult · n = 48.

**Dosing:** 6 mg, im, single.

**Dosed compound ≠ measured compound:** dosed betamethasone phosphate, measured betamethasone.

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** CLm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="clm_f_betamethasone v1_betamethasone kabs_betamethasone fr_betamethasone q_betamethasone v2_betamethasone"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| CL/FIM, L/h | CLm/F | 9.29 | L/h | 4.4 |
| Vp/FIM, L | V1 | 51.3 | L | 4.4 |
| kaIM, 1/h | kabs | 0.460 | 1/h | 8.8 |
| Fr | FR | 1.04 |  | 5.3 |
| CLD/FIM, L/h | Q | 0.538 | L/h | 4.1 |
| VT/FIM, L | V2 | 5.06 | L | 4.7 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_betamethasone_phosphate/BetamethasonePhosphate_Krzyzanski2021_estimate_rse_of_typica/BetamethasonePhosphate_Krzyzanski2021_estimate_rse_of_typica_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.762). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on `parameters[cl/fim].parameter_id`: this record has Q351, the second reading Q27; it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| CL/FIM, L/h | `Q351` · CLm/F | 9.29 | L/h | 2.581e-06 | m3/s | l/h | 4.4 | exact (1) | Tab4:row1:col2, Krzyzanski_2021_table_3:row0:col2 |
| Vp/FIM, L | `Q63` · V1 | 51.3 | L | 0.0513 | m3 | l | 4.4 | exact (1) | Tab4:row2:col2, Krzyzanski_2021_table_3:row1:col2 |
| kaIM, 1/h | `Q49` · kabs | 0.460 | 1/h | 0.0001278 | 1/s | 1/h | 8.8 | exact (1) | Tab4:row3:col2, Krzyzanski_2021_table_3:row2:col2 |
| Fr | `Q43` · FR | 1.04 |  | 0.0104 |  |  | 5.3 | exact (1) | Tab4:row6:col2, Krzyzanski_2021_table_3:row4:col2 |
| CLD/FIM, L/h | `Q30` · Q | 0.538 | L/h | 1.494e-07 | m3/s | l/h | 4.1 | exact (1) | Tab4:row8:col2, Krzyzanski_2021_table_3:row5:col2 |
| VT/FIM, L | `Q64` · V2 | 5.06 | L | 0.00506 | m3 | l | 4.7 | exact (1) | Tab4:row9:col2, Krzyzanski_2021_table_3:row6:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q49 ('kaIMa, 1/h', value '0.00638') — already have one for this compound
- dropped duplicate Q49 ('kaPO, 1/h', value '0.936') — already have one for this compound
- 'Fr' → Q43: printed without a unit and above 1 — read as a percentage
- dropped unlinked row (NIL): 'Fra' — extend the ontology if this is a real PK parameter (source ['Tab4:row7:col2'])
- metabolite betamethasone: Q22→Q351 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=betamethasone
- topology: transfer parameter unlinked (Q100) — add Kfm/formation-rate/rate-constant to the ontology; routing to review
- template fit: none — only the metabolite is modelled — no parent compartment
- status held at "Needs review" — not promoted
- population split: 'estimate (%rse) of typical value' subgroup of Krzyzanski_2021 (paper reports 2 populations: estimate (%rse) of typical value, estimate (%rse) of variance)
- row roles (LLM): model_class=compartmental; 10/10 row label(s) assigned, 14 linked by role
- review gap-fill skipped: this record measures 'betamethasone', not betamethasone_phosphate — the review values are the parent's

**Extraction notes:**
- table Tab4: unparsed_numeric_cell
- table Krzyzanski_2021_table_3: unparsed_numeric_cell
- companion parameter table 3 transcribed (9 record(s))
- LLM selected parameter table(s) 3, 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.762 (16/21 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl/fim].parameter_id` | Q351 | Q27 | mismatch |
| `gpt-oss-120b` | `parameters[cld/fim].parameter_id` | Q30 | Q69 | mismatch |
| `gpt-oss-120b` | `parameters[fra]` |  | 0.819 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vp/fim].parameter_id` | Q63 | Q82 | mismatch |
| `gpt-oss-120b` | `parameters[vt/fim].parameter_id` | Q64 | Q76 | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Tab4:row8:col2', 'Krzyzanski_2021_table_3:row5:col2'] |
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['Tab4:row1:col2', 'Krzyzanski_2021_table_3:row0:col2'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Tab4:row3:col2', 'Krzyzanski_2021_table_3:row2:col2'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Tab4:row2:col2', 'Krzyzanski_2021_table_3:row1:col2'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Tab4:row9:col2', 'Krzyzanski_2021_table_3:row6:col2'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | fail | ontology-linked transfer parameter on every edge | ['none', 'none', 'none'] |  |
| C9_phys_window_Q63 | pass | volume within physiological range | 51.3 L | ['Tab4:row2:col2', 'Krzyzanski_2021_table_3:row1:col2'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 5.06 L | ['Tab4:row9:col2', 'Krzyzanski_2021_table_3:row6:col2'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Models

<p>Downloads unavailable: the record is <b>rejected</b>. Previously generated model archives are removed.</p>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbetamethasone_phosphate%5D%20BetamethasonePhosphate_Krzyzanski2021_estimate_rse_of_typica&amp;body=Drug%3A%20betamethasone_phosphate%0ARecord%3A%20BetamethasonePhosphate_Krzyzanski2021_estimate_rse_of_typica%0APaper%3A%20Krzyzanski_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_betamethasone_phosphate%2FBetamethasonePhosphate_Krzyzanski2021_estimate_rse_of_typica%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-11 22:23 UTC</sub>
