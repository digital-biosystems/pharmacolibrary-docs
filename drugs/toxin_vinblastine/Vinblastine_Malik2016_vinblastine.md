<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Vinblastine&quot;,&quot;href&quot;:&quot;drugs/toxin_vinblastine/&quot;},{&quot;label&quot;:&quot;Malik_2016 \u00b7 vinblastine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Vinblastine_van1996_reference&quot;,&quot;label&quot;:&quot;van_1996_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_vinblastine/Vinblastine_van1996_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Vinblastine_Malik2016_reference&quot;,&quot;label&quot;:&quot;Malik_2016_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_vinblastine/Vinblastine_Malik2016_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Vinblastine_Malik2016_vinblastine&quot;,&quot;label&quot;:&quot;Malik_2016_vinblastine&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_vinblastine/Vinblastine_Malik2016_vinblastine.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Vinblastine_Owellen1975_reference&quot;,&quot;label&quot;:&quot;Owellen_1975_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_vinblastine/Vinblastine_Owellen1975_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Vinblastine_Sethi1984_reference&quot;,&quot;label&quot;:&quot;Sethi_1984_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_vinblastine/Vinblastine_Sethi1984_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Vinblastine — `Vinblastine_Malik2016_vinblastine`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The model does not reproduce the paper's peak concentration (Cmax) (paper 0.00771, model 7.04e-05); the model does not reproduce the paper's time of the peak (tmax) (paper 0.66, model 0.183) (+2 more).

<div class="pk-model-meta" hidden drug="Vinblastine" model-id="Vinblastine_Malik2016_vinblastine" status="needs_review" stale="false" population="18 Hodgkin&#39;s lymphoma male patients" measured-compound="Vinblastine" parameterization="mechanistic" topology="1C"></div>

## Citation
Malik MZ, Ahmad M, Muahammad S, Aamir MN. Pharmacokinetic evaluation of anticancer drugs in Hodgkin's lymphoma patients after their simultaneous administration. Pakistan journal of pharmaceutical sciences 29(6):2079–2082 (2016).

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** 18 Hodgkin's lymphoma male patients · condition Hodgkin's lymphoma · age group adult · n = 18.

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/toxin_vinblastine/Vinblastine_Malik2016_vinblastine/Vinblastine_Malik2016_vinblastine.svg" alt="Vinblastine_Malik2016_vinblastine diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_vinblastine tmax_vinblastine auc_vinblastine k21_vinblastine t1_2z_vinblastine mrt_vinblastine cl_vinblastine v_vinblastine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax (µg/ml) | Cmax | 7.95 | µg/ml |
| Tmax (h) | tmax | 0.08 | h |
| AUC0-∞ (µg/ml*h) | AUC∞ | 245.54 | µg/ml*h |
| K₂(h⁻¹) | k21 | 0.02 | h⁻¹ |
| T₁/₂ (h) | t1/2z | 35.06 | h |
| MRT (h) | MRT | 48.75 | h |
| Clearance (ml/h) | CL | 45.90 | ml/h |
| Vd (L/Kg) | V | 2.03 | L/Kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_vinblastine/Vinblastine_Malik2016_vinblastine/Vinblastine_Malik2016_vinblastine_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's peak concentration (Cmax) (paper 0.00771, model 7.04e-05); the model does not reproduce the paper's time of the peak (tmax) (paper 0.66, model 0.183) (+2 more).**

Simulated as the paper dosed it, the model's peak concentration (Cmax) differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's time of the peak (tmax) differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. Extracted — vinblastine: Cmax 7.95 µg/ml, tmax 0.08 h, AUC∞ 246 µg/ml*h, k21 0.02 h⁻¹, t1/2z 35.1 h, MRT 48.8 h, CL 45.9 ml/h, V 2.03 L/Kg.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax (µg/ml) | `Q32` · Cmax | 7.95 | µg/ml | 0.00795 | kg/m3 | µg/ml | exact (1) | Malik_2016_table_1:row2:col1 |
| Tmax (h) | `Q56` · tmax | 0.08 | h | 288 | s | h | exact (1) | Malik_2016_table_1:row2:col2 |
| AUC0-∞ (µg/ml*h) | `Q17` · AUC∞ | 245.54 | µg/ml*h | 883.9 | kg*s/m3 | µg/(h·ml) | exact (1) | Malik_2016_table_1:row2:col3 |
| K₂(h⁻¹) | `Q302` · k21 | 0.02 | h⁻¹ | 5.556e-06 | 1/s | 1/h | llm (0.6) | Malik_2016_table_1:row2:col4 |
| T₁/₂ (h) | `Q57` · t1/2z | 35.06 | h | 1.262e+05 | s | h | half_life_rule (0.95) | Malik_2016_table_1:row2:col5 |
| MRT (h) | `Q53` · MRT | 48.75 | h | 1.755e+05 | s | h | exact (1) | Malik_2016_table_1:row2:col6 |
| Clearance (ml/h) | `Q22` · CL | 45.90 | ml/h | 1.275e-08 | m3/s | ml/h | exact (1) | Malik_2016_table_1:row2:col7 |
| Vd (L/Kg) | `Q61` · V | 2.03 | L/Kg | 0.1421 | m3 | l/kg | exact (1) | Malik_2016_table_1:row2:col8 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped value-less row: 'Drug'
- dropped value-less row: 'C max'
- dropped value-less row: 'T max'
- dropped value-less row: 'AUC 0-∞'
- dropped value-less row: 'K e'
- dropped value-less row: 'T 1/2'
- dropped value-less row: 'MRT'
- dropped value-less row: 'Clearance'
- dropped value-less row: 'Vd'
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Vinblastine
- toxin: 4 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- population split: 'vinblastine' subgroup of Malik_2016 (paper reports 1 populations: vinblastine)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- transposed table Malik_2016_table_1: logical view retains original source coordinates
- LLM selected parameter table(s) 1

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q17 | pass | [time] * [mass] / [length] ** 3 |  | ['Malik_2016_table_1:row2:col3'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Malik_2016_table_1:row2:col7'] |
| C5_dimension_Q302 | pass | 1 / [time] |  | ['Malik_2016_table_1:row2:col4'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Malik_2016_table_1:row2:col1'] |
| C5_dimension_Q53 | pass | [time] |  | ['Malik_2016_table_1:row2:col6'] |
| C5_dimension_Q56 | pass | [time] |  | ['Malik_2016_table_1:row2:col2'] |
| C5_dimension_Q57 | pass | [time] |  | ['Malik_2016_table_1:row2:col5'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Malik_2016_table_1:row2:col8'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 45.9 | ['Malik_2016_table_1:row2:col7'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.0459 L/h | ['Malik_2016_table_1:row2:col7'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 142 L | ['Malik_2016_table_1:row2:col8'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | C_central (measured=Vinblastine) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | fail | 3 scholar param(s) emitted or defaulted | 2 covered |  | neither emitted nor in defaulted[]: ['k21'] |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_cmax | reference | fail | 0.00771 | 7.037e-05 | 0.0091 | reported 7.71 µg/ml→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.00432 | 7.037e-05 | 0.0163 | reported 4.32 µg/ml→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.00795 | 7.037e-05 | 0.0089 | reported 7.95 µg/ml→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.00651 | 7.037e-05 | 0.0108 | reported 6.51 µg/ml→SI vs simulated kg/m3 |
| T1_t_half_terminal | reference | fail | 22.81 | 2146 | 94.08 | reported 22.81 hours→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 4.15 | 2146 | 517.1 | reported 4.15 hours→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 35.06 | 2146 | 61.21 | reported 35.06 hours→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 6.8 | 2146 | 315.6 | reported 6.8 hours→SI vs simulated h |
| T1_tmax | reference | fail | 0.66 | 0.1833 | 0.2778 | reported 0.66 hours→SI vs simulated h |
| T1_tmax | reference | fail | 0.1 | 0.1833 | 1.833 | reported 0.1 hours→SI vs simulated h |
| T1_tmax | reference | fail | 0.08 | 0.1833 | 2.292 | reported 0.08 hours→SI vs simulated h |
| T1_tmax | reference | fail | 1.22 | 0.1833 | 0.1503 | reported 1.22 hours→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_vinblastine/Vinblastine_Malik2016_vinblastine/Vinblastine_Malik2016_vinblastine_modelica.zip" download>Vinblastine_Malik2016_vinblastine_modelica.zip</a> <span class="pk-size">(3.8 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_vinblastine/Vinblastine_Malik2016_vinblastine/Vinblastine_Malik2016_vinblastine_fmi.zip" download>Vinblastine_Malik2016_vinblastine_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_1C.fmu" download>PK_1C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_vinblastine/Vinblastine_Malik2016_vinblastine/Vinblastine_Malik2016_vinblastine_matlab.zip" download>Vinblastine_Malik2016_vinblastine_matlab.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_vinblastine/Vinblastine_Malik2016_vinblastine/Vinblastine_Malik2016_vinblastine_matlab_simbio.zip" download>Vinblastine_Malik2016_vinblastine_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_vinblastine/Vinblastine_Malik2016_vinblastine/Vinblastine_Malik2016_vinblastine_sbml.zip" download>Vinblastine_Malik2016_vinblastine_sbml.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_vinblastine/Vinblastine_Malik2016_vinblastine/Vinblastine_Malik2016_vinblastine_cellml.zip" download>Vinblastine_Malik2016_vinblastine_cellml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-check pk-check-fail" title="Cmax and AUC against the .mo run in OpenModelica, tolerance 2 %; CellML: AttributeError: &#x27;Generator&#x27; object has no attribute &#x27;setProfile&#x27;">FAIL</span> <span class="pk-check-why">run failed</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.811 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-05 | kg |
| input | model | `Cl` | 1.275e-08 | m3/s |
| input | model | `VdPerKg` | 0.00203 | m3/kg |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Malik MZ, Ahmad M, Muahammad S, Aamir MN. Pharmacokinetic evaluation of anticancer drugs in Hodgkin's lymphoma patients after their simultaneous administration. Pakistan journal of pharmaceutical sciences 29(6):2079–2082 (2016).

**This record:** Pharmacolibrary, model `Vinblastine_Malik2016_vinblastine`. <https://pharmacolibrary.github.io/#/drugs/toxin_vinblastine/Vinblastine_Malik2016_vinblastine>

```bibtex
@misc{pharmacolibrary_VinblastineMalik2016vinblastine,
  title  = {{Pharmacolibrary model Vinblastine_Malik2016_vinblastine}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_vinblastine/Vinblastine_Malik2016_vinblastine},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 10 mg infusion over 10 min, single dose. _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/toxin_vinblastine/Vinblastine_Malik2016_vinblastine/Vinblastine_Malik2016_vinblastine_params.json" metaurl="assets/fmu/PK_1C.vr.json" wasmurl="assets/fmu/PK_1C.js" controlsurl="drugs/toxin_vinblastine/Vinblastine_Malik2016_vinblastine/Vinblastine_Malik2016_vinblastine_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C` · parameters `Vinblastine_Malik2016_vinblastine_params.json` · controls `Vinblastine_Malik2016_vinblastine_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bvinblastine%5D%20Vinblastine_Malik2016_vinblastine&amp;body=Drug%3A%20vinblastine%0ARecord%3A%20Vinblastine_Malik2016_vinblastine%0APaper%3A%20Malik_2016%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_vinblastine%2FVinblastine_Malik2016_vinblastine%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 14:02 UTC</sub>
