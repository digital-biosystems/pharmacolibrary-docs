<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Azelastine&quot;,&quot;href&quot;:&quot;drugs/toxin_azelastine/&quot;},{&quot;label&quot;:&quot;Park_2010 \u00b7 test&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Azelastine_Park2010_test&quot;,&quot;label&quot;:&quot;Park_2010_test&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_azelastine/Azelastine_Park2010_test.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Azelastine_Peter1995_reference&quot;,&quot;label&quot;:&quot;Peter_1995_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_azelastine/Azelastine_Peter1995_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Azelastine_Qi2023_reference&quot;,&quot;label&quot;:&quot;Qi_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_azelastine/Azelastine_Qi2023_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Azelastine — `Azelastine_Park2010_test`

> ## <span class="pk-badge pk-badge--green">Reproduces paper</span>

<div class="pk-model-meta" hidden drug="Azelastine" model-id="Azelastine_Park2010_test" status="curated_candidate" stale="false" population="23 healthy Korean male volunteers" measured-compound="Azelastine" parameterization="mechanistic" topology="retention"></div>

## Citation
Park YS, Kim SH, Kim YJ, Yang SC, Lee MH, Shaw LM et al. Determination of Azelastine in Human Plasma by Validated Liquid Chromatography Coupled to Tandom Mass Spectrometry (LC-ESI/MS/MS) for the Clinical Studies. International journal of biomedical science : IJBS 6(2):120–127 (2010).

## Population and dosing

**Population:** 23 healthy Korean male volunteers · condition healthy · age group adult · n = 23.

**Dosing:** 2 mg, oral, single.

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

## Parameters
<div class="pk-prov-rows" hidden data-keys="auct_azelastine auc_azelastine auc_ext_azelastine cmax_azelastine t1_2z_azelastine kel_azelastine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| AUC0-t(ng·h/mL) | AUCt | 26.85 | ng·h/mL |
| AUC0-infinity(ng·h/mL) | AUC∞ | 28.24 | ng·h/mL |
| Extrapolation(%) | AUC%ext | 4.8 | % |
| Cmax(ng/mL) | Cmax | 1.10 | ng/mL |
| T1/2(h) | t1/2z | 21.4 | h |
| Ke(h-1) | kel | 0.0324 | h-1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_azelastine/Azelastine_Park2010_test/Azelastine_Park2010_test_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--green">Reproduces paper</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Reproduces paper: every check that could be run on this record passed.**

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| AUC0-t(ng·h/mL) | `Q19` · AUCt | 26.85 | ng·h/mL | 0.09666 | kg*s/m3 | (h·ng)/ml | exact (1) | Park_2010_table_2:row1:col2 |
| AUC0-infinity(ng·h/mL) | `Q17` · AUC∞ | 28.24 | ng·h/mL | 0.1017 | kg*s/m3 | (h·ng)/ml | llm (0.6) | Park_2010_table_2:row2:col2 |
| Extrapolation(%) | `Q84` · AUC%ext | 4.8 | % | 0.048 |  | % | llm (0.6) | Park_2010_table_2:row3:col2 |
| Cmax(ng/mL) | `Q32` · Cmax | 1.10 | ng/mL | 1.1e-06 | kg/m3 | ng/ml | exact (1) | Park_2010_table_2:row4:col2 |
| T1/2(h) | `Q57` · t1/2z | 21.4 | h | 7.704e+04 | s | h | half_life_rule (0.95) | Park_2010_table_2:row6:col2 |
| Ke(h-1) | `Q47` · kel | 0.0324 | h-1 | 9e-06 | 1/s | 1/h | exact (1) | Park_2010_table_2:row7:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `retention_function`: 1 pool(s); shares: one pool, A = 1; half-times: pool 1 from Ke(h-1) (Q47)

**Interpretation flags:**
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Azelastine
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- population split: 'test' subgroup of Park_2010 (paper reports 2 populations: point estimate, test)
- skipped review gap-fill of CL: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table T3: units_need_context
- table T3: unparsed_numeric_cell
- transposed table T3: logical view retains original source coordinates
- table Park_2010_table_2: unparsed_numeric_cell
- companion parameter table 2 transcribed (12 record(s))
- LLM selected parameter table(s) 2

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | pass |  |  |  |  |  |
| C2_base_Q32 | fail | 1.1 | 1.02 | 0.9273 | 0.05 | footnote reference category |
| C2_base_Q47 | pass | 0.0324 | 0.0339 | 1.046 | 0.05 | footnote reference category |
| C2_base_Q57 | pass | 21.4 | 20.4 | 0.9533 | 0.05 | footnote reference category |
| C5_dimension_Q17 | pass | [time] * [mass] / [length] ** 3 |  |  |  | ['Park_2010_table_2:row2:col2'] |
| C5_dimension_Q19 | pass | [time] * [mass] / [length] ** 3 |  |  |  | ['Park_2010_table_2:row1:col2'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  |  |  | ['Park_2010_table_2:row4:col2'] |
| C5_dimension_Q47 | pass | 1 / [time] |  |  |  | ['Park_2010_table_2:row7:col2'] |
| C5_dimension_Q57 | pass | [time] |  |  |  | ['Park_2010_table_2:row6:col2'] |
| C5_dimension_Q84 | pass | dimensionless |  |  |  | ['Park_2010_table_2:row3:col2'] |
| C8_topology | pass |  |  |  |  |  |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | retainedFraction (measured=Azelastine) | retainedFraction |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 1 pool(s) with their shares and half-times | nPool, A and Tb match the record |  | retention pools emitted as read (nPool, A, Tb) |
| T3_topology_template |  | pass | retention → TK_Retention* | TK_Retention |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_cmax | reference | skipped | 1.02 | 0.9973 |  | unresolved concentration unit (exp 'ng/mL, h', sim 'kg/m3') |
| T1_cmax | reference | skipped | 1.1 | 0.9973 |  | unresolved concentration unit (exp 'ng/mL, h', sim 'kg/m3') |
| T1_cmax | reference | skipped | 1.083 | 0.9973 |  | unresolved concentration unit (exp '', sim 'kg/m3') |
| T1_t_half_beta | reference | skipped |  | 21.39 |  | the transcribed record carries no number for this value |
| T1_t_half_terminal | reference | pass | 20.4 | 21.39 | 1.049 | reported 20.4 h→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 21.4 | 21.39 | 0.9996 | reported 21.4 h→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_azelastine/Azelastine_Park2010_test/Azelastine_Park2010_test_modelica.zip" download>Azelastine_Park2010_test_modelica.zip</a> <span class="pk-size">(3.9 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_azelastine/Azelastine_Park2010_test/Azelastine_Park2010_test_fmi.zip" download>Azelastine_Park2010_test_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/TK_Retention_1.fmu" download>TK_Retention_1.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_azelastine/Azelastine_Park2010_test/Azelastine_Park2010_test_matlab.zip" download>Azelastine_Park2010_test_matlab.zip</a> <span class="pk-size">(3.6 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_azelastine/Azelastine_Park2010_test/Azelastine_Park2010_test_sbml.zip" download>Azelastine_Park2010_test_sbml.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_azelastine/Azelastine_Park2010_test/Azelastine_Park2010_test_cellml.zip" download>Azelastine_Park2010_test_cellml.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>TK_Retention_1.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.3819 | kg/mol |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 2e-06 | kg |
| input | model | `A[1]` | 1 |  |
| input | model | `Tb[1]` | 7.702e+04 |  |
| output | concentration | `retainedFraction` |  | kg/m3 |

## Tested with

- Template `TK_Retention_1`, compiled by OpenModelica Compiler OpenModelica 1.26.3.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Park YS, Kim SH, Kim YJ, Yang SC, Lee MH, Shaw LM et al. Determination of Azelastine in Human Plasma by Validated Liquid Chromatography Coupled to Tandom Mass Spectrometry (LC-ESI/MS/MS) for the Clinical Studies. International journal of biomedical science : IJBS 6(2):120–127 (2010).

**This record:** Pharmacolibrary, model `Azelastine_Park2010_test`. <https://pharmacolibrary.github.io/#/drugs/toxin_azelastine/Azelastine_Park2010_test>

```bibtex
@misc{pharmacolibrary_AzelastinePark2010test,
  title  = {{Pharmacolibrary model Azelastine_Park2010_test}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_azelastine/Azelastine_Park2010_test},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<dbs-fmusim paramsurl="drugs/toxin_azelastine/Azelastine_Park2010_test/Azelastine_Park2010_test_params.json" metaurl="assets/fmu/TK_Retention_1.vr.json" wasmurl="assets/fmu/TK_Retention_1.js" controlsurl="drugs/toxin_azelastine/Azelastine_Park2010_test/Azelastine_Park2010_test_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `TK_Retention_1` · parameters `Azelastine_Park2010_test_params.json` · controls `Azelastine_Park2010_test_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bazelastine%5D%20Azelastine_Park2010_test&amp;body=Drug%3A%20azelastine%0ARecord%3A%20Azelastine_Park2010_test%0APaper%3A%20Park_2010%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_azelastine%2FAzelastine_Park2010_test%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 06:23 UTC</sub>
