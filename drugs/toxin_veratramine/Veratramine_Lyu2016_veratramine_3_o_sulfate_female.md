<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Veratramine&quot;,&quot;href&quot;:&quot;drugs/toxin_veratramine/&quot;},{&quot;label&quot;:&quot;Lyu_2016 \u00b7 veratramine_3_o_sulfate_female&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Veratramine_Lyu2016_7_hydroxyl_veratramine_female&quot;,&quot;label&quot;:&quot;Lyu_2016_7_hydroxyl_veratramine_female&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_veratramine/Veratramine_Lyu2016_7_hydroxyl_veratramine_female.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Veratramine_Lyu2016_7_hydroxyl_veratramine_male&quot;,&quot;label&quot;:&quot;Lyu_2016_7_hydroxyl_veratramine_male&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_veratramine/Veratramine_Lyu2016_7_hydroxyl_veratramine_male.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Veratramine_Lyu2016_veratramine_3_o_sulfate_female&quot;,&quot;label&quot;:&quot;Lyu_2016_veratramine_3_o_sulfate_female&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_veratramine/Veratramine_Lyu2016_veratramine_3_o_sulfate_female.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Veratramine_Lyu2016_veratramine_3_o_sulfate_male&quot;,&quot;label&quot;:&quot;Lyu_2016_veratramine_3_o_sulfate_male&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_veratramine/Veratramine_Lyu2016_veratramine_3_o_sulfate_male.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Veratramine — `Veratramine_Lyu2016_veratramine_3_o_sulfate_female`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> The model does not reproduce the paper's peak concentration (Cmax) (paper 5.11e-05, model 0.997); the model does not reproduce the paper's terminal half-life (paper 8.22, model 7.55) (+1 more).

<div class="pk-model-meta" hidden drug="Veratramine" model-id="Veratramine_Lyu2016_veratramine_3_o_sulfate_female" status="needs_review" stale="false" population="male and female Sprague-Dawley rats" measured-compound="Veratramine" parameterization="mechanistic" topology="retention"></div>

## Citation
Lyu C, Zhang Y, Zhou W, Zhang S, Kou F, Wei H et al. Gender-Dependent Pharmacokinetics of Veratramine in Rats: In Vivo and In Vitro Evidence. The AAPS journal 18(2):432–444 (2016).
  ·  DOI: [10.1208/s12248-016-9870-9](https://doi.org/10.1208/s12248-016-9870-9)

## Population and dosing

**Population:** male and female Sprague-Dawley rats · condition healthy (toxicity observed in males after dosing) · age group adult.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_veratramine auc_veratramine t1_2z_veratramine mrt_veratramine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax (mg/mL) | Cmax | 148 | mg/mL |
| AUCinf (min μg/mL) | AUC∞ | 106 | min μg/mL |
| t1/2 (min) | t1/2z | 453 | min |
| MRT (min) | MRT | 869 | min |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_veratramine/Veratramine_Lyu2016_veratramine_3_o_sulfate_female/Veratramine_Lyu2016_veratramine_3_o_sulfate_female_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.4). Primary extraction retained.">cross-check: partial</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's peak concentration (Cmax) (paper 5.11e-05, model 0.997); the model does not reproduce the paper's terminal half-life (paper 8.22, model 7.55) (+1 more).**

Simulated as the paper dosed it, the model's peak concentration (Cmax) differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. Extracted — veratramine: Cmax 148 mg/mL, AUC∞ 106 min μg/mL, t1/2z 453 min, MRT 869 min.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of auc0-t: this record has none, the second reading 0.594; it also differs on 5 more fields. That field does not shape the model.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax (mg/mL) | `Q32` · Cmax | 148 | mg/mL | 148 | kg/m3 | mg/ml | exact (1) | Lyu_2016_table_2:row0:col4 |
| AUCinf (min μg/mL) | `Q17` · AUC∞ | 106 | min μg/mL | 6.36 | kg*s/m3 | (min·µg)/ml | exact (1) | Lyu_2016_table_2:row1:col4 |
| t1/2 (min) | `Q57` · t1/2z | 453 | min | 2.718e+04 | s | min | half_life_rule (0.95) | Lyu_2016_table_2:row3:col4 |
| MRT (min) | `Q53` · MRT | 869 | min | 5.214e+04 | s | min | exact (1) | Lyu_2016_table_2:row4:col4 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `retention_function`: 1 pool(s); shares: one pool, A = 1; half-times: pool 1 from ln2 / t1/2 (min) (Q57)

**Interpretation flags:**
- dropped duplicate Q17 ('AUC0-inf (min μg/mL)', value '129') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Veratramine
- toxin: 2 screen link(s) set aside — the record holds only half-lives / rate constants, a retention function
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model (site presystemic: 'Whereas, after oral administration, due to the fast and extensive first-pass metabolism in liver, it was observed that a')
- population split: 'veratramine-3-o-sulfate female (n = 5)' subgroup of Lyu_2016 (paper reports 8 populations: 7-hydroxyl-veratramine female (n = 5), 7-hydroxyl-veratramine male (n = 5), intravenous administration female (n = 5), intravenous administration male (n = 5), oral administration female (n = 5), oral administration male (n = 5), veratramine-3-o-sulfate female (n = 5), veratramine-3-o-sulfate male (n = 5))
- row roles (LLM): model_class=noncompartmental; 0/9 row label(s) assigned, 0 linked by role
- molar mass: LLM call failed (JSONDecodeError) — metabolites left in mass units
- molar mass: none found for '7-hydroxyl-veratramine' — its concentrations stay mass-only
- molar mass: none found for 'veratramine-3-O-sulfate' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery
- LLM selected parameter table(s) 1, 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.4 (4/10 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[auc0-t]` |  | 0.594 | only_one_extracted |
| `gpt-oss-120b` | `parameters[aucinf].value` | 106 | 0.460 | mismatch |
| `gpt-oss-120b` | `parameters[clinf]` |  | 19.8 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cmax].value` | 148 | 8.81 | mismatch |
| `gpt-oss-120b` | `parameters[mrt].value` | 869 | 92.2 | mismatch |
| `gpt-oss-120b` | `parameters[t1/2].value` | 453 | 68.6 | mismatch |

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
| C5_dimension_Q17 | pass | [time] * [mass] / [length] ** 3 |  | ['Lyu_2016_table_2:row1:col4'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Lyu_2016_table_2:row0:col4'] |
| C5_dimension_Q53 | pass | [time] |  | ['Lyu_2016_table_2:row4:col4'] |
| C5_dimension_Q57 | pass | [time] |  | ['Lyu_2016_table_2:row3:col4'] |
| C8_topology | pass |  |  |  |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | retainedFraction (measured=Veratramine) | retainedFraction |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 1 pool(s) with their shares and half-times | nPool, A and Tb match the record |  | retention pools emitted as read (nPool, A, Tb) |
| T3_topology_template |  | pass | retention → TK_Retention* | TK_Retention |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.4 (4 of 10 compared fields agree, 2 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.4 | cross-check contradicted by a second reader: verdict disputed; agreement 0.4 (4 of 10 compared fields agree, 2 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_cmax | reference | fail | 5.11e-05 | 0.9973 | 1.952e+04 | reported 51.1 ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 4.33e-06 | 0.9973 | 2.303e+05 | reported 4.33 ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 5.11e-05 | 0.9973 | 1.952e+04 | reported 51.1 ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 4.33e-06 | 0.9973 | 2.303e+05 | reported 4.33 ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 8.81e-06 | 0.9973 | 1.132e+05 | reported 8.81 ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 1.37e-05 | 0.9973 | 7.279e+04 | reported 13.7 ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 3.88e-05 | 0.9973 | 2.57e+04 | reported 38.8 ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 4.21e-06 | 0.9973 | 2.369e+05 | reported 4.21 ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 9.88e-05 | 0.9973 | 1.009e+04 | reported 98.8 ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.000148 | 0.9973 | 6738 | reported 148.0 ng/mL→SI vs simulated kg/m3 |
| T1_t_half_terminal | reference | pass | 8.217 | 7.55 | 0.9189 | reported 493.0 min→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 3.65 | 7.55 | 2.068 | reported 219.0 min→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 1.143 | 7.55 | 6.604 | reported 68.6 min→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 0.8867 | 7.55 | 8.515 | reported 53.2 min→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 6.85 | 7.55 | 1.102 | reported 411.0 min→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 10.95 | 7.55 | 0.6895 | reported 657.0 min→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 8.733 | 7.55 | 0.8645 | reported 524.0 min→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 7.55 | 7.55 | 1 | reported 453.0 min→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_veratramine/Veratramine_Lyu2016_veratramine_3_o_sulfate_female/Veratramine_Lyu2016_veratramine_3_o_sulfate_female_modelica.zip" download>Veratramine_Lyu2016_veratramine_3_o_sulfate_female_modelica.zip</a> <span class="pk-size">(4.9 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_veratramine/Veratramine_Lyu2016_veratramine_3_o_sulfate_female/Veratramine_Lyu2016_veratramine_3_o_sulfate_female_fmi.zip" download>Veratramine_Lyu2016_veratramine_3_o_sulfate_female_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/TK_Retention_1.fmu" download>TK_Retention_1.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_veratramine/Veratramine_Lyu2016_veratramine_3_o_sulfate_female/Veratramine_Lyu2016_veratramine_3_o_sulfate_female_matlab.zip" download>Veratramine_Lyu2016_veratramine_3_o_sulfate_female_matlab.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_veratramine/Veratramine_Lyu2016_veratramine_3_o_sulfate_female/Veratramine_Lyu2016_veratramine_3_o_sulfate_female_sbml.zip" download>Veratramine_Lyu2016_veratramine_3_o_sulfate_female_sbml.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_veratramine/Veratramine_Lyu2016_veratramine_3_o_sulfate_female/Veratramine_Lyu2016_veratramine_3_o_sulfate_female_cellml.zip" download>Veratramine_Lyu2016_veratramine_3_o_sulfate_female_cellml.zip</a> <span class="pk-size">(3.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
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
| input | compound | `MM` | 0.4096 | kg/mol |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-05 | kg |
| input | model | `A[1]` | 1 |  |
| input | model | `Tb[1]` | 2.718e+04 |  |
| output | concentration | `retainedFraction` |  | kg/m3 |

## Tested with

- Template `TK_Retention_1`, compiled by OpenModelica Compiler OpenModelica 1.26.3.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Lyu C, Zhang Y, Zhou W, Zhang S, Kou F, Wei H et al. Gender-Dependent Pharmacokinetics of Veratramine in Rats: In Vivo and In Vitro Evidence. The AAPS journal 18(2):432–444 (2016). [doi:10.1208/s12248-016-9870-9](https://doi.org/10.1208/s12248-016-9870-9)

**This record:** Pharmacolibrary, model `Veratramine_Lyu2016_veratramine_3_o_sulfate_female`. <https://pharmacolibrary.github.io/#/drugs/toxin_veratramine/Veratramine_Lyu2016_veratramine_3_o_sulfate_female>

```bibtex
@misc{pharmacolibrary_VeratramineLyu2016veratramine3osulfatefemale,
  title  = {{Pharmacolibrary model Veratramine_Lyu2016_veratramine_3_o_sulfate_female}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_veratramine/Veratramine_Lyu2016_veratramine_3_o_sulfate_female},
  note   = {Parameters from doi:10.1208/s12248-016-9870-9},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<dbs-fmusim paramsurl="drugs/toxin_veratramine/Veratramine_Lyu2016_veratramine_3_o_sulfate_female/Veratramine_Lyu2016_veratramine_3_o_sulfate_female_params.json" metaurl="assets/fmu/TK_Retention_1.vr.json" wasmurl="assets/fmu/TK_Retention_1.js" controlsurl="drugs/toxin_veratramine/Veratramine_Lyu2016_veratramine_3_o_sulfate_female/Veratramine_Lyu2016_veratramine_3_o_sulfate_female_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `TK_Retention_1` · parameters `Veratramine_Lyu2016_veratramine_3_o_sulfate_female_params.json` · controls `Veratramine_Lyu2016_veratramine_3_o_sulfate_female_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bveratramine%5D%20Veratramine_Lyu2016_veratramine_3_o_sulfate_female&amp;body=Drug%3A%20veratramine%0ARecord%3A%20Veratramine_Lyu2016_veratramine_3_o_sulfate_female%0APaper%3A%20Lyu_2016%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_veratramine%2FVeratramine_Lyu2016_veratramine_3_o_sulfate_female%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 21:31 UTC</sub>
