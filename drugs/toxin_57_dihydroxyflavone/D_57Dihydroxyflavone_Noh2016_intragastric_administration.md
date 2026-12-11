<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;5,7-Dihydroxyflavone&quot;,&quot;href&quot;:&quot;drugs/toxin_57_dihydroxyflavone/&quot;},{&quot;label&quot;:&quot;Noh_2016 \u00b7 intragastric_administration&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;D_57Dihydroxyflavone_Lv2025_chrysin&quot;,&quot;label&quot;:&quot;Lv_2025_chrysin&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_57_dihydroxyflavone/D_57Dihydroxyflavone_Lv2025_chrysin.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;D_57Dihydroxyflavone_Lv2025_chrysin_7_o_d_glucuronide&quot;,&quot;label&quot;:&quot;Lv_2025_chrysin_7_o_d_glucuronide&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_57_dihydroxyflavone/D_57Dihydroxyflavone_Lv2025_chrysin_7_o_d_glucuronide.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;D_57Dihydroxyflavone_Noh2016_intragastric_administration&quot;,&quot;label&quot;:&quot;Noh_2016_intragastric_administration&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_57_dihydroxyflavone/D_57Dihydroxyflavone_Noh2016_intragastric_administration.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;D_57Dihydroxyflavone_Sharma2021_reference&quot;,&quot;label&quot;:&quot;Sharma_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_57_dihydroxyflavone/D_57Dihydroxyflavone_Sharma2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;D_57Dihydroxyflavone_Wang2023_reference&quot;,&quot;label&quot;:&quot;Wang_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_57_dihydroxyflavone/D_57Dihydroxyflavone_Wang2023_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;D_57Dihydroxyflavone_LobatoTapia2023_reference&quot;,&quot;label&quot;:&quot;Lobato-Tapia_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_57_dihydroxyflavone/D_57Dihydroxyflavone_LobatoTapia2023_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# 5,7-Dihydroxyflavone — `D_57Dihydroxyflavone_Noh2016_intragastric_administration`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> The model does not reproduce the paper's peak concentration (Cmax) (paper 0.0038, model 0.996); the model does not reproduce the paper's terminal half-life (paper 0.8, model 3) (+2 more).

<div class="pk-model-meta" hidden drug="5,7-Dihydroxyflavone" model-id="D_57Dihydroxyflavone_Noh2016_intragastric_administration" status="needs_review" stale="false" population="male Sprague-Dawley rats" measured-compound="chrysin" parameterization="mechanistic" topology="retention"></div>

## Citation
Noh K, Oh do G, Nepal MR, Jeong KS, Choi Y, Kang MJ et al. Pharmacokinetic Interaction of Chrysin with Caffeine in Rats. Biomolecules & therapeutics 24(4):446–452 (2016).
  ·  DOI: [10.4062/biomolther.2015.197](https://doi.org/10.4062/biomolther.2015.197)

## Population and dosing

**Population:** male Sprague-Dawley rats · condition acute experimental dosing · n = 5.

**Dosing:** 140, 7000 mg, iv and oral (intragastric), single.

**Dosed compound ≠ measured compound:** dosed chrysin and caffeine, measured chrysin.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_chrysin_sulfate tmax_chrysin_sulfate auc_chrysin t1_2z_chrysin cl_chrysin v_chrysin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax (μg/L) | Cmax | 364.6 | μg/L |
| Tmax (hr) | tmax | 3.6 | hr |
| AUC∞ (μg·hr/L) | AUC∞ | 2701.4 | μg·hr/L |
| t1/2 (hr) | t1/2z | 3.0 | hr |
| CL | CL | 5.609 | mL/min/kg |
| VD | V | 1.251 | L/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_57_dihydroxyflavone/D_57Dihydroxyflavone_Noh2016_intragastric_administration/D_57Dihydroxyflavone_Noh2016_intragastric_administration_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's peak concentration (Cmax) (paper 0.0038, model 0.996); the model does not reproduce the paper's terminal half-life (paper 0.8, model 3) (+2 more).**

Simulated as the paper dosed it, the model's peak concentration (Cmax) differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's time of the peak (tmax) differs from the value the paper reports by more than the tolerance. Extracted — 57 dihydroxyflavone: Cmax 365 μg/L, tmax 3.6 hr, AUC∞ 2.7e+03 μg·hr/L, t1/2z 3 hr, CL 5.61 mL/min/kg, V 1.25 L/kg.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax (μg/L) | `Q32` · Cmax | 364.6 | μg/L | 0.0003646 | kg/m3 | µg/l | exact (1) | t3-bt-24-446:row3:col4 |
| Tmax (hr) | `Q56` · tmax | 3.6 | hr | 1.296e+04 | s | h | exact (1) | t3-bt-24-446:row4:col4 |
| AUC∞ (μg·hr/L) | `Q17` · AUC∞ | 2701.4 | μg·hr/L | 9.725 | kg*s/m3 | (h·µg)/l | exact (1) | t3-bt-24-446:row5:col4 |
| t1/2 (hr) | `Q57` · t1/2z | 3.0 | hr | 1.08e+04 | s | h | half_life_rule (0.95) | t3-bt-24-446:row8:col4 |
| CL | `Q22` · CL | 5.609 | mL/min/kg | 6.544e-06 | m3/s | L/h | review_gapfill (0.7) | Lobato-Tapia_2023:review |
| VD | `Q61` · V | 1.251 | L/kg | 0.08757 | m3 | L | review_gapfill (0.7) | Lobato-Tapia_2023:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `retention_function`: 1 pool(s); shares: one pool, A = 1; half-times: pool 1 from ln2 / t1/2 (hr) (Q57)

**Interpretation flags:**
- column 'intragastric administration' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- table representations disagree for 'Cmax (μg/L)'; source reconciliation required
- table representations disagree for 'Tmax (hr)'; source reconciliation required
- table representations disagree for 'AUC∞ (μg·hr/L)'; source reconciliation required
- table representations disagree for 't1/2 (hr)'; source reconciliation required
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=chrysin
- toxin: 5 screen link(s) set aside — the record holds only half-lives / rate constants, a retention function
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- population split: 'intragastric administration' subgroup of Noh_2016 (paper reports 2 populations: intragastric administration, intravenous administration)
- row roles (LLM): model_class=noncompartmental; 6/6 row label(s) assigned, 0 linked by role; re-tagged parent→chrysin sulfate ×6, parent→chrysin ×10
- molar mass: no plausible PubChem entry for 'chrysin glucuronide' ('chrysin glucuronide') — left in mass units
- molar mass: none of 1 PubChem candidate(s) is 'chrysin sulfate' (LLM) — left in mass units
- molar mass: none of 1 PubChem candidate(s) is 'paraxanthine' (LLM) — left in mass units
- molar mass: none of 1 PubChem candidate(s) is 'theobromine' (LLM) — left in mass units
- molar mass: none of 1 PubChem candidate(s) is 'theophylline' (LLM) — left in mass units
- molar mass: none found for 'chrysin sulfate' — its concentrations stay mass-only
- molar mass: none found for 'chrysin glucuronide' — its concentrations stay mass-only
- molar mass: none found for 'paraxanthine' — its concentrations stay mass-only
- molar mass: none found for 'theobromine' — its concentrations stay mass-only
- molar mass: none found for 'theophylline' — its concentrations stay mass-only
- gap-filled Q22 (CL) from Lobato-Tapia_2023's review values (primary lacked it)
- gap-filled Q61 (V) from Lobato-Tapia_2023's review values (primary lacked it)
- skipped review gap-fill of V2: primary is RETENTION (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is RETENTION (peripheral family needs ≥2C)

**Extraction notes:**
- table t3-bt-24-446: ragged_grid
- table t3-bt-24-446: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 3
- dropped sensitivity-analysis table(s) 2 from the LLM selection — perturbations of a model, not a model

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  | ['t3-bt-24-446:row5:col4'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Lobato-Tapia_2023:review'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['t3-bt-24-446:row3:col4'] |
| C5_dimension_Q56 | pass | [time] |  | ['t3-bt-24-446:row4:col4'] |
| C5_dimension_Q57 | pass | [time] |  | ['t3-bt-24-446:row8:col4'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Lobato-Tapia_2023:review'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 5.609 | ['Lobato-Tapia_2023:review'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 23.6 L/h | ['Lobato-Tapia_2023:review'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 87.6 L | ['Lobato-Tapia_2023:review'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | retainedFraction (measured=chrysin) | retainedFraction |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 1 pool(s) with their shares and half-times | nPool, A and Tb match the record |  | retention pools emitted as read (nPool, A, Tb) |
| T3_topology_template |  | pass | retention → TK_Retention* | TK_Retention |  | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | retention_function: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_cmax | reference | fail | 0.0038 | 0.9964 | 262.2 | reported 3.8 mg/L→SI vs simulated kg/m3 |
| T1_cmax | reference | skipped | 0.9 | 0.9964 |  | unresolved concentration unit (exp 'hr', sim 'kg/m3') |
| T1_cmax | reference | skipped | 32 | 0.9964 |  | unresolved concentration unit (exp '', sim 'kg/m3') |
| T1_cmax | reference | fail | 0.0003646 | 0.9964 | 2733 | reported 364.6 μg/L→SI vs simulated kg/m3 |
| T1_t_half_terminal | reference | fail | 0.8 | 3 | 3.75 | reported 0.8 hr→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 1.4 | 3 | 2.143 | reported 1.4 hr→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 2.9 | 3 | 1.034 | reported 2.9 hr→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 2.6 | 3 | 1.154 | reported 2.6 hr→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 0.04 | 3 | 74.99 | reported 0.04 hr→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 0.2 | 3 | 15 | reported 0.2 hr→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 0.4 | 3 | 7.499 | reported 0.4 hr→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 3 | 3 | 0.9999 | reported 3.0 hr→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 0.03333 | 3 | 89.99 | reported 2.0 min→SI vs simulated h |
| T1_tmax | reference | skipped |  | 0.0481 |  | the transcribed record carries no number for this value |
| T1_tmax | reference | fail | 3.6 | 0.0481 | 0.0134 | reported 3.6 hr→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_57_dihydroxyflavone/D_57Dihydroxyflavone_Noh2016_intragastric_administration/D_57Dihydroxyflavone_Noh2016_intragastric_administration_modelica.zip" download>D_57Dihydroxyflavone_Noh2016_intragastric_administration_modelica.zip</a> <span class="pk-size">(5.0 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_57_dihydroxyflavone/D_57Dihydroxyflavone_Noh2016_intragastric_administration/D_57Dihydroxyflavone_Noh2016_intragastric_administration_fmi.zip" download>D_57Dihydroxyflavone_Noh2016_intragastric_administration_fmi.zip</a> <span class="pk-size">(4.5 kB)</span><br><a href="models/fmu/TK_Retention_1.fmu" download>TK_Retention_1.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_57_dihydroxyflavone/D_57Dihydroxyflavone_Noh2016_intragastric_administration/D_57Dihydroxyflavone_Noh2016_intragastric_administration_matlab.zip" download>D_57Dihydroxyflavone_Noh2016_intragastric_administration_matlab.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_57_dihydroxyflavone/D_57Dihydroxyflavone_Noh2016_intragastric_administration/D_57Dihydroxyflavone_Noh2016_intragastric_administration_sbml.zip" download>D_57Dihydroxyflavone_Noh2016_intragastric_administration_sbml.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_57_dihydroxyflavone/D_57Dihydroxyflavone_Noh2016_intragastric_administration/D_57Dihydroxyflavone_Noh2016_intragastric_administration_cellml.zip" download>D_57Dihydroxyflavone_Noh2016_intragastric_administration_cellml.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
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
| input | compound | `MM` | 0.2542 | kg/mol |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.00014 | kg |
| input | model | `A[1]` | 1 |  |
| input | model | `Tb[1]` | 1.08e+04 |  |
| output | concentration | `retainedFraction` |  | kg/m3 |

## Tested with

- Template `TK_Retention_1`, compiled by OpenModelica Compiler OpenModelica 1.26.3.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Noh K, Oh do G, Nepal MR, Jeong KS, Choi Y, Kang MJ et al. Pharmacokinetic Interaction of Chrysin with Caffeine in Rats. Biomolecules & therapeutics 24(4):446–452 (2016). [doi:10.4062/biomolther.2015.197](https://doi.org/10.4062/biomolther.2015.197)

**This record:** Pharmacolibrary, model `D_57Dihydroxyflavone_Noh2016_intragastric_administration`. <https://pharmacolibrary.github.io/#/drugs/toxin_57_dihydroxyflavone/D_57Dihydroxyflavone_Noh2016_intragastric_administration>

```bibtex
@misc{pharmacolibrary_D57DihydroxyflavoneNoh2016intragastricadministration,
  title  = {{Pharmacolibrary model D_57Dihydroxyflavone_Noh2016_intragastric_administration}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_57_dihydroxyflavone/D_57Dihydroxyflavone_Noh2016_intragastric_administration},
  note   = {Parameters from doi:10.4062/biomolther.2015.197},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<dbs-fmusim paramsurl="drugs/toxin_57_dihydroxyflavone/D_57Dihydroxyflavone_Noh2016_intragastric_administration/D_57Dihydroxyflavone_Noh2016_intragastric_administration_params.json" metaurl="assets/fmu/TK_Retention_1.vr.json" wasmurl="assets/fmu/TK_Retention_1.js" controlsurl="drugs/toxin_57_dihydroxyflavone/D_57Dihydroxyflavone_Noh2016_intragastric_administration/D_57Dihydroxyflavone_Noh2016_intragastric_administration_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `TK_Retention_1` · parameters `D_57Dihydroxyflavone_Noh2016_intragastric_administration_params.json` · controls `D_57Dihydroxyflavone_Noh2016_intragastric_administration_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B57_dihydroxyflavone%5D%20D_57Dihydroxyflavone_Noh2016_intragastric_administration&amp;body=Drug%3A%2057_dihydroxyflavone%0ARecord%3A%20D_57Dihydroxyflavone_Noh2016_intragastric_administration%0APaper%3A%20Noh_2016%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_57_dihydroxyflavone%2FD_57Dihydroxyflavone_Noh2016_intragastric_administration%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 09:30 UTC</sub>
