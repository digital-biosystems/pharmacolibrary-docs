<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Brimonidine&quot;,&quot;href&quot;:&quot;drugs/toxin_brimonidine/&quot;},{&quot;label&quot;:&quot;Tanihara_2023 \u00b7 ripasudil_brimonidine_fixed_dose_combination&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Brimonidine_Acheampong1995_reference&quot;,&quot;label&quot;:&quot;Acheampong_1995_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_brimonidine/Brimonidine_Acheampong1995_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Brimonidine_Hoffmann2004_reference&quot;,&quot;label&quot;:&quot;Hoffmann_2004_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_brimonidine/Brimonidine_Hoffmann2004_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Brimonidine_Tanihara2023_brimonidine&quot;,&quot;label&quot;:&quot;Tanihara_2023_brimonidine&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_brimonidine/Brimonidine_Tanihara2023_brimonidine.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Brimonidine_Tanihara2023_ripasudil&quot;,&quot;label&quot;:&quot;Tanihara_2023_ripasudil&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_brimonidine/Brimonidine_Tanihara2023_ripasudil.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co&quot;,&quot;label&quot;:&quot;Tanihara_2023_ripasudil_brimonidine_fixed_dose_combination&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_brimonidine/Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Brimonidine_Xiang2023_reference&quot;,&quot;label&quot;:&quot;Xiang_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_brimonidine/Brimonidine_Xiang2023_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Brimonidine — `Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The model does not reproduce the paper's peak concentration (Cmax) (paper 3.46e-07, model 0.996); the model does not reproduce the paper's terminal half-life (paper 0.325, model 3.1) (+1 more).

<div class="pk-model-meta" hidden drug="Brimonidine" model-id="Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co" status="needs_review" stale="false" population="healthy adult men" measured-compound="Brimonidine" parameterization="mechanistic" topology="retention"></div>

## Citation
Tanihara H, Yamamoto T, Aihara M, Koizumi N, Minami H, Kojima S et al. Crossover Randomized Study of Pharmacologic Effects of Ripasudil-Brimonidine Fixed-Dose Combination Versus Ripasudil or Brimonidine. Advances in therapy 40(8):3559–3573 (2023).
  ·  DOI: [10.1007/s12325-023-02534-w](https://doi.org/10.1007/s12325-023-02534-w)

## Population and dosing

**Population:** healthy adult men · condition healthy · age group adult · n = 17.

**Dosing:** 1 drop, other, multiple, every 12 h.

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_ripasudil aucss_ripasudil tmax_ripasudil t1_2z_ripasudil_metabolite_m1 v_brimonidine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Geometric mean Cmaxa | Cmax | 0.3461 | ng/mL |
| Geometric mean AUC0-τb | AUCSS | 0.1064 | ng·h/mL |
| Median tmax (h) | tmax | 0.083 | h |
| Arithmetic mean t1/2 (h) | t1/2z | 3.096 | h |
| volume of distribution | V | 10.0 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_brimonidine/Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co/Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's peak concentration (Cmax) (paper 3.46e-07, model 0.996); the model does not reproduce the paper's terminal half-life (paper 0.325, model 3.1) (+1 more).**

Simulated as the paper dosed it, the model's peak concentration (Cmax) differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. A reported unit could not be converted (Cmax and AUCSS), so that value has no SI equivalent. Extracted — Ripasudil: Cmax 0.346 ng/mL, AUCSS 0.106 ng·h/mL, tmax 0.083 h; Ripasudil metabolite M1: t1/2z 3.1 h; brimonidine: V 10 L.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Geometric mean Cmaxa | `Q32` · Cmax | 0.3461 | ng/mL |  |  | ng/mL | llm (0.6) | Tanihara_2023_table_S3:row0:col2, Tanihara_2023_table_S3:row1:col2, Tanihara_2023_table_S3:row2:col2, Tanihara_2023_table_S3:row4:col2 |
| Geometric mean AUC0-τb | `Q18` · AUCSS | 0.1064 | ng·h/mL |  |  | ng·h/mL | llm (0.6) | Tanihara_2023_table_S3:row0:col3, Tanihara_2023_table_S3:row1:col3, Tanihara_2023_table_S3:row2:col3, Tanihara_2023_table_S3:row4:col3 |
| Median tmax (h) | `Q56` · tmax | 0.083 | h | 298.8 | s | h | llm_confirmed (0.6) | Tanihara_2023_table_S3:row0:col4, Tanihara_2023_table_S3:row1:col4, Tanihara_2023_table_S3:row2:col4, Tanihara_2023_table_S3:row4:col4 |
| Arithmetic mean t1/2 (h) | `Q57` · t1/2z | 3.096 | h | 1.115e+04 | s | h | llm_confirmed (0.6) | Tanihara_2023_table_S3:row1:col5, Tanihara_2023_table_S3:row2:col5, Tanihara_2023_table_S3:row4:col5 |
| volume of distribution | `Q61` · V | 10.0 | L | 0.01 | m3 | L | review_gapfill (0.7) | So_2021:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `retention_function`: 1 pool(s); shares: one pool, A = 1; half-times: pool 1 from ln2 / Arithmetic mean t1/2 (h) (Q57)

**Interpretation flags:**
- implicit units: 'Geometric mean Cmaxa' → ng/mL (from the paper text: 'After instillation of RBFC, the Cmax points of unchanged ripasudil ... (0.3461 ng/mL and 33.751 pg/mL, respectively) wer')
- implicit units: 'Geometric mean AUC0-τb' → ng·h/mL (from the paper text: 'The AUC0–τ of unchanged ripasudil, M1, and unchanged brimonidine was 0.1064 ng·h/mL, 2.4998 ng·h/mL, and 59.983 pg·h/mL,')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Brimonidine
- toxin: 1 screen link(s) set aside — the record holds only half-lives / rate constants, a retention function
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- population split: 'ripasudil–brimonidine fixed-dose combination (n = 17)' subgroup of Tanihara_2023 (paper reports 3 populations: brimonidine (n = 17), ripasudil (n = 17), ripasudil–brimonidine fixed-dose combination (n = 17))
- row roles (LLM): model_class=noncompartmental; 4/4 row label(s) assigned, 0 linked by role; re-tagged Brimonidine→Ripasudil ×6, parent→Ripasudil ×9, parent→Ripasudil metabolite M1 ×3, Brimonidine→Ripasudil metabolite M1 ×1
- molar mass: no plausible PubChem entry for 'Ripasudil metabolite M1' ('ripasudil hydroxy metabolite') — left in mass units
- molar mass: none found for 'Ripasudil metabolite M1' — its concentrations stay mass-only
- gap-filled Q61 (V) from So_2021's review values (primary lacked it)
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)

**Extraction notes:**
- LLM selected parameter table(s) S3
- table Tanihara_2023_table_S3: unparsed_numeric_cell
- transposed table Tanihara_2023_table_S3: logical view retains original source coordinates

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q18 | pass | [time] * [mass] / [length] ** 3 |  | ['Tanihara_2023_table_S3:row0:col3', 'Tanihara_2023_table_S3:row1:col3', 'Tanihara_2023_table_S3:row2:col3', 'Tanihara_2023_table_S3:row4:col3'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Tanihara_2023_table_S3:row0:col2', 'Tanihara_2023_table_S3:row1:col2', 'Tanihara_2023_table_S3:row2:col2', 'Tanihara_2023_table_S3:row4:col2'] |
| C5_dimension_Q56 | pass | [time] |  | ['Tanihara_2023_table_S3:row0:col4', 'Tanihara_2023_table_S3:row1:col4', 'Tanihara_2023_table_S3:row2:col4', 'Tanihara_2023_table_S3:row4:col4'] |
| C5_dimension_Q57 | pass | [time] |  | ['Tanihara_2023_table_S3:row1:col5', 'Tanihara_2023_table_S3:row2:col5', 'Tanihara_2023_table_S3:row4:col5'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['So_2021:review'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 10 L | ['So_2021:review'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | retainedFraction (measured=Brimonidine) | retainedFraction |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 1 pool(s) with their shares and half-times | nPool, A and Tb match the record |  | retention pools emitted as read (nPool, A, Tb) |
| T3_topology_template |  | pass | retention → TK_Retention* | TK_Retention |  | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | retention_function: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_cmax | reference | fail | 3.461e-07 | 0.9965 | 2.879e+06 | reported 0.3461 ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 3.375e-08 | 0.9965 | 2.952e+07 | reported 33.751 pg/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 7.379e-07 | 0.9965 | 1.35e+06 | reported 0.7379 ng/mL→SI vs simulated kg/m3 |
| T1_t_half_terminal | reference | fail | 0.325 | 3.096 | 9.525 | reported 0.325 h→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 3.096 | 3.096 | 0.9999 | reported 3.096 h→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 1.903 | 3.096 | 1.627 | reported 1.903 h→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_brimonidine/Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co/Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co_modelica.zip" download>Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co_modelica.zip</a> <span class="pk-size">(5.2 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_brimonidine/Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co/Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co_fmi.zip" download>Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co_fmi.zip</a> <span class="pk-size">(4.5 kB)</span><br><a href="models/fmu/TK_Retention_1.fmu" download>TK_Retention_1.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_brimonidine/Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co/Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co_matlab.zip" download>Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co_matlab.zip</a> <span class="pk-size">(3.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_brimonidine/Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co/Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co_sbml.zip" download>Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co_sbml.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_brimonidine/Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co/Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co_cellml.zip" download>Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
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
| input | compound | `MM` | 0.2921 | kg/mol |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-05 | kg |
| input | model | `A[1]` | 1 |  |
| input | model | `Tb[1]` | 1.115e+04 |  |
| output | concentration | `retainedFraction` |  | kg/m3 |

## Tested with

- Template `TK_Retention_1`, compiled by OpenModelica Compiler OpenModelica 1.26.3.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Tanihara H, Yamamoto T, Aihara M, Koizumi N, Minami H, Kojima S et al. Crossover Randomized Study of Pharmacologic Effects of Ripasudil-Brimonidine Fixed-Dose Combination Versus Ripasudil or Brimonidine. Advances in therapy 40(8):3559–3573 (2023). [doi:10.1007/s12325-023-02534-w](https://doi.org/10.1007/s12325-023-02534-w)

**This record:** Pharmacolibrary, model `Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co`. <https://pharmacolibrary.github.io/#/drugs/toxin_brimonidine/Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co>

```bibtex
@misc{pharmacolibrary_BrimonidineTanihara2023ripasudilbrimonidinefixeddoseco,
  title  = {{Pharmacolibrary model Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_brimonidine/Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co},
  note   = {Parameters from doi:10.1007/s12325-023-02534-w},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<dbs-fmusim paramsurl="drugs/toxin_brimonidine/Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co/Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co_params.json" metaurl="assets/fmu/TK_Retention_1.vr.json" wasmurl="assets/fmu/TK_Retention_1.js" controlsurl="drugs/toxin_brimonidine/Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co/Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `TK_Retention_1` · parameters `Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co_params.json` · controls `Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbrimonidine%5D%20Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co&amp;body=Drug%3A%20brimonidine%0ARecord%3A%20Brimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co%0APaper%3A%20Tanihara_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_brimonidine%2FBrimonidine_Tanihara2023_ripasudil_brimonidine_fixed_dose_co%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 09:05 UTC</sub>
