<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Pyrimethamine&quot;,&quot;href&quot;:&quot;drugs/toxin_pyrimethamine/&quot;},{&quot;label&quot;:&quot;Sottas_2019 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Pyrimethamine_Salman2011_reference&quot;,&quot;label&quot;:&quot;Salman_2011_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_pyrimethamine/Pyrimethamine_Salman2011_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Pyrimethamine_Sottas2019_reference&quot;,&quot;label&quot;:&quot;Sottas_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_pyrimethamine/Pyrimethamine_Sottas2019_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Pyrimethamine_Trenque2004_reference&quot;,&quot;label&quot;:&quot;Trenque_2004_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_pyrimethamine/Pyrimethamine_Trenque2004_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Pyrimethamine_White1985_reference&quot;,&quot;label&quot;:&quot;White_1985_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_pyrimethamine/Pyrimethamine_White1985_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Pyrimethamine_de2018_pyrimethamine_estimate&quot;,&quot;label&quot;:&quot;de_2018_pyrimethamine_estimate&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_pyrimethamine/Pyrimethamine_de2018_pyrimethamine_estimate.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Pyrimethamine — `Pyrimethamine_Sottas2019_reference`

> ## <span class="pk-badge pk-badge--blue">Simulated</span>

<div class="pk-model-meta" hidden drug="Pyrimethamine" model-id="Pyrimethamine_Sottas2019_reference" status="simulated" stale="false" population="" measured-compound="pyrimethamine" parameterization="apparent" topology="2C"></div>

## Citation
Sottas O, Guidi M, Thieffry B, Schneider M, Décosterd L, Mueller I et al. Adherence to intermittent preventive treatment for malaria in Papua New Guinean infants: A pharmacological study alongside the randomized controlled trial. PloS one 14(2):e0210789 (2019).
  ·  DOI: [10.1371/journal.pone.0210789](https://doi.org/10.1371/journal.pone.0210789)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** review reference.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/toxin_pyrimethamine/Pyrimethamine_Sottas2019_reference/Pyrimethamine_Sottas2019_reference.svg" alt="Pyrimethamine_Sottas2019_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_f_pyrimethamine v1_f_pyrimethamine v2_f_pyrimethamine q_pyrimethamine kabs_pyrimethamine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL/F (L Kg-1 h-1) | CL/F | 0.67 | L Kg-1 h-1 |
| Vcentral/F (L Kg-1) | V1/F | 12.8 | L Kg-1 |
| Vperipheral/F (L Kg-1) | V2/F | 87.9 | L Kg-1 |
| Q (L Kg-1 h-1) | Q | 1.3 | L Kg-1 h-1 |
| Ka (h-1) | kabs | 0.13 | h-1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_pyrimethamine/Pyrimethamine_Sottas2019_reference/Pyrimethamine_Sottas2019_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--blue">Simulated</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Every check that could be run on this record passed.**

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL/F (L Kg-1 h-1) | `Q27` · CL/F | 0.67 | L Kg-1 h-1 | 1.303e-05 | m3/s | L/h | review (0.7) | Sottas_2019:review |
| Vcentral/F (L Kg-1) | `Q290` · V1/F | 12.8 | L Kg-1 | 0.896 | m3 | L | review (0.7) | Sottas_2019:review |
| Vperipheral/F (L Kg-1) | `Q82` · V2/F | 87.9 | L Kg-1 | 6.153 | m3 | L | review (0.7) | Sottas_2019:review |
| Q (L Kg-1 h-1) | `Q30` · Q | 1.3 | L Kg-1 h-1 | 2.528e-05 | m3/s | L/h | review (0.7) | Sottas_2019:review |
| Ka (h-1) | `Q49` · kabs | 0.13 | h-1 | 3.611e-05 | 1/s | 1/h | review (0.7) | Sottas_2019:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- built from REVIEW reference values (Sottas_2019) — secondary source
- volume reported by review

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Sottas_2019:review'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['Sottas_2019:review'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Sottas_2019:review'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Sottas_2019:review'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['Sottas_2019:review'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 46.9 L/h | ['Sottas_2019:review'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 896 L | ['Sottas_2019:review'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 6.15e+03 L | ['Sottas_2019:review'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | note |
|---|---|---|---|---|
| T0_analyte_identity | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  | no covariate effects in record |
| T3_apparent_invariant | pass |  | F=Fm=1, no molar correction | apparent params must not be double-corrected |
| T3_output_variable | pass | C_central (measured=pyrimethamine) | central.C | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 5 scholar param(s) emitted or defaulted | 5 covered | all structural parameters accounted for |
| T3_topology_template | pass | 2C → PK_2C* | PK_2C_enteral | engineer template must match the scholar topology |
| T6_deviations | pass |  | all deviations documented+quantified | LLM adjudication → deterministic rule |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_pyrimethamine/Pyrimethamine_Sottas2019_reference/Pyrimethamine_Sottas2019_reference_modelica.zip" download>Pyrimethamine_Sottas2019_reference_modelica.zip</a> <span class="pk-size">(3.7 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_pyrimethamine/Pyrimethamine_Sottas2019_reference/Pyrimethamine_Sottas2019_reference_fmi.zip" download>Pyrimethamine_Sottas2019_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_pyrimethamine/Pyrimethamine_Sottas2019_reference/Pyrimethamine_Sottas2019_reference_matlab.zip" download>Pyrimethamine_Sottas2019_reference_matlab.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_pyrimethamine/Pyrimethamine_Sottas2019_reference/Pyrimethamine_Sottas2019_reference_matlab_simbio.zip" download>Pyrimethamine_Sottas2019_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_pyrimethamine/Pyrimethamine_Sottas2019_reference/Pyrimethamine_Sottas2019_reference_sbml.zip" download>Pyrimethamine_Sottas2019_reference_sbml.zip</a> <span class="pk-size">(2.7 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_pyrimethamine/Pyrimethamine_Sottas2019_reference/Pyrimethamine_Sottas2019_reference_cellml.zip" download>Pyrimethamine_Sottas2019_reference_cellml.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.2487 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 7.5e-05 | kg |
| input | model | `Cl` | 1.303e-05 | m3/s |
| input | model | `VdPerKg` | 0.0128 | m3/kg |
| input | model | `k12` | 2.821e-05 | m3/s |
| input | model | `k21` | 4.108e-06 | m3/s |
| input | model | `ka` | 3.611e-05 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Sottas O, Guidi M, Thieffry B, Schneider M, Décosterd L, Mueller I et al. Adherence to intermittent preventive treatment for malaria in Papua New Guinean infants: A pharmacological study alongside the randomized controlled trial. PloS one 14(2):e0210789 (2019). [doi:10.1371/journal.pone.0210789](https://doi.org/10.1371/journal.pone.0210789)

**This record:** Pharmacolibrary, model `Pyrimethamine_Sottas2019_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_pyrimethamine/Pyrimethamine_Sottas2019_reference>

```bibtex
@misc{pharmacolibrary_PyrimethamineSottas2019reference,
  title  = {{Pharmacolibrary model Pyrimethamine_Sottas2019_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_pyrimethamine/Pyrimethamine_Sottas2019_reference},
  note   = {Parameters from doi:10.1371/journal.pone.0210789},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 75 mg, single dose, first-order absorption (ka 0.13 /h, F 1). _The paper's dose was not captured; the default is the WHO ATC DDD 75 mg oral (P01BD01) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/toxin_pyrimethamine/Pyrimethamine_Sottas2019_reference/Pyrimethamine_Sottas2019_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/toxin_pyrimethamine/Pyrimethamine_Sottas2019_reference/Pyrimethamine_Sottas2019_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Pyrimethamine_Sottas2019_reference_params.json` · controls `Pyrimethamine_Sottas2019_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpyrimethamine%5D%20Pyrimethamine_Sottas2019_reference&amp;body=Drug%3A%20pyrimethamine%0ARecord%3A%20Pyrimethamine_Sottas2019_reference%0APaper%3A%20Sottas_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_pyrimethamine%2FPyrimethamine_Sottas2019_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 04:37 UTC</sub>
