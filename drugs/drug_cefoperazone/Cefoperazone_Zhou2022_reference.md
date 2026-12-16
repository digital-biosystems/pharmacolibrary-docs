<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01D&quot;,&quot;href&quot;:&quot;atc/J01D.md&quot;},{&quot;label&quot;:&quot;cefoperazone&quot;,&quot;href&quot;:&quot;drugs/drug_cefoperazone/&quot;},{&quot;label&quot;:&quot;Zhou_2022 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Cefoperazone_Soback1989_reference&quot;,&quot;label&quot;:&quot;Soback_1989_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_cefoperazone/Cefoperazone_Soback1989_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Cefoperazone_Zhou2022_reference&quot;,&quot;label&quot;:&quot;Zhou_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_cefoperazone/Cefoperazone_Zhou2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# cefoperazone — `Cefoperazone_Zhou2022_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The model does not reproduce the paper's terminal half-life (paper 4.49, model 2.95); the model does not reproduce the paper's peak concentration (Cmax) (paper 0.12, model 0.107) (+1 more).

<div class="pk-model-meta" hidden drug="cefoperazone" model-id="Cefoperazone_Zhou2022_reference" status="needs_review" stale="false" population="patients with hospital-acquired pneumonia" measured-compound="cefoperazone" parameterization="mechanistic" topology="2C"></div>

## Citation
Zhou Y, Zhang J, Chen Y, Wu J, Guo B, Wu X et al. Combined PK/PD Index May Be a More Appropriate PK/PD Index for Cefoperazone/Sulbactam against. Antibiotics (Basel, Switzerland) 11(5) (2022).
  ·  DOI: [10.3390/antibiotics11050703](https://doi.org/10.3390/antibiotics11050703)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** patients with hospital-acquired pneumonia · condition hospital-acquired pneumonia · age group adult.

**Dosing:** 1000, 1500, 2000, 3000, 4000, 6000 mg, iv, multiple, every 8 h.

**Dosed compound ≠ measured compound:** dosed cefoperazone/sulbactam, measured cefoperazone.

## Model

**Structure:** 2-compartment, IV mammillary model — template `PK_2C`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_cefoperazone/Cefoperazone_Zhou2022_reference/Cefoperazone_Zhou2022_reference.svg" alt="Cefoperazone_Zhou2022_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_cefoperazone v1_cefoperazone q_cefoperazone v2_cefoperazone"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| CL (L/h) | CL | 4.45 | L/h | 0.226 (None% RSE) |
| V1 (L) | V1 | 7.97 | L | 0.448 (None% RSE) |
| Q (L/h) | Q | 12.03 | L/h |  |
| V2 (L) | V2 | 9.03 | L | 0.337 (None% RSE) |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_cefoperazone/Cefoperazone_Zhou2022_reference/Cefoperazone_Zhou2022_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.75). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's terminal half-life (paper 4.49, model 2.95); the model does not reproduce the paper's peak concentration (Cmax) (paper 0.12, model 0.107) (+1 more).**

Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's peak concentration (Cmax) differs from the value the paper reports by more than the tolerance. Extracted — cefoperazone: CL 4.45 L/h, V1 7.97 L, Q 12 L/h, V2 9.03 L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which molecule was measured: this record has cefoperazone, the second reading cefoperazone/sulbactam; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| CL (L/h) | `Q22` · CL | 4.45 | L/h | 1.236e-06 | m3/s | l/h | exact (1) | antibiotics-11-00703-t002:row2:col1, antibiotics-11-00703-t002:row2:col2 | 0.226 (None% RSE) |
| V1 (L) | `Q63` · V1 | 7.97 | L | 0.00797 | m3 | l | exact (1) | antibiotics-11-00703-t002:row3:col1, antibiotics-11-00703-t002:row3:col2 | 0.448 (None% RSE) |
| Q (L/h) | `Q30` · Q | 12.03 | L/h | 3.342e-06 | m3/s | l/h | exact (1) | antibiotics-11-00703-t002:row4:col1, antibiotics-11-00703-t002:row4:col2 |  |
| V2 (L) | `Q64` · V2 | 9.03 | L | 0.00903 | m3 | l | exact (1) | antibiotics-11-00703-t002:row5:col1, antibiotics-11-00703-t002:row5:col2 | 0.337 (None% RSE) |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'cefoperazone' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped duplicate Q22 ('πCL', value '0.184') — already have one for this compound
- unit_dimension_mismatch: 'CL=4.45 (L/h)V1=7.97 (L)Q=12.0 (L/h)V2=9.03×1.44(if High BP) (L)' → Q22 (unit '[length] ** 3' vs ontology '[length] ** 3 / [time]') — route to review
- dropped duplicate Q22 ('CL=4.45 (L/h)V1=7.97 (L)Q=12.0 (L/h)V2=9.03×1.44(if High BP) (L)', value None) — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=cefoperazone

**Extraction notes:**
- unparsed cell antibiotics-11-00703-t002:row3:col3 = 'V1 (L)'
- unparsed cell antibiotics-11-00703-t002:row5:col3 = 'V2 (L)'
- unparsed cell antibiotics-11-00703-t002:row9:col3 = 'ωV1'
- unparsed cell antibiotics-11-00703-t002:row10:col3 = 'ωV2'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.75 (6/8 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [] | [['', '', 'none']] | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | cefoperazone | cefoperazone/sulbactam | mismatch |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['antibiotics-11-00703-t002:row2:col1', 'antibiotics-11-00703-t002:row2:col2'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['antibiotics-11-00703-t002:row4:col1', 'antibiotics-11-00703-t002:row4:col2'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['antibiotics-11-00703-t002:row3:col1', 'antibiotics-11-00703-t002:row3:col2'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['antibiotics-11-00703-t002:row5:col1', 'antibiotics-11-00703-t002:row5:col2'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 4.45 | ['antibiotics-11-00703-t002:row2:col1', 'antibiotics-11-00703-t002:row2:col2'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 4.45 L/h | ['antibiotics-11-00703-t002:row2:col1', 'antibiotics-11-00703-t002:row2:col2'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 7.97 L | ['antibiotics-11-00703-t002:row3:col1', 'antibiotics-11-00703-t002:row3:col2'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 9.03 L | ['antibiotics-11-00703-t002:row5:col1', 'antibiotics-11-00703-t002:row5:col2'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | C_central (measured=cefoperazone) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 4 scholar param(s) emitted or defaulted | 4 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.75 (6 of 8 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.75 | cross-check contradicted by a second reader: verdict disputed; agreement 0.75 (6 of 8 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_cmax | reference | pass | 0.12 | 0.1071 | 0.8922 | reported 120.0 mg/L→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0274 | 0.1071 | 3.908 | reported 27.4 mg/L→SI vs simulated kg/m3 |
| T1_t_half_terminal | reference | fail | 4.49 | 2.949 | 0.6567 | reported 4.49 h→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 1.82 | 2.949 | 1.62 | reported 1.82 h→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_cefoperazone/Cefoperazone_Zhou2022_reference/Cefoperazone_Zhou2022_reference_modelica.zip" download>Cefoperazone_Zhou2022_reference_modelica.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_cefoperazone/Cefoperazone_Zhou2022_reference/Cefoperazone_Zhou2022_reference_fmi.zip" download>Cefoperazone_Zhou2022_reference_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_2C.fmu" download>PK_2C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_cefoperazone/Cefoperazone_Zhou2022_reference/Cefoperazone_Zhou2022_reference_matlab.zip" download>Cefoperazone_Zhou2022_reference_matlab.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_cefoperazone/Cefoperazone_Zhou2022_reference/Cefoperazone_Zhou2022_reference_matlab_simbio.zip" download>Cefoperazone_Zhou2022_reference_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_cefoperazone/Cefoperazone_Zhou2022_reference/Cefoperazone_Zhou2022_reference_sbml.zip" download>Cefoperazone_Zhou2022_reference_sbml.zip</a> <span class="pk-size">(2.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_cefoperazone/Cefoperazone_Zhou2022_reference/Cefoperazone_Zhou2022_reference_cellml.zip" download>Cefoperazone_Zhou2022_reference_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.6457 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.001 | kg |
| input | model | `Cl` | 1.236e-06 | m3/s |
| input | model | `VdPerKg` | 0.0001139 | m3/kg |
| input | model | `VdpPerKg` | 0.000129 | m3/kg |
| input | model | `k12` | 3.342e-06 | m3/s |
| input | model | `k21` | 3.342e-06 | m3/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Zhou Y, Zhang J, Chen Y, Wu J, Guo B, Wu X et al. Combined PK/PD Index May Be a More Appropriate PK/PD Index for Cefoperazone/Sulbactam against. Antibiotics (Basel, Switzerland) 11(5) (2022). [doi:10.3390/antibiotics11050703](https://doi.org/10.3390/antibiotics11050703)

**This record:** Pharmacolibrary, model `Cefoperazone_Zhou2022_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_cefoperazone/Cefoperazone_Zhou2022_reference>

```bibtex
@misc{pharmacolibrary_CefoperazoneZhou2022reference,
  title  = {{Pharmacolibrary model Cefoperazone_Zhou2022_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_cefoperazone/Cefoperazone_Zhou2022_reference},
  note   = {Parameters from doi:10.3390/antibiotics11050703},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 1000 mg infusion over 10 min, single dose. Doses in the paper: 1000, 1500, 2000, 3000, 4000, 6000 mg.

<dbs-fmusim paramsurl="drugs/drug_cefoperazone/Cefoperazone_Zhou2022_reference/Cefoperazone_Zhou2022_reference_params.json" metaurl="assets/fmu/PK_2C.vr.json" wasmurl="assets/fmu/PK_2C.js" controlsurl="drugs/drug_cefoperazone/Cefoperazone_Zhou2022_reference/Cefoperazone_Zhou2022_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C` · parameters `Cefoperazone_Zhou2022_reference_params.json` · controls `Cefoperazone_Zhou2022_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcefoperazone%5D%20Cefoperazone_Zhou2022_reference&amp;body=Drug%3A%20cefoperazone%0ARecord%3A%20Cefoperazone_Zhou2022_reference%0APaper%3A%20Zhou_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cefoperazone%2FCefoperazone_Zhou2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 11:21 UTC</sub>
