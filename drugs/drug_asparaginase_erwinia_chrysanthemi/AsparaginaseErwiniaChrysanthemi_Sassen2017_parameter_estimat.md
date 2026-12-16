<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Asparaginase Erwinia chrysanthemi&quot;,&quot;href&quot;:&quot;drugs/drug_asparaginase_erwinia_chrysanthemi/&quot;},{&quot;label&quot;:&quot;Sassen_2017 \u00b7 parameter_estimates_rse&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;AsparaginaseErwiniaChrysanthemi_Sassen2017_estimate&quot;,&quot;label&quot;:&quot;Sassen_2017_estimate&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_asparaginase_erwinia_chrysanthemi/AsparaginaseErwiniaChrysanthemi_Sassen2017_estimate.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Asparaginase Erwinia chrysanthemi — `AsparaginaseErwiniaChrysanthemi_Sassen2017_parameter_estimat`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Asparaginase Erwinia chrysanthemi" model-id="AsparaginaseErwiniaChrysanthemi_Sassen2017_parameter_estimat" status="needs_review" stale="false" population="pediatric acute lymphoblastic leukemia patients" measured-compound="asparaginase_erwinia_chrysanthemi" parameterization="mechanistic" topology="2C"></div>

## Citation
Sassen SD, Mathôt RA, Pieters R, Kloos RQ, de Haas V, Kaspers GJ et al. Population pharmacokinetics of intravenous Erwinia asparaginase in pediatric acute lymphoblastic leukemia patients. Haematologica 102(3):552–561 (2017).
  ·  DOI: [10.3324/haematol.2016.149195](https://doi.org/10.3324/haematol.2016.149195)

## Population and dosing

**Population:** pediatric acute lymphoblastic leukemia patients · condition acute lymphoblastic leukemia · age group child · n = 51.

**Dosing:** 20000 IU/m2, iv, multiple, every 72 h.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_asparaginase_erwinia_chrysanthemi v1_asparaginase_erwinia_chrysanthemi q_asparaginase_erwinia_chrysanthemi v2_asparaginase_erwinia_chrysanthemi"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| CL (L/h/70kg) | CL | 0.35 | L/h/70kg | 20 (None% RSE) |
| Vc (L/70kg) | V1 | 1.8 | L/70kg |  |
| Q (L/h/70kg) | Q | 0.02 | L/h/70kg |  |
| Vp (L/70kg) | V2 | 0.9 | L/70kg |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_asparaginase_erwinia_chrysanthemi/AsparaginaseErwiniaChrysanthemi_Sassen2017_parameter_estimat/AsparaginaseErwiniaChrysanthemi_Sassen2017_parameter_estimat_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.75). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has asparaginase_erwinia_chrysanthemi, the second reading asparaginase erwinia chrysanthemi; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| CL (L/h/70kg) | `Q22` · CL | 0.35 | L/h/70kg | 9.722e-08 | m3/s | l/(h·70kg) | exact (1) | Sassen_2017_table_p6_1:row0:col2, Sassen_2017_table_p6_1:row0:col3 | 20 (None% RSE) |
| Vc (L/70kg) | `Q63` · V1 | 1.8 | L/70kg | 0.0018 | m3 | l/70kg | exact (1) | Sassen_2017_table_p6_1:row1:col2, Sassen_2017_table_p6_1:row1:col3 |  |
| Q (L/h/70kg) | `Q30` · Q | 0.02 | L/h/70kg | 5.556e-09 | m3/s | l/(h·70kg) | exact (1) | Sassen_2017_table_p6_1:row2:col2, Sassen_2017_table_p6_1:row2:col3 |  |
| Vp (L/70kg) | `Q64` · V2 | 0.9 | L/70kg | 0.0009 | m3 | l/70kg | exact (1) | Sassen_2017_table_p6_1:row3:col2, Sassen_2017_table_p6_1:row3:col3 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'parameter estimates rse (%)' classified 'rse' by the LLM but kept as the estimate: the header names the point value
- column 'parameter estimates 95%ci (lower)' classified 'ci' by the LLM but kept as the estimate: the header names the point value
- column 'parameter estimates 95%ci ci (upper)' classified 'ci' by the LLM but kept as the estimate: the header names the point value
- 'CL (L/h/70kg)': column 'parameter estimates 95%ci ci (upper)' names a statistic — its '0.53' is not the estimate (kept '0.35')
- 'Vc (L/70kg)': column 'parameter estimates 95%ci ci (upper)' names a statistic — its '4.6' is not the estimate (kept '1.8')
- 'Q (L/h/70kg)': column 'parameter estimates 95%ci ci (upper)' names a statistic — its '0.28' is not the estimate (kept '0.02')
- 'Vp (L/70kg)': column 'parameter estimates 95%ci ci (upper)' names a statistic — its '5.0' is not the estimate (kept '0.9')
- 'CL month 1 diff': column 'parameter estimates 95%ci (lower)' names a statistic — its '1.06' is not the estimate (kept '3')
- 'CL month 1 diff': column 'parameter estimates 95%ci ci (upper)' names a statistic — its '1.22' is not the estimate (kept '3')
- 'IIV CL (%)': column 'parameter estimates 95%ci (lower)' names a statistic — its '20' is not the estimate (kept '20')
- 'IIV CL (%)': column 'parameter estimates 95%ci ci (upper)' names a statistic — its '45.2' is not the estimate (kept '20')
- 'IOV (%)': column 'parameter estimates 95%ci (lower)' names a statistic — its '8' is not the estimate (kept '18')
- 'IOV (%)': column 'parameter estimates 95%ci ci (upper)' names a statistic — its '17.2' is not the estimate (kept '18')
- 'Residual error (IU/L)': column 'parameter estimates 95%ci (lower)' names a statistic — its '0.50' is not the estimate (kept '6.4')
- 'Residual error (IU/L)': column 'parameter estimates 95%ci ci (upper)' names a statistic — its '0.65' is not the estimate (kept '6.4')
- dropped duplicate Q22 ('CL month 1 diff', value '3') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=asparaginase_erwinia_chrysanthemi
- population split: 'parameter estimates rse (%)' subgroup of Sassen_2017 (paper reports 2 populations: estimate, parameter estimates rse (%))
- molar mass: none found for 'asparaginase_erwinia_chrysanthemi' — its concentrations stay mass-only

**Extraction notes:**
- table Sassen_2017_table_p6_1: conflicting_units

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.75 (6/8 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `screen.dose_compound` | asparaginase_erwinia_chrysanthemi | asparaginase erwinia chrysanthemi | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | asparaginase_erwinia_chrysanthemi | asparaginase erwinia chrysanthemi | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | pass |  |  |  |  |  |
| C1_half_life_alpha | pass | 3.5 | 3.35 | 0.9571 | 0.25 | reported t½α |
| C1_half_life_beta | fail | 19.6 | 33.19 | 1.693 | 0.25 | reported t½β |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  |  |  | ['Sassen_2017_table_p6_1:row0:col2', 'Sassen_2017_table_p6_1:row0:col3'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  |  |  | ['Sassen_2017_table_p6_1:row2:col2', 'Sassen_2017_table_p6_1:row2:col3'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  |  |  | ['Sassen_2017_table_p6_1:row1:col2', 'Sassen_2017_table_p6_1:row1:col3'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  |  |  | ['Sassen_2017_table_p6_1:row3:col2', 'Sassen_2017_table_p6_1:row3:col3'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.35 |  |  | ['Sassen_2017_table_p6_1:row0:col2', 'Sassen_2017_table_p6_1:row0:col3'] |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.35 L/h |  |  | ['Sassen_2017_table_p6_1:row0:col2', 'Sassen_2017_table_p6_1:row0:col3'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 1.8 L |  |  | ['Sassen_2017_table_p6_1:row1:col2', 'Sassen_2017_table_p6_1:row1:col3'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 0.9 L |  |  | ['Sassen_2017_table_p6_1:row3:col2', 'Sassen_2017_table_p6_1:row3:col3'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Basparaginase_erwinia_chrysanthemi%5D%20AsparaginaseErwiniaChrysanthemi_Sassen2017_parameter_estimat&amp;body=Drug%3A%20asparaginase_erwinia_chrysanthemi%0ARecord%3A%20AsparaginaseErwiniaChrysanthemi_Sassen2017_parameter_estimat%0APaper%3A%20Sassen_2017%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_asparaginase_erwinia_chrysanthemi%2FAsparaginaseErwiniaChrysanthemi_Sassen2017_parameter_estimat%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-11 14:55 UTC</sub>
