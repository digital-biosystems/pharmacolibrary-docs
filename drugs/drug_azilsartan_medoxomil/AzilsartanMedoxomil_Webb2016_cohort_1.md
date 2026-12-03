<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C09C&quot;,&quot;href&quot;:&quot;atc/C09C.md&quot;},{&quot;label&quot;:&quot;azilsartan medoxomil&quot;,&quot;href&quot;:&quot;drugs/drug_azilsartan_medoxomil/&quot;},{&quot;label&quot;:&quot;Webb_2016 \u00b7 cohort_1&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# azilsartan medoxomil — `AzilsartanMedoxomil_Webb2016_cohort_1`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q17 unit mg/kg ([mass]) vs [mass] * [time] / [length] ** 3; c8 unreachable/orphan compartment or unlinked metabolite.

<div class="pk-model-meta" hidden drug="azilsartan medoxomil" model-id="AzilsartanMedoxomil_Webb2016_cohort_1" status="rejected" stale="false" population="children and adolescents with hypertension and healthy adults" measured-compound="azilsartan" parameterization="apparent" topology="1C"></div>

## Citation
Webb NJ, Wells T, Tsai M, Zhao Z, Juhasz A, Dudkowski C. Single-dose pharmacokinetics and safety of azilsartan medoxomil in children and adolescents with hypertension as compared to healthy adults. European journal of clinical pharmacology 72(4):447-457 (2016).
  ·  DOI: [10.1007/s00228-015-1987-8](https://doi.org/10.1007/s00228-015-1987-8)

## Population and dosing

**Population:** children and adolescents with hypertension and healthy adults · condition hypertension · age group mixed.

**Dosing:** 20, 40, 60, 80 mg, oral, single.

**Dosed compound ≠ measured compound:** dosed azilsartan_medoxomil, measured azilsartan.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CLm,norm/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="auc_azilsartan cmax_azilsartan clm_norm_f_azilsartan v2_f_azilsartan cmax_m_ii"></div>

| label | parameter | value | unit |
|---|---|---|---|
| AUC0-∞, [ng⋅h/mL]/[mg/kg] | AUC∞ | 42276 | mg/kg |
| C max, [ng/mL]/[mg/kg] | Cmax | 5251 | ng/mL |
| CL/F, L/h/kg | CLm,norm/F | 0.02 | L/h/kg |
| Vz/F, L/kg | V2/F | 0.22 | L/kg |
| C max, [ng/mL]/[mg/kg | Cmax | 653 | ng/mL |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_azilsartan_medoxomil/AzilsartanMedoxomil_Webb2016_cohort_1/AzilsartanMedoxomil_Webb2016_cohort_1_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.615). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated (param-derived)</span></td><td>A model built from values the paper reported (a non-compartmental analysis, a review's typical values), not one it fitted: it runs and no check contradicts it, but it is not the paper's model. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q17 unit mg/kg ([mass]) vs [mass] * [time] / [length] ** 3; c8 unreachable/orphan compartment or unlinked metabolite.**

A reported unit could not be converted (AUC∞, Cmax and Cmax), so that value has no SI equivalent. None of the extracted parameters is azilsartan medoxomil's own; they describe azilsartan and M-II. Extracted — azilsartan: AUC∞ 4.23e+04 mg/kg, Cmax 5.25e+03 ng/mL, CLm,norm/F 0.02 L/h/kg, V2/F 0.22 L/kg; M-II: Cmax 653 ng/mL.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has azilsartan_medoxomil, the second reading azilsartan medoxomil; it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| AUC0-∞, [ng⋅h/mL]/[mg/kg] | `Q17` · AUC∞ | 42276 | mg/kg |  |  | mg/kg | llm_confirmed (0.6) | Tab1:row4:col1, Tab1:row4:col2, Tab1:row4:col3, Tab1:row4:col4, Tab1:row9:col1, Tab1:row9:col2, Tab1:row9:col3, Tab1:row9:col4 |
| C max, [ng/mL]/[mg/kg] | `Q32` · Cmax | 5251 | ng/mL |  |  | ng/ml | llm (0.6) | Tab1:row5:col1, Tab1:row5:col2, Tab1:row5:col3, Tab1:row5:col4 |
| CL/F, L/h/kg | `Q375` · CLm,norm/F | 0.02 | L/h/kg | 3.889e-07 | m3/s | l/(h·kg) | exact (1) | Tab1:row6:col1, Tab1:row6:col2, Tab1:row6:col3, Tab1:row6:col4 |
| Vz/F, L/kg | `Q82` · V2/F | 0.22 | L/kg | 0.0154 | m3 | l/kg | exact (1) | Tab1:row7:col1, Tab1:row7:col2, Tab1:row7:col3, Tab1:row7:col4 |
| C max, [ng/mL]/[mg/kg | `Q32` · Cmax | 653 | ng/mL |  |  | ng/ml | llm (0.6) | Tab1:row10:col1, Tab1:row10:col2, Tab1:row10:col3, Tab1:row10:col4 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Dose' — extend the ontology if this is a real PK parameter (source ['Tab1:row2:col1', 'Tab1:row2:col2', 'Tab1:row2:col3', 'Tab1:row2:col4'])
- unit_dimension_mismatch: 'AUC0-∞, [ng⋅h/mL]/[mg/kg]' → Q17 (unit '[mass]' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- metabolite azilsartan: Q27→Q375 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided), normalised to a standard size
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=azilsartan
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted
- population split: 'cohort 1' subgroup of Webb_2016 (paper reports 3 populations: cohort 1, cohort 2, cohort 3)
- row roles (LLM): model_class=noncompartmental; 6/6 row label(s) assigned, 16 linked by role; re-tagged azilsartan→M-II ×8
- review gap-fill skipped: this record measures 'azilsartan', not azilsartan_medoxomil — the review values are the parent's

**Extraction notes:**
- unparsed cell Tab1:row4:col6 = '22,360 (NA)'
- unparsed cell Tab1:row5:col6 = '3794 (NA)'
- unparsed cell Tab1:row6:col6 = '0.04 (NA)'
- unparsed cell Tab1:row7:col6 = '0.26 (NA)'
- unparsed cell Tab1:row9:col6 = '12,097 (NA)'
- unparsed cell Tab1:row10:col6 = '694 (NA)'
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.615 (8/13 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[auc0-inf, [ng⋅h/ml]/[mg/kg]].parameter_id` | Q17 | Q189 | mismatch |
| `gpt-oss-120b` | `parameters[c max, [ng/ml]/[mg/kg].parameter_id` | Q32 | Q174 | mismatch |
| `gpt-oss-120b` | `parameters[c max, [ng/ml]/[mg/kg]].parameter_id` | Q32 | Q174 | mismatch |
| `gpt-oss-120b` | `parameters[vz/f].parameter_id` | Q82 | Q76 | mismatch |
| `gpt-oss-120b` | `screen.dose_compound` | azilsartan_medoxomil | azilsartan medoxomil | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q17 | fail | [mass] * [time] / [length] ** 3 | mg/kg ([mass]) | ['Tab1:row4:col1', 'Tab1:row4:col2', 'Tab1:row4:col3', 'Tab1:row4:col4', 'Tab1:row9:col1', 'Tab1:row9:col2', 'Tab1:row9:col3', 'Tab1:row9:col4'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Tab1:row5:col1', 'Tab1:row5:col2', 'Tab1:row5:col3', 'Tab1:row5:col4'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Tab1:row10:col1', 'Tab1:row10:col2', 'Tab1:row10:col3', 'Tab1:row10:col4'] |
| C5_dimension_Q375 | pass | [length] ** 3 / [time] |  | ['Tab1:row6:col1', 'Tab1:row6:col2', 'Tab1:row6:col3', 'Tab1:row6:col4'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['Tab1:row7:col1', 'Tab1:row7:col2', 'Tab1:row7:col3', 'Tab1:row7:col4'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | fail |  |  |  |
| C9_phys_window_Q82 | pass | volume within physiological range | 15.4 L | ['Tab1:row7:col1', 'Tab1:row7:col2', 'Tab1:row7:col3', 'Tab1:row7:col4'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bazilsartan_medoxomil%5D%20AzilsartanMedoxomil_Webb2016_cohort_1&amp;body=Drug%3A%20azilsartan_medoxomil%0ARecord%3A%20AzilsartanMedoxomil_Webb2016_cohort_1%0APaper%3A%20Webb_2016%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_azilsartan_medoxomil%2FAzilsartanMedoxomil_Webb2016_cohort_1%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 07:09 UTC</sub>
