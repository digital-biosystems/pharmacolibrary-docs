<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Gatifloxacin&quot;,&quot;href&quot;:&quot;drugs/toxin_gatifloxacin/&quot;},{&quot;label&quot;:&quot;Nagai_2010 \u00b7 naive_rats&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Gatifloxacin_Andes2002_reference&quot;,&quot;label&quot;:&quot;Andes_2002_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_gatifloxacin/Gatifloxacin_Andes2002_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Gatifloxacin_Nagai2010_diabetic_rats&quot;,&quot;label&quot;:&quot;Nagai_2010_diabetic_rats&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_gatifloxacin/Gatifloxacin_Nagai2010_diabetic_rats.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Gatifloxacin_Nagai2010_naive_rats&quot;,&quot;label&quot;:&quot;Nagai_2010_naive_rats&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_gatifloxacin/Gatifloxacin_Nagai2010_naive_rats.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Gatifloxacin_Peloquin2008_reference&quot;,&quot;label&quot;:&quot;Peloquin_2008_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_gatifloxacin/Gatifloxacin_Peloquin2008_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Gatifloxacin — `Gatifloxacin_Nagai2010_naive_rats`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> T6_deviations.

<div class="pk-model-meta" hidden drug="Gatifloxacin" model-id="Gatifloxacin_Nagai2010_naive_rats" status="needs_review" stale="false" population="male Wistar (naive) and Goto-Kakizaki (diabetic) rats given oral gatifloxacin 100 mg/kg/day" measured-compound="Gatifloxacin" parameterization="mechanistic" topology="retention"></div>

## Citation
Nagai M, Nagata S, Yamagishi N, Satoh H, Furuhama K. Clinicopathological aspect of dysglycemia in naive and diabetic rats induced by the fluoroquinolone antibacterial gatifloxacin. The Journal of veterinary medical science 72(5):567–573 (2010).
  ·  DOI: [10.1292/jvms.09-0465](https://doi.org/10.1292/jvms.09-0465)

## Population and dosing

**Population:** male Wistar (naive) and Goto-Kakizaki (diabetic) rats given oral gatifloxacin 100 mg/kg/day · condition dysglycemia toxicity study in healthy naive and spontaneous type II diabetic rats · age group adult.

**Dosing:** 7000 mg, oral, multiple.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_gatifloxacin tmax_gatifloxacin t1_2z_gatifloxacin auct_gatifloxacin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax (μg/ml) | Cmax | 20.5 | μg/ml |
| Tmax (hr) | tmax | 1.40 | hr |
| t1/2 (hr) | t1/2z | 2.37 | hr |
| AUCp.8-hr (μg·hr/ml) | AUCt | 87.9 | μg·hr/ml |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_gatifloxacin/Gatifloxacin_Nagai2010_naive_rats/Gatifloxacin_Nagai2010_naive_rats_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss:120b (partly confirmed, agreement 0.889). Primary extraction retained.">cross-check: partial</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**T6_deviations.**

Extracted — gatifloxacin: Cmax 20.5 μg/ml, tmax 1.4 hr, t1/2z 2.37 hr, AUCt 87.9 μg·hr/ml.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on the value of pancreatic gflx concentrations: this record has none, the second reading 27.6. That field does not shape the model.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax (μg/ml) | `Q32` · Cmax | 20.5 | μg/ml | 0.0205 | kg/m3 | µg/ml | exact (1) | Nagai_2010_table_2:row0:col3, Nagai_2010_table_2:row1:col3 |
| Tmax (hr) | `Q56` · tmax | 1.40 | hr | 5040 | s | h | exact (1) | Nagai_2010_table_2:row0:col4, Nagai_2010_table_2:row1:col4 |
| t1/2 (hr) | `Q57` · t1/2z | 2.37 | hr | 8532 | s | h | half_life_rule (0.95) | Nagai_2010_table_2:row0:col5, Nagai_2010_table_2:row1:col5 |
| AUCp.8-hr (μg·hr/ml) | `Q19` · AUCt | 87.9 | μg·hr/ml | 316.4 | kg*s/m3 | (h·µg)/ml | llm (0.6) | Nagai_2010_table_2:row0:col6, Nagai_2010_table_2:row1:col6 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `retention_function`: 1 pool(s); shares: one pool, A = 1; half-times: pool 1 from ln2 / t1/2 (hr) (Q57)

**Interpretation flags:**
- dropped unlinked row (NIL): 'Pancreatic GFLX concentrations (μg/g)' — extend the ontology if this is a real PK parameter (source ['Nagai_2010_table_2:row0:col7', 'Nagai_2010_table_2:row1:col7'])
- dropped value-less row: 'a Determination of serum GFLX concentrations in diabetic rats receiving GFLX at 300 mg/kg/day was carried out on day 9 (n = 2) because of moribund conditions.'
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Gatifloxacin
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- population split: 'naive rats' subgroup of Nagai_2010 (paper reports 2 populations: diabetic rats, naive rats)
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)

**Extraction notes:**
- transposed table Nagai_2010_table_2: logical view retains original source coordinates
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | partly confirmed | 0.889 (8/9 fields) | 1 |

<details><summary>1 field discrepancy</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `parameters[pancreatic gflx concentrations]` |  | 27.6 | only_one_extracted |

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
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['Nagai_2010_table_2:row0:col6', 'Nagai_2010_table_2:row1:col6'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Nagai_2010_table_2:row0:col3', 'Nagai_2010_table_2:row1:col3'] |
| C5_dimension_Q56 | pass | [time] |  | ['Nagai_2010_table_2:row0:col4', 'Nagai_2010_table_2:row1:col4'] |
| C5_dimension_Q57 | pass | [time] |  | ['Nagai_2010_table_2:row0:col5', 'Nagai_2010_table_2:row1:col5'] |
| C8_topology | pass |  |  |  |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_output_variable | pass | retainedFraction (measured=Gatifloxacin) | retainedFraction |  | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 1 pool(s) with their shares and half-times | nPool, A and Tb match the record |  | retention pools emitted as read (nPool, A, Tb) |
| T3_topology_template | pass | retention → TK_Retention* | TK_Retention |  | engineer template must match the scholar topology |
| T6_deviations | fail |  | retention_function: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check | pass |  | verdict partial; agreement 0.889 (8 of 9 compared fields agree, 1 extracted by one reader only); 1 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.889 | a second reader did not contradict the extraction |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_gatifloxacin/Gatifloxacin_Nagai2010_naive_rats/Gatifloxacin_Nagai2010_naive_rats_modelica.zip" download>Gatifloxacin_Nagai2010_naive_rats_modelica.zip</a> <span class="pk-size">(4.3 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_gatifloxacin/Gatifloxacin_Nagai2010_naive_rats/Gatifloxacin_Nagai2010_naive_rats_fmi.zip" download>Gatifloxacin_Nagai2010_naive_rats_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/TK_Retention_1.fmu" download>TK_Retention_1.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_gatifloxacin/Gatifloxacin_Nagai2010_naive_rats/Gatifloxacin_Nagai2010_naive_rats_matlab.zip" download>Gatifloxacin_Nagai2010_naive_rats_matlab.zip</a> <span class="pk-size">(3.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_gatifloxacin/Gatifloxacin_Nagai2010_naive_rats/Gatifloxacin_Nagai2010_naive_rats_sbml.zip" download>Gatifloxacin_Nagai2010_naive_rats_sbml.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_gatifloxacin/Gatifloxacin_Nagai2010_naive_rats/Gatifloxacin_Nagai2010_naive_rats_cellml.zip" download>Gatifloxacin_Nagai2010_naive_rats_cellml.zip</a> <span class="pk-size">(3.8 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/toxin_gatifloxacin/Gatifloxacin_Nagai2010_naive_rats/Gatifloxacin_Nagai2010_naive_rats_nlmixr2.zip" download>Gatifloxacin_Nagai2010_naive_rats_nlmixr2.zip</a> <span class="pk-size">(2.2 kB)</span></td><td><span class="pk-check pk-check-fail" title="Cmax and AUC against the .mo run in OpenModelica, tolerance 2 %">FAIL</span> <span class="pk-check-why">Cmax −2.63 %, AUC −2.34 %</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>TK_Retention_1.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.3754 | kg/mol |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.007 | kg |
| input | model | `A[1]` | 1 |  |
| input | model | `Tb[1]` | 8532 |  |
| output | concentration | `retainedFraction` |  | kg/m3 |

## Tested with

- Template `TK_Retention_1`, compiled by OpenModelica Compiler OpenModelica 1.26.3.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Nagai M, Nagata S, Yamagishi N, Satoh H, Furuhama K. Clinicopathological aspect of dysglycemia in naive and diabetic rats induced by the fluoroquinolone antibacterial gatifloxacin. The Journal of veterinary medical science 72(5):567–573 (2010). [doi:10.1292/jvms.09-0465](https://doi.org/10.1292/jvms.09-0465)

**This record:** Pharmacolibrary, model `Gatifloxacin_Nagai2010_naive_rats`. <https://pharmacolibrary.github.io/#/drugs/toxin_gatifloxacin/Gatifloxacin_Nagai2010_naive_rats>

```bibtex
@misc{pharmacolibrary_GatifloxacinNagai2010naiverats,
  title  = {{Pharmacolibrary model Gatifloxacin_Nagai2010_naive_rats}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_gatifloxacin/Gatifloxacin_Nagai2010_naive_rats},
  note   = {Parameters from doi:10.1292/jvms.09-0465},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<dbs-fmusim paramsurl="drugs/toxin_gatifloxacin/Gatifloxacin_Nagai2010_naive_rats/Gatifloxacin_Nagai2010_naive_rats_params.json" metaurl="assets/fmu/TK_Retention_1.vr.json" wasmurl="assets/fmu/TK_Retention_1.js" controlsurl="drugs/toxin_gatifloxacin/Gatifloxacin_Nagai2010_naive_rats/Gatifloxacin_Nagai2010_naive_rats_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `TK_Retention_1` · parameters `Gatifloxacin_Nagai2010_naive_rats_params.json` · controls `Gatifloxacin_Nagai2010_naive_rats_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgatifloxacin%5D%20Gatifloxacin_Nagai2010_naive_rats&amp;body=Drug%3A%20gatifloxacin%0ARecord%3A%20Gatifloxacin_Nagai2010_naive_rats%0APaper%3A%20Nagai_2010%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_gatifloxacin%2FGatifloxacin_Nagai2010_naive_rats%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 15:43 UTC</sub>
