<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Chelerythrine&quot;,&quot;href&quot;:&quot;drugs/toxin_chelerythrine/&quot;},{&quot;label&quot;:&quot;Basharat_2022 \u00b7 predicted_value_for_chelerythrine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Chelerythrine_Basharat2022_predicted_value_for_chelerythrine&quot;,&quot;label&quot;:&quot;Basharat_2022_predicted_value_for_chelerythrine&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_chelerythrine/Chelerythrine_Basharat2022_predicted_value_for_chelerythrine.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Chelerythrine_Basharat2022_predicted_value_for_control&quot;,&quot;label&quot;:&quot;Basharat_2022_predicted_value_for_control&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_chelerythrine/Chelerythrine_Basharat2022_predicted_value_for_control.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Chelerythrine_Zhao2021_reference&quot;,&quot;label&quot;:&quot;Zhao_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_chelerythrine/Chelerythrine_Zhao2021_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Chelerythrine_Wang2021_che&quot;,&quot;label&quot;:&quot;Wang_2021_che&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_chelerythrine/Chelerythrine_Wang2021_che.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Chelerythrine_Wang2021_chelp&quot;,&quot;label&quot;:&quot;Wang_2021_chelp&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_chelerythrine/Chelerythrine_Wang2021_chelp.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Chelerythrine — `Chelerythrine_Basharat2022_predicted_value_for_chelerythrine`

> ## <span class="pk-badge pk-badge--blue">Simulated</span>

<div class="pk-model-meta" hidden drug="Chelerythrine" model-id="Chelerythrine_Basharat2022_predicted_value_for_chelerythrine" status="simulated" stale="false" population="unknown" measured-compound="Chelerythrine" parameterization="mechanistic" topology="1C"></div>

## Citation
Basharat Z, Khan K, Jalal K, Alnasser SM, Majeed S, Zehra M. Inferring Therapeutic Targets in Candida albicans and Possible Inhibition through Natural Products: A Binding and Physiological Based Pharmacokinetics Snapshot. Life (Basel, Switzerland) 12(11) (2022).
  ·  DOI: [10.3390/life12111743](https://doi.org/10.3390/life12111743)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** predicted value for chelerythrine · condition healthy, cirrhosis, and renal impairment.

**Dosing:** 100 mg, oral.

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/toxin_chelerythrine/Chelerythrine_Basharat2022_predicted_value_for_chelerythrine/Chelerythrine_Basharat2022_predicted_value_for_chelerythrine.svg" alt="Chelerythrine_Basharat2022_predicted_value_for_chelerythrine diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="fab_2e_1_4_nitrophenyl_2_4_nitrophenyl_methylidene_hydrazine fe_2e_1_4_nitrophenyl_2_4_nitrophenyl_methylidene_hydrazine cl_chelerythrine v_chelerythrine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Absorption | Fab | -2.946 | log Kp |
| Excretion | fe | 0.879 | log mL/min/kg |
| clearance from the central compartment (assumed as general body clearance) CL | CL | 0.142 | L/h |
| central compartment volume Vc | V | 0.1 | L/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_chelerythrine/Chelerythrine_Basharat2022_predicted_value_for_chelerythrine/Chelerythrine_Basharat2022_predicted_value_for_chelerythrine_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--blue">Simulated</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Simulated: every check that could be run on this record passed; no value reported in the paper was compared with the simulation.**

A reported unit could not be converted (Fab and fe), so that value has no SI equivalent.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Absorption | `Q40` · Fab | -2.946 | log Kp |  |  | l·kp·og | exact (1) | Basharat_2022_table_4:row0:col6, Basharat_2022_table_4:row1:col6, Basharat_2022_table_4:row2:col6, Basharat_2022_table_4:row3:col6 |
| Excretion | `Q44` · fe | 0.879 | log mL/min/kg |  |  | (ml·l·og)/(min·kg) | exact (1) | Basharat_2022_table_4:row15:col6 |
| clearance from the central compartment (assumed as general body clearance) CL | `Q22` · CL | 0.142 | L/h | 3.944e-08 | m3/s | L/h | boundary (0.8) | Basharat_2022:other_prose |
| central compartment volume Vc | `Q61` · V | 0.1 | L/kg | 0.007 | m3 | L | boundary (0.8) | Basharat_2022:other_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_unknown: 'log Kp' (Fab)
- dropped unlinked row (NIL): 'Distribution' — extend the ontology if this is a real PK parameter (source ['Basharat_2022_table_4:row7:col6', 'Basharat_2022_table_4:row8:col6', 'Basharat_2022_table_4:row9:col6', 'Basharat_2022_table_4:row10:col6'])
- unit_dimension_unknown: 'log mL/min/kg' (fe)
- dropped unlinked row (NIL): 'Toxicity' — extend the ontology if this is a real PK parameter (source ['Basharat_2022_table_4:row16:col6', 'Basharat_2022_table_4:row17:col6', 'Basharat_2022_table_4:row18:col6', 'Basharat_2022_table_4:row19:col6', 'Basharat_2022_table_4:row20:col6'])
- salvaged Q22 ('clearance from the central compartment (assumed as general body clearance) CL'=0.142) from results prose — parameter table was unreadable
- salvaged Q63 ('central compartment volume Vc'=0.1) from results prose — parameter table was unreadable
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Chelerythrine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- 1C volume normalization: Q63→Q61 (single-compartment model has no central/peripheral split; 'central compartment volume Vc' is the general volume)
- status held at "Needs review" — not promoted
- population split: 'predicted value for chelerythrine' subgroup of Basharat_2022 (paper reports 2 populations: predicted value for chelerythrine, predicted value for control)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- table life-12-01743-t001: units_need_context
- table life-12-01743-t001: unparsed_numeric_cell
- companion parameter table 4 transcribed (56 record(s))
- LLM selected parameter table(s) 4

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.142 | ['Basharat_2022:other_prose'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.142 L/h | ['Basharat_2022:other_prose'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 7 L | ['Basharat_2022:other_prose'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | note |
|---|---|---|---|---|
| T0_analyte_identity | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  | no covariate effects in record |
| T3_output_variable | pass | C_central (measured=Chelerythrine) | central.C | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 2 scholar param(s) emitted or defaulted | 2 covered | all structural parameters accounted for |
| T3_topology_template | pass | 1C → PK_1C* | PK_1C | engineer template must match the scholar topology |
| T6_deviations | pass |  |  | no engineer deviations to adjudicate |
| X1_cross_check | skipped |  |  | no second reading of this record |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_chelerythrine/Chelerythrine_Basharat2022_predicted_value_for_chelerythrine/Chelerythrine_Basharat2022_predicted_value_for_chelerythrine_modelica.zip" download>Chelerythrine_Basharat2022_predicted_value_for_chelerythrine_modelica.zip</a> <span class="pk-size">(4.4 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_chelerythrine/Chelerythrine_Basharat2022_predicted_value_for_chelerythrine/Chelerythrine_Basharat2022_predicted_value_for_chelerythrine_fmi.zip" download>Chelerythrine_Basharat2022_predicted_value_for_chelerythrine_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_1C.fmu" download>PK_1C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_chelerythrine/Chelerythrine_Basharat2022_predicted_value_for_chelerythrine/Chelerythrine_Basharat2022_predicted_value_for_chelerythrine_matlab.zip" download>Chelerythrine_Basharat2022_predicted_value_for_chelerythrine_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_chelerythrine/Chelerythrine_Basharat2022_predicted_value_for_chelerythrine/Chelerythrine_Basharat2022_predicted_value_for_chelerythrine_matlab_simbio.zip" download>Chelerythrine_Basharat2022_predicted_value_for_chelerythrine_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_chelerythrine/Chelerythrine_Basharat2022_predicted_value_for_chelerythrine/Chelerythrine_Basharat2022_predicted_value_for_chelerythrine_sbml.zip" download>Chelerythrine_Basharat2022_predicted_value_for_chelerythrine_sbml.zip</a> <span class="pk-size">(2.8 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_chelerythrine/Chelerythrine_Basharat2022_predicted_value_for_chelerythrine/Chelerythrine_Basharat2022_predicted_value_for_chelerythrine_cellml.zip" download>Chelerythrine_Basharat2022_predicted_value_for_chelerythrine_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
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
| input | compound | `MM` | 0.3484 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0001 | kg |
| input | model | `Cl` | 3.944e-08 | m3/s |
| input | model | `VdPerKg` | 0.0001 | m3/kg |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Basharat Z, Khan K, Jalal K, Alnasser SM, Majeed S, Zehra M. Inferring Therapeutic Targets in Candida albicans and Possible Inhibition through Natural Products: A Binding and Physiological Based Pharmacokinetics Snapshot. Life (Basel, Switzerland) 12(11) (2022). [doi:10.3390/life12111743](https://doi.org/10.3390/life12111743)

**This record:** Pharmacolibrary, model `Chelerythrine_Basharat2022_predicted_value_for_chelerythrine`. <https://pharmacolibrary.github.io/#/drugs/toxin_chelerythrine/Chelerythrine_Basharat2022_predicted_value_for_chelerythrine>

```bibtex
@misc{pharmacolibrary_ChelerythrineBasharat2022predictedvalueforchelerythrine,
  title  = {{Pharmacolibrary model Chelerythrine_Basharat2022_predicted_value_for_chelerythrine}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_chelerythrine/Chelerythrine_Basharat2022_predicted_value_for_chelerythrine},
  note   = {Parameters from doi:10.3390/life12111743},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 100 mg infusion over 10 min, single dose. Dose in the paper: 100 mg.

<dbs-fmusim paramsurl="drugs/toxin_chelerythrine/Chelerythrine_Basharat2022_predicted_value_for_chelerythrine/Chelerythrine_Basharat2022_predicted_value_for_chelerythrine_params.json" metaurl="assets/fmu/PK_1C.vr.json" wasmurl="assets/fmu/PK_1C.js" controlsurl="drugs/toxin_chelerythrine/Chelerythrine_Basharat2022_predicted_value_for_chelerythrine/Chelerythrine_Basharat2022_predicted_value_for_chelerythrine_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C` · parameters `Chelerythrine_Basharat2022_predicted_value_for_chelerythrine_params.json` · controls `Chelerythrine_Basharat2022_predicted_value_for_chelerythrine_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bchelerythrine%5D%20Chelerythrine_Basharat2022_predicted_value_for_chelerythrine&amp;body=Drug%3A%20chelerythrine%0ARecord%3A%20Chelerythrine_Basharat2022_predicted_value_for_chelerythrine%0APaper%3A%20Basharat_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_chelerythrine%2FChelerythrine_Basharat2022_predicted_value_for_chelerythrine%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 20:04 UTC</sub>
