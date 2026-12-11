<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Arsenic trioxide&quot;,&quot;href&quot;:&quot;drugs/toxin_arsenic_trioxide/&quot;},{&quot;label&quot;:&quot;Ravandi_2020 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;ArsenicTrioxide_Ni1998_reference&quot;,&quot;label&quot;:&quot;Ni_1998_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_arsenic_trioxide/ArsenicTrioxide_Ni1998_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;ArsenicTrioxide_Ravandi2025_sy_2101_oral_fasted_treatment_n&quot;,&quot;label&quot;:&quot;Ravandi_2025_sy_2101_oral_fasted_treatment_n&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_arsenic_trioxide/ArsenicTrioxide_Ravandi2025_sy_2101_oral_fasted_treatment_n.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;ArsenicTrioxide_Ravandi2020_reference&quot;,&quot;label&quot;:&quot;Ravandi_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_arsenic_trioxide/ArsenicTrioxide_Ravandi2020_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;ArsenicTrioxide_Ravandi2025_ato_iv_treatment_median&quot;,&quot;label&quot;:&quot;Ravandi_2025_ato_iv_treatment_median&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_arsenic_trioxide/ArsenicTrioxide_Ravandi2025_ato_iv_treatment_median.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;ArsenicTrioxide_Ravandi2025_sy_2101_oral_fed_treatment_media&quot;,&quot;label&quot;:&quot;Ravandi_2025_sy_2101_oral_fed_treatment_median&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_arsenic_trioxide/ArsenicTrioxide_Ravandi2025_sy_2101_oral_fed_treatment_media.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;ArsenicTrioxide_Wang2020_reference&quot;,&quot;label&quot;:&quot;Wang_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_arsenic_trioxide/ArsenicTrioxide_Wang2020_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Arsenic trioxide — `ArsenicTrioxide_Ravandi2020_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The model does not reproduce the paper's terminal half-life (paper 7, model 72); the model does not reproduce the paper's peak concentration (Cmax) (paper 2.5e-05, model 0.999) (+2 more).

<div class="pk-model-meta" hidden drug="Arsenic trioxide" model-id="ArsenicTrioxide_Ravandi2020_reference" status="needs_review" stale="false" population="patients with advanced hematologic malignancies" measured-compound="Total arsenic" parameterization="mechanistic" topology="retention"></div>

## Citation
Ravandi F, Koumenis I, Johri A, Tallman M, Roboz GJ, Strickland S et al. Oral arsenic trioxide ORH-2014 pharmacokinetic and safety profile in patients with advanced hematologic disorders. Haematologica 105(6):1567–1574 (2020).
  ·  DOI: [10.3324/haematol.2019.229583](https://doi.org/10.3324/haematol.2019.229583)

## Population and dosing

**Population:** patients with advanced hematologic malignancies · condition advanced hematologic malignancies · age group elderly · n = 12.

**Dosing:** 5, 10, 15 mg, oral, multiple, every 24 h.

**Dosed compound ≠ measured compound:** dosed Arsenic trioxide (ORH-2014), measured Total arsenic.

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 1 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_total_arsenic"></div>

| label | parameter | value | unit |
|---|---|---|---|
| effective half-life | t1/2z | 3 | days |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_arsenic_trioxide/ArsenicTrioxide_Ravandi2020_reference/ArsenicTrioxide_Ravandi2020_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.5). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's terminal half-life (paper 7, model 72); the model does not reproduce the paper's peak concentration (Cmax) (paper 2.5e-05, model 0.999) (+2 more).**

Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's peak concentration (Cmax) differs from the value the paper reports by more than the tolerance. None of the extracted parameters is arsenic trioxide's own; they describe Total arsenic. Extracted — Total arsenic: t1/2z 3 days.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Arsenic trioxide (ORH-2014), the second reading arsenic trioxide (ORH-2014 oral formulation); it also differs on 2 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| effective half-life | `Q57` · t1/2z | 3 | days | 2.592e+05 | s | h | toxin_unit_relink (0.85) | Ravandi_2020:prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `retention_function`: 1 pool(s); shares: one pool, A = 1; half-times: pool 1 from ln2 / effective half-life (Q57)

**Interpretation flags:**
- salvaged Q57 ('effective half-life'=3) from results prose — parameter table was unreadable
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Total arsenic
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- status held at "Needs review" — not promoted
- molar mass: no plausible PubChem entry for 'Total arsenic' ('no full name in the paper') — left in mass units
- molar mass: none found for 'Total arsenic' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'Total arsenic', not arsenic_trioxide — the review values are the parent's

**Extraction notes:**
- table Ravandi_2020_table_S3: missing_label
- table Ravandi_2020_table_S3: unknown_column_role
- final table t4-1051567: no supported point estimates; targeted recovery unresolved
- table Ravandi_2020_table_S1: missing_label
- table Ravandi_2020_table_S1: unknown_column_role
- table Ravandi_2020_table_S1: unbound_uncertainty
- table Ravandi_2020_table_S1: no_point_estimates
- companion parameter table S1 transcribed (0 record(s))
- table Ravandi_2020_table_S2: missing_label
- table Ravandi_2020_table_S2: unknown_column_role
- companion parameter table S2 transcribed (0 record(s))
- table Ravandi_2020_table_S4: missing_label
- table Ravandi_2020_table_S4: unknown_column_role
- companion parameter table S4 transcribed (0 record(s))
- LLM selected parameter table(s) S1, S2, S3, S4
- toxin: the located table(s) gave no kinetic value — 8 record(s) read from the paper's prose

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.5 (3/6 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[effective half-life]` | 3 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[percentage of steady-state achieved after five half-lives]` |  | 97 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | Arsenic trioxide (ORH-2014) | arsenic trioxide (ORH-2014 oral formulation) | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | obtained |
|---|---|---|
| C0_has_structural_params | pass | 1 |
| C0b_disposition_core | pass |  |
| C0c_disposition_complete | pass |  |
| C8_topology | pass |  |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | retainedFraction (measured=Total arsenic) | retainedFraction |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 1 pool(s) with their shares and half-times | nPool, A and Tb match the record |  | retention pools emitted as read (nPool, A, Tb) |
| T3_topology_template |  | pass | retention → TK_Retention* | TK_Retention |  | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | retention_function: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.5 (3 of 6 compared fields agree, 2 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.5 | cross-check contradicted by a second reader: verdict disputed; agreement 0.5 (3 of 6 compared fields agree, 2 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_cmax | reference | fail | 2.5e-05 | 0.9992 | 3.997e+04 | reported 25.0 ng/mL→SI vs simulated kg/m3 |
| T1_t_half_beta | reference | fail | 7 | 71.99 | 10.28 | reported 7.0 hours→SI vs simulated h |
| T1_t_half_beta | reference | fail | 7 | 71.99 | 10.28 | reported 7.0 hours→SI vs simulated h |
| T1_t_half_beta | reference | pass | 72 | 71.99 | 0.9999 | reported 3.0 days→SI vs simulated h |
| T1_t_half_beta | reference | pass | 80 | 71.99 | 0.8999 | reported 80.0 hours→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 72 | 71.99 | 0.9999 | reported 3.0 days→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_arsenic_trioxide/ArsenicTrioxide_Ravandi2020_reference/ArsenicTrioxide_Ravandi2020_reference_modelica.zip" download>ArsenicTrioxide_Ravandi2020_reference_modelica.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_arsenic_trioxide/ArsenicTrioxide_Ravandi2020_reference/ArsenicTrioxide_Ravandi2020_reference_fmi.zip" download>ArsenicTrioxide_Ravandi2020_reference_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/TK_Retention_1.fmu" download>TK_Retention_1.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_arsenic_trioxide/ArsenicTrioxide_Ravandi2020_reference/ArsenicTrioxide_Ravandi2020_reference_matlab.zip" download>ArsenicTrioxide_Ravandi2020_reference_matlab.zip</a> <span class="pk-size">(3.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_arsenic_trioxide/ArsenicTrioxide_Ravandi2020_reference/ArsenicTrioxide_Ravandi2020_reference_sbml.zip" download>ArsenicTrioxide_Ravandi2020_reference_sbml.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_arsenic_trioxide/ArsenicTrioxide_Ravandi2020_reference/ArsenicTrioxide_Ravandi2020_reference_cellml.zip" download>ArsenicTrioxide_Ravandi2020_reference_cellml.zip</a> <span class="pk-size">(3.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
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
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 5e-06 | kg |
| input | model | `A[1]` | 1 |  |
| input | model | `Tb[1]` | 2.592e+05 |  |
| output | concentration | `retainedFraction` |  | kg/m3 |

## Tested with

- Template `TK_Retention_1`, compiled by OpenModelica Compiler OpenModelica 1.26.3.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Ravandi F, Koumenis I, Johri A, Tallman M, Roboz GJ, Strickland S et al. Oral arsenic trioxide ORH-2014 pharmacokinetic and safety profile in patients with advanced hematologic disorders. Haematologica 105(6):1567–1574 (2020). [doi:10.3324/haematol.2019.229583](https://doi.org/10.3324/haematol.2019.229583)

**This record:** Pharmacolibrary, model `ArsenicTrioxide_Ravandi2020_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_arsenic_trioxide/ArsenicTrioxide_Ravandi2020_reference>

```bibtex
@misc{pharmacolibrary_ArsenicTrioxideRavandi2020reference,
  title  = {{Pharmacolibrary model ArsenicTrioxide_Ravandi2020_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_arsenic_trioxide/ArsenicTrioxide_Ravandi2020_reference},
  note   = {Parameters from doi:10.3324/haematol.2019.229583},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<dbs-fmusim paramsurl="drugs/toxin_arsenic_trioxide/ArsenicTrioxide_Ravandi2020_reference/ArsenicTrioxide_Ravandi2020_reference_params.json" metaurl="assets/fmu/TK_Retention_1.vr.json" wasmurl="assets/fmu/TK_Retention_1.js" controlsurl="drugs/toxin_arsenic_trioxide/ArsenicTrioxide_Ravandi2020_reference/ArsenicTrioxide_Ravandi2020_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `TK_Retention_1` · parameters `ArsenicTrioxide_Ravandi2020_reference_params.json` · controls `ArsenicTrioxide_Ravandi2020_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Barsenic_trioxide%5D%20ArsenicTrioxide_Ravandi2020_reference&amp;body=Drug%3A%20arsenic_trioxide%0ARecord%3A%20ArsenicTrioxide_Ravandi2020_reference%0APaper%3A%20Ravandi_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_arsenic_trioxide%2FArsenicTrioxide_Ravandi2020_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 07:08 UTC</sub>
