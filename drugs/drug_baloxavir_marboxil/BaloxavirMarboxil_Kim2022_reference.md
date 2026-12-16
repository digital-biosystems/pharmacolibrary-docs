<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;baloxavir marboxil&quot;,&quot;href&quot;:&quot;drugs/drug_baloxavir_marboxil/&quot;},{&quot;label&quot;:&quot;Kim_2022 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;BaloxavirMarboxil_Retout2026_nlmixr2lib&quot;,&quot;label&quot;:&quot;Retout_2026_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Retout2026_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;BaloxavirMarboxil_Kim2022_reference&quot;,&quot;label&quot;:&quot;Kim_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Kim2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;BaloxavirMarboxil_Koshimichi2020_nlmixr2lib&quot;,&quot;label&quot;:&quot;Koshimichi_2020_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Koshimichi2020_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;BaloxavirMarboxil_Retout2026_reference&quot;,&quot;label&quot;:&quot;Retout_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Retout2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# baloxavir marboxil — `BaloxavirMarboxil_Kim2022_reference`

> ## <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

> The model does not reproduce the paper's peak concentration (Cmax) (paper 20, model 5.07e-05); the covariate scenarios were not simulated (+2 more).

<div class="pk-model-meta" hidden drug="baloxavir marboxil" model-id="BaloxavirMarboxil_Kim2022_reference" status="needs_review" stale="false" population="healthy Korean and Japanese adults" measured-compound="baloxavir acid" parameterization="apparent" topology="1C"></div>

## Citation
Kim Y, Lee S, Kim Y, Jang IJ, Lee S. Pharmacokinetics and safety of a novel influenza treatment (baloxavir marboxil) in Korean subjects compared with Japanese subjects. Clinical and translational science 15(2):422–432 (2022).
  ·  DOI: [10.1111/cts.13160](https://doi.org/10.1111/cts.13160)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** healthy Korean and Japanese adults · condition healthy · age group adult.

**Dosing:** 20, 40, 80 mg, oral, single.

**Dosed compound ≠ measured compound:** dosed baloxavir_marboxil, measured baloxavir acid.

## Model

**Structure:** 3-compartment, oral mammillary model — template `PK_3C_enteral`.  
**Parameterization:** CLm/F, Q/F, Q2/F, V1/F, V2/F, V3/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 9 extracted, plus 2 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Kim2022_reference/BaloxavirMarboxil_Kim2022_reference.svg" alt="BaloxavirMarboxil_Kim2022_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="clm_f_baloxavir_acid q_f_baloxavir_acid q2_f_baloxavir_acid effect_of_body_weight_on_cl_f_q_1_f_q_2_f_baloxavir_acid v1_f_baloxavir_acid v2_f_baloxavir_acid v3_f_baloxavir_acid fab_baloxavir_acid kabs_baloxavir_acid tlag_baloxavir_acid theta_q319_body_weight_baloxavir_acid"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| CL/F (L/h) | CLm/F | 7.43 | L/h | 4.5 |
| Q 1/F (L/h) | Q/F | 51.0 | L/h | 9.8 |
| Q 2/F (L/h) | Q2/F | 10.0 | L/h | 2.86 |
| effect_of_body_weight_on_cl_f_q_1_f_q_2_f | effect_of_body_weight_on_cl_f_q_1_f_q_2_f | 0.542 |  | 74 |
| V c/F (L) | V1/F | 251 | L | 9.0 |
| V p1/F (L) | V2/F | 309 | L | 4.7 |
| V p2/F (L) | V3/F | 7.5 | L | 228 |
| F 1 | Fab | 0.625 |  | 9.6 |
| K a (1/h) | kabs | 0.917 | 1/h | 11.3 |
| ALAG1 (h) | tlag | 0.233 | h | 12.7 |
| theta_q319_body_weight | theta_q319_body_weight | 0.844 |  | 29.3 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Kim2022_reference/BaloxavirMarboxil_Kim2022_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.852). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's peak concentration (Cmax) (paper 20, model 5.07e-05); the covariate scenarios were not simulated (+2 more).**

Simulated as the paper dosed it, the model's peak concentration (Cmax) differs from the value the paper reports by more than the tolerance. The base model was simulated, not the covariate effects the record defines. None of the extracted parameters is baloxavir marboxil's own; they describe baloxavir acid. Extracted — baloxavir acid: CLm/F 7.43 L/h, Q/F 51 L/h, Q2/F 10 L/h, V1/F 251 L, V2/F 309 L, V3/F 7.5 L, Fab 0.625, kabs 0.917 1/h, … (+1).

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has baloxavir_marboxil, the second reading baloxavir marboxil; it also differs on 3 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| CL/F (L/h) | `Q351` · CLm/F | 7.43 | L/h | 2.064e-06 | m3/s | l/h | 4.5 | exact (1) | cts13160-tbl-0002:row3:col2 |
| Q 1/F (L/h) | `Q69` · Q/F | 51.0 | L/h | 1.417e-05 | m3/s | l/h | 9.8 | exact (1) | cts13160-tbl-0002:row4:col2 |
| Q 2/F (L/h) | `Q80` · Q2/F | 10.0 | L/h | 2.778e-06 | m3/s | l/h | 2.86 | special_case (0.95) | cts13160-tbl-0002:row5:col2 |
| effect_of_body_weight_on_cl_f_q_1_f_q_2_f | `Q900` · effect_of_body_weight_on_cl_f_q_1_f_q_2_f | 0.542 |  |  |  |  | 74 |  | cts13160-tbl-0002:row6:col2 |
| V c/F (L) | `Q290` · V1/F | 251 | L | 0.251 | m3 | l | 9.0 | exact (1) | cts13160-tbl-0002:row7:col2 |
| V p1/F (L) | `Q82` · V2/F | 309 | L | 0.309 | m3 | l | 4.7 | exact (1) | cts13160-tbl-0002:row8:col2 |
| V p2/F (L) | `Q78` · V3/F | 7.5 | L | 0.0075 | m3 | l | 228 | exact (1) | cts13160-tbl-0002:row9:col2 |
| F 1 | `Q40` · Fab | 0.625 |  | 0.625 |  |  | 9.6 | space_fold (0.95) | cts13160-tbl-0002:row11:col2 |
| K a (1/h) | `Q49` · kabs | 0.917 | 1/h | 0.0002547 | 1/s | 1/h | 11.3 | exact (1) | cts13160-tbl-0002:row12:col2 |
| ALAG1 (h) | `Q83` · tlag | 0.233 | h | 838.8 | s | h | 12.7 | exact (1) | cts13160-tbl-0002:row13:col2 |
| theta_q319_body_weight | `Q900` · theta_q319_body_weight | 0.844 |  |  |  |  | 29.3 |  | cts13160-tbl-0002:row10:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)
- `topology_from_parameters`: topology 1C but the record's peripheral parameters describe 3 compartment(s) — built as 3C

