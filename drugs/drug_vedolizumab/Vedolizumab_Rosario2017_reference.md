<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L04A&quot;,&quot;href&quot;:&quot;atc/L04A.md&quot;},{&quot;label&quot;:&quot;vedolizumab&quot;,&quot;href&quot;:&quot;drugs/drug_vedolizumab/&quot;},{&quot;label&quot;:&quot;Rosario_2017 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Vedolizumab_Dreesen2019_reference&quot;,&quot;label&quot;:&quot;Dreesen_2019_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_vedolizumab/Vedolizumab_Dreesen2019_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Vedolizumab_Duvnjak2025_reference&quot;,&quot;label&quot;:&quot;Duvnjak_2025_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_vedolizumab/Vedolizumab_Duvnjak2025_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# vedolizumab — `Vedolizumab_Rosario2017_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The model does not reproduce the paper's terminal half-life (model/paper ratio 0.55).

<div class="pk-model-meta" hidden drug="vedolizumab" model-id="Vedolizumab_Rosario2017_reference" status="needs_review" stale="false" population="adults with ulcerative colitis or Crohn&#39;s disease and healthy volunteers" measured-compound="vedolizumab" parameterization="mechanistic" topology="1C"></div>

## Citation
Rosario M, Dirks NL, Milch C, Parikh A, Bargfrede M, Wyant T et al. A Review of the Clinical Pharmacokinetics, Pharmacodynamics, and Immunogenicity of Vedolizumab. Clinical pharmacokinetics 56(11):1287–1301 (2017).
  ·  DOI: [10.1007/s40262-017-0546-0](https://doi.org/10.1007/s40262-017-0546-0)

## Population and dosing

**Population:** adults with ulcerative colitis or Crohn's disease and healthy volunteers · condition ulcerative colitis or Crohn's disease · age group adult.

**Dosing:** 35, 700 mg, iv, multiple.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_vedolizumab auclast_vedolizumab auc_vedolizumab t1_2z_vedolizumab cl_vedolizumab v_vedolizumab vss_vedolizumab auct_vedolizumab"></div>

| label | parameter | value | unit |
|---|---|---|---|
| C max (µg/mL) | Cmax | 48.2 | µg/mL |
| AUC0−tlast (µg·day/mL) | AUClast | 884 | µg·day/mL |
| AUC0−∞ (µg·day/mL) | AUC∞ | 899 | µg·day/mL |
| t ½ (day) | t1/2z | 14.3 | day |
| CL (L/day) | CL | 0.200 | L/day |
| V z (L) | V | 4.05 | L |
| V ss (L) | Vss | 5.72 | L |
| AUCday 0–14 (µg·day/mL) | AUCt | 375 | µg·day/mL |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_vedolizumab/Vedolizumab_Rosario2017_reference/Vedolizumab_Rosario2017_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.75). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's terminal half-life (model/paper ratio 0.55).**

Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. A reported unit could not be converted (Cmax, AUClast, AUC∞ and AUCt), so that value has no SI equivalent. Extracted — vedolizumab: Cmax 48.2 µg/mL, AUClast 884 µg·day/mL, AUC∞ 899 µg·day/mL, t1/2z 14.3 day, CL 0.2 L/day, V 4.05 L, Vss 5.72 L, AUCt 375 µg·day/mL.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has vedolizumab, the second reading unknown; it also differs on 2 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| C max (µg/mL) | `Q32` · Cmax | 48.2 | µg/mL |  |  | µg/ml | space_fold (0.95) | Tab2:row2:col1, Tab2:row2:col2, Tab2:row2:col3, Tab2:row2:col4, Tab2:row2:col5, Rosario_2017_table_1:row1:col1, Rosario_2017_table_1:row1:col2, Rosario_2017_table_1:row1:col3, Rosario_2017_table_1:row1:col4, Rosario_2017_table_1:row1:col5 |
| AUC0−tlast (µg·day/mL) | `Q74` · AUClast | 884 | µg·day/mL |  |  | (d·µg)/ml | exact (1) | Tab2:row3:col1, Tab2:row3:col2, Tab2:row3:col4, Tab2:row3:col5, Rosario_2017_table_1:row2:col1, Rosario_2017_table_1:row2:col2, Rosario_2017_table_1:row2:col3, Rosario_2017_table_1:row2:col4, Rosario_2017_table_1:row2:col5 |
| AUC0−∞ (µg·day/mL) | `Q17` · AUC∞ | 899 | µg·day/mL |  |  | (d·µg)/ml | exact (1) | Tab2:row4:col1, Tab2:row4:col2, Tab2:row4:col4, Tab2:row4:col5, Rosario_2017_table_1:row3:col1, Rosario_2017_table_1:row3:col2, Rosario_2017_table_1:row3:col3, Rosario_2017_table_1:row3:col4, Rosario_2017_table_1:row3:col5 |
| t ½ (day) | `Q57` · t1/2z | 14.3 | day | 1.236e+06 | s | d | llm (0.6) | Tab2:row5:col1, Tab2:row5:col2, Tab2:row5:col4, Tab2:row5:col5, Rosario_2017_table_1:row6:col1, Rosario_2017_table_1:row6:col2, Rosario_2017_table_1:row6:col3, Rosario_2017_table_1:row6:col4, Rosario_2017_table_1:row6:col5, Rosario_2017_table_3:row5:col1, Rosario_2017_table_3:row5:col2, Rosario_2017_table_3:row5:col3 |
| CL (L/day) | `Q22` · CL | 0.200 | L/day | 2.315e-09 | m3/s | l/d | exact (1) | Tab2:row6:col1, Tab2:row6:col2, Tab2:row6:col4, Rosario_2017_table_1:row5:col1, Rosario_2017_table_1:row5:col2, Rosario_2017_table_1:row5:col3, Rosario_2017_table_1:row5:col4, Rosario_2017_table_1:row5:col5 |
| V z (L) | `Q61` · V | 4.05 | L | 0.00405 | m3 | l | space_fold (0.95) | Tab2:row7:col1, Tab2:row7:col2, Tab2:row7:col4, Rosario_2017_table_1:row4:col1, Rosario_2017_table_1:row4:col2, Rosario_2017_table_1:row4:col3, Rosario_2017_table_1:row4:col4, Rosario_2017_table_1:row4:col5 |
| V ss (L) | `Q65` · Vss | 5.72 | L | 0.00572 | m3 | l | space_fold (0.95) | Tab2:row8:col1, Tab2:row8:col2, Tab2:row8:col4 |
| AUCday 0–14 (µg·day/mL) | `Q19` · AUCt | 375 | µg·day/mL |  |  | (d·µg)/ml | llm (0.6) | Rosario_2017_table_3:row3:col1, Rosario_2017_table_3:row3:col2, Rosario_2017_table_3:row3:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Study 1: 180 mg (n = 11b)' — extend the ontology if this is a real PK parameter (source ['Tab2:row1:col1', 'Tab2:row1:col2', 'Tab2:row1:col3', 'Tab2:row1:col4'])
- dropped unlinked row (NIL): '0.2 mg/kg (n = 4b)' — extend the ontology if this is a real PK parameter (source ['Rosario_2017_table_1:row0:col1', 'Rosario_2017_table_1:row0:col2', 'Rosario_2017_table_1:row0:col3', 'Rosario_2017_table_1:row0:col4'])
- dropped unlinked row (NIL): '2.0 mg/kg (n = 10b)' — extend the ontology if this is a real PK parameter (source ['Rosario_2017_table_3:row0:col1', 'Rosario_2017_table_3:row0:col2'])
- dropped duplicate Q32 ('C max, day 1 (µg/mL)', value '54.0') — already have one for this compound
- dropped duplicate Q32 ('C max, day 85 (µg/mL)', value '60.4') — already have one for this compound
- dropped duplicate Q19 ('AUCday 85–99 (µg·day/mL)', value '473') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=vedolizumab
- molar mass: none found for 'vedolizumab' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- companion parameter table 1 transcribed (34 record(s))
- companion parameter table 3 transcribed (17 record(s))
- LLM selected parameter table(s) 1, 2, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.75 (9/12 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[aucday 0-14]` | 375 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | vedolizumab | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | vedolizumab | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | pass |  |  |  |  |  |
| C1_half_life_beta | fail | 25.5 | 14.04 | 0.5504 | 0.25 | reported t½β |
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  |  |  | ['Tab2:row4:col1', 'Tab2:row4:col2', 'Tab2:row4:col4', 'Tab2:row4:col5', 'Rosario_2017_table_1:row3:col1', 'Rosario_2017_table_1:row3:col2', 'Rosario_2017_table_1:row3:col3', 'Rosario_2017_table_1:row3:col4', 'Rosario_2017_table_1:row3:col5'] |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  |  |  | ['Rosario_2017_table_3:row3:col1', 'Rosario_2017_table_3:row3:col2', 'Rosario_2017_table_3:row3:col3'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  |  |  | ['Tab2:row6:col1', 'Tab2:row6:col2', 'Tab2:row6:col4', 'Rosario_2017_table_1:row5:col1', 'Rosario_2017_table_1:row5:col2', 'Rosario_2017_table_1:row5:col3', 'Rosario_2017_table_1:row5:col4', 'Rosario_2017_table_1:row5:col5'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  |  |  | ['Tab2:row2:col1', 'Tab2:row2:col2', 'Tab2:row2:col3', 'Tab2:row2:col4', 'Tab2:row2:col5', 'Rosario_2017_table_1:row1:col1', 'Rosario_2017_table_1:row1:col2', 'Rosario_2017_table_1:row1:col3', 'Rosario_2017_table_1:row1:col4', 'Rosario_2017_table_1:row1:col5'] |
| C5_dimension_Q57 | pass | [time] |  |  |  | ['Tab2:row5:col1', 'Tab2:row5:col2', 'Tab2:row5:col4', 'Tab2:row5:col5', 'Rosario_2017_table_1:row6:col1', 'Rosario_2017_table_1:row6:col2', 'Rosario_2017_table_1:row6:col3', 'Rosario_2017_table_1:row6:col4', 'Rosario_2017_table_1:row6:col5', 'Rosario_2017_table_3:row5:col1', 'Rosario_2017_table_3:row5:col2', 'Rosario_2017_table_3:row5:col3'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  |  |  | ['Tab2:row7:col1', 'Tab2:row7:col2', 'Tab2:row7:col4', 'Rosario_2017_table_1:row4:col1', 'Rosario_2017_table_1:row4:col2', 'Rosario_2017_table_1:row4:col3', 'Rosario_2017_table_1:row4:col4', 'Rosario_2017_table_1:row4:col5'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  |  |  | ['Tab2:row8:col1', 'Tab2:row8:col2', 'Tab2:row8:col4'] |
| C5_dimension_Q74 | pass | [mass] * [time] / [length] ** 3 |  |  |  | ['Tab2:row3:col1', 'Tab2:row3:col2', 'Tab2:row3:col4', 'Tab2:row3:col5', 'Rosario_2017_table_1:row2:col1', 'Rosario_2017_table_1:row2:col2', 'Rosario_2017_table_1:row2:col3', 'Rosario_2017_table_1:row2:col4', 'Rosario_2017_table_1:row2:col5'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.2 |  |  | ['Tab2:row6:col1', 'Tab2:row6:col2', 'Tab2:row6:col4', 'Rosario_2017_table_1:row5:col1', 'Rosario_2017_table_1:row5:col2', 'Rosario_2017_table_1:row5:col3', 'Rosario_2017_table_1:row5:col4', 'Rosario_2017_table_1:row5:col5'] |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.00833 L/h |  |  | ['Tab2:row6:col1', 'Tab2:row6:col2', 'Tab2:row6:col4', 'Rosario_2017_table_1:row5:col1', 'Rosario_2017_table_1:row5:col2', 'Rosario_2017_table_1:row5:col3', 'Rosario_2017_table_1:row5:col4', 'Rosario_2017_table_1:row5:col5'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 4.05 L |  |  | ['Tab2:row7:col1', 'Tab2:row7:col2', 'Tab2:row7:col4', 'Rosario_2017_table_1:row4:col1', 'Rosario_2017_table_1:row4:col2', 'Rosario_2017_table_1:row4:col3', 'Rosario_2017_table_1:row4:col4', 'Rosario_2017_table_1:row4:col5'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 5.72 L |  |  | ['Tab2:row8:col1', 'Tab2:row8:col2', 'Tab2:row8:col4'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bvedolizumab%5D%20Vedolizumab_Rosario2017_reference&amp;body=Drug%3A%20vedolizumab%0ARecord%3A%20Vedolizumab_Rosario2017_reference%0APaper%3A%20Rosario_2017%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_vedolizumab%2FVedolizumab_Rosario2017_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 01:05 UTC</sub>
