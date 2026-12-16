<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Fungal toxins&quot;,&quot;href&quot;:&quot;toxins/FUNG.md&quot;},{&quot;label&quot;:&quot;Simvastatin&quot;,&quot;href&quot;:&quot;drugs/toxin_simvastatin/&quot;},{&quot;label&quot;:&quot;Kumagai_2020 \u00b7 simvastatin_tas_303_day_19&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Simvastatin_Kumagai2020_simvastatin_tas_303_day_19&quot;,&quot;label&quot;:&quot;Kumagai_2020_simvastatin_tas_303_day_19&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_simvastatin/Simvastatin_Kumagai2020_simvastatin_tas_303_day_19.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Simvastatin_Wu2016_reference&quot;,&quot;label&quot;:&quot;Wu_2016_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_simvastatin/Simvastatin_Wu2016_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Simvastatin — `Simvastatin_Kumagai2020_simvastatin_tas_303_day_19`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The model does not reproduce the paper's terminal half-life (paper 36, model 2.4); the model does not reproduce the paper's peak concentration (Cmax) (paper 9.8e-07, model 1.86e-07) (+1 more).

<div class="pk-model-meta" hidden drug="Simvastatin" model-id="Simvastatin_Kumagai2020_simvastatin_tas_303_day_19" status="needs_review" stale="false" population="12 healthy participants" measured-compound="Simvastatin" parameterization="apparent" topology="1C"></div>

## Citation
Kumagai Y, Fujita T, Maeda M, Sasaki Y, Nagaoka M, Huang J et al. A Drug-Drug Interaction Study to Evaluate the Effect of TAS-303 on CYP3A Activity in the Small Intestine and Liver. Journal of clinical pharmacology 60(6):702–710 (2020).
  ·  DOI: [10.1002/jcph.1583](https://doi.org/10.1002/jcph.1583)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** 12 healthy participants · condition healthy · age group adult · n = 12.

**Dosing:** 1, 3, 5 mg, mixed, multiple, every 24 h.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 8 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/toxin_simvastatin/Simvastatin_Kumagai2020_simvastatin_tas_303_day_19/Simvastatin_Kumagai2020_simvastatin_tas_303_day_19.svg" alt="Simvastatin_Kumagai2020_simvastatin_tas_303_day_19 diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_simvastatin tmax_simvastatin auct_simvastatin auc_simvastatin t1_2z_simvastatin cl_f_simvastatin v_f_simvastatin kabs_simvastatin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax, ng/mL | Cmax | 1.217 | ng/mL |
| tmax, h | tmax | 1.75 | h |
| AUC0–t, ng•h/mL | AUCt | 4.527 | ng·h/mL |
| AUC0–inf, ng•h/mL | AUC∞ | 4.878 | ng·h/mL |
| t1/2, h | t1/2z | 2.8 | h |
| CL/F, L/h | CL/F | 1196.1 | L/h |
| Vd/F, L | V/F | 4452 | L |
| ka (h−1) | kabs | 4.226 | h−1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_simvastatin/Simvastatin_Kumagai2020_simvastatin_tas_303_day_19/Simvastatin_Kumagai2020_simvastatin_tas_303_day_19_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's terminal half-life (paper 36, model 2.4); the model does not reproduce the paper's peak concentration (Cmax) (paper 9.8e-07, model 1.86e-07) (+1 more).**

Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's peak concentration (Cmax) differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's time of the peak (tmax) differs from the value the paper reports by more than the tolerance. A reported unit could not be converted (AUCt and AUC∞), so that value has no SI equivalent. Extracted — simvastatin: Cmax 1.22 ng/mL, tmax 1.75 h, AUCt 4.53 ng·h/mL, AUC∞ 4.88 ng·h/mL, t1/2z 2.8 h, CL/F 1.2e+03 L/h, V/F 4.45e+03 L, kabs 4.23 h−1.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax, ng/mL | `Q32` · Cmax | 1.217 | ng/mL | 1.217e-06 | kg/m3 | ng/ml | exact (1) | Kumagai_2020_table_p5_1:row0:col2 |
| tmax, h | `Q56` · tmax | 1.75 | h | 6300 | s | h | exact (1) | Kumagai_2020_table_p5_1:row1:col2 |
| AUC0–t, ng•h/mL | `Q19` · AUCt | 4.527 | ng·h/mL |  |  | ng·h/mL | llm_confirmed (0.6) | Kumagai_2020_table_p5_1:row2:col2 |
| AUC0–inf, ng•h/mL | `Q17` · AUC∞ | 4.878 | ng·h/mL |  |  | ng·h/mL | llm_confirmed (0.6) | Kumagai_2020_table_p5_1:row3:col2 |
| t1/2, h | `Q57` · t1/2z | 2.8 | h | 1.008e+04 | s | h | half_life_rule (0.95) | Kumagai_2020_table_p5_1:row4:col2 |
| CL/F, L/h | `Q27` · CL/F | 1196.1 | L/h | 0.0003322 | m3/s | l/h | exact (1) | Kumagai_2020_table_p5_1:row5:col2 |
| Vd/F, L | `Q76` · V/F | 4452 | L | 4.452 | m3 | l | exact (1) | Kumagai_2020_table_p5_1:row6:col2 |
| ka (h−1) | `Q49` · kabs | 4.226 | h−1 | 0.001174 | 1/s | 1/h | review_gapfill (0.7) | Chang_2022:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- implicit units: 'AUC0–t, ng•h/mL' → ng·h/mL (from the paper text: "The paper states: 'Corresponding values on day 19 ... for simvastatin ... AUC0‐t ... 4.527 ± 1.730 ng·h/mL'")
- implicit units: 'AUC0–inf, ng•h/mL' → ng·h/mL (from the paper text: "The paper states: 'Corresponding values on day 19 ... for simvastatin ... AUC0‐inf ... 4.878 ± 1.818 ng·h/mL'")
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Simvastatin
- toxin: 2 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- population split: 'simvastatin + tas-303 (day 19)' subgroup of Kumagai_2020 (paper reports 2 populations: simvastatin + tas-303 (day 19), simvastatin alone (day 1))
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Chang_2022's review values (primary lacked it)

**Extraction notes:**
- table Kumagai_2020_table_3: unknown_column_role
- table Kumagai_2020_table_3: unparsed_numeric_cell
- companion parameter table 3 transcribed (16 record(s))
- LLM selected parameter table(s) 2, 3

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q17 | pass | [time] * [mass] / [length] ** 3 |  | ['Kumagai_2020_table_p5_1:row3:col2'] |
| C5_dimension_Q19 | pass | [time] * [mass] / [length] ** 3 |  | ['Kumagai_2020_table_p5_1:row2:col2'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Kumagai_2020_table_p5_1:row5:col2'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Kumagai_2020_table_p5_1:row0:col2'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Chang_2022:review'] |
| C5_dimension_Q56 | pass | [time] |  | ['Kumagai_2020_table_p5_1:row1:col2'] |
| C5_dimension_Q57 | pass | [time] |  | ['Kumagai_2020_table_p5_1:row4:col2'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Kumagai_2020_table_p5_1:row6:col2'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 1.2e+03 L/h | ['Kumagai_2020_table_p5_1:row5:col2'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 4.45e+03 L | ['Kumagai_2020_table_p5_1:row6:col2'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=Simvastatin) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 3 scholar param(s) emitted or defaulted | 3 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_cmax | reference | fail | 9.8e-07 | 1.858e-07 | 0.1896 | reported 0.98 ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | skipped | 1.326 | 1.858e-07 |  | unresolved concentration unit (exp '', sim 'kg/m3') |
| T1_t_half_beta | reference | fail | 36 | 2.4 | 0.0667 | reported 36.0 hours→SI vs simulated h |
| T1_t_half_beta | reference | fail | 23 | 2.4 | 0.1044 | reported 23.0 hours→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 1.136 | 2.4 | 2.113 | reported 1.136 →SI vs simulated h |
| T1_t_half_terminal | reference | skipped | 1.136 | 2.4 |  | unresolved time unit 'null' |
| T1_tmax | reference | pass | 1 | 0.8176 | 0.8176 | reported 1.0 hours→SI vs simulated h |
| T1_tmax | reference | fail | 1.75 | 0.8176 | 0.4672 | reported 1.75 hours→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_simvastatin/Simvastatin_Kumagai2020_simvastatin_tas_303_day_19/Simvastatin_Kumagai2020_simvastatin_tas_303_day_19_modelica.zip" download>Simvastatin_Kumagai2020_simvastatin_tas_303_day_19_modelica.zip</a> <span class="pk-size">(4.5 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_simvastatin/Simvastatin_Kumagai2020_simvastatin_tas_303_day_19/Simvastatin_Kumagai2020_simvastatin_tas_303_day_19_fmi.zip" download>Simvastatin_Kumagai2020_simvastatin_tas_303_day_19_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_simvastatin/Simvastatin_Kumagai2020_simvastatin_tas_303_day_19/Simvastatin_Kumagai2020_simvastatin_tas_303_day_19_matlab.zip" download>Simvastatin_Kumagai2020_simvastatin_tas_303_day_19_matlab.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_simvastatin/Simvastatin_Kumagai2020_simvastatin_tas_303_day_19/Simvastatin_Kumagai2020_simvastatin_tas_303_day_19_matlab_simbio.zip" download>Simvastatin_Kumagai2020_simvastatin_tas_303_day_19_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_simvastatin/Simvastatin_Kumagai2020_simvastatin_tas_303_day_19/Simvastatin_Kumagai2020_simvastatin_tas_303_day_19_sbml.zip" download>Simvastatin_Kumagai2020_simvastatin_tas_303_day_19_sbml.zip</a> <span class="pk-size">(2.7 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_simvastatin/Simvastatin_Kumagai2020_simvastatin_tas_303_day_19/Simvastatin_Kumagai2020_simvastatin_tas_303_day_19_cellml.zip" download>Simvastatin_Kumagai2020_simvastatin_tas_303_day_19_cellml.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.4186 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-06 | kg |
| input | model | `Cl` | 0.0003322 | m3/s |
| input | model | `VdPerKg` | 0.0636 | m3/kg |
| input | model | `ka` | 0.001174 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Kumagai Y, Fujita T, Maeda M, Sasaki Y, Nagaoka M, Huang J et al. A Drug-Drug Interaction Study to Evaluate the Effect of TAS-303 on CYP3A Activity in the Small Intestine and Liver. Journal of clinical pharmacology 60(6):702–710 (2020). [doi:10.1002/jcph.1583](https://doi.org/10.1002/jcph.1583)

**This record:** Pharmacolibrary, model `Simvastatin_Kumagai2020_simvastatin_tas_303_day_19`. <https://pharmacolibrary.github.io/#/drugs/toxin_simvastatin/Simvastatin_Kumagai2020_simvastatin_tas_303_day_19>

```bibtex
@misc{pharmacolibrary_SimvastatinKumagai2020simvastatintas303day19,
  title  = {{Pharmacolibrary model Simvastatin_Kumagai2020_simvastatin_tas_303_day_19}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_simvastatin/Simvastatin_Kumagai2020_simvastatin_tas_303_day_19},
  note   = {Parameters from doi:10.1002/jcph.1583},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 1 mg, single dose, first-order absorption (ka 4.23 /h, F 1). Doses in the paper: 1, 3, 5 mg.

<dbs-fmusim paramsurl="drugs/toxin_simvastatin/Simvastatin_Kumagai2020_simvastatin_tas_303_day_19/Simvastatin_Kumagai2020_simvastatin_tas_303_day_19_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/toxin_simvastatin/Simvastatin_Kumagai2020_simvastatin_tas_303_day_19/Simvastatin_Kumagai2020_simvastatin_tas_303_day_19_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `Simvastatin_Kumagai2020_simvastatin_tas_303_day_19_params.json` · controls `Simvastatin_Kumagai2020_simvastatin_tas_303_day_19_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsimvastatin%5D%20Simvastatin_Kumagai2020_simvastatin_tas_303_day_19&amp;body=Drug%3A%20simvastatin%0ARecord%3A%20Simvastatin_Kumagai2020_simvastatin_tas_303_day_19%0APaper%3A%20Kumagai_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_simvastatin%2FSimvastatin_Kumagai2020_simvastatin_tas_303_day_19%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-19 03:45 UTC</sub>
