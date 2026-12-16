<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Quinine&quot;,&quot;href&quot;:&quot;drugs/toxin_quinine/&quot;},{&quot;label&quot;:&quot;Adehin_2019 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Quinine_Kloprogge2014_reference&quot;,&quot;label&quot;:&quot;Kloprogge_2014_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quinine/Quinine_Kloprogge2014_reference.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Quinine_Verdier1986_reference&quot;,&quot;label&quot;:&quot;Verdier_1986_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quinine/Quinine_Verdier1986_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Quinine_Adehin2019_reference&quot;,&quot;label&quot;:&quot;Adehin_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quinine/Quinine_Adehin2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Quinine_Hendriksen2013_reference&quot;,&quot;label&quot;:&quot;Hendriksen_2013_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quinine/Quinine_Hendriksen2013_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Quinine — `Quinine_Adehin2019_reference`

> ## <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

> The model does not reproduce the paper's peak concentration (Cmax) (paper 0.0052, model 0.00946); the covariate scenarios were not simulated (+1 more).

<div class="pk-model-meta" hidden drug="Quinine" model-id="Quinine_Adehin2019_reference" status="needs_review" stale="false" population="healthy Nigerian subjects and patients with uncomplicated malaria" measured-compound="quinine" parameterization="mechanistic" topology="1C"></div>

## Citation
Adehin A, Igbinoba SI, Soyinka JO, Onyeji CO, Babalola CP, Bolaji OO. Pharmacokinetic Parameters of Quinine in Healthy Subjects and in Patients with Uncomplicated Malaria in Nigeria: Analysis of Data using a Population Approach. Current therapeutic research, clinical and experimental 91:33-38 (2019).
  ·  DOI: [10.1016/j.curtheres.2019.100567](https://doi.org/10.1016/j.curtheres.2019.100567)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** healthy Nigerian subjects and patients with uncomplicated malaria · condition healthy and uncomplicated malaria infection · age group adult · n = 30.

**Dosed compound ≠ measured compound:** dosed quinine (as quinine sulphate or quinine dihydrochloride), measured quinine.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted, plus 2 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/toxin_quinine/Quinine_Adehin2019_reference/Quinine_Adehin2019_reference.svg" alt="Quinine_Adehin2019_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="fab_quinine kabs_quinine v_quinine theta_v_body_weight_quinine cl_quinine theta_cl_status_quinine"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| F | Fab | 0.9 |  |  |  |
| ka (h⁻¹) | kabs | 1.716 | h⁻¹ |  |  |
| V (L) | V | 130.703 | L | 22 | 0.568 (None% RSE) |
| theta_v_body_weight | theta_v_body_weight | 2.198 |  |  |  |
| CL (L/h) | CL | 5.1048 | L/h | 15 | 0.375 (28% RSE) |
| theta_cl_status | theta_cl_status | 0.722 |  |  |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_quinine/Quinine_Adehin2019_reference/Quinine_Adehin2019_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.933). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's peak concentration (Cmax) (paper 0.0052, model 0.00946); the covariate scenarios were not simulated (+1 more).**

Simulated as the paper dosed it, the model's peak concentration (Cmax) differs from the value the paper reports by more than the tolerance. The base model was simulated, not the covariate effects the record defines. Extracted — quinine: Fab 0.9, kabs 1.72 h⁻¹, V 131 L, CL 5.1 L/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has quinine (as quinine sulphate or quinine dihydrochloride), the second reading quinine. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| F | `Q40` · Fab | 0.9 |  |  |  |  |  | exact (1) | Adehin_2019_table_p4_1:row1:col4, tbl0003:footnote |  |
| ka (h⁻¹) | `Q49` · kabs | 1.716 | h⁻¹ | 0.0004767 | 1/s | 1/h |  | exact (1) | Adehin_2019_table_p4_1:row2:col4 |  |
| V (L) | `Q61` · V | 130.703 | L | 0.1307 | m3 | l | 22 | exact (1) | Adehin_2019_table_p4_1:row3:col4 | 0.568 (None% RSE) |
| theta_v_body_weight | `Q900` · theta_v_body_weight | 2.198 |  |  |  |  |  |  | Adehin_2019_table_p4_1:row5:col4 |  |
| CL (L/h) | `Q22` · CL | 5.1048 | L/h | 1.418e-06 | m3/s | l/h | 15 | exact (1) | Adehin_2019_table_p4_1:row6:col4 | 0.375 (28% RSE) |
| theta_cl_status | `Q900` · theta_cl_status | 0.722 |  |  |  |  |  |  | Adehin_2019_table_p4_1:row7:col4 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']

**Interpretation flags:**
- table section iiv: 'ϑV' routed out of structural estimates ('Between-subject variability')
- table section iiv: 'ϑβV' routed out of structural estimates ('Between-subject variability')
- table section iiv: 'ϑβCL' routed out of structural estimates ('Between-subject variability')
- 'βV body weight' is a β covariate effect on V, not Q61 (llm link set aside)
- covariate level 'βV body weight' → Q900:theta_v_body_weight = 2.198 (linear_fractional on Q61)
- 'βCL status' is a β covariate effect on CL, not Q22 (llm_confirmed link set aside)
- covariate level 'βCL status' → Q900:theta_cl_status = 0.722 (linear_fractional on Q22)
- dropped value-less row: 'βV, body weight'
- dropped value-less row: 'βV, infection status'
- dropped value-less row: 'CL'
- dropped value-less row: 'ka'
- dropped value-less row: 'V'
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=quinine
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table Adehin_2019_table_p4_1: ragged_grid
- table Adehin_2019_table_4: unbound_uncertainty
- table Adehin_2019_table_4: no_point_estimates
- companion parameter table 4 transcribed (16 record(s))
- LLM selected parameter table(s) 3, 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.933 (14/15 fields) | 1 |

<details><summary>1 field discrepancy</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `screen.dose_compound` | quinine (as quinine sulphate or quinine dihydrochloride) | quinine | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Adehin_2019_table_p4_1:row6:col4'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Adehin_2019_table_p4_1:row2:col4'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Adehin_2019_table_p4_1:row3:col4'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 5.105 | ['Adehin_2019_table_p4_1:row6:col4'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 5.1 L/h | ['Adehin_2019_table_p4_1:row6:col4'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 131 L | ['Adehin_2019_table_p4_1:row3:col4'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_output_variable |  | pass | C_central (measured=quinine) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 3 scholar param(s) emitted or defaulted | 3 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.933 (14 of 15 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.933 | cross-check contradicted by a second reader: verdict disputed; agreement 0.933 (14 of 15 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_cmax | reference | fail | 0.0052 | 0.009457 | 1.819 | reported 5.2 µg/mL→SI vs simulated kg/m3 |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_quinine/Quinine_Adehin2019_reference/Quinine_Adehin2019_reference_modelica.zip" download>Quinine_Adehin2019_reference_modelica.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_quinine/Quinine_Adehin2019_reference/Quinine_Adehin2019_reference_fmi.zip" download>Quinine_Adehin2019_reference_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_quinine/Quinine_Adehin2019_reference/Quinine_Adehin2019_reference_matlab.zip" download>Quinine_Adehin2019_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_quinine/Quinine_Adehin2019_reference/Quinine_Adehin2019_reference_matlab_simbio.zip" download>Quinine_Adehin2019_reference_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_quinine/Quinine_Adehin2019_reference/Quinine_Adehin2019_reference_sbml.zip" download>Quinine_Adehin2019_reference_sbml.zip</a> <span class="pk-size">(2.7 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_quinine/Quinine_Adehin2019_reference/Quinine_Adehin2019_reference_cellml.zip" download>Quinine_Adehin2019_reference_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/toxin_quinine/Quinine_Adehin2019_reference/Quinine_Adehin2019_reference_nlmixr2.zip" download>Quinine_Adehin2019_reference_nlmixr2.zip</a> <span class="pk-size">(2.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.3244 | kg/mol |
| input | dosing | `F` | 0.9 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0015 | kg |
| input | model | `Cl` | 1.418e-06 | m3/s |
| input | model | `VdPerKg` | 0.001867 | m3/kg |
| input | model | `ka` | 0.0004767 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Adehin A, Igbinoba SI, Soyinka JO, Onyeji CO, Babalola CP, Bolaji OO. Pharmacokinetic Parameters of Quinine in Healthy Subjects and in Patients with Uncomplicated Malaria in Nigeria: Analysis of Data using a Population Approach. Current therapeutic research, clinical and experimental 91:33-38 (2019). [doi:10.1016/j.curtheres.2019.100567](https://doi.org/10.1016/j.curtheres.2019.100567)

**This record:** Pharmacolibrary, model `Quinine_Adehin2019_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_quinine/Quinine_Adehin2019_reference>

```bibtex
@misc{pharmacolibrary_QuinineAdehin2019reference,
  title  = {{Pharmacolibrary model Quinine_Adehin2019_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_quinine/Quinine_Adehin2019_reference},
  note   = {Parameters from doi:10.1016/j.curtheres.2019.100567},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 1500 mg, single dose, first-order absorption (ka 1.72 /h, F 0.9). _The paper's dose was not captured; the default is the WHO ATC DDD 1500 mg oral (P01BC01) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/toxin_quinine/Quinine_Adehin2019_reference/Quinine_Adehin2019_reference_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/toxin_quinine/Quinine_Adehin2019_reference/Quinine_Adehin2019_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `Quinine_Adehin2019_reference_params.json` · controls `Quinine_Adehin2019_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bquinine%5D%20Quinine_Adehin2019_reference&amp;body=Drug%3A%20quinine%0ARecord%3A%20Quinine_Adehin2019_reference%0APaper%3A%20Adehin_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_quinine%2FQuinine_Adehin2019_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 04:49 UTC</sub>
