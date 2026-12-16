<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Matrix-M&quot;,&quot;href&quot;:&quot;drugs/drug_matrix_m/&quot;},{&quot;label&quot;:&quot;Dumont_2013 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;MatrixM_Dumont2013_reference&quot;,&quot;label&quot;:&quot;Dumont_2013_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_matrix_m/MatrixM_Dumont2013_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;MatrixM_Kwack2026_human_expert&quot;,&quot;label&quot;:&quot;Kwack_2026_human_expert&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_matrix_m/MatrixM_Kwack2026_human_expert.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;MatrixM_Kwack2026_pkgpt_agent&quot;,&quot;label&quot;:&quot;Kwack_2026_pkgpt_agent&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_matrix_m/MatrixM_Kwack2026_pkgpt_agent.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Matrix-M — `MatrixM_Dumont2013_reference`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span>

> Extracted and checked against closed-form rules; no simulation has been compared with the paper yet.

<div class="pk-model-meta" hidden drug="Matrix-M" model-id="MatrixM_Dumont2013_reference" status="extracted" stale="false" population="children (2 to 18 years)" measured-compound="matrix-m" parameterization="apparent" topology="2C"></div>

## Citation
Dumont C, Mentré F, Gaynor C, Brendel K, Gesson C, Chenel M. Optimal sampling times for a drug and its metabolite using SIMCYP(®) simulations as prior information. Clinical pharmacokinetics 52(1):43–57 (2013).
  ·  DOI: [10.1007/s40262-012-0022-9](https://doi.org/10.1007/s40262-012-0022-9)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** children (2 to 18 years) · age group child.

**Dosing:** 7 mg, iv, single.

## Model

**Structure:** 3-compartment, oral mammillary model — template `PK_3C_enteral`.  
**Parameterization:** CLm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 8 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_matrix_m/MatrixM_Dumont2013_reference/MatrixM_Dumont2013_reference.svg" alt="MatrixM_Dumont2013_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_matrix_m clfm_matrix_m v1_matrix_m q_matrix_m v2_matrix_m q3_matrix_m v3_matrix_m clm_f_matrix_m"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| CLP (L/h/kg) | CL | 0.61 | L/h/kg | 2.6 | 0.25 (6.1% RSE) |
| CLPM (L/h/kg) | CLfm | 0.11 | L/h/kg | 7.9 | 1.4 (8.1% RSE) |
| V1 (L/kg) | V1 | 0.97 | L/kg | 1.4 | 0.070 (10% RSE) |
| Q2 (L/h/kg) | Q | 0.12 | L/h/kg | 24 |  |
| V2 (L/kg) | V2 | 0.41 | L/kg | 16 |  |
| Q3 (L/h/kg) | Q3 | 0.69 | L/h/kg | 3.5 |  |
| V3 (L/kg) | V3 | 0.87 | L/kg | 6.4 |  |
| CLM (L/h/kg) | CLm/F | 0.91 | L/h/kg | 3.0 | 0.27 (6.8% RSE) |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_matrix_m/MatrixM_Dumont2013_reference/MatrixM_Dumont2013_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.762). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has matrix-m, the second reading matrix_m; it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| CLP (L/h/kg) | `Q22` · CL | 0.61 | L/h/kg | 1.186e-05 | m3/s | l/(h·kg) | 2.6 | exact (1) | Dumont_2013_table_2:row0:col1 | 0.25 (6.1% RSE) |
| CLPM (L/h/kg) | `Q370` · CLfm | 0.11 | L/h/kg | 2.139e-06 | m3/s | l/(h·kg) | 7.9 | exact (1) | Dumont_2013_table_2:row1:col1 | 1.4 (8.1% RSE) |
| V1 (L/kg) | `Q63` · V1 | 0.97 | L/kg | 0.0679 | m3 | l/kg | 1.4 | exact (1) | Dumont_2013_table_2:row2:col1 | 0.070 (10% RSE) |
| Q2 (L/h/kg) | `Q30` · Q | 0.12 | L/h/kg | 2.333e-06 | m3/s | l/(h·kg) | 24 | special_case (0.95) | Dumont_2013_table_2:row3:col1 |  |
| V2 (L/kg) | `Q64` · V2 | 0.41 | L/kg | 0.0287 | m3 | l/kg | 16 | exact (1) | Dumont_2013_table_2:row4:col1 |  |
| Q3 (L/h/kg) | `Q308` · Q3 | 0.69 | L/h/kg | 1.342e-05 | m3/s | l/(h·kg) | 3.5 | exact (1) | Dumont_2013_table_2:row5:col1 |  |
| V3 (L/kg) | `Q77` · V3 | 0.87 | L/kg | 0.0609 | m3 | l/kg | 6.4 | exact (1) | Dumont_2013_table_2:row6:col1 |  |
| CLM (L/h/kg) | `Q351` · CLm/F | 0.91 | L/h/kg | 1.769e-05 | m3/s | l/(h·kg) | 3.0 | exact (1) | Dumont_2013_table_2:row7:col1 | 0.27 (6.8% RSE) |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['ka', 'Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)
- `invented_absorption`: ka defaulted — not reported in source
- `input_model`: first-order depot input — apparent (/F) parameterization ⇒ extravascular dosing
- `topology_from_parameters`: topology 2C but the record's peripheral parameters describe 3 compartment(s) — built as 3C

**Interpretation flags:**
- column 'parameter estimates (rse %)' classified 'rse' by the LLM but kept as the estimate: the header names the point value
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=matrix-m
- structure disagreement: deterministic 2C vs LLM 3C — review compartment count
- molar mass: none found for 'matrix_m' — its concentrations stay mass-only
- molar mass: none found for 'matrix-m' — its concentrations stay mass-only

**Extraction notes:**
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.762 (16/21 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [] | [['matrix_m', 'metabolite_of_matrix_m', 'metabolism']] | mismatch |
| `gpt-oss-120b` | `model.parameterization` | apparent | mechanistic | mismatch |
| `gpt-oss-120b` | `parameters[clm].parameter_id` | Q351 | Q22 | mismatch |
| `gpt-oss-120b` | `screen.dose_compound` | matrix-m | matrix_m | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | matrix-m | matrix_m | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Dumont_2013_table_2:row0:col1'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Dumont_2013_table_2:row3:col1'] |
| C5_dimension_Q308 | pass | [length] ** 3 / [time] |  | ['Dumont_2013_table_2:row5:col1'] |
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['Dumont_2013_table_2:row7:col1'] |
| C5_dimension_Q370 | pass | [length] ** 3 / [time] |  | ['Dumont_2013_table_2:row1:col1'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Dumont_2013_table_2:row2:col1'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Dumont_2013_table_2:row4:col1'] |
| C5_dimension_Q77 | pass | [length] ** 3 |  | ['Dumont_2013_table_2:row6:col1'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 42.7 L/h | ['Dumont_2013_table_2:row0:col1'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 67.9 L | ['Dumont_2013_table_2:row2:col1'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 28.7 L | ['Dumont_2013_table_2:row4:col1'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_matrix_m/MatrixM_Dumont2013_reference/MatrixM_Dumont2013_reference_modelica.zip" download>MatrixM_Dumont2013_reference_modelica.zip</a> <span class="pk-size">(4.4 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_matrix_m/MatrixM_Dumont2013_reference/MatrixM_Dumont2013_reference_fmi.zip" download>MatrixM_Dumont2013_reference_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/PK_3C_enteral.fmu" download>PK_3C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_matrix_m/MatrixM_Dumont2013_reference/MatrixM_Dumont2013_reference_matlab.zip" download>MatrixM_Dumont2013_reference_matlab.zip</a> <span class="pk-size">(4.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_matrix_m/MatrixM_Dumont2013_reference/MatrixM_Dumont2013_reference_matlab_simbio.zip" download>MatrixM_Dumont2013_reference_matlab_simbio.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_matrix_m/MatrixM_Dumont2013_reference/MatrixM_Dumont2013_reference_sbml.zip" download>MatrixM_Dumont2013_reference_sbml.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_matrix_m/MatrixM_Dumont2013_reference/MatrixM_Dumont2013_reference_cellml.zip" download>MatrixM_Dumont2013_reference_cellml.zip</a> <span class="pk-size">(3.7 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_matrix_m/MatrixM_Dumont2013_reference/MatrixM_Dumont2013_reference_nlmixr2.zip" download>MatrixM_Dumont2013_reference_nlmixr2.zip</a> <span class="pk-size">(2.6 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_3C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-13).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 7e-06 | kg |
| input | model | `Cl` | 1.769e-05 | m3/s |
| input | model | `VdPerKg` | 0.00097 | m3/kg |
| input | model | `Vdp2PerKg` | 0.00087 | m3/kg |
| input | model | `VdpPerKg` | 0.00041 | m3/kg |
| input | model | `k12` | 2.333e-06 | m3/s |
| input | model | `k13` | 1.342e-05 | m3/s |
| input | model | `k21` | 2.333e-06 | m3/s |
| input | model | `k31` | 1.342e-05 | m3/s |
| input | model | `ka` | 0.0001389 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_3C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Dumont C, Mentré F, Gaynor C, Brendel K, Gesson C, Chenel M. Optimal sampling times for a drug and its metabolite using SIMCYP(®) simulations as prior information. Clinical pharmacokinetics 52(1):43–57 (2013). [doi:10.1007/s40262-012-0022-9](https://doi.org/10.1007/s40262-012-0022-9)

**This record:** Pharmacolibrary, model `MatrixM_Dumont2013_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_matrix_m/MatrixM_Dumont2013_reference>

```bibtex
@misc{pharmacolibrary_MatrixMDumont2013reference,
  title  = {{Pharmacolibrary model MatrixM_Dumont2013_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_matrix_m/MatrixM_Dumont2013_reference},
  note   = {Parameters from doi:10.1007/s40262-012-0022-9},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 7 mg, single dose, first-order absorption (ka 0.5 /h, F 1). Dose in the paper: 7 mg.

<dbs-fmusim paramsurl="drugs/drug_matrix_m/MatrixM_Dumont2013_reference/MatrixM_Dumont2013_reference_params.json" metaurl="assets/fmu/PK_3C_enteral.vr.json" wasmurl="assets/fmu/PK_3C_enteral.js" controlsurl="drugs/drug_matrix_m/MatrixM_Dumont2013_reference/MatrixM_Dumont2013_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_3C_enteral` · parameters `MatrixM_Dumont2013_reference_params.json` · controls `MatrixM_Dumont2013_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmatrix_m%5D%20MatrixM_Dumont2013_reference&amp;body=Drug%3A%20matrix_m%0ARecord%3A%20MatrixM_Dumont2013_reference%0APaper%3A%20Dumont_2013%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_matrix_m%2FMatrixM_Dumont2013_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 21:47 UTC</sub>
