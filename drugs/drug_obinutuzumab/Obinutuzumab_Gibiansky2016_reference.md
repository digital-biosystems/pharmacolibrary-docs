<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01F&quot;,&quot;href&quot;:&quot;atc/L01F.md&quot;},{&quot;label&quot;:&quot;obinutuzumab&quot;,&quot;href&quot;:&quot;drugs/drug_obinutuzumab/&quot;},{&quot;label&quot;:&quot;Gibiansky_2016_PAGE_2 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Obinutuzumab_Gibiansky2016_reference&quot;,&quot;label&quot;:&quot;Gibiansky_2016_PAGE_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2016_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# obinutuzumab — `Obinutuzumab_Gibiansky2016_reference`

> ## <span class="pk-badge pk-badge--blue">Simulated</span>

<div class="pk-model-meta" hidden drug="obinutuzumab" model-id="Obinutuzumab_Gibiansky2016_reference" status="simulated" stale="false" population="patients with CLL, FL, iNHL, DLBCL, and MCL" measured-compound="obinutuzumab" parameterization="mechanistic" topology="2C"></div>

## Citation
Ekaterina Gibiansky, Leonid Gibiansky, Michael Brewster, Candice Jamois, Vincent Buchheit, Nicolas Frey. Population Pharmacokinetic of Obinutuzumab (GA101) in Patients with Chronic Lymphocytic Leukemia (CLL), Follicular Lymphoma (FL), Other Indolent Non-Hodgkin’s Lymphoma (iNHL) Subtypes, Diffuse Large B-cell Lymphoma (DLBCL), and Mantle Cell Lymphoma (MCL). PAGE 25 (2016) (2016).

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** patients with CLL, FL, iNHL, DLBCL, and MCL · condition lymphoma and leukemia · age group adult · n = 961.

## Model

**Structure:** 2-compartment, IV mammillary model — template `PK_2C`.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2016_reference/Obinutuzumab_Gibiansky2016_reference.svg" alt="Obinutuzumab_Gibiansky2016_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_obinutuzumab v1_obinutuzumab v2_obinutuzumab q_obinutuzumab t1_2z_obinutuzumab"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CLinf | CL | 0.074 | L/day |
| VC | V1 | 2.72 | L |
| VP | V2 | 1.23 | L |
| Q | Q | 1.32 | L/day |
| t1/2 | t1/2z | 6.3 | days |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2016_reference/Obinutuzumab_Gibiansky2016_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--blue">Simulated</span> <span class="pk-badge pk-badge--green" title="re-read by gpt-oss-120b (confirmed, agreement 1.0). Primary extraction retained.">cross-checked ✓</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Simulated: every check that could be run on this record passed; no value reported in the paper was compared with the simulation.**

Only the abstract was available, so reported summary statistics stand in for a fitted model.

Independently confirmed by `gpt-oss-120b`.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CLinf | `Q22` · CL | 0.074 | L/day | 8.565e-10 | m3/s | l/d | llm (0.6) | Gibiansky_2016_PAGE_2:abstract |
| VC | `Q63` · V1 | 2.72 | L | 0.00272 | m3 | l | exact (1) | Gibiansky_2016_PAGE_2:abstract |
| VP | `Q64` · V2 | 1.23 | L | 0.00123 | m3 | l | exact (1) | Gibiansky_2016_PAGE_2:abstract |
| Q | `Q30` · Q | 1.32 | L/day | 1.528e-08 | m3/s | l/d | exact (1) | Gibiansky_2016_PAGE_2:abstract |
| t1/2 | `Q57` · t1/2z | 6.3 | days | 5.443e+05 | s | d | half_life_rule (0.95) | Gibiansky_2016_PAGE_2:abstract, Gibiansky_2016_PAGE_2:abstract, Gibiansky_2016_PAGE_2:abstract, Gibiansky_2016_PAGE_2:abstract, Gibiansky_2016_PAGE_2:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Serum concentrations' — extend the ontology if this is a real PK parameter (source ['Gibiansky_2016_PAGE_2:abstract'])
- dropped duplicate Q22 ('CLT', value 0.154) — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=obinutuzumab
- molar mass: none found for 'obinutuzumab' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Gibiansky_2016_PAGE_2_metadata.yaml (11 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--green">cross-checked ✓</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | confirmed | 1.0 (9/9 fields) | none |

_All readers agree on the compared fields of this record._

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Gibiansky_2016_PAGE_2:abstract'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Gibiansky_2016_PAGE_2:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Gibiansky_2016_PAGE_2:abstract', 'Gibiansky_2016_PAGE_2:abstract', 'Gibiansky_2016_PAGE_2:abstract', 'Gibiansky_2016_PAGE_2:abstract', 'Gibiansky_2016_PAGE_2:abstract'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Gibiansky_2016_PAGE_2:abstract'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Gibiansky_2016_PAGE_2:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.074 | ['Gibiansky_2016_PAGE_2:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.00308 L/h | ['Gibiansky_2016_PAGE_2:abstract'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 2.72 L | ['Gibiansky_2016_PAGE_2:abstract'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 1.23 L | ['Gibiansky_2016_PAGE_2:abstract'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_output_variable | pass | C_central (measured=obinutuzumab) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 4 scholar param(s) emitted or defaulted | 4 covered |  | all structural parameters accounted for |
| T3_topology_template | pass | 2C → PK_2C* | PK_2C |  | engineer template must match the scholar topology |
| T6_deviations | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check | pass |  | verdict confirmed; agreement 1.0 (9 of 9 compared fields agree); 1 of 1 reader(s) without a contradiction (gpt-oss-120b) | 1 | a second reader did not contradict the extraction |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2016_reference/Obinutuzumab_Gibiansky2016_reference_modelica.zip" download>Obinutuzumab_Gibiansky2016_reference_modelica.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2016_reference/Obinutuzumab_Gibiansky2016_reference_fmi.zip" download>Obinutuzumab_Gibiansky2016_reference_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_2C.fmu" download>PK_2C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2016_reference/Obinutuzumab_Gibiansky2016_reference_matlab.zip" download>Obinutuzumab_Gibiansky2016_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2016_reference/Obinutuzumab_Gibiansky2016_reference_matlab_simbio.zip" download>Obinutuzumab_Gibiansky2016_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2016_reference/Obinutuzumab_Gibiansky2016_reference_sbml.zip" download>Obinutuzumab_Gibiansky2016_reference_sbml.zip</a> <span class="pk-size">(2.8 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2016_reference/Obinutuzumab_Gibiansky2016_reference_cellml.zip" download>Obinutuzumab_Gibiansky2016_reference_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2016_reference/Obinutuzumab_Gibiansky2016_reference_nlmixr2.zip" download>Obinutuzumab_Gibiansky2016_reference_nlmixr2.zip</a> <span class="pk-size">(2.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 3.57e-05 | kg |
| input | model | `Cl` | 8.565e-10 | m3/s |
| input | model | `VdPerKg` | 3.886e-05 | m3/kg |
| input | model | `VdpPerKg` | 1.757e-05 | m3/kg |
| input | model | `k12` | 1.528e-08 | m3/s |
| input | model | `k21` | 1.528e-08 | m3/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Ekaterina Gibiansky, Leonid Gibiansky, Michael Brewster, Candice Jamois, Vincent Buchheit, Nicolas Frey. Population Pharmacokinetic of Obinutuzumab (GA101) in Patients with Chronic Lymphocytic Leukemia (CLL), Follicular Lymphoma (FL), Other Indolent Non-Hodgkin’s Lymphoma (iNHL) Subtypes, Diffuse Large B-cell Lymphoma (DLBCL), and Mantle Cell Lymphoma (MCL). PAGE 25 (2016) (2016).

**This record:** Pharmacolibrary, model `Obinutuzumab_Gibiansky2016_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2016_reference>

```bibtex
@misc{pharmacolibrary_ObinutuzumabGibiansky2016reference,
  title  = {{Pharmacolibrary model Obinutuzumab_Gibiansky2016_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2016_reference},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 35.7 mg infusion over 10 min, single dose. _The paper's dose was not captured; the default is the WHO ATC DDD 35.7 mg parenteral (L01FA03) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2016_reference/Obinutuzumab_Gibiansky2016_reference_params.json" metaurl="assets/fmu/PK_2C.vr.json" wasmurl="assets/fmu/PK_2C.js" controlsurl="drugs/drug_obinutuzumab/Obinutuzumab_Gibiansky2016_reference/Obinutuzumab_Gibiansky2016_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C` · parameters `Obinutuzumab_Gibiansky2016_reference_params.json` · controls `Obinutuzumab_Gibiansky2016_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bobinutuzumab%5D%20Obinutuzumab_Gibiansky2016_reference&amp;body=Drug%3A%20obinutuzumab%0ARecord%3A%20Obinutuzumab_Gibiansky2016_reference%0APaper%3A%20Gibiansky_2016_PAGE_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_obinutuzumab%2FObinutuzumab_Gibiansky2016_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 19:25 UTC</sub>
