<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;(R)-Fluoxetine&quot;,&quot;href&quot;:&quot;drugs/drug_r_fluoxetine/&quot;},{&quot;label&quot;:&quot;D\u00edaz-Tufinio_2023 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;RFluoxetine_Shoaib2025_reference&quot;,&quot;label&quot;:&quot;Shoaib_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_r_fluoxetine/RFluoxetine_Shoaib2025_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# (R)-Fluoxetine — `RFluoxetine_DazTufinio2023_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="(R)-Fluoxetine" model-id="RFluoxetine_DazTufinio2023_reference" status="needs_review" stale="false" population="healthy adults" measured-compound="fluoxetine" parameterization="mechanistic" topology="1C"></div>

## Citation
Díaz-Tufinio CA, Palma-Aguirre JA, Gonzalez-Covarrubias V. Pharmacogenetic Variants Associated with Fluoxetine Pharmacokinetics from a Bioequivalence Study in Healthy Subjects. Journal of personalized medicine 13(9) (2023).
  ·  DOI: [10.3390/jpm13091352](https://doi.org/10.3390/jpm13091352)

## Population and dosing

**Population:** healthy adults · condition healthy · age group adult.

**Dosing:** 20 mg, oral, single.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_fluoxetine auct_fluoxetine auc_fluoxetine tmax_fluoxetine t1_2z_fluoxetine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| C max | Cmax | 1 | ng/mL |
| AUC 0-t | AUCt | 1 | ng·h/mL |
| AUC 0-∞ | AUC∞ | 1 | ng·h/mL |
| t max | tmax | 1 | h |
| t 1/2 | t1/2z | 1 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_r_fluoxetine/RFluoxetine_DazTufinio2023_reference/RFluoxetine_DazTufinio2023_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.222). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has fluoxetine, the second reading unknown; it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| C max | `Q32` · Cmax | 1 | ng/mL |  |  | ng/mL | space_fold (0.95) | tab_2:row1:col1, tab_2:row1:col2, tab_2:row1:col3, tab_2:row1:col5, tab_2:row1:col6, tab_2:row1:col7, Díaz-Tufinio_2023_table_6:row0:col1, Díaz-Tufinio_2023_table_6:row0:col2, Díaz-Tufinio_2023_table_6:row0:col5, Díaz-Tufinio_2023_table_6:row0:col6, Díaz-Tufinio_2023_table_3:row4:col6 |
| AUC 0-t | `Q19` · AUCt | 1 | ng·h/mL |  |  | ng·h/mL | space_fold (0.95) | tab_2:row2:col1, tab_2:row2:col2, tab_2:row2:col3, tab_2:row2:col5, tab_2:row2:col6, tab_2:row2:col7, Díaz-Tufinio_2023_table_6:row1:col1, Díaz-Tufinio_2023_table_6:row1:col2, Díaz-Tufinio_2023_table_6:row1:col5, Díaz-Tufinio_2023_table_6:row1:col6, Díaz-Tufinio_2023_table_3:row5:col7 |
| AUC 0-∞ | `Q17` · AUC∞ | 1 | ng·h/mL |  |  | ng·h/mL | space_fold (0.95) | tab_2:row3:col1, tab_2:row3:col2, tab_2:row3:col3, tab_2:row3:col5, tab_2:row3:col6, tab_2:row3:col7, Díaz-Tufinio_2023_table_6:row2:col1, Díaz-Tufinio_2023_table_6:row2:col2, Díaz-Tufinio_2023_table_6:row2:col5, Díaz-Tufinio_2023_table_6:row2:col6, Díaz-Tufinio_2023_table_3:row6:col8 |
| t max | `Q56` · tmax | 1 | h | 3600 | s | h | space_fold (0.95) | Díaz-Tufinio_2023_table_3:row7:col9 |
| t 1/2 | `Q57` · t1/2z | 1 | h | 3600 | s | h | half_life_rule (0.95) | Díaz-Tufinio_2023_table_3:row8:col10 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'C max'; source reconciliation required
- column 'power (%)' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- table representations disagree for 'AUC 0-t'; source reconciliation required
- table representations disagree for 'AUC 0-∞'; source reconciliation required
- column 'bmi' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'age' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'weight' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'height' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'BMI' — extend the ontology if this is a real PK parameter (source ['Díaz-Tufinio_2023_table_3:row0:col2'])
- dropped unlinked row (NIL): 'Age' — extend the ontology if this is a real PK parameter (source ['Díaz-Tufinio_2023_table_3:row1:col3'])
- dropped unlinked row (NIL): 'Weight' — extend the ontology if this is a real PK parameter (source ['Díaz-Tufinio_2023_table_3:row2:col4'])
- dropped unlinked row (NIL): 'Height' — extend the ontology if this is a real PK parameter (source ['Díaz-Tufinio_2023_table_3:row3:col5'])
- implicit units: 'C max' → ng/mL (from the paper text: "Text states: 'mean Cmax was 16.25 ng/mL and 15.92 ng/mL (p = 0.63).'")
- implicit units: 'AUC 0-t' → ng·h/mL (from the popPK convention: 'No unit stated in paper. AUC is concentration × time; with Cmax in ng/mL and tmax in h, AUC 0-t is ng·h/mL. Magnitude (~')
- implicit units: 'AUC 0-∞' → ng·h/mL (from the popPK convention: 'No unit stated in paper. AUC extrapolated to infinity is concentration × time; with Cmax in ng/mL, AUC 0-∞ is ng·h/mL. M')
- implicit units: 't max' → h (from the paper text: "Text states: 'the mean tmax was 4.42 h and 4.25 h (p = 0.75).'")
- implicit units: 't 1/2' → h (from the paper text: "Text states: 'Half-life t1/2 was 30.71 h and 31.32 h (p = 0.42).'")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=fluoxetine
- status held at "Needs review" — not promoted

**Extraction notes:**
- table tab_2: unbound_uncertainty
- table tab_2: representations disagree; selected evidence retained, not merged
- table Díaz-Tufinio_2023_table_6: unbound_uncertainty
- table Díaz-Tufinio_2023_table_6: unknown_column_role
- table Díaz-Tufinio_2023_table_6: ragged_grid
- companion parameter table 6 transcribed (21 record(s))
- table Díaz-Tufinio_2023_table_3: units_need_context
- table Díaz-Tufinio_2023_table_3: ragged_grid
- table Díaz-Tufinio_2023_table_3: unparsed_numeric_cell
- companion parameter table 3 transcribed (9 record(s))
- LLM selected parameter table(s) 1, 2, 6, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.222 (2/9 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[auc 0-inf].value` | 1 | 473.25 | mismatch |
| `gpt-oss-120b` | `parameters[auc 0-t].value` | 1 | 377.85 | mismatch |
| `gpt-oss-120b` | `parameters[c max].value` | 1 | 15.59 | mismatch |
| `gpt-oss-120b` | `parameters[t 1/2]` | 1 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t max]` | 1 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | fluoxetine | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | fluoxetine | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | fail |  |  |  |  |  |
| C2_base_Q19 | fail | 1 | 398.2 | 398.2 | 0.05 | footnote reference category |
| C2_base_Q32 | fail | 1 | 15.92 | 15.92 | 0.05 | footnote reference category |
| C2_base_Q56 | fail | 1 | 4.25 | 4.25 | 0.05 | footnote reference category |
| C2_base_Q57 | fail | 1 | 31.32 | 31.32 | 0.05 | footnote reference category |
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  |  |  | ['tab_2:row3:col1', 'tab_2:row3:col2', 'tab_2:row3:col3', 'tab_2:row3:col5', 'tab_2:row3:col6', 'tab_2:row3:col7', 'Díaz-Tufinio_2023_table_6:row2:col1', 'Díaz-Tufinio_2023_table_6:row2:col2', 'Díaz-Tufinio_2023_table_6:row2:col5', 'Díaz-Tufinio_2023_table_6:row2:col6', 'Díaz-Tufinio_2023_table_3:row6:col8'] |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  |  |  | ['tab_2:row2:col1', 'tab_2:row2:col2', 'tab_2:row2:col3', 'tab_2:row2:col5', 'tab_2:row2:col6', 'tab_2:row2:col7', 'Díaz-Tufinio_2023_table_6:row1:col1', 'Díaz-Tufinio_2023_table_6:row1:col2', 'Díaz-Tufinio_2023_table_6:row1:col5', 'Díaz-Tufinio_2023_table_6:row1:col6', 'Díaz-Tufinio_2023_table_3:row5:col7'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  |  |  | ['tab_2:row1:col1', 'tab_2:row1:col2', 'tab_2:row1:col3', 'tab_2:row1:col5', 'tab_2:row1:col6', 'tab_2:row1:col7', 'Díaz-Tufinio_2023_table_6:row0:col1', 'Díaz-Tufinio_2023_table_6:row0:col2', 'Díaz-Tufinio_2023_table_6:row0:col5', 'Díaz-Tufinio_2023_table_6:row0:col6', 'Díaz-Tufinio_2023_table_3:row4:col6'] |
| C5_dimension_Q56 | pass | [time] |  |  |  | ['Díaz-Tufinio_2023_table_3:row7:col9'] |
| C5_dimension_Q57 | pass | [time] |  |  |  | ['Díaz-Tufinio_2023_table_3:row8:col10'] |
| C8_topology | pass |  |  |  |  |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Br_fluoxetine%5D%20RFluoxetine_DazTufinio2023_reference&amp;body=Drug%3A%20r_fluoxetine%0ARecord%3A%20RFluoxetine_DazTufinio2023_reference%0APaper%3A%20D%C3%ADaz-Tufinio_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_r_fluoxetine%2FRFluoxetine_DazTufinio2023_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-16 13:23 UTC</sub>
