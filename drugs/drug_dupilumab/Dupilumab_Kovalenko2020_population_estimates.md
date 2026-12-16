<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D11A&quot;,&quot;href&quot;:&quot;atc/D11A.md&quot;},{&quot;label&quot;:&quot;dupilumab&quot;,&quot;href&quot;:&quot;drugs/drug_dupilumab/&quot;},{&quot;label&quot;:&quot;Kovalenko_2020 \u00b7 population_estimates&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Dupilumab_Kovalenko2020_population_estimates&quot;,&quot;label&quot;:&quot;Kovalenko_2020_population_estimates&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_dupilumab/Dupilumab_Kovalenko2020_population_estimates.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Dupilumab_Zhang2019_reference&quot;,&quot;label&quot;:&quot;Zhang_2019_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_dupilumab/Dupilumab_Zhang2019_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Zhang_2025_FEV1&quot;,&quot;label&quot;:&quot;Zhang_2025 \u00b7 FEV1&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_dupilumab/pd_Zhang_2025_FEV1.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Zhang_2017_ACoP_6_TARC&quot;,&quot;label&quot;:&quot;Zhang_2017_ACoP_6 \u00b7 TARC&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_dupilumab/pd_Zhang_2017_ACoP_6_TARC.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Zhang_2017_ACoP_7_FEV1&quot;,&quot;label&quot;:&quot;Zhang_2017_ACoP_7 \u00b7 FEV1&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_dupilumab/pd_Zhang_2017_ACoP_7_FEV1.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Zhang_2018_ACoP_FEV1&quot;,&quot;label&quot;:&quot;Zhang_2018_ACoP \u00b7 FEV1&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_dupilumab/pd_Zhang_2018_ACoP_FEV1.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# dupilumab — `Dupilumab_Kovalenko2020_population_estimates`

> ## <span class="pk-badge pk-badge--blue" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Simulated</span>

<div class="pk-model-meta" hidden drug="dupilumab" model-id="Dupilumab_Kovalenko2020_population_estimates" status="simulated" stale="false" population="healthy volunteers and patients with moderate‐to‐severe atopic dermatitis" measured-compound="dupilumab" parameterization="mechanistic" topology="1C"></div>

## Citation
Kovalenko P, Davis JD, Li M, Rippley R, Ardeleanu M, Shumel B et al. Base and Covariate Population Pharmacokinetic Analyses of Dupilumab Using Phase 3 Data. Clinical pharmacology in drug development 9(6):756–767 (2020).
  ·  DOI: [10.1002/cpdd.780](https://doi.org/10.1002/cpdd.780)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** healthy volunteers and patients with moderate‐to‐severe atopic dermatitis · condition atopic dermatitis · age group adult · n = 2115.

**Dosing:** 300 mg, sc, multiple, every 14 h.

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted, plus 8 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_dupilumab/Dupilumab_Kovalenko2020_population_estimates/Dupilumab_Kovalenko2020_population_estimates.svg" alt="Dupilumab_Kovalenko2020_population_estimates diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="v_dupilumab kel_dupilumab cl_dupilumab theta_q314_weight_power_dupilumab theta_v1_albumin_power_dupilumab theta_q319_weight_power_dupilumab theta_cl_albumin_power_dupilumab theta_q319_bmi_power_dupilumab theta_cl_race_cl_white_dupilumab theta_kel_bmi_power_dupilumab theta_kel_race_ke_white_dupilumab"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Vc (L) | V | 2.73 | L |
| ke (1/d) | kel | 0.0477 | 1/d |
| CL (L/d) | CL | 0.130 | L/d |
| theta_q314_weight_power | theta_q314_weight_power | 0.811 |  |
| theta_v1_albumin_power | theta_v1_albumin_power | -0.550 |  |
| theta_q319_weight_power | theta_q319_weight_power | 0.806 |  |
| theta_cl_albumin_power | theta_cl_albumin_power | -0.800 |  |
| theta_q319_bmi_power | theta_q319_bmi_power | 0.372 |  |
| theta_cl_race_cl_white | theta_cl_race_cl_white | -0.118 |  |
| theta_kel_bmi_power | theta_kel_bmi_power | 0.368 |  |
| theta_kel_race_ke_white | theta_kel_race_ke_white | -0.123 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_dupilumab/Dupilumab_Kovalenko2020_population_estimates/Dupilumab_Kovalenko2020_population_estimates_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--blue" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Simulated</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.269). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Simulated; the covariate scenarios were not simulated (advisory).**

The base model was simulated, not the covariate effects the record defines.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on bioavailability: this record has none, the second reading 0.642; it also differs on 18 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Vc (L) | `Q61` · V | 2.73 | L | 0.00273 | m3 | l | exact (1) | Kovalenko_2020_table_2:row3:col1, Kovalenko_2020_table_2:row3:col3 |
| ke (1/d) | `Q47` · kel | 0.0477 | 1/d | 5.521e-07 | 1/s | 1/d | exact (1) | Kovalenko_2020_table_2:row4:col3 |
| CL (L/d) | `Q22` · CL | 0.130 | L/d | 1.505e-09 | m3/s | l/d | exact (1) | Kovalenko_2020_table_2:row5:col1 |
| theta_q314_weight_power | `Q900` · theta_q314_weight_power | 0.811 |  |  |  |  |  | Kovalenko_2020_table_2:row7:col1, Kovalenko_2020_table_2:row7:col3 |
| theta_v1_albumin_power | `Q900` · theta_v1_albumin_power | -0.550 |  |  |  |  |  | Kovalenko_2020_table_2:row8:col1, Kovalenko_2020_table_2:row8:col3 |
| theta_q319_weight_power | `Q900` · theta_q319_weight_power | 0.806 |  |  |  |  |  | Kovalenko_2020_table_2:row9:col1 |
| theta_cl_albumin_power | `Q900` · theta_cl_albumin_power | -0.800 |  |  |  |  |  | Kovalenko_2020_table_2:row10:col1 |
| theta_q319_bmi_power | `Q900` · theta_q319_bmi_power | 0.372 |  |  |  |  |  | Kovalenko_2020_table_2:row11:col1 |
| theta_cl_race_cl_white | `Q900` · theta_cl_race_cl_white | -0.118 |  |  |  |  |  | Kovalenko_2020_table_2:row13:col1 |
| theta_kel_bmi_power | `Q900` · theta_kel_bmi_power | 0.368 |  |  |  |  |  | Kovalenko_2020_table_2:row14:col3 |
| theta_kel_race_ke_white | `Q900` · theta_kel_race_ke_white | -0.123 |  |  |  |  |  | Kovalenko_2020_table_2:row16:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q22 ('CL ∼ EASI', value '0.140') — already have one for this compound
- dropped duplicate Q47 ('ke ∼ EASI', value '0.143') — already have one for this compound
- covariate effect for Q314 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q319 has no base parameter row (kept as unattached equation-variable)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=dupilumab
- structure disagreement: deterministic 1C vs LLM 3C — review compartment count
- 1C volume normalization: Q63→Q61 (single-compartment model has no central/peripheral split; 'Vc (L)' is the general volume)
- population split: 'population estimates' subgroup of Kovalenko_2020 (paper reports 2 populations: population estimate of covariate coefficient, population estimates)
- molar mass: none found for 'dupilumab' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- unparsed cell cpdd780-tbl-0002:row1:col2 = '0.972 (0.915, 1.02)'
- unparsed cell cpdd780-tbl-0002:row1:col3 = '0.972 (0.896, 1.03)'
- unparsed cell cpdd780-tbl-0002:row1:col4 = '0.972 (0.876, 1.05)'
- unparsed cell cpdd780-tbl-0002:row2:col2 = '0.960 (0.935, 0.990)'
- unparsed cell cpdd780-tbl-0002:row2:col3 = '0.960 (0.931, 0.995)'
- unparsed cell cpdd780-tbl-0002:row2:col4 = '0.960 (0.919, 1.01)'
- unparsed cell Kovalenko_2020_table_2:row4:col1 = '0.0476a'
- unparsed cell Kovalenko_2020_table_2:row5:col3 = '0.131a'
- unparsed cell Kovalenko_2020_table_2:row7:col2 = '&lt;10−10'
- unparsed cell Kovalenko_2020_table_2:row7:col4 = '&lt;10−10'
- unparsed cell Kovalenko_2020_table_2:row8:col2 = '10−8'
- unparsed cell Kovalenko_2020_table_2:row8:col4 = '&lt;10−10'
- unparsed cell Kovalenko_2020_table_2:row9:col2 = '&lt;10−10'
- unparsed cell Kovalenko_2020_table_2:row10:col2 = '&lt;10−10'
- unparsed cell Kovalenko_2020_table_2:row11:col2 = '1.5 × 10−5'
- unparsed cell Kovalenko_2020_table_2:row12:col2 = '&lt;10−10'
- unparsed cell Kovalenko_2020_table_2:row13:col2 = '&lt;10−10'
- unparsed cell Kovalenko_2020_table_2:row14:col4 = '&lt;10−10'
- unparsed cell Kovalenko_2020_table_2:row15:col4 = '&lt;10−10'
- unparsed cell Kovalenko_2020_table_2:row16:col4 = '&lt;10−10'
- companion parameter table 2 transcribed (16 record(s), model stage 'full')
- LLM selected parameter table(s) 2
- dropped sensitivity-analysis table(s) 1 from the LLM selection — perturbations of a model, not a model
- LLM region cpdd780-fig-0001:caption: Error code: 429 - {'error': {'message': 'Rate limit exceeded for api_key: 8d79104cac3d0b5a8019d9c3dd60ff02e7a84591fb3552ddb3bbcabd52b31d23. Limit type: max_parallel_requests. Current limit: 4, Remaining: 0. Limit resets at: 2026-10-07 08:44:46 UTC', 'type': 'throttling_error', 'param': None, 'code': '429'}}

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.269 (7/26 fields) | 19 |

<details><summary>19 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.bioavailability.theta` |  | 0.642 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl].covariate_forms` | ['linear_fractional', 'power', 'power'] | [] | mismatch |
| `gpt-oss-120b` | `parameters[cl_bmi]` | 0.372 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[f]` |  | 0.642 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka].value` | 0.548 | 0.306 | mismatch |
| `gpt-oss-120b` | `parameters[kcp]` |  | 0.211 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ke].covariate_forms` | ['linear_fractional', 'power'] | [] | mismatch |
| `gpt-oss-120b` | `parameters[km]` |  | 0.01 | only_one_extracted |
| `gpt-oss-120b` | `parameters[kpc]` |  | 0.310 | only_one_extracted |
| `gpt-oss-120b` | `parameters[mtt]` |  | 0.105 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_albumin_power]` | -0.800 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_race_cl_white]` | -0.118 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_kel_bmi_power]` | 0.368 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_kel_race_ke_white]` | -0.123 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q319_weight_power]` | 0.806 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v1_albumin_power]` | -0.653 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v1_weight_power]` | 0.817 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc].covariate_forms` | ['power', 'power'] | [] | mismatch |
| `gpt-oss-120b` | `parameters[vm]` |  | 1.07 | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Kovalenko_2020_table_2:row5:col1'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Kovalenko_2020_table_2:row4:col3'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Kovalenko_2020_table_2:row3:col1', 'Kovalenko_2020_table_2:row3:col3'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.13 | ['Kovalenko_2020_table_2:row5:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.00542 L/h | ['Kovalenko_2020_table_2:row5:col1'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 2.73 L | ['Kovalenko_2020_table_2:row3:col1', 'Kovalenko_2020_table_2:row3:col3'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | note |
|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_output_variable |  | pass | C_central (measured=dupilumab) | C_central | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 3 scholar param(s) emitted or defaulted | 3 covered | all structural parameters accounted for |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | skipped |  |  | no second reading of this record |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_dupilumab/Dupilumab_Kovalenko2020_population_estimates/Dupilumab_Kovalenko2020_population_estimates_modelica.zip" download>Dupilumab_Kovalenko2020_population_estimates_modelica.zip</a> <span class="pk-size">(4.5 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_dupilumab/Dupilumab_Kovalenko2020_population_estimates/Dupilumab_Kovalenko2020_population_estimates_fmi.zip" download>Dupilumab_Kovalenko2020_population_estimates_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_1C.fmu" download>PK_1C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_dupilumab/Dupilumab_Kovalenko2020_population_estimates/Dupilumab_Kovalenko2020_population_estimates_matlab.zip" download>Dupilumab_Kovalenko2020_population_estimates_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_dupilumab/Dupilumab_Kovalenko2020_population_estimates/Dupilumab_Kovalenko2020_population_estimates_matlab_simbio.zip" download>Dupilumab_Kovalenko2020_population_estimates_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_dupilumab/Dupilumab_Kovalenko2020_population_estimates/Dupilumab_Kovalenko2020_population_estimates_sbml.zip" download>Dupilumab_Kovalenko2020_population_estimates_sbml.zip</a> <span class="pk-size">(2.7 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_dupilumab/Dupilumab_Kovalenko2020_population_estimates/Dupilumab_Kovalenko2020_population_estimates_cellml.zip" download>Dupilumab_Kovalenko2020_population_estimates_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_dupilumab/Dupilumab_Kovalenko2020_population_estimates/Dupilumab_Kovalenko2020_population_estimates_nlmixr2.zip" download>Dupilumab_Kovalenko2020_population_estimates_nlmixr2.zip</a> <span class="pk-size">(2.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0003 | kg |
| input | model | `Cl` | 1.505e-09 | m3/s |
| input | model | `VdPerKg` | 3.9e-05 | m3/kg |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Kovalenko P, Davis JD, Li M, Rippley R, Ardeleanu M, Shumel B et al. Base and Covariate Population Pharmacokinetic Analyses of Dupilumab Using Phase 3 Data. Clinical pharmacology in drug development 9(6):756–767 (2020). [doi:10.1002/cpdd.780](https://doi.org/10.1002/cpdd.780)

**This record:** Pharmacolibrary, model `Dupilumab_Kovalenko2020_population_estimates`. <https://pharmacolibrary.github.io/#/drugs/drug_dupilumab/Dupilumab_Kovalenko2020_population_estimates>

```bibtex
@misc{pharmacolibrary_DupilumabKovalenko2020populationestimates,
  title  = {{Pharmacolibrary model Dupilumab_Kovalenko2020_population_estimates}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_dupilumab/Dupilumab_Kovalenko2020_population_estimates},
  note   = {Parameters from doi:10.1002/cpdd.780},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 300 mg infusion over 10 min, single dose. Dose in the paper: 300 mg.

<dbs-fmusim paramsurl="drugs/drug_dupilumab/Dupilumab_Kovalenko2020_population_estimates/Dupilumab_Kovalenko2020_population_estimates_params.json" metaurl="assets/fmu/PK_1C.vr.json" wasmurl="assets/fmu/PK_1C.js" controlsurl="drugs/drug_dupilumab/Dupilumab_Kovalenko2020_population_estimates/Dupilumab_Kovalenko2020_population_estimates_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C` · parameters `Dupilumab_Kovalenko2020_population_estimates_params.json` · controls `Dupilumab_Kovalenko2020_population_estimates_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdupilumab%5D%20Dupilumab_Kovalenko2020_population_estimates&amp;body=Drug%3A%20dupilumab%0ARecord%3A%20Dupilumab_Kovalenko2020_population_estimates%0APaper%3A%20Kovalenko_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dupilumab%2FDupilumab_Kovalenko2020_population_estimates%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 08:14 UTC</sub>
