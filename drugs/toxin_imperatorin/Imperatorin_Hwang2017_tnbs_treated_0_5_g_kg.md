<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Imperatorin&quot;,&quot;href&quot;:&quot;drugs/toxin_imperatorin/&quot;},{&quot;label&quot;:&quot;Hwang_2017 \u00b7 tnbs_treated_0_5_g_kg&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Imperatorin_Hwang2017_normal_0_5_g_kg&quot;,&quot;label&quot;:&quot;Hwang_2017_normal_0_5_g_kg&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_imperatorin/Imperatorin_Hwang2017_normal_0_5_g_kg.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Imperatorin_Hwang2017_normal_1_0_g_kg&quot;,&quot;label&quot;:&quot;Hwang_2017_normal_1_0_g_kg&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_imperatorin/Imperatorin_Hwang2017_normal_1_0_g_kg.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg&quot;,&quot;label&quot;:&quot;Hwang_2017_tnbs_treated_0_5_g_kg&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_imperatorin/Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Imperatorin_Hwang2017_tnbs_treated_1_0_g_kg&quot;,&quot;label&quot;:&quot;Hwang_2017_tnbs_treated_1_0_g_kg&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_imperatorin/Imperatorin_Hwang2017_tnbs_treated_1_0_g_kg.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Imperatorin_Liang2018_reference&quot;,&quot;label&quot;:&quot;Liang_2018_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_imperatorin/Imperatorin_Liang2018_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Imperatorin_Lili2013_reference&quot;,&quot;label&quot;:&quot;Lili_2013_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_imperatorin/Imperatorin_Lili2013_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Imperatorin — `Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> The record for imperatorin was held back because a second reader disputed the dose compound identification, creating a contradiction in the review agreement.

<div class="pk-model-meta" hidden drug="Imperatorin" model-id="Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg" status="needs_review" stale="false" population="normal and experimental colitis-induced rats" measured-compound="Imperatorin" parameterization="mechanistic" topology="retention"></div>

## Citation
Hwang YH, Yang HJ, Ma JY. Simultaneous Determination of Three Furanocoumarins by UPLC/MS/MS: Application to Pharmacokinetic Study of Angelica dahurica Radix after Oral Administration to Normal and Experimental Colitis-Induced Rats. Molecules (Basel, Switzerland) 22(3) (2017).
  ·  DOI: [10.3390/molecules22030416](https://doi.org/10.3390/molecules22030416)

## Population and dosing

**Population:** normal and experimental colitis-induced rats · condition normal and TNBS-induced colitis · age group adult.

**Dosing:** 35000, 70000 mg, oral, single.

**Dosed compound ≠ measured compound:** dosed Angelica dahurica Radix, measured Imperatorin.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_imperatorin tmax_imperatorin cmax_imperatorin auc_imperatorin mrt_imperatorin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| t1/2 (min) | t1/2z | 91.9 | min |
| Tmax (min) | tmax | 54.0 | min |
| Cmax (ng/mL) | Cmax | 29.0 | ng/mL |
| AUC0→∞ (min·ng/mL) | AUC∞ | 7745.0 | min·ng/mL |
| MRT (min) | MRT | 203.7 | min |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_imperatorin/Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg/Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.889). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record for imperatorin was held back because a second reader disputed the dose compound identification, creating a contradiction in the review agreement.**

One reviewer identified the administered substance as 'Angelica dahurica Radix,' while a second reader specified 'Angelica dahurica Radix extract.' This discrepancy resulted in a cross-check agreement ratio of 0.889, with the second reader providing a contradiction on the dose field. The model structure used a single retention pool derived from a half-life of 91.9 minutes, but the conflicting identification of the input substance prevented a clear verdict. Extracted — imperatorin: t1/2z 91.9 min, tmax 54 min, Cmax 29 ng/mL, AUC∞ 7.74e+03 min·ng/mL, MRT 204 min.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Angelica dahurica Radix, the second reading Angelica dahurica Radix extract. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| t1/2 (min) | `Q57` · t1/2z | 91.9 | min | 5514 | s | min | half_life_rule (0.95) | molecules-22-00416-t005:row3:col3, molecules-22-00416-t005:row9:col3, molecules-22-00416-t005:row15:col3 |
| Tmax (min) | `Q56` · tmax | 54.0 | min | 3240 | s | min | exact (1) | molecules-22-00416-t005:row4:col3, molecules-22-00416-t005:row10:col3, molecules-22-00416-t005:row16:col3 |
| Cmax (ng/mL) | `Q32` · Cmax | 29.0 | ng/mL | 2.9e-05 | kg/m3 | ng/ml | exact (1) | molecules-22-00416-t005:row5:col3, molecules-22-00416-t005:row11:col3, molecules-22-00416-t005:row17:col3 |
| AUC0→∞ (min·ng/mL) | `Q17` · AUC∞ | 7745.0 | min·ng/mL | 0.4647 | kg*s/m3 | (min·ng)/ml | exact (1) | molecules-22-00416-t005:row6:col3, molecules-22-00416-t005:row12:col3, molecules-22-00416-t005:row18:col3 |
| MRT (min) | `Q53` · MRT | 203.7 | min | 1.222e+04 | s | min | exact (1) | molecules-22-00416-t005:row7:col3, molecules-22-00416-t005:row13:col3, molecules-22-00416-t005:row19:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `retention_function`: 1 pool(s); shares: one pool, A = 1; half-times: pool 1 from ln2 / t1/2 (min) (Q57)

**Interpretation flags:**
- table representations disagree for 't1/2 (min)'; source reconciliation required
- table representations disagree for 'Tmax (min)'; source reconciliation required
- table representations disagree for 'Cmax (ng/mL)'; source reconciliation required
- table representations disagree for 'AUC0→∞ (min·ng/mL)'; source reconciliation required
- table representations disagree for 'MRT (min)'; source reconciliation required
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Imperatorin
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- status held at "Needs review" — not promoted
- population split: 'tnbs-treated / 0.5 g/kg' subgroup of Hwang_2017 (paper reports 4 populations: normal / 0.5 g/kg, normal / 1.0 g/kg, tnbs-treated / 0.5 g/kg, tnbs-treated / 1.0 g/kg)
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)

**Extraction notes:**
- table molecules-22-00416-t005: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 5

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.889 (8/9 fields) | 1 |

<details><summary>1 field discrepancy</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `screen.dose_compound` | Angelica dahurica Radix | Angelica dahurica Radix extract | mismatch |

</details>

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
| C5_dimension_Q17 | pass | [time] * [mass] / [length] ** 3 |  | ['molecules-22-00416-t005:row6:col3', 'molecules-22-00416-t005:row12:col3', 'molecules-22-00416-t005:row18:col3'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['molecules-22-00416-t005:row5:col3', 'molecules-22-00416-t005:row11:col3', 'molecules-22-00416-t005:row17:col3'] |
| C5_dimension_Q53 | pass | [time] |  | ['molecules-22-00416-t005:row7:col3', 'molecules-22-00416-t005:row13:col3', 'molecules-22-00416-t005:row19:col3'] |
| C5_dimension_Q56 | pass | [time] |  | ['molecules-22-00416-t005:row4:col3', 'molecules-22-00416-t005:row10:col3', 'molecules-22-00416-t005:row16:col3'] |
| C5_dimension_Q57 | pass | [time] |  | ['molecules-22-00416-t005:row3:col3', 'molecules-22-00416-t005:row9:col3', 'molecules-22-00416-t005:row15:col3'] |
| C8_topology | pass |  |  |  |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_output_variable | pass | retainedFraction (measured=Imperatorin) | retainedFraction |  | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 1 pool(s) with their shares and half-times | nPool, A and Tb match the record |  | retention pools emitted as read (nPool, A, Tb) |
| T3_topology_template | pass | retention → TK_Retention* | TK_Retention |  | engineer template must match the scholar topology |
| T6_deviations | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check | fail | no second reader contradicts | verdict disputed; agreement 0.889 (8 of 9 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.889 | cross-check contradicted by a second reader: verdict disputed; agreement 0.889 (8 of 9 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_imperatorin/Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg/Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg_modelica.zip" download>Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg_modelica.zip</a> <span class="pk-size">(4.3 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_imperatorin/Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg/Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg_fmi.zip" download>Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/TK_Retention_1.fmu" download>TK_Retention_1.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_imperatorin/Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg/Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg_matlab.zip" download>Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg_matlab.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_imperatorin/Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg/Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg_sbml.zip" download>Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg_sbml.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_imperatorin/Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg/Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg_cellml.zip" download>Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg_cellml.zip</a> <span class="pk-size">(3.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/toxin_imperatorin/Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg/Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg_nlmixr2.zip" download>Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg_nlmixr2.zip</a> <span class="pk-size">(2.3 kB)</span></td><td><span class="pk-check pk-check-fail" title="Cmax and AUC against the .mo run in OpenModelica, tolerance 2 %">FAIL</span> <span class="pk-check-why">Cmax −4.03 %, AUC −3.56 %</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>TK_Retention_1.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.2703 | kg/mol |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.035 | kg |
| input | model | `A[1]` | 1 |  |
| input | model | `Tb[1]` | 5514 |  |
| output | concentration | `retainedFraction` |  | kg/m3 |

## Tested with

- Template `TK_Retention_1`, compiled by OpenModelica Compiler OpenModelica 1.26.3.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Hwang YH, Yang HJ, Ma JY. Simultaneous Determination of Three Furanocoumarins by UPLC/MS/MS: Application to Pharmacokinetic Study of Angelica dahurica Radix after Oral Administration to Normal and Experimental Colitis-Induced Rats. Molecules (Basel, Switzerland) 22(3) (2017). [doi:10.3390/molecules22030416](https://doi.org/10.3390/molecules22030416)

**This record:** Pharmacolibrary, model `Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg`. <https://pharmacolibrary.github.io/#/drugs/toxin_imperatorin/Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg>

```bibtex
@misc{pharmacolibrary_ImperatorinHwang2017tnbstreated05gkg,
  title  = {{Pharmacolibrary model Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_imperatorin/Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg},
  note   = {Parameters from doi:10.3390/molecules22030416},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<dbs-fmusim paramsurl="drugs/toxin_imperatorin/Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg/Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg_params.json" metaurl="assets/fmu/TK_Retention_1.vr.json" wasmurl="assets/fmu/TK_Retention_1.js" controlsurl="drugs/toxin_imperatorin/Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg/Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `TK_Retention_1` · parameters `Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg_params.json` · controls `Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bimperatorin%5D%20Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg&amp;body=Drug%3A%20imperatorin%0ARecord%3A%20Imperatorin_Hwang2017_tnbs_treated_0_5_g_kg%0APaper%3A%20Hwang_2017%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_imperatorin%2FImperatorin_Hwang2017_tnbs_treated_0_5_g_kg%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 17:43 UTC</sub>
