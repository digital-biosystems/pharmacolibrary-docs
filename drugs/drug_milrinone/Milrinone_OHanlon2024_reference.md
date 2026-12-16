<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C01C&quot;,&quot;href&quot;:&quot;atc/C01C.md&quot;},{&quot;label&quot;:&quot;milrinone&quot;,&quot;href&quot;:&quot;drugs/drug_milrinone/&quot;},{&quot;label&quot;:&quot;OHanlon_2024 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Milrinone_Paradisis2007_reference&quot;,&quot;label&quot;:&quot;Paradisis_2007_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_milrinone/Milrinone_Paradisis2007_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Milrinone_OHanlon2024_reference&quot;,&quot;label&quot;:&quot;OHanlon_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_milrinone/Milrinone_OHanlon2024_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# milrinone — `Milrinone_OHanlon2024_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> cross_check_disputed; x1_cross_check.

<div class="pk-model-meta" hidden drug="milrinone" model-id="Milrinone_OHanlon2024_reference" status="needs_review" stale="false" population="paediatric patients (premature neonates to adolescents) after cardiac surgery" measured-compound="milrinone" parameterization="mechanistic" topology="1C"></div>

## Citation
O'Hanlon CJ, Sumpter A, Anderson BJ, Hannam JA. Time-Varying Clearance in Milrinone Pharmacokinetics from Premature Neonates to Adolescents. Clinical pharmacokinetics 63(5):695–706 (2024).
  ·  DOI: [10.1007/s40262-024-01372-5](https://doi.org/10.1007/s40262-024-01372-5)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** paediatric patients (premature neonates to adolescents) after cardiac surgery · condition low cardiac output syndrome after cardiopulmonary bypass · age group mixed · n = 50.

**Dosing:** 0.25, 0.5, 0.75, 50 µg/kg/min, iv, multiple.

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 2 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_milrinone/Milrinone_OHanlon2024_reference/Milrinone_OHanlon2024_reference.svg" alt="Milrinone_OHanlon2024_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_milrinone v_milrinone"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| CL | CL | 17.8 | L/h/70 kg | 4.58 |
| V | V | 20.4 | L/70 kg | 5.08 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_milrinone/Milrinone_OHanlon2024_reference/Milrinone_OHanlon2024_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by kimi-k3.1-pro (not confirmed, agreement 0.091), gpt-oss-120b (not confirmed, agreement 0.444). Primary extraction retained.">cross-check: disputed 0/2</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**cross_check_disputed; x1_cross_check.**

Extracted — milrinone: CL 17.8 L/h/70 kg, V 20.4 L/70 kg.

A second, independent reading of the paper (`kimi-k3.1-pro`) disagrees on which compound was dosed: this record has milrinone, the second reading unknown; it also differs on 9 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| CL | `Q22` · CL | 17.8 | L/h/70 kg | 4.944e-06 | m3/s | L/h | 4.58 | exact (1) | Tab2:row1:col1, Tab2:row1:col2, Tab2:row1:col3, Tab2:row1:col4, Tab2:row1:col5, Tab2:row1:col6 |
| V | `Q61` · V | 20.4 | L/70 kg | 0.0204 | m3 | L | 5.08 | exact (1) | Tab2:row2:col1, Tab2:row2:col2, Tab2:row2:col3, Tab2:row2:col4, Tab2:row2:col5, Tab2:row2:col6 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section residual_error: 'CV batch 1' routed out of structural estimates ('Residual error')
- table section residual_error: 'SD batch 1' routed out of structural estimates ('Residual error')
- table section residual_error: 'CV batch 2' routed out of structural estimates ('Residual error')
- table section residual_error: 'SD batch 2' routed out of structural estimates ('Residual error')
- table section residual_error: 'CV Paradisis et al. [5]' routed out of structural estimates ('Residual error')
- table section residual_error: 'SD Paradisis et al. [5]' routed out of structural estimates ('Residual error')
- table section residual_error: 'PPV RUV' routed out of structural estimates ('Residual error')
- column 'units' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'TM50' — extend the ontology if this is a real PK parameter (source ['Tab2:row4:col2', 'Tab2:row4:col3', 'Tab2:row4:col4', 'Tab2:row4:col5', 'Tab2:row4:col6'])
- dropped PD-category row 'HILL' → Q325 (Hill, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Tab2:row5:col2', 'Tab2:row5:col3', 'Tab2:row5:col4', 'Tab2:row5:col5', 'Tab2:row5:col6'])
- dropped duplicate Q22 ('Ffat CL', value '0') — already have one for this compound
- dropped duplicate Q61 ('Ffat V', value '0') — already have one for this compound
- dropped unlinked row (NIL): 'TCL' — extend the ontology if this is a real PK parameter (source ['Tab2:row10:col2', 'Tab2:row10:col3', 'Tab2:row10:col4', 'Tab2:row10:col5', 'Tab2:row10:col6'])
- dropped unlinked row (NIL): 'FCL' — extend the ontology if this is a real PK parameter (source ['Tab2:row11:col2', 'Tab2:row11:col3', 'Tab2:row11:col4', 'Tab2:row11:col5', 'Tab2:row11:col6'])
- dropped duplicate Q61 ('TVOL', value '0.977') — already have one for this compound
- dropped unlinked row (NIL): 'FV' — extend the ontology if this is a real PK parameter (source ['Tab2:row14:col2', 'Tab2:row14:col3', 'Tab2:row14:col4', 'Tab2:row14:col5', 'Tab2:row14:col6'])
- dropped duplicate Q22 ('PPV CL', value '0.354') — already have one for this compound
- dropped duplicate Q61 ('PPV V', value '0.336') — already have one for this compound
- dropped duplicate Q22 ('r CL V', value '0.906') — already have one for this compound
- implicit units: 'CL' → L/h/70 kg (from the paper text: "Table 2 lists the unit for parameter 'CL' as 'L/h/70 kg'. Additionally, the Results section states: 'Population paramete")
- implicit units: 'V' → L/70 kg (from the paper text: "Table 2 lists the unit for parameter 'V' as 'L/70 kg'. Additionally, the Results section states: 'volume 20.4 L/h/70 kg'")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=milrinone
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  ·  0 of 2 readers agree  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `kimi-k3.1-pro` | not confirmed | 0.091 (1/11 fields) | 10 |
| `gpt-oss-120b` | not confirmed | 0.444 (4/9 fields) | 5 |

<details><summary>15 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl].rse_percent` | 4.58 |  | mismatch |
| `gpt-oss-120b` | `parameters[cl].value` | 17.8 | 17.6 | mismatch |
| `gpt-oss-120b` | `parameters[tcl]` |  | 11.9 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v].rse_percent` | 5.08 |  | mismatch |
| `gpt-oss-120b` | `parameters[v].value` | 20.4 | 20.8 | mismatch |
| `kimi-k3.1-pro` | `model.parameterization` | mechanistic | apparent | mismatch |
| `kimi-k3.1-pro` | `parameters[cl].rse_percent` | 4.58 |  | mismatch |
| `kimi-k3.1-pro` | `parameters[cl].value` | 17.8 | 17.6 | mismatch |
| `kimi-k3.1-pro` | `parameters[fcl]` |  | 0.363 | only_one_extracted |
| `kimi-k3.1-pro` | `parameters[ffat v]` |  | 0 | only_one_extracted |
| `kimi-k3.1-pro` | `parameters[tm50]` |  | 49.8 | only_one_extracted |
| `kimi-k3.1-pro` | `parameters[v].rse_percent` | 5.08 |  | mismatch |
| `kimi-k3.1-pro` | `parameters[v].value` | 20.4 | 20.8 | mismatch |
| `kimi-k3.1-pro` | `screen.dose_compound` | milrinone | unknown | mismatch |
| `kimi-k3.1-pro` | `screen.primary_analyte` | milrinone | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 2 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Tab2:row1:col1', 'Tab2:row1:col2', 'Tab2:row1:col3', 'Tab2:row1:col4', 'Tab2:row1:col5', 'Tab2:row1:col6'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Tab2:row2:col1', 'Tab2:row2:col2', 'Tab2:row2:col3', 'Tab2:row2:col4', 'Tab2:row2:col5', 'Tab2:row2:col6'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 17.8 | ['Tab2:row1:col1', 'Tab2:row1:col2', 'Tab2:row1:col3', 'Tab2:row1:col4', 'Tab2:row1:col5', 'Tab2:row1:col6'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 17.8 L/h | ['Tab2:row1:col1', 'Tab2:row1:col2', 'Tab2:row1:col3', 'Tab2:row1:col4', 'Tab2:row1:col5', 'Tab2:row1:col6'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 20.4 L | ['Tab2:row2:col1', 'Tab2:row2:col2', 'Tab2:row2:col3', 'Tab2:row2:col4', 'Tab2:row2:col5', 'Tab2:row2:col6'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_output_variable | pass | C_central (measured=milrinone) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 2 scholar param(s) emitted or defaulted | 2 covered |  | all structural parameters accounted for |
| T3_topology_template | pass | 1C → PK_1C* | PK_1C |  | engineer template must match the scholar topology |
| T6_deviations | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check | fail | no second reader contradicts | verdict disputed; agreement 0.091 (5 of 20 compared fields agree, 4 extracted by one reader only); 0 of 2 reader(s) without a contradiction (gpt-oss-120b, kimi-k3.1-pro) | 0.091 | cross-check contradicted by a second reader: verdict disputed; agreement 0.091 (5 of 20 compared fields agree, 4 extracted by one reader only); 0 of 2 reader(s) without a contradiction (gpt-oss-120b, kimi-k3.1-pro) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_milrinone/Milrinone_OHanlon2024_reference/Milrinone_OHanlon2024_reference_modelica.zip" download>Milrinone_OHanlon2024_reference_modelica.zip</a> <span class="pk-size">(4.3 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_milrinone/Milrinone_OHanlon2024_reference/Milrinone_OHanlon2024_reference_fmi.zip" download>Milrinone_OHanlon2024_reference_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_1C.fmu" download>PK_1C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_milrinone/Milrinone_OHanlon2024_reference/Milrinone_OHanlon2024_reference_matlab.zip" download>Milrinone_OHanlon2024_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_milrinone/Milrinone_OHanlon2024_reference/Milrinone_OHanlon2024_reference_matlab_simbio.zip" download>Milrinone_OHanlon2024_reference_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_milrinone/Milrinone_OHanlon2024_reference/Milrinone_OHanlon2024_reference_sbml.zip" download>Milrinone_OHanlon2024_reference_sbml.zip</a> <span class="pk-size">(2.6 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_milrinone/Milrinone_OHanlon2024_reference/Milrinone_OHanlon2024_reference_cellml.zip" download>Milrinone_OHanlon2024_reference_cellml.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_milrinone/Milrinone_OHanlon2024_reference/Milrinone_OHanlon2024_reference_nlmixr2.zip" download>Milrinone_OHanlon2024_reference_nlmixr2.zip</a> <span class="pk-size">(2.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.2112 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 5e-05 | kg |
| input | model | `Cl` | 4.944e-06 | m3/s |
| input | model | `VdPerKg` | 0.0002914 | m3/kg |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): O'Hanlon CJ, Sumpter A, Anderson BJ, Hannam JA. Time-Varying Clearance in Milrinone Pharmacokinetics from Premature Neonates to Adolescents. Clinical pharmacokinetics 63(5):695–706 (2024). [doi:10.1007/s40262-024-01372-5](https://doi.org/10.1007/s40262-024-01372-5)

**This record:** Pharmacolibrary, model `Milrinone_OHanlon2024_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_milrinone/Milrinone_OHanlon2024_reference>

```bibtex
@misc{pharmacolibrary_MilrinoneOHanlon2024reference,
  title  = {{Pharmacolibrary model Milrinone_OHanlon2024_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_milrinone/Milrinone_OHanlon2024_reference},
  note   = {Parameters from doi:10.1007/s40262-024-01372-5},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 50 mg infusion over 10 min, single dose. _The paper's dose was not captured; the default is the WHO ATC DDD 50 mg parenteral (C01CE02) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/drug_milrinone/Milrinone_OHanlon2024_reference/Milrinone_OHanlon2024_reference_params.json" metaurl="assets/fmu/PK_1C.vr.json" wasmurl="assets/fmu/PK_1C.js" controlsurl="drugs/drug_milrinone/Milrinone_OHanlon2024_reference/Milrinone_OHanlon2024_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C` · parameters `Milrinone_OHanlon2024_reference_params.json` · controls `Milrinone_OHanlon2024_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmilrinone%5D%20Milrinone_OHanlon2024_reference&amp;body=Drug%3A%20milrinone%0ARecord%3A%20Milrinone_OHanlon2024_reference%0APaper%3A%20OHanlon_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_milrinone%2FMilrinone_OHanlon2024_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-06 08:56 UTC</sub>