**Interpretation flags:**
- table section residual_error: 'σ prop (%)' routed out of structural estimates ('Residual error')
- covariate level 'Effect of body weight on CL/F, Q 1/F, Q 2/F' → Q900:effect_of_body_weight_on_cl_f_q_1_f_q_2_f = 0.542 (linear_fractional on Q27)
- dropped unlinked row (NIL): 'D 2 (h)' — extend the ontology if this is a real PK parameter (source ['cts13160-tbl-0002:row14:col2'])
- dropped duplicate Q83 ('ALAG2 (h)', value '1.42') — already have one for this compound
- covariate effect for Q319 has no base parameter row (kept as unattached equation-variable)
- metabolite baloxavir acid: Q27→Q351 — only the metabolite is measured and fm is not identifiable, so its CL/V are apparent (fm-divided)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=baloxavir acid
- template fit: none — only the metabolite is modelled — no parent compartment
- structure disagreement: deterministic 1C vs LLM 3C — review compartment count
- row roles (LLM): model_class=compartmental; 22/22 row label(s) assigned, 9 linked by role
- molar mass: PubChem entry choice failed (JSONDecodeError)
- molar mass: none of 4 PubChem candidate(s) is 'baloxavir acid' (LLM) — left in mass units
- molar mass: none found for 'baloxavir acid' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'baloxavir acid', not baloxavir_marboxil — the review values are the parent's

**Extraction notes:**
- table cts13160-tbl-0002: ragged_grid
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.852 (23/27 fields) | 4 |

