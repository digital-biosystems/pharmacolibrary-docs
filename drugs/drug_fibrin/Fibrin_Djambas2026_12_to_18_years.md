<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Fibrin&quot;,&quot;href&quot;:&quot;drugs/drug_fibrin/&quot;},{&quot;label&quot;:&quot;Djambas_2026 \u00b7 12_to_18_years&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Fibrin — `Fibrin_Djambas2026_12_to_18_years`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Fibrin" model-id="Fibrin_Djambas2026_12_to_18_years" status="needs_review" stale="false" population="adult and pediatric patients with congenital fibrinogen deficiency" measured-compound="fibrinogen" parameterization="mechanistic" topology="1C"></div>

## Citation
Djambas Khayat C, El-Beshlawy A, Meddeb B, Khelif A, Miesbach W, Adolf S et al. Pharmacokinetics, Hemostatic Efficacy, and Safety of a New Human Fibrinogen Concentrate in Adult and Pediatric Patients with Congenital Fibrinogen Deficiency. Thrombosis and haemostasis 126(9):919–929 (2026).
  ·  DOI: [10.1055/a-2715-2994](https://doi.org/10.1055/a-2715-2994)

## Population and dosing

**Population:** adult and pediatric patients with congenital fibrinogen deficiency · condition congenital fibrinogen deficiency · age group mixed · n = 27.

**Dosing:** 4900 mg, iv, single.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_fibrinogen cmax_fibrinogen auc_fibrinogen mrt_fibrinogen vss_fibrinogen cl_fibrinogen auc_dose_fibrinogen"></div>

| label | parameter | value | unit |
|---|---|---|---|
| t 1/2 (h) | t1/2z | 67.4 | h |
| C max (g/L) | Cmax | 1.68 | g/L |
| AUC 0-∞ (g × h/L) | AUC∞ | 156 | g × h/L |
| MRT 0-∞ (h) | MRT | 128 | h |
| Vd ss (mL/kg) | Vss | 59.0 | mL/kg |
| CL (mL/h/kg) | CL | 0.459 | mL/h/kg |
| IR obs (mg/dL per mg/kg dose) | AUC/dose | 2.43 | mg/dL per mg/kg dose |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_fibrin/Fibrin_Djambas2026_12_to_18_years/Fibrin_Djambas2026_12_to_18_years_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.727). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has fibrinogen, the second reading human fibrinogen concentrate (HFC); it also differs on 2 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| t 1/2 (h) | `Q57` · t1/2z | 67.4 | h | 2.426e+05 | s | h | half_life_rule (0.95) | Djambas_2026_table_2:row1:col3, Djambas_2026_table_2:row9:col3 |
| C max (g/L) | `Q32` · Cmax | 1.68 | g/L | 1.68 | kg/m3 | g/l | space_fold (0.95) | Djambas_2026_table_2:row2:col3, Djambas_2026_table_2:row10:col3 |
| AUC 0-∞ (g × h/L) | `Q17` · AUC∞ | 156 | g × h/L | 5.616e+05 | kg*s/m3 | (h·g)/l | space_fold (0.95) | Djambas_2026_table_2:row3:col3, Djambas_2026_table_2:row11:col3 |
| MRT 0-∞ (h) | `Q53` · MRT | 128 | h | 4.608e+05 | s | h | space_fold (0.95) | Djambas_2026_table_2:row4:col3, Djambas_2026_table_2:row12:col3 |
| Vd ss (mL/kg) | `Q65` · Vss | 59.0 | mL/kg | 0.00413 | m3 | ml/kg | llm_corrected (0.6) | Djambas_2026_table_2:row5:col3, Djambas_2026_table_2:row13:col3 |
| CL (mL/h/kg) | `Q22` · CL | 0.459 | mL/h/kg | 8.925e-09 | m3/s | ml/(h·kg) | exact (1) | Djambas_2026_table_2:row6:col3, Djambas_2026_table_2:row14:col3 |
| IR obs (mg/dL per mg/kg dose) | `Q189` · AUC/dose | 2.43 | mg/dL per mg/kg dose |  |  | dl/(kg·dose) | llm (0.6) | Djambas_2026_table_2:row7:col3, Djambas_2026_table_2:row15:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'FiAg (g/L), pre-dose mean (SD)' — extend the ontology if this is a real PK parameter (source ['Djambas_2026_table_2:row0:col3'])
- unit_dimension_unknown: 'mg/dL per mg/kg dose' (AUC/dose)
- dropped unlinked row (NIL): 'FiAc (g/L), pre-dose mean (SD)' — extend the ontology if this is a real PK parameter (source ['Djambas_2026_table_2:row8:col3'])
- implicit units: 'IR obs (mg/dL per mg/kg dose)' — the LLM proposed 'mg/dL per mg/kg', whose dimension does not fit Q189; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=fibrinogen
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- population split: '12 to &lt;18 years,n = 3' subgroup of Djambas_2026 (paper reports 5 populations: 12 to &lt;18 years,n = 3, 18 to 75 years,n = 15, 6 to &lt;12 years,n = 3, &lt;6 years,n = 6, overall,n = 27)
- molar mass: no plausible PubChem entry for 'fibrinogen' ('fibrinogen') — left in mass units
- molar mass: none found for 'fibrinogen' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.727 (8/11 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[ir obs]` | 2.43 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | fibrinogen | human fibrinogen concentrate (HFC) | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | fibrinogen | fibrinogen antigen (FiAg) | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  | ['Djambas_2026_table_2:row3:col3', 'Djambas_2026_table_2:row11:col3'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Djambas_2026_table_2:row6:col3', 'Djambas_2026_table_2:row14:col3'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Djambas_2026_table_2:row2:col3', 'Djambas_2026_table_2:row10:col3'] |
| C5_dimension_Q53 | pass | [time] |  | ['Djambas_2026_table_2:row4:col3', 'Djambas_2026_table_2:row12:col3'] |
| C5_dimension_Q57 | pass | [time] |  | ['Djambas_2026_table_2:row1:col3', 'Djambas_2026_table_2:row9:col3'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Djambas_2026_table_2:row5:col3', 'Djambas_2026_table_2:row13:col3'] |
| C5_unit_missing_Q189 | fail | [mass] * [time] / [length] ** 3 | mg/dL per mg/kg dose | ['Djambas_2026_table_2:row7:col3', 'Djambas_2026_table_2:row15:col3'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.459 | ['Djambas_2026_table_2:row6:col3', 'Djambas_2026_table_2:row14:col3'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.0321 L/h | ['Djambas_2026_table_2:row6:col3', 'Djambas_2026_table_2:row14:col3'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 4.13 L | ['Djambas_2026_table_2:row5:col3', 'Djambas_2026_table_2:row13:col3'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfibrin%5D%20Fibrin_Djambas2026_12_to_18_years&amp;body=Drug%3A%20fibrin%0ARecord%3A%20Fibrin_Djambas2026_12_to_18_years%0APaper%3A%20Djambas_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_fibrin%2FFibrin_Djambas2026_12_to_18_years%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-14 23:08 UTC</sub>
