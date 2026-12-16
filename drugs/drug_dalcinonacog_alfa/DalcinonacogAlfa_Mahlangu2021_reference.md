<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Dalcinonacog alfa&quot;,&quot;href&quot;:&quot;drugs/drug_dalcinonacog_alfa/&quot;},{&quot;label&quot;:&quot;Mahlangu_2021 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Dalcinonacog alfa — `DalcinonacogAlfa_Mahlangu2021_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Dalcinonacog alfa" model-id="DalcinonacogAlfa_Mahlangu2021_reference" status="needs_review" stale="false" population="adults with haemophilia B" measured-compound="FIX activity" parameterization="mechanistic" topology="1C"></div>

## Citation
Mahlangu J, Levy H, Lee M, Del Greco F. Efficacy and safety of subcutaneous prophylaxis with dalcinonacog alfa in adults with haemophilia B. Haemophilia : the official journal of the World Federation of Hemophilia 27(4):574–580 (2021).
  ·  DOI: [10.1111/hae.14315](https://doi.org/10.1111/hae.14315)

## Population and dosing

**Population:** adults with haemophilia B · condition haemophilia B · age group adult.

**Dosing:** 100 IU/kg, sc, multiple, every 24 h.

**Dosed compound ≠ measured compound:** dosed dalcinonacog_alfa, measured FIX activity.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_fix_activity t1_2_fix_activity t1_2_fix_activity_2 mrt_fix_activity auc_fix_activity auclast_fix_activity vss_fix_activity cl_fix_activity"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Maximum concentration (IU/dl) during SQ dosing | Cmax | 20.7 |  |
| Half-Life-1(alpha) (day) | t1/2α | 5.3 | day |
| Half-Life-1(beta) (day) | t1/2β | 3.9 | day |
| Mean residence time (day) | MRT | 6.2 | day |
| AUC infinity observation (IU/dl × day) | AUC∞ | 126.0 | IU/dl × day |
| AUC to last non-zero concentration (IU/ dl × day) | AUClast | 75.4 | IU/ dl × day |
| Volume of distribution at steady-state observed (dl/kg) | Vss | 5.0 | dl/kg |
| Clearance (dl/day/kg) | CL | 0.82 | dl/day/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_dalcinonacog_alfa/DalcinonacogAlfa_Mahlangu2021_reference/DalcinonacogAlfa_Mahlangu2021_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.833). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has dalcinonacog_alfa, the second reading dalcinonacog alfa; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Maximum concentration (IU/dl) during SQ dosing | `Q32` · Cmax | 20.7 |  |  |  |  | llm_confirmed (0.6) | Mahlangu_2021_table_2:row0:col1, Mahlangu_2021_table_2:row0:col3 |
| Half-Life-1(alpha) (day) | `Q59` · t1/2α | 5.3 | day | 4.579e+05 | s | d | half_life_rule (0.95) | Mahlangu_2021_table_2:row1:col1, Mahlangu_2021_table_2:row1:col3 |
| Half-Life-1(beta) (day) | `Q60` · t1/2β | 3.9 | day | 3.37e+05 | s | d | half_life_rule (0.95) | Mahlangu_2021_table_2:row2:col1, Mahlangu_2021_table_2:row2:col3 |
| Mean residence time (day) | `Q53` · MRT | 6.2 | day | 5.357e+05 | s | d | exact (1) | Mahlangu_2021_table_2:row3:col1, Mahlangu_2021_table_2:row3:col3 |
| AUC infinity observation (IU/dl × day) | `Q17` · AUC∞ | 126.0 | IU/dl × day |  |  | IU/(d·dl) | llm_corrected (0.6) | Mahlangu_2021_table_2:row4:col1, Mahlangu_2021_table_2:row4:col3 |
| AUC to last non-zero concentration (IU/ dl × day) | `Q74` · AUClast | 75.4 | IU/ dl × day |  |  | IU/(d·dl) | llm_corrected (0.6) | Mahlangu_2021_table_2:row5:col1, Mahlangu_2021_table_2:row5:col3 |
| Volume of distribution at steady-state observed (dl/kg) | `Q65` · Vss | 5.0 | dl/kg | 0.035 | m3 | dl/kg | llm_corrected (0.6) | Mahlangu_2021_table_2:row6:col1, Mahlangu_2021_table_2:row6:col3 |
| Clearance (dl/day/kg) | `Q22` · CL | 0.82 | dl/day/kg | 6.644e-08 | m3/s | dl/(d·kg) | exact (1) | Mahlangu_2021_table_2:row7:col1, Mahlangu_2021_table_2:row7:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- competing summary columns for 'Maximum concentration (IU/dl) during SQ dosing'; not population strata
- competing summary columns for 'Half-Life-1(alpha) (day)'; not population strata
- competing summary columns for 'Half-Life-1(beta) (day)'; not population strata
- competing summary columns for 'Mean residence time (day)'; not population strata
- competing summary columns for 'AUC infinity observation (IU/dl × day)'; not population strata
- competing summary columns for 'AUC to last non-zero concentration (IU/ dl × day)'; not population strata
- competing summary columns for 'Volume of distribution at steady-state observed (dl/kg)'; not population strata
- competing summary columns for 'Clearance (dl/day/kg)'; not population strata
- unit_dimension_unknown: 'IU/dl × day' (AUC∞)
- unit_dimension_unknown: 'IU/ dl × day' (AUClast)
- implicit units: 'Maximum concentration (IU/dl) during SQ dosing' — the LLM proposed 'IU/dL', whose dimension does not fit Q32; left unset
- implicit units: 'AUC infinity observation (IU/dl × day)' — the LLM proposed 'IU/dL × day', whose dimension does not fit Q17; left unset
- implicit units: 'AUC to last non-zero concentration (IU/ dl × day)' — the LLM proposed 'IU/dL × day', whose dimension does not fit Q74; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=FIX activity
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted
- molar mass: none found for 'dalcinonacog_alfa' — its concentrations stay mass-only
- molar mass: none found for 'FIX activity' — its concentrations stay mass-only

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery (table 2 is not among the extracted tables)
- LLM selected parameter table(s) 2
- table Mahlangu_2021_table_2: competing_summary_estimates
- table Mahlangu_2021_table_2: ambiguous_uncertainty_binding
- table Mahlangu_2021_table_2: unbound_uncertainty
- table Mahlangu_2021_table_2: unparsed_numeric_cell

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.833 (10/12 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `screen.dose_compound` | dalcinonacog_alfa | dalcinonacog alfa | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | FIX activity | dalcinonacog alfa | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Mahlangu_2021_table_2:row7:col1', 'Mahlangu_2021_table_2:row7:col3'] |
| C5_dimension_Q53 | pass | [time] |  | ['Mahlangu_2021_table_2:row3:col1', 'Mahlangu_2021_table_2:row3:col3'] |
| C5_dimension_Q59 | pass | [time] |  | ['Mahlangu_2021_table_2:row1:col1', 'Mahlangu_2021_table_2:row1:col3'] |
| C5_dimension_Q60 | pass | [time] |  | ['Mahlangu_2021_table_2:row2:col1', 'Mahlangu_2021_table_2:row2:col3'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Mahlangu_2021_table_2:row6:col1', 'Mahlangu_2021_table_2:row6:col3'] |
| C5_unit_missing_Q17 | fail | [mass] * [time] / [length] ** 3 | IU/dl × day | ['Mahlangu_2021_table_2:row4:col1', 'Mahlangu_2021_table_2:row4:col3'] |
| C5_unit_missing_Q32 | fail | [mass] / [length] ** 3 |  | ['Mahlangu_2021_table_2:row0:col1', 'Mahlangu_2021_table_2:row0:col3'] |
| C5_unit_missing_Q74 | fail | [mass] * [time] / [length] ** 3 | IU/ dl × day | ['Mahlangu_2021_table_2:row5:col1', 'Mahlangu_2021_table_2:row5:col3'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.82 | ['Mahlangu_2021_table_2:row7:col1', 'Mahlangu_2021_table_2:row7:col3'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.239 L/h | ['Mahlangu_2021_table_2:row7:col1', 'Mahlangu_2021_table_2:row7:col3'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 35 L | ['Mahlangu_2021_table_2:row6:col1', 'Mahlangu_2021_table_2:row6:col3'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdalcinonacog_alfa%5D%20DalcinonacogAlfa_Mahlangu2021_reference&amp;body=Drug%3A%20dalcinonacog_alfa%0ARecord%3A%20DalcinonacogAlfa_Mahlangu2021_reference%0APaper%3A%20Mahlangu_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dalcinonacog_alfa%2FDalcinonacogAlfa_Mahlangu2021_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-13 09:53 UTC</sub>
