<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Endostatin&quot;,&quot;href&quot;:&quot;drugs/drug_endostatin/&quot;},{&quot;label&quot;:&quot;Wang_2021 \u00b7 7_5_mg_m2&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Endostatin_Wang2021_7_5_mg_m2&quot;,&quot;label&quot;:&quot;Wang_2021_7_5_mg_m2&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_endostatin/Endostatin_Wang2021_7_5_mg_m2.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Endostatin — `Endostatin_Wang2021_7_5_mg_m2`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span>

> Extracted and checked against closed-form rules; no simulation has been compared with the paper yet.

<div class="pk-model-meta" hidden drug="Endostatin" model-id="Endostatin_Wang2021_7_5_mg_m2" status="extracted" stale="false" population="patients with advanced solid tumors" measured-compound="rh-endostatin" parameterization="mechanistic" topology="1C"></div>

## Citation
Wang X, Shi Y, Jia Y, Zhao W, Zhang L, Bai G et al. Tolerance and Pharmacokinetics of Recombinant Human Endostatin Administered as Single-Dose or Multiple-Dose Infusions in Patients With Advanced Solid Tumors: A Phase I Clinical Trial. Technology in cancer research & treatment 20:15330338211064434 (2021).
  ·  DOI: [10.1177/15330338211064434](https://doi.org/10.1177/15330338211064434)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** patients with advanced solid tumors · condition advanced solid tumors · age group adult.

**Dosing:** 5, 7.5, 10 mg/m2, iv, multiple, every 24 h.

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 9 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_endostatin/Endostatin_Wang2021_7_5_mg_m2/Endostatin_Wang2021_7_5_mg_m2.svg" alt="Endostatin_Wang2021_7_5_mg_m2 diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="tmax_rh_endostatin cmax_rh_endostatin auct_rh_endostatin t1_2z_rh_endostatin mrt_rh_endostatin v_rh_endostatin cl_rh_endostatin cmin_rh_endostatin cavg_rh_endostatin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Tmax (h) | tmax | 1.89 | h |
| Cmax (ng/mL) | Cmax | 524 | ng/mL |
| AUC0−t (ng•h/mL) | AUCt | 4940 | ng•h/mL |
| t1/2 (h) | t1/2z | 1.53 | h |
| MRT0−t (h) | MRT | 13.7 | h |
| Vz (L/m2) | V | 12.0 | L/m2 |
| CL (L/h/m2) | CL | 5.58 | L/h/m2 |
| Day 14 Cmin ss (ng/mL) | Cmin | 37.8 | ng/mL |
| Day 14 Cav ss (ng/mL) | Cavg | 137 | ng/mL |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_endostatin/Endostatin_Wang2021_7_5_mg_m2/Endostatin_Wang2021_7_5_mg_m2_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.786). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has rh-endostatin, the second reading unknown; it also differs on 2 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Tmax (h) | `Q56` · tmax | 1.89 | h | 6804 | s | h | exact (1) | table3-15330338211064434:row2:col2 |
| Cmax (ng/mL) | `Q32` · Cmax | 524 | ng/mL | 0.000524 | kg/m3 | ng/ml | exact (1) | table3-15330338211064434:row3:col2 |
| AUC0−t (ng•h/mL) | `Q19` · AUCt | 4940 | ng•h/mL | 17.78 | kg*s/m3 | (h·ng)/ml | exact (1) | table3-15330338211064434:row4:col2 |
| t1/2 (h) | `Q57` · t1/2z | 1.53 | h | 5508 | s | h | half_life_rule (0.95) | table3-15330338211064434:row5:col2 |
| MRT0−t (h) | `Q53` · MRT | 13.7 | h | 4.932e+04 | s | h | exact (1) | table3-15330338211064434:row6:col2 |
| Vz (L/m2) | `Q61` · V | 12.0 | L/m2 | 0.02076 | m3 | l/m2 | exact (1) | table3-15330338211064434:row7:col2 |
| CL (L/h/m2) | `Q22` · CL | 5.58 | L/h/m2 | 2.682e-06 | m3/s | l/(h·m2) | exact (1) | table3-15330338211064434:row8:col2 |
| Day 14 Cmin ss (ng/mL) | `Q36` · Cmin | 37.8 | ng/mL | 3.78e-05 | kg/m3 | ng/ml | llm_confirmed (0.6) | table3-15330338211064434:row16:col2 |
| Day 14 Cav ss (ng/mL) | `Q71` · Cavg | 137 | ng/mL | 0.000137 | kg/m3 | ng/ml | llm_confirmed (0.6) | table3-15330338211064434:row18:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q56 ('Day 1 Tmax (h)', value '1.81') — already have one for this compound
- dropped duplicate Q32 ('Day 1 Cmax (ng/mL)', value '484') — already have one for this compound
- dropped duplicate Q19 ('Day 1 AUC0−t (ng•h/mL)', value '2880') — already have one for this compound
- dropped duplicate Q19 ('Day 1 AUC0–24 (ng•h/mL)', value '3620') — already have one for this compound
- dropped duplicate Q53 ('Day 1 MRT0−t (h)', value '5.56') — already have one for this compound
- dropped duplicate Q56 ('Day 14 Tmax (h)', value '314') — already have one for this compound
- dropped duplicate Q32 ('Day 14 Cmax ss (ng/mL)', value '531') — already have one for this compound
- dropped duplicate Q19 ('Day 14 AUC0−τ (ng•h/mL)', value '3290') — already have one for this compound
- dropped duplicate Q19 ('Day 14 AUC0−t (ng•h/mL)', value '5500') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=rh-endostatin
- population split: '7.5 mg/m2' subgroup of Wang_2021 (paper reports 3 populations: 10 mg/m2, 5 mg/m2, 7.5 mg/m2)
- molar mass: no plausible PubChem entry for 'rh-endostatin' ('recombinant human endostatin') — left in mass units
- molar mass: none found for 'rh-endostatin' — its concentrations stay mass-only

**Extraction notes:**
- table table3-15330338211064434: unparsed_numeric_cell
- LLM selected parameter table(s) 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.786 (11/14 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[day 14 auc0-t]` |  | 5500 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | rh-endostatin | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | rh-endostatin | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 9 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['table3-15330338211064434:row4:col2'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['table3-15330338211064434:row8:col2'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['table3-15330338211064434:row3:col2'] |
| C5_dimension_Q36 | pass | [mass] / [length] ** 3 |  | ['table3-15330338211064434:row16:col2'] |
| C5_dimension_Q53 | pass | [time] |  | ['table3-15330338211064434:row6:col2'] |
| C5_dimension_Q56 | pass | [time] |  | ['table3-15330338211064434:row2:col2'] |
| C5_dimension_Q57 | pass | [time] |  | ['table3-15330338211064434:row5:col2'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['table3-15330338211064434:row7:col2'] |
| C5_dimension_Q71 | pass | [mass] / [length] ** 3 |  | ['table3-15330338211064434:row18:col2'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 5.58 | ['table3-15330338211064434:row8:col2'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 9.65 L/h | ['table3-15330338211064434:row8:col2'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 20.8 L | ['table3-15330338211064434:row7:col2'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_endostatin/Endostatin_Wang2021_7_5_mg_m2/Endostatin_Wang2021_7_5_mg_m2_modelica.zip" download>Endostatin_Wang2021_7_5_mg_m2_modelica.zip</a> <span class="pk-size">(3.8 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_endostatin/Endostatin_Wang2021_7_5_mg_m2/Endostatin_Wang2021_7_5_mg_m2_fmi.zip" download>Endostatin_Wang2021_7_5_mg_m2_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_1C.fmu" download>PK_1C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_endostatin/Endostatin_Wang2021_7_5_mg_m2/Endostatin_Wang2021_7_5_mg_m2_matlab.zip" download>Endostatin_Wang2021_7_5_mg_m2_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_endostatin/Endostatin_Wang2021_7_5_mg_m2/Endostatin_Wang2021_7_5_mg_m2_matlab_simbio.zip" download>Endostatin_Wang2021_7_5_mg_m2_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_endostatin/Endostatin_Wang2021_7_5_mg_m2/Endostatin_Wang2021_7_5_mg_m2_sbml.zip" download>Endostatin_Wang2021_7_5_mg_m2_sbml.zip</a> <span class="pk-size">(2.6 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_endostatin/Endostatin_Wang2021_7_5_mg_m2/Endostatin_Wang2021_7_5_mg_m2_cellml.zip" download>Endostatin_Wang2021_7_5_mg_m2_cellml.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_endostatin/Endostatin_Wang2021_7_5_mg_m2/Endostatin_Wang2021_7_5_mg_m2_nlmixr2.zip" download>Endostatin_Wang2021_7_5_mg_m2_nlmixr2.zip</a> <span class="pk-size">(2.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-12).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-05 | kg |
| input | model | `Cl` | 2.682e-06 | m3/s |
| input | model | `VdPerKg` | 0.0002966 | m3/kg |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Wang X, Shi Y, Jia Y, Zhao W, Zhang L, Bai G et al. Tolerance and Pharmacokinetics of Recombinant Human Endostatin Administered as Single-Dose or Multiple-Dose Infusions in Patients With Advanced Solid Tumors: A Phase I Clinical Trial. Technology in cancer research & treatment 20:15330338211064434 (2021). [doi:10.1177/15330338211064434](https://doi.org/10.1177/15330338211064434)

**This record:** Pharmacolibrary, model `Endostatin_Wang2021_7_5_mg_m2`. <https://pharmacolibrary.github.io/#/drugs/drug_endostatin/Endostatin_Wang2021_7_5_mg_m2>

```bibtex
@misc{pharmacolibrary_EndostatinWang202175mgm2,
  title  = {{Pharmacolibrary model Endostatin_Wang2021_7_5_mg_m2}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_endostatin/Endostatin_Wang2021_7_5_mg_m2},
  note   = {Parameters from doi:10.1177/15330338211064434},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 10 mg infusion over 10 min, single dose. _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/drug_endostatin/Endostatin_Wang2021_7_5_mg_m2/Endostatin_Wang2021_7_5_mg_m2_params.json" metaurl="assets/fmu/PK_1C.vr.json" wasmurl="assets/fmu/PK_1C.js" controlsurl="drugs/drug_endostatin/Endostatin_Wang2021_7_5_mg_m2/Endostatin_Wang2021_7_5_mg_m2_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C` · parameters `Endostatin_Wang2021_7_5_mg_m2_params.json` · controls `Endostatin_Wang2021_7_5_mg_m2_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bendostatin%5D%20Endostatin_Wang2021_7_5_mg_m2&amp;body=Drug%3A%20endostatin%0ARecord%3A%20Endostatin_Wang2021_7_5_mg_m2%0APaper%3A%20Wang_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_endostatin%2FEndostatin_Wang2021_7_5_mg_m2%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 14:01 UTC</sub>