<details><summary>4 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[d 2]` |  | 2.49 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q319_body_weight]` | 0.844 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q76_body_weight]` |  | 0.844 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | baloxavir_marboxil | baloxavir marboxil | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 9 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['cts13160-tbl-0002:row7:col2'] |
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['cts13160-tbl-0002:row3:col2'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['cts13160-tbl-0002:row12:col2'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['cts13160-tbl-0002:row4:col2'] |
| C5_dimension_Q78 | pass | [length] ** 3 |  | ['cts13160-tbl-0002:row9:col2'] |
| C5_dimension_Q80 | pass | [length] ** 3 / [time] |  | ['cts13160-tbl-0002:row5:col2'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['cts13160-tbl-0002:row8:col2'] |
| C5_dimension_Q83 | pass | [time] |  | ['cts13160-tbl-0002:row13:col2'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q290 | pass | volume within physiological range | 251 L | ['cts13160-tbl-0002:row7:col2'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 309 L | ['cts13160-tbl-0002:row8:col2'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=baloxavir acid) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 6 scholar param(s) emitted or defaulted | 6 covered |  | all structural parameters accounted for |
| T3_topology_template |  | fail | 1C → PK_1C* | PK_3C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.852 (23 of 27 compared fields agree, 3 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.852 | cross-check contradicted by a second reader: verdict disputed; agreement 0.852 (23 of 27 compared fields agree, 3 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_cmax | reference | skipped | 20 | 5.069e-05 |  | unresolved concentration unit (exp '', sim 'kg/m3') |
| T1_cmax | reference | skipped | 0.84 | 5.069e-05 |  | unresolved concentration unit (exp '90% CIs: [0.68–1.03]', sim 'kg/m3') |
| T1_cmax | reference | skipped | 0.4754 | 5.069e-05 |  | unresolved concentration unit (exp 'p', sim 'kg/m3') |
| T1_cmax | reference | fail | 2.78e-05 | 5.069e-05 | 1.823 | reported 27.8 ng/ml→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 2.78e-05 | 5.069e-05 | 1.823 | reported 27.8 ng/ml→SI vs simulated kg/m3 |
| T1_cmax | reference | pass | 5.72e-05 | 5.069e-05 | 0.8863 | reported 57.2 ng/ml→SI vs simulated kg/m3 |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Kim2022_reference/BaloxavirMarboxil_Kim2022_reference_modelica.zip" download>BaloxavirMarboxil_Kim2022_reference_modelica.zip</a> <span class="pk-size">(5.5 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Kim2022_reference/BaloxavirMarboxil_Kim2022_reference_fmi.zip" download>BaloxavirMarboxil_Kim2022_reference_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/PK_3C_enteral.fmu" download>PK_3C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Kim2022_reference/BaloxavirMarboxil_Kim2022_reference_matlab.zip" download>BaloxavirMarboxil_Kim2022_reference_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Kim2022_reference/BaloxavirMarboxil_Kim2022_reference_matlab_simbio.zip" download>BaloxavirMarboxil_Kim2022_reference_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Kim2022_reference/BaloxavirMarboxil_Kim2022_reference_sbml.zip" download>BaloxavirMarboxil_Kim2022_reference_sbml.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Kim2022_reference/BaloxavirMarboxil_Kim2022_reference_cellml.zip" download>BaloxavirMarboxil_Kim2022_reference_cellml.zip</a> <span class="pk-size">(3.7 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Kim2022_reference/BaloxavirMarboxil_Kim2022_reference_nlmixr2.zip" download>BaloxavirMarboxil_Kim2022_reference_nlmixr2.zip</a> <span class="pk-size">(2.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_3C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 838.8 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 2e-05 | kg |
| input | model | `Cl` | 2.064e-06 | m3/s |
| input | model | `VdPerKg` | 0.003586 | m3/kg |
| input | model | `Vdp2PerKg` | 0.0001071 | m3/kg |
| input | model | `VdpPerKg` | 0.004414 | m3/kg |
| input | model | `k12` | 1.417e-05 | m3/s |
| input | model | `k13` | 2.778e-06 | m3/s |
| input | model | `k21` | 1.417e-05 | m3/s |
| input | model | `k31` | 2.778e-06 | m3/s |
| input | model | `ka` | 0.0002547 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_3C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Kim Y, Lee S, Kim Y, Jang IJ, Lee S. Pharmacokinetics and safety of a novel influenza treatment (baloxavir marboxil) in Korean subjects compared with Japanese subjects. Clinical and translational science 15(2):422–432 (2022). [doi:10.1111/cts.13160](https://doi.org/10.1111/cts.13160)

**This record:** Pharmacolibrary, model `BaloxavirMarboxil_Kim2022_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Kim2022_reference>

```bibtex
@misc{pharmacolibrary_BaloxavirMarboxilKim2022reference,
  title  = {{Pharmacolibrary model BaloxavirMarboxil_Kim2022_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Kim2022_reference},
  note   = {Parameters from doi:10.1111/cts.13160},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 20 mg, single dose, first-order absorption (ka 0.917 /h, lag 14 min, F 1). Doses in the paper: 20, 40, 80 mg.

<dbs-fmusim paramsurl="drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Kim2022_reference/BaloxavirMarboxil_Kim2022_reference_params.json" metaurl="assets/fmu/PK_3C_enteral.vr.json" wasmurl="assets/fmu/PK_3C_enteral.js" controlsurl="drugs/drug_baloxavir_marboxil/BaloxavirMarboxil_Kim2022_reference/BaloxavirMarboxil_Kim2022_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_3C_enteral` · parameters `BaloxavirMarboxil_Kim2022_reference_params.json` · controls `BaloxavirMarboxil_Kim2022_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbaloxavir_marboxil%5D%20BaloxavirMarboxil_Kim2022_reference&amp;body=Drug%3A%20baloxavir_marboxil%0ARecord%3A%20BaloxavirMarboxil_Kim2022_reference%0APaper%3A%20Kim_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_baloxavir_marboxil%2FBaloxavirMarboxil_Kim2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-23 11:40 UTC</sub>
