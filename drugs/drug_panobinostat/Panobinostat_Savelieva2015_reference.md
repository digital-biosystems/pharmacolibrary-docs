<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01X&quot;,&quot;href&quot;:&quot;atc/L01X.md&quot;},{&quot;label&quot;:&quot;panobinostat&quot;,&quot;href&quot;:&quot;drugs/drug_panobinostat/&quot;},{&quot;label&quot;:&quot;Savelieva_2015 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Panobinostat_Savelieva2015_nlmixr2lib&quot;,&quot;label&quot;:&quot;Savelieva_2015_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_panobinostat/Panobinostat_Savelieva2015_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Panobinostat_Savelieva2015_nlmixr2lib_allometric&quot;,&quot;label&quot;:&quot;Savelieva_2015_nlmixr2lib_allometric&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_panobinostat/Panobinostat_Savelieva2015_nlmixr2lib_allometric.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# panobinostat — `Panobinostat_Savelieva2015_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> Only clearance was extracted — no volume.

<div class="pk-model-meta" hidden drug="panobinostat" model-id="Panobinostat_Savelieva2015_reference" status="needs_review" stale="false" population="patients with hematologic and solid tumors" measured-compound="panobinostat" parameterization="mechanistic" topology="1C"></div>

## Citation
Savelieva M, Woo MM, Schran H, Mu S, Nedelman J, Capdeville R. Population pharmacokinetics of intravenous and oral panobinostat in patients with hematologic and solid tumors. European journal of clinical pharmacology 71(6):663–672 (2015).
  ·  DOI: [10.1007/s00228-015-1846-7](https://doi.org/10.1007/s00228-015-1846-7)

## Population and dosing

**Population:** patients with hematologic and solid tumors · condition hematologic and solid tumors · age group adult · n = 581.

**Dosing:** 1.2, 2.4, 4.8, 7.2, 9, 10, 20, 30, 40, 60, 80 mg/m2, iv, multiple, every 24 h.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 1 extracted, plus 3 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="1_final_1_add_dependence_on_bsa_age_and_race_to_cl_and_v2_add_dependence_on_formulation_to_k_a_panobinostat 4_final_2_add_dependence_on_age_to_q3_v3_q4_v4_panobinostat theta_q83_formulation_2_add_dependent_absorption_lag_panobinostat cl_panobinostat"></div>

| label | parameter | value | unit |
|---|---|---|---|
| 1._final_1_add_dependence_on_bsa_age_and_race_to_cl_and_v2_add_dependence_on_formulation_to_k_a | 1._final_1_add_dependence_on_bsa_age_and_race_to_cl_and_v2_add_dependence_on_formulation_to_k_a | 24 |  |
| 4._final_2_add_dependence_on_age_to_q3_v3_q4_v4. | 4._final_2_add_dependence_on_age_to_q3_v3_q4_v4. | 34 |  |
| theta_q83_formulation_2._add_dependent_absorption_lag | theta_q83_formulation_2._add_dependent_absorption_lag | 26 |  |
| median CL | CL | 33.1 | L/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_panobinostat/Panobinostat_Savelieva2015_reference/Panobinostat_Savelieva2015_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.2). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Only clearance was extracted — no volume.**

A model needs both clearance and volume; without the volume it could only be built on a library default, so it was not. Extracted — panobinostat: CL 33.1 L/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has panobinostat, the second reading unknown; it also differs on 7 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| 1._final_1_add_dependence_on_bsa_age_and_race_to_cl_and_v2_add_dependence_on_formulation_to_k_a | `Q900` · 1._final_1_add_dependence_on_bsa_age_and_race_to_cl_and_v2_add_dependence_on_formulation_to_k_a | 24 |  |  |  |  |  | Savelieva_2015_table_2:row1:col1, Savelieva_2015_table_2:row1:col2, Savelieva_2015_table_2:row1:col3, Savelieva_2015_table_2:row1:col4 |
| 4._final_2_add_dependence_on_age_to_q3_v3_q4_v4. | `Q900` · 4._final_2_add_dependence_on_age_to_q3_v3_q4_v4. | 34 |  |  |  |  |  | Savelieva_2015_table_2:row4:col1, Savelieva_2015_table_2:row4:col2, Savelieva_2015_table_2:row4:col3, Savelieva_2015_table_2:row4:col4 |
| theta_q83_formulation_2._add_dependent_absorption_lag | `Q900` · theta_q83_formulation_2._add_dependent_absorption_lag | 26 |  |  |  |  |  | Savelieva_2015_table_2:row2:col1, Savelieva_2015_table_2:row2:col2, Savelieva_2015_table_2:row2:col3, Savelieva_2015_table_2:row2:col4 |
| median CL | `Q22` · CL | 33.1 | L/h | 9.194e-06 | m3/s | L/h | boundary (0.8) | Savelieva_2015:results_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'number of parameters' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'nonmem objective' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'aic' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'bic' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'Body surface area (m2)' — extend the ontology if this is a real PK parameter (source ['Savelieva_2015_table_3:row0:col3', 'Savelieva_2015_table_3:row0:col4', 'Savelieva_2015_table_3:row0:col5'])
- dropped unlinked row (NIL): '1.9' — extend the ontology if this is a real PK parameter (source ['Savelieva_2015_table_3:row1:col1', 'Savelieva_2015_table_3:row1:col3', 'Savelieva_2015_table_3:row1:col4', 'Savelieva_2015_table_3:row1:col5', 'Savelieva_2015_table_3:row4:col1', 'Savelieva_2015_table_3:row4:col3', 'Savelieva_2015_table_3:row4:col4', 'Savelieva_2015_table_3:row4:col5', 'Savelieva_2015_table_3:row5:col1', 'Savelieva_2015_table_3:row5:col3', 'Savelieva_2015_table_3:row5:col4', 'Savelieva_2015_table_3:row5:col5', 'Savelieva_2015_table_3:row6:col1', 'Savelieva_2015_table_3:row6:col3', 'Savelieva_2015_table_3:row6:col4', 'Savelieva_2015_table_3:row6:col5', 'Savelieva_2015_table_3:row7:col1', 'Savelieva_2015_table_3:row7:col3', 'Savelieva_2015_table_3:row7:col4', 'Savelieva_2015_table_3:row7:col5', 'Savelieva_2015_table_3:row8:col1', 'Savelieva_2015_table_3:row8:col3', 'Savelieva_2015_table_3:row8:col4', 'Savelieva_2015_table_3:row8:col5'])
- dropped unlinked row (NIL): '1.8' — extend the ontology if this is a real PK parameter (source ['Savelieva_2015_table_3:row2:col1', 'Savelieva_2015_table_3:row2:col3', 'Savelieva_2015_table_3:row2:col4', 'Savelieva_2015_table_3:row2:col5'])
- dropped unlinked row (NIL): '2.1' — extend the ontology if this is a real PK parameter (source ['Savelieva_2015_table_3:row3:col1', 'Savelieva_2015_table_3:row3:col3', 'Savelieva_2015_table_3:row3:col4', 'Savelieva_2015_table_3:row3:col5'])
- dropped unlinked row (NIL): 'Weight (kg)' — extend the ontology if this is a real PK parameter (source ['Savelieva_2015_table_3:row10:col3', 'Savelieva_2015_table_3:row10:col4', 'Savelieva_2015_table_3:row10:col5'])
- dropped unlinked row (NIL): '76.4' — extend the ontology if this is a real PK parameter (source ['Savelieva_2015_table_3:row11:col1', 'Savelieva_2015_table_3:row11:col3', 'Savelieva_2015_table_3:row11:col4', 'Savelieva_2015_table_3:row11:col5', 'Savelieva_2015_table_3:row14:col1', 'Savelieva_2015_table_3:row14:col3', 'Savelieva_2015_table_3:row14:col4', 'Savelieva_2015_table_3:row14:col5', 'Savelieva_2015_table_3:row15:col1', 'Savelieva_2015_table_3:row15:col3', 'Savelieva_2015_table_3:row15:col4', 'Savelieva_2015_table_3:row15:col5', 'Savelieva_2015_table_3:row16:col1', 'Savelieva_2015_table_3:row16:col3', 'Savelieva_2015_table_3:row16:col4', 'Savelieva_2015_table_3:row16:col5', 'Savelieva_2015_table_3:row17:col1', 'Savelieva_2015_table_3:row17:col3', 'Savelieva_2015_table_3:row17:col4', 'Savelieva_2015_table_3:row17:col5', 'Savelieva_2015_table_3:row18:col1', 'Savelieva_2015_table_3:row18:col3', 'Savelieva_2015_table_3:row18:col4', 'Savelieva_2015_table_3:row18:col5'])
- dropped unlinked row (NIL): '64.8' — extend the ontology if this is a real PK parameter (source ['Savelieva_2015_table_3:row12:col1', 'Savelieva_2015_table_3:row12:col3', 'Savelieva_2015_table_3:row12:col4', 'Savelieva_2015_table_3:row12:col5'])
- dropped unlinked row (NIL): '88.5' — extend the ontology if this is a real PK parameter (source ['Savelieva_2015_table_3:row13:col1', 'Savelieva_2015_table_3:row13:col3', 'Savelieva_2015_table_3:row13:col4', 'Savelieva_2015_table_3:row13:col5'])
- covariate level '1. Final 1: Add dependence on BSA, age, and race to CL and V2; add dependence on formulation to K a' → Q900:1._final_1_add_dependence_on_bsa_age_and_race_to_cl_and_v2_add_dependence_on_formulation_to_k_a = 24 (linear_fractional on the model)
- covariate level '4. Final 2: Add dependence on age to Q3, V3, Q4, V4.' → Q900:4._final_2_add_dependence_on_age_to_q3_v3_q4_v4. = 34 (linear_fractional on the model)
- covariate effect for Q83 has no base parameter row (kept as unattached equation-variable)
- salvaged Q22 ('median CL'=33.1) from results prose — parameter table was unreadable
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=panobinostat
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 3C — review compartment count
- status held at "Needs review" — not promoted
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- no LLM table selection; kept 2 deterministically-scored parameter table(s)

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.2 (2/10 fields) | 8 |

<details><summary>8 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[1.8]` |  | 61 | only_one_extracted |
| `gpt-oss-120b` | `parameters[1.9]` | 116.3 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[1._final_1_add_dependence_on_bsa_age_and_race_to_cl_and_v2_add_dependence_on_formulation_to_k_a]` | 33851 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[median cl]` | 33.1 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q77_age]` | 32723 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q83_formulation_2._add_dependent_absorption_lag]` | 33799 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | panobinostat | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | panobinostat | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 1 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 33.1 | ['Savelieva_2015:results_prose'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 33.1 L/h | ['Savelieva_2015:results_prose'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td></tr>
</tbody></table>
<p>No model archives available.</p>
</div></div>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpanobinostat%5D%20Panobinostat_Savelieva2015_reference&amp;body=Drug%3A%20panobinostat%0ARecord%3A%20Panobinostat_Savelieva2015_reference%0APaper%3A%20Savelieva_2015%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_panobinostat%2FPanobinostat_Savelieva2015_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-06 22:35 UTC</sub>
