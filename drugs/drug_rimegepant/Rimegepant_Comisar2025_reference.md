<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N02C&quot;,&quot;href&quot;:&quot;atc/N02C.md&quot;},{&quot;label&quot;:&quot;rimegepant&quot;,&quot;href&quot;:&quot;drugs/drug_rimegepant/&quot;},{&quot;label&quot;:&quot;Comisar_2025 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Rimegepant_Comisar2025_reference&quot;,&quot;label&quot;:&quot;Comisar_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_rimegepant/Rimegepant_Comisar2025_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# rimegepant — `Rimegepant_Comisar2025_reference`

> ## <span class="pk-badge pk-badge--blue" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Simulated</span>

<div class="pk-model-meta" hidden drug="rimegepant" model-id="Rimegepant_Comisar2025_reference" status="simulated" stale="false" population="pediatric and adult" measured-compound="rimegepant" parameterization="apparent" topology="2C"></div>

## Citation
Comisar CM, Hughes JH, Mo G, Bhardwaj R, Jakate A, Lim CN et al. Exposure Matching Using Population Pharmacokinetic Modeling and Simulation to Support Rimegepant Dose Selection for Pediatric Patients With Migraine. Clinical and translational science 18(10):e70360 (2025).
  ·  DOI: [10.1111/cts.70360](https://doi.org/10.1111/cts.70360)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** pediatric and adult · condition migraine · age group mixed · n = 94.

**Dosing:** 10, 25, 50, 75, 150 mg, oral, multiple.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F, Q/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted, plus 7 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_rimegepant/Rimegepant_Comisar2025_reference/Rimegepant_Comisar2025_reference.svg" alt="Rimegepant_Comisar2025_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_f_rimegepant v1_f_rimegepant v2_f_rimegepant q_f_rimegepant ktr_rimegepant kabs_rimegepant severe_hepatic_impairment_on_cl_f_rimegepant fed_on_f1_rimegepant moderate_hepatic_impairment_on_cl_f_rimegepant body_weight_effect_on_v1_f_and_v2_f_rimegepant theta_q338_fed_rimegepant theta_ktr_formulation_rimegepant theta_cl_f_body_weight_rimegepant"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| CL/F, L/h | CL/F | 25.2 | L/h | 4.8 | 32.3 (4.7% RSE) |
| V1/F, L | V1/F | 113 | L | 5.2 | 41.0 (5.5% RSE) |
| V2/F, L | V2/F | 46.8 | L | 4.9 | 25.8 (7.6% RSE) |
| Q/F, L/h | Q/F | 4.16 | L/h | 5.7 |  |
| k tr, 1/h | ktr | 8.42 | 1/h | 5.1 | 54.8 (5.6% RSE) |
| k a, 1/h | kabs | 3.05 | 1/h | 15.5 |  |
| severe_hepatic_impairment_on_cl_f | severe_hepatic_impairment_on_cl_f | -0.410 |  | 25.9 |  |
| fed_on_f1 | fed_on_f1 | -0.331 |  | 6.9 |  |
| moderate_hepatic_impairment_on_cl_f | moderate_hepatic_impairment_on_cl_f | -0.203 |  | 27.6 |  |
| body_weight_effect_on_v1_f_and_v2_f | body_weight_effect_on_v1_f_and_v2_f | 1.18 |  | 8.3 |  |
| theta_q338_fed | theta_q338_fed | -0.698 |  | 3.9 |  |
| theta_ktr_formulation | theta_ktr_formulation | 2.19 |  | 22.6 |  |
| theta_cl_f_body_weight | theta_cl_f_body_weight | 0.575 |  | 14.4 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_rimegepant/Rimegepant_Comisar2025_reference/Rimegepant_Comisar2025_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--blue" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Simulated</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.588). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Simulated; the covariate scenarios were not simulated (advisory).**

The base model was simulated, not the covariate effects the record defines.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has rimegepant, the second reading unknown; it also differs on 13 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| CL/F, L/h | `Q27` · CL/F | 25.2 | L/h | 7e-06 | m3/s | l/h | 4.8 | exact (1) | cts70360-tbl-0002:row1:col1 | 32.3 (4.7% RSE) |
| V1/F, L | `Q290` · V1/F | 113 | L | 0.113 | m3 | l | 5.2 | exact (1) | cts70360-tbl-0002:row2:col1 | 41.0 (5.5% RSE) |
| V2/F, L | `Q82` · V2/F | 46.8 | L | 0.0468 | m3 | l | 4.9 | exact (1) | cts70360-tbl-0002:row3:col1 | 25.8 (7.6% RSE) |
| Q/F, L/h | `Q69` · Q/F | 4.16 | L/h | 1.156e-06 | m3/s | l/h | 5.7 | exact (1) | cts70360-tbl-0002:row4:col1 |  |
| k tr, 1/h | `Q306` · ktr | 8.42 | 1/h | 0.002339 | 1/s | 1/h | 5.1 | space_fold (0.95) | cts70360-tbl-0002:row5:col1 | 54.8 (5.6% RSE) |
| k a, 1/h | `Q49` · kabs | 3.05 | 1/h | 0.0008472 | 1/s | 1/h | 15.5 | space_fold (0.95) | cts70360-tbl-0002:row6:col1 |  |
| severe_hepatic_impairment_on_cl_f | `Q900` · severe_hepatic_impairment_on_cl_f | -0.410 |  |  |  |  | 25.9 |  | cts70360-tbl-0002:row8:col1 |  |
| fed_on_f1 | `Q900` · fed_on_f1 | -0.331 |  |  |  |  | 6.9 |  | cts70360-tbl-0002:row10:col1 |  |
| moderate_hepatic_impairment_on_cl_f | `Q900` · moderate_hepatic_impairment_on_cl_f | -0.203 |  |  |  |  | 27.6 |  | cts70360-tbl-0002:row15:col1 |  |
| body_weight_effect_on_v1_f_and_v2_f | `Q900` · body_weight_effect_on_v1_f_and_v2_f | 1.18 |  |  |  |  | 8.3 |  | cts70360-tbl-0002:row19:col1 |  |
| theta_q338_fed | `Q900` · theta_q338_fed | -0.698 |  |  |  |  | 3.9 |  | cts70360-tbl-0002:row11:col1 |  |
| theta_ktr_formulation | `Q900` · theta_ktr_formulation | 2.19 |  |  |  |  | 22.6 |  | cts70360-tbl-0002:row13:col1 |  |
| theta_cl_f_body_weight | `Q900` · theta_cl_f_body_weight | 0.575 |  |  |  |  | 14.4 |  | cts70360-tbl-0002:row18:col1 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- table section iiv: 'CL/F, L/h' routed out of structural estimates ('IIV% (%RSE)')
- table section iiv: 'V1/F, L' routed out of structural estimates ('IIV% (%RSE)')
- table section iiv: 'V2/F, L' routed out of structural estimates ('IIV% (%RSE)')
- table section iiv: 'k tr, 1/h' routed out of structural estimates ('IIV% (%RSE)')
- table section iiv: 'ω1,2: CL/F:V1/F' routed out of structural estimates ('IIV% (%RSE)')
- table section iiv: 'ω1,3: CL/F:V2/F' routed out of structural estimates ('IIV% (%RSE)')
- table section iiv: 'ω2,3: V1/F:V2/F' routed out of structural estimates ('IIV% (%RSE)')
- dropped unlinked row (NIL): 'Fluconazole use on CL/F' — extend the ontology if this is a real PK parameter (source ['cts70360-tbl-0002:row7:col1'])
- covariate level 'Severe hepatic impairment on CL/F' → Q900:severe_hepatic_impairment_on_cl_f = -0.410 (linear_fractional on Q27)
- dropped unlinked row (NIL): 'Itraconazole use on CL/F' — extend the ontology if this is a real PK parameter (source ['cts70360-tbl-0002:row9:col1'])
- covariate level 'Fed on F1' → Q900:fed_on_f1 = -0.331 (linear_fractional on Q27)
- dropped unlinked row (NIL): 'ODT on k tr' — extend the ontology if this is a real PK parameter (source ['cts70360-tbl-0002:row12:col1'])
- dropped unlinked row (NIL): 'Itraconazole use on k tr' — extend the ontology if this is a real PK parameter (source ['cts70360-tbl-0002:row14:col1'])
- covariate level 'Moderate hepatic impairment on CL/F' → Q900:moderate_hepatic_impairment_on_cl_f = -0.203 (linear_fractional on Q27)
- dropped unlinked row (NIL): 'Dose effect on F1' — extend the ontology if this is a real PK parameter (source ['cts70360-tbl-0002:row16:col1'])
- relinked '10/25 mg dose effect on k tr a' Q338 → Q306 — same-named PK parameter preferred over the PD code in a popPK record
- dropped duplicate Q306 ('10/25 mg dose effect on k tr a', value '0.596') — already have one for this compound
- covariate level 'Body weight effect on V1/F and V2/F' → Q900:body_weight_effect_on_v1_f_and_v2_f = 1.18 (linear_fractional on Q27)
- covariate effect for Q338 has no base parameter row (kept as unattached equation-variable)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=rimegepant
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.588 (20/34 fields) | 14 |

<details><summary>14 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[body_weight_effect_on_cl_f_and_q_f]` | 0.575 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl/f].covariate_forms` | ['linear_fractional', 'linear_fractional', 'linear_fractional', 'linear_fractional'] | ['linear_fractional', 'linear_fractional', 'linear_fractional'] | mismatch |
| `gpt-oss-120b` | `parameters[fed_on_f1]` | -0.331 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k tr].covariate_forms` | ['linear_fractional'] | ['linear_fractional', 'linear_fractional'] | mismatch |
| `gpt-oss-120b` | `parameters[odt on k tr]` |  | 0.470 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_f_body_weight]` |  | 0.575 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_ktr_fed]` |  | -0.698 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q319_body_weight]` |  | 1.18 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q338_fed]` | -0.698 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q87_fed]` |  | -0.331 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v1_f_body_weight]` | 1.18 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v1/f].covariate_forms` | ['linear_fractional'] | [] | mismatch |
| `gpt-oss-120b` | `screen.dose_compound` | rimegepant | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | rimegepant | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['cts70360-tbl-0002:row1:col1'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['cts70360-tbl-0002:row2:col1'] |
| C5_dimension_Q306 | pass | 1 / [time] |  | ['cts70360-tbl-0002:row5:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['cts70360-tbl-0002:row6:col1'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['cts70360-tbl-0002:row4:col1'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['cts70360-tbl-0002:row3:col1'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 25.2 L/h | ['cts70360-tbl-0002:row1:col1'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 113 L | ['cts70360-tbl-0002:row2:col1'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 46.8 L | ['cts70360-tbl-0002:row3:col1'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | note |
|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=rimegepant) | central.C | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 5 scholar param(s) emitted or defaulted | 5 covered | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified | LLM adjudication → deterministic rule |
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
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_rimegepant/Rimegepant_Comisar2025_reference/Rimegepant_Comisar2025_reference_modelica.zip" download>Rimegepant_Comisar2025_reference_modelica.zip</a> <span class="pk-size">(5.1 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_rimegepant/Rimegepant_Comisar2025_reference/Rimegepant_Comisar2025_reference_fmi.zip" download>Rimegepant_Comisar2025_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_rimegepant/Rimegepant_Comisar2025_reference/Rimegepant_Comisar2025_reference_matlab.zip" download>Rimegepant_Comisar2025_reference_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_rimegepant/Rimegepant_Comisar2025_reference/Rimegepant_Comisar2025_reference_matlab_simbio.zip" download>Rimegepant_Comisar2025_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_rimegepant/Rimegepant_Comisar2025_reference/Rimegepant_Comisar2025_reference_sbml.zip" download>Rimegepant_Comisar2025_reference_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_rimegepant/Rimegepant_Comisar2025_reference/Rimegepant_Comisar2025_reference_cellml.zip" download>Rimegepant_Comisar2025_reference_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_rimegepant/Rimegepant_Comisar2025_reference/Rimegepant_Comisar2025_reference_nlmixr2.zip" download>Rimegepant_Comisar2025_reference_nlmixr2.zip</a> <span class="pk-size">(2.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.5346 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-05 | kg |
| input | model | `Cl` | 7e-06 | m3/s |
| input | model | `VdPerKg` | 0.001614 | m3/kg |
| input | model | `VdpPerKg` | 0.0006686 | m3/kg |
| input | model | `k12` | 1.156e-06 | m3/s |
| input | model | `k21` | 1.156e-06 | m3/s |
| input | model | `ka` | 0.0008472 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Comisar CM, Hughes JH, Mo G, Bhardwaj R, Jakate A, Lim CN et al. Exposure Matching Using Population Pharmacokinetic Modeling and Simulation to Support Rimegepant Dose Selection for Pediatric Patients With Migraine. Clinical and translational science 18(10):e70360 (2025). [doi:10.1111/cts.70360](https://doi.org/10.1111/cts.70360)

**This record:** Pharmacolibrary, model `Rimegepant_Comisar2025_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_rimegepant/Rimegepant_Comisar2025_reference>

```bibtex
@misc{pharmacolibrary_RimegepantComisar2025reference,
  title  = {{Pharmacolibrary model Rimegepant_Comisar2025_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_rimegepant/Rimegepant_Comisar2025_reference},
  note   = {Parameters from doi:10.1111/cts.70360},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 10 mg, single dose, first-order absorption (ka 3.05 /h, F 1). Doses in the paper: 10, 25, 50, 75, 150 mg.

<dbs-fmusim paramsurl="drugs/drug_rimegepant/Rimegepant_Comisar2025_reference/Rimegepant_Comisar2025_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_rimegepant/Rimegepant_Comisar2025_reference/Rimegepant_Comisar2025_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Rimegepant_Comisar2025_reference_params.json` · controls `Rimegepant_Comisar2025_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brimegepant%5D%20Rimegepant_Comisar2025_reference&amp;body=Drug%3A%20rimegepant%0ARecord%3A%20Rimegepant_Comisar2025_reference%0APaper%3A%20Comisar_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_rimegepant%2FRimegepant_Comisar2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 15:39 UTC</sub>
