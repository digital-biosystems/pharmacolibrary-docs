<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A11H&quot;,&quot;href&quot;:&quot;atc/A11H.md&quot;},{&quot;label&quot;:&quot;inositol&quot;,&quot;href&quot;:&quot;drugs/drug_inositol/&quot;},{&quot;label&quot;:&quot;Phelps_2016 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Inositol_Phelps2016_reference&quot;,&quot;label&quot;:&quot;Phelps_2016_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_inositol/Inositol_Phelps2016_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;pd_Taghizadeh_2022_IP1&quot;,&quot;label&quot;:&quot;Taghizadeh_2022 \u00b7 IP1&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_inositol/pd_Taghizadeh_2022_IP1.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# inositol — `Inositol_Phelps2016_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The model does not reproduce the paper's terminal half-life (paper 5.22, model 5.22).

<div class="pk-model-meta" hidden drug="inositol" model-id="Inositol_Phelps2016_reference" status="needs_review" stale="false" population="preterm infants" measured-compound="inositol" parameterization="mechanistic" topology="1C"></div>

## Citation
Phelps DL, Ward RM, Williams RL, Nolen TL, Watterberg KL, Oh W et al. Safety and pharmacokinetics of multiple dose myo-inositol in preterm infants. Pediatric research 80(2):209–217 (2016).
  ·  DOI: [10.1038/pr.2016.97](https://doi.org/10.1038/pr.2016.97)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** preterm infants · condition RDS · age group neonate.

**Dosing:** 700, 2800, 5600 mg, oral, multiple, every 12 h.

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_inositol/Inositol_Phelps2016_reference/Inositol_Phelps2016_reference.svg" alt="Inositol_Phelps2016_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v_inositol cl_inositol kel_inositol t1_2z_inositol e_inositol r1_inositol"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| V – volume | V | 0.5115 | L/kg | 0.0345 |
| Cl – clearance | CL | 0.0679 | L/kg/hr | 0.0064 |
| k – elimination rate (=Cl/V) | kel | 0.1327 | 1/h | 0.0154 |
| t1/2 – half=life (=.693/k) | t1/2z | 5.22 | h | 0.605 |
| E – concentration due to endogenous infusion (=R/Cl) | E | 39.26 | Standard Error | 1.655 |
| Endogenous infusion rate (uR) | R1 | 0.4899 | mg/kg/hr |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_inositol/Inositol_Phelps2016_reference/Inositol_Phelps2016_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.882). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's terminal half-life (paper 5.22, model 5.22).**

Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. A reported unit could not be converted (E and R1), so that value has no SI equivalent. Extracted — inositol: V 0.511 L/kg, CL 0.0679 L/kg/hr, kel 0.133 1/h, t1/2z 5.22 h, E 39.3 Standard Error, R1 0.49 mg/kg/hr.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has inositol, the second reading myo-Inositol; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| V – volume | `Q61` · V | 0.5115 | L/kg | 0.03581 | m3 | L | 0.0345 | llm_confirmed (0.6) | T4:row3:col2, T4:row3:col3, T4:row3:col4 |
| Cl – clearance | `Q22` · CL | 0.0679 | L/kg/hr | 1.32e-06 | m3/s | L/h | 0.0064 | llm_confirmed (0.6) | T4:row4:col2, T4:row4:col3, T4:row4:col4 |
| k – elimination rate (=Cl/V) | `Q47` · kel | 0.1327 | 1/h | 3.686e-05 | 1/s | 1/h | 0.0154 | llm_confirmed (0.6) | T4:row8:col1, T4:row8:col2, T4:row8:col3, T4:row8:col4 |
| t1/2 – half=life (=.693/k) | `Q57` · t1/2z | 5.22 | h | 1.879e+04 | s | h | 0.605 | llm_confirmed (0.6) | T4:row9:col2, T4:row9:col3, T4:row9:col4 |
| E – concentration due to endogenous infusion (=R/Cl) | `Q38` · E | 39.26 | Standard Error |  |  | s·error·tandard | 1.655 | llm (0.6) | T4:row10:col2, T4:row10:col3, T4:row10:col4 |
| Endogenous infusion rate (uR) | `Q307` · R1 | 0.4899 | mg/kg/hr |  |  | mg/kg/hr |  | llm_confirmed (0.6) | Phelps_2016_table_5:row2:col2, Phelps_2016_table_5:row2:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'units' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- unit_dimension_unknown: 'Standard Error' (V)
- unit_dimension_unknown: 'Standard Error' (CL)
- dropped unlinked row (NIL): 'R – endogenous infusion rate' — extend the ontology if this is a real PK parameter (source ['T4:row5:col2', 'T4:row5:col3', 'T4:row5:col4'])
- unit_dimension_unknown: 'Standard Error' (kel)
- unit_dimension_unknown: 'Standard Error' (t1/2z)
- unit_dimension_unknown: 'Standard Error' (E)
- unit_dimension_unknown: 'uV' (V)
- dropped duplicate Q61 ('Volume (uV)', value '0.1181') — already have one for this compound
- unit_dimension_unknown: 'uCl' (CL)
- dropped duplicate Q22 ('Clearance (uCl)', value '0.3508') — already have one for this compound
- unit_dimension_unknown: 'uR' (R1)
- implicit units: 'V – volume' → L/kg (from the paper text: "The paper explicitly states in the Results section: 'Analyses showed a mean volume of distribution 0.657 L/kg'.")
- implicit units: 'Cl – clearance' → L/kg/hr (from the paper text: "The paper explicitly states in the Results section: 'clearance 0.058 L/kg/hr'.")
- implicit units: 'k – elimination rate (=Cl/V)' → 1/h (from the popPK convention: 'The elimination rate constant k is calculated as Cl/V. Since Cl is L/kg/hr and V is L/kg, the units cancel to leave 1/h ')
- implicit units: 't1/2 – half=life (=.693/k)' → h (from the paper text: "The paper explicitly states in the Results and Discussion sections: 'half-life 7.90 hr' and 'The half-life estimates ran")
- implicit units: 'Endogenous infusion rate (uR)' → mg/kg/hr (from the popPK convention: 'The parameter is the zero-order endogenous infusion rate (R). The dose is given in mg/kg/day. The steady-state concentra')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=inositol
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- unparsed cell Phelps_2016_table_5:row1:col1 = '0.0a'
- unparsed cell Phelps_2016_table_5:row2:col1 = '0.0a'
- companion parameter table 5 transcribed (4 record(s))
- LLM selected parameter table(s) 4, 5

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.882 (15/17 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[e - concentration due to endogenous infusion].parameter_id` | Q900 | Q38 | mismatch |
| `gpt-oss-120b` | `screen.dose_compound` | inositol | myo-Inositol | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | pass |  |  |  |  |  |
| C1_half_life_beta | pass | 5.22 | 5.222 | 1 | 0.25 | reported t½β |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  |  |  | ['T4:row4:col2', 'T4:row4:col3', 'T4:row4:col4'] |
| C5_dimension_Q307 | pass | [mass] / [time] |  |  |  | ['Phelps_2016_table_5:row2:col2', 'Phelps_2016_table_5:row2:col3'] |
| C5_dimension_Q47 | pass | 1 / [time] |  |  |  | ['T4:row8:col1', 'T4:row8:col2', 'T4:row8:col3', 'T4:row8:col4'] |
| C5_dimension_Q57 | pass | [time] |  |  |  | ['T4:row9:col2', 'T4:row9:col3', 'T4:row9:col4'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  |  |  | ['T4:row3:col2', 'T4:row3:col3', 'T4:row3:col4'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.0679 |  |  | ['T4:row4:col2', 'T4:row4:col3', 'T4:row4:col4'] |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 4.75 L/h |  |  | ['T4:row4:col2', 'T4:row4:col3', 'T4:row4:col4'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 35.8 L |  |  | ['T4:row3:col2', 'T4:row3:col3', 'T4:row3:col4'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | C_central (measured=inositol) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 3 scholar param(s) emitted or defaulted | 3 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_t_half_terminal | reference | pass | 5.22 | 5.221 | 1 | reported 5.22 hr→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 7.9 | 5.221 | 0.6609 | reported 7.9 hr→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 6.31 | 5.221 | 0.8275 | reported 6.31 hr→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_inositol/Inositol_Phelps2016_reference/Inositol_Phelps2016_reference_modelica.zip" download>Inositol_Phelps2016_reference_modelica.zip</a> <span class="pk-size">(4.8 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_inositol/Inositol_Phelps2016_reference/Inositol_Phelps2016_reference_fmi.zip" download>Inositol_Phelps2016_reference_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_1C.fmu" download>PK_1C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_inositol/Inositol_Phelps2016_reference/Inositol_Phelps2016_reference_matlab.zip" download>Inositol_Phelps2016_reference_matlab.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_inositol/Inositol_Phelps2016_reference/Inositol_Phelps2016_reference_matlab_simbio.zip" download>Inositol_Phelps2016_reference_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_inositol/Inositol_Phelps2016_reference/Inositol_Phelps2016_reference_sbml.zip" download>Inositol_Phelps2016_reference_sbml.zip</a> <span class="pk-size">(2.6 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_inositol/Inositol_Phelps2016_reference/Inositol_Phelps2016_reference_cellml.zip" download>Inositol_Phelps2016_reference_cellml.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_inositol/Inositol_Phelps2016_reference/Inositol_Phelps2016_reference_nlmixr2.zip" download>Inositol_Phelps2016_reference_nlmixr2.zip</a> <span class="pk-size">(2.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.1802 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0007 | kg |
| input | model | `Cl` | 1.32e-06 | m3/s |
| input | model | `VdPerKg` | 0.0005115 | m3/kg |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Phelps DL, Ward RM, Williams RL, Nolen TL, Watterberg KL, Oh W et al. Safety and pharmacokinetics of multiple dose myo-inositol in preterm infants. Pediatric research 80(2):209–217 (2016). [doi:10.1038/pr.2016.97](https://doi.org/10.1038/pr.2016.97)

**This record:** Pharmacolibrary, model `Inositol_Phelps2016_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_inositol/Inositol_Phelps2016_reference>

```bibtex
@misc{pharmacolibrary_InositolPhelps2016reference,
  title  = {{Pharmacolibrary model Inositol_Phelps2016_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_inositol/Inositol_Phelps2016_reference},
  note   = {Parameters from doi:10.1038/pr.2016.97},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 700 mg infusion over 10 min, single dose. Doses in the paper: 700, 2800, 5600 mg.

<dbs-fmusim paramsurl="drugs/drug_inositol/Inositol_Phelps2016_reference/Inositol_Phelps2016_reference_params.json" metaurl="assets/fmu/PK_1C.vr.json" wasmurl="assets/fmu/PK_1C.js" controlsurl="drugs/drug_inositol/Inositol_Phelps2016_reference/Inositol_Phelps2016_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C` · parameters `Inositol_Phelps2016_reference_params.json` · controls `Inositol_Phelps2016_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Binositol%5D%20Inositol_Phelps2016_reference&amp;body=Drug%3A%20inositol%0ARecord%3A%20Inositol_Phelps2016_reference%0APaper%3A%20Phelps_2016%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_inositol%2FInositol_Phelps2016_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 16:34 UTC</sub>
