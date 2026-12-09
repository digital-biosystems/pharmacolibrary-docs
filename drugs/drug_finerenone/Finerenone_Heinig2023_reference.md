<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C03D&quot;,&quot;href&quot;:&quot;atc/C03D.md&quot;},{&quot;label&quot;:&quot;finerenone&quot;,&quot;href&quot;:&quot;drugs/drug_finerenone/&quot;},{&quot;label&quot;:&quot;Heinig_2023 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# finerenone — `Finerenone_Heinig2023_reference`

> ## <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

> The model does not reproduce the paper's time of the peak (tmax) (paper 0.75, model 0.543); the model does not reproduce the paper's peak concentration (Cmax) (paper 9.62e-05, model 1.04e-05) (+6 more).

<div class="pk-model-meta" hidden drug="finerenone" model-id="Finerenone_Heinig2023_reference" status="model_quarantined" stale="false" population="adults with CKD and T2D" measured-compound="finerenone" parameterization="apparent" topology="1C"></div>

## Citation
Heinig R, Eissing T. The Pharmacokinetics of the Nonsteroidal Mineralocorticoid Receptor Antagonist Finerenone. Clinical pharmacokinetics 62(12):1673–1693 (2023).
  ·  DOI: [10.1007/s40262-023-01312-9](https://doi.org/10.1007/s40262-023-01312-9)

## Population and dosing

**Population:** adults with CKD and T2D · age group adult.

**Dosing:** 1.25, 2.5, 5, 7.5, 10, 20 mg, oral, multiple, every 24 h.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F, Q/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted, plus 8 covariate effects.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_finerenone cl_f_finerenone v_f_finerenone q_f_finerenone tlag_finerenone frel_finerenone effect_of_egfr_epi_time_varying_on_cl_f_and_f_finerenone effect_of_body_height_on_cl_f_and_f_finerenone effect_of_creatinine_on_cl_f_and_f_finerenone effect_of_smoking_current_or_former_smokers_on_cl_f_and_f_finerenone effect_of_cyp3a4_inhibitor_use_weak_moderate_or_strong_ge_50_of_on_treatment_period_on_cl_f_and_f_finerenone effect_of_cyp3a4_inhibitor_use_other_categories_on_cl_f_and_f_finerenone theta_v1_f_body_weight_finerenone theta_v1_f_category_finerenone"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| Ka (1/h) | kabs | 22.5 | 1/h | 16.2 |  |
| CL/F (L/h) | CL/F | 29.9 | L/h | 3.62 | 0.0442 (None% RSE) |
| Vc/F (L) | V/F | 113 | L | 2.79 |  |
| Q/F (L/h) | Q/F | 0.335 | L/h | 9.28 |  |
| Absorption lag time (h) | tlag | 0.215 | h |  |  |
| Relative bioavailability | Frel | 1 |  |  |  |
| effect_of_egfr_epi_time_varying_on_cl_f_and_f | effect_of_egfr_epi_time_varying_on_cl_f_and_f | 0.155 |  | 20.1 |  |
| effect_of_body_height_on_cl_f_and_f | effect_of_body_height_on_cl_f_and_f | 0.720 |  | 16.1 |  |
| effect_of_creatinine_on_cl_f_and_f | effect_of_creatinine_on_cl_f_and_f | 0.118 |  | 38.4 |  |
| effect_of_smoking_current_or_former_smokers_on_cl_f_and_f | effect_of_smoking_current_or_former_smokers_on_cl_f_and_f | 1.04 |  | 1.11 |  |
| effect_of_cyp3a4_inhibitor_use_weak_moderate_or_strong_ge_50_of_on_treatment_period_on_cl_f_and_f | effect_of_cyp3a4_inhibitor_use_weak_moderate_or_strong_ge_50_of_on_treatment_period_on_cl_f_and_f | 0.951 |  | 1.66 |  |
| effect_of_cyp3a4_inhibitor_use_other_categories_on_cl_f_and_f | effect_of_cyp3a4_inhibitor_use_other_categories_on_cl_f_and_f | 0.996 |  | 2.17 |  |
| theta_v1_f_body_weight | theta_v1_f_body_weight | 0.501 |  | 9.87 |  |
| theta_v1_f_category | theta_v1_f_category | 1.29 | L | 6.79 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_finerenone/Finerenone_Heinig2023_reference/Finerenone_Heinig2023_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.594). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's time of the peak (tmax) (paper 0.75, model 0.543); the model does not reproduce the paper's peak concentration (Cmax) (paper 9.62e-05, model 1.04e-05) (+6 more).**

Simulated as the paper dosed it, the model's time of the peak (tmax) differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's peak concentration (Cmax) differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. The base model was simulated, not the covariate effects the record defines. A reported unit could not be converted (theta_v1_f_category), so that value has no SI equivalent. Extracted — finerenone: kabs 22.5 1/h, CL/F 29.9 L/h, V/F 113 L, Q/F 0.335 L/h, tlag 0.215 h, Frel 1.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has finerenone, the second reading unknown; it also differs on 12 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| Ka (1/h) | `Q49` · kabs | 22.5 | 1/h | 0.00625 | 1/s | 1/h | 16.2 | exact (1) | Tab3:row1:col1, Tab3:row1:col2 |  |
| CL/F (L/h) | `Q27` · CL/F | 29.9 | L/h | 8.306e-06 | m3/s | l/h | 3.62 | exact (1) | Tab3:row2:col1, Tab3:row2:col2 | 0.0442 (None% RSE) |
| Vc/F (L) | `Q76` · V/F | 113 | L | 0.113 | m3 | l | 2.79 | exact (1) | Tab3:row3:col1, Tab3:row3:col2 |  |
| Q/F (L/h) | `Q69` · Q/F | 0.335 | L/h | 9.306e-08 | m3/s | l/h | 9.28 | exact (1) | Tab3:row4:col1, Tab3:row4:col2 |  |
| Absorption lag time (h) | `Q83` · tlag | 0.215 | h | 774 | s | h |  | exact (1) | Tab3:row6:col1 |  |
| Relative bioavailability | `Q87` · Frel | 1 |  |  |  |  |  | exact (1) | Tab3:row7:col1 |  |
| effect_of_egfr_epi_time_varying_on_cl_f_and_f | `Q900` · effect_of_egfr_epi_time_varying_on_cl_f_and_f | 0.155 |  |  |  |  | 20.1 |  | Tab3:row9:col1, Tab3:row9:col2 |  |
| effect_of_body_height_on_cl_f_and_f | `Q900` · effect_of_body_height_on_cl_f_and_f | 0.720 |  |  |  |  | 16.1 |  | Tab3:row10:col1, Tab3:row10:col2 |  |
| effect_of_creatinine_on_cl_f_and_f | `Q900` · effect_of_creatinine_on_cl_f_and_f | 0.118 |  |  |  |  | 38.4 |  | Tab3:row11:col1, Tab3:row11:col2 |  |
| effect_of_smoking_current_or_former_smokers_on_cl_f_and_f | `Q900` · effect_of_smoking_current_or_former_smokers_on_cl_f_and_f | 1.04 |  |  |  |  | 1.11 |  | Tab3:row14:col1, Tab3:row14:col2 |  |
| effect_of_cyp3a4_inhibitor_use_weak_moderate_or_strong_ge_50_of_on_treatment_period_on_cl_f_and_f | `Q900` · effect_of_cyp3a4_inhibitor_use_weak_moderate_or_strong_ge_50_of_on_treatment_period_on_cl_f_and_f | 0.951 |  |  |  |  | 1.66 |  | Tab3:row16:col1, Tab3:row16:col2 |  |
| effect_of_cyp3a4_inhibitor_use_other_categories_on_cl_f_and_f | `Q900` · effect_of_cyp3a4_inhibitor_use_other_categories_on_cl_f_and_f | 0.996 |  |  |  |  | 2.17 |  | Tab3:row17:col1, Tab3:row17:col2 |  |
| theta_v1_f_body_weight | `Q900` · theta_v1_f_body_weight | 0.501 |  |  |  |  | 9.87 |  | Tab3:row8:col1, Tab3:row8:col2 |  |
| theta_v1_f_category | `Q900` · theta_v1_f_category | 1.29 | L |  |  |  | 6.79 |  | Tab3:row12:col1, Tab3:row12:col2 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'ω2 CL/Fa' routed out of structural estimates ('Interindividual variability')
- table section iiv: 'ω2 Vc/Fb' routed out of structural estimates ('Interindividual variability')
- table section iiv: 'Covariance CL/F × Vc/F' routed out of structural estimates ('Interindividual variability')
- table section residual_error: 'σ2' routed out of structural estimates ('Residual error')
- covariate level 'Effect of eGFR-EPI (time-varying) on CL/F and F' → Q900:effect_of_egfr_epi_time_varying_on_cl_f_and_f = 0.155 (linear_fractional on Q27)
- covariate level 'Effect of body height on CL/F and F' → Q900:effect_of_body_height_on_cl_f_and_f = 0.720 (linear_fractional on Q27)
- covariate level 'Effect of creatinine on CL/F and F' → Q900:effect_of_creatinine_on_cl_f_and_f = 0.118 (linear_fractional on Q27)
- dropped unlinked row (NIL): 'Effect of SGLT-2 inhibitor use (≥50% of treatment period) on CL/F and F' — extend the ontology if this is a real PK parameter (source ['Tab3:row13:col1', 'Tab3:row13:col2'])
- covariate level 'Effect of smoking (current or former smokers) on CL/F and F' → Q900:effect_of_smoking_current_or_former_smokers_on_cl_f_and_f = 1.04 (linear_fractional on Q27)
- dropped duplicate Q27 ('Effect of GGT on CL/F', value '-0.0694') — already have one for this compound
- covariate level 'Effect of CYP3A4 inhibitor use (weak, moderate or strong ≥50% of on treatment period) on CL/F and F' → Q900:effect_of_cyp3a4_inhibitor_use_weak_moderate_or_strong_ge_50_of_on_treatment_period_on_cl_f_and_f = 0.951 (linear_fractional on Q27)
- covariate level 'Effect of CYP3A4 inhibitor use (other categories) on CL/F and F' → Q900:effect_of_cyp3a4_inhibitor_use_other_categories_on_cl_f_and_f = 0.996 (linear_fractional on Q27)
- implicit units: 'Ka (1/h)' → 1/h (from the popPK convention: 'The parameter is the absorption rate constant (Ka). In population pharmacokinetics, first-order rate constants are conve')
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=finerenone
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- 1C volume normalization: Q290→Q76 (single-compartment model has no central/peripheral split; 'Vc/F (L)' is the general volume)
- status held at "Needs review" — not promoted
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- LLM selected parameter table(s) 3
- LLM region Heinig_2023:other_prose: no JSON records returned

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.594 (19/32 fields) | 13 |

<details><summary>13 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[effect_of_body_height_on_cl_f_and_f]` | 0.720 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[effect_of_creatinine_on_cl_f_and_f]` | 0.118 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[effect_of_cyp3a4_inhibitor_use_other_categories_on_cl_f_and_f]` | 0.996 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[effect_of_cyp3a4_inhibitor_use_weak_moderate_or_strong_ge_50_of_on_treatment_period_on_cl_f_and_f]` | 0.951 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[effect_of_egfr_epi_time_varying_on_cl_f_and_f]` | 0.155 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[effect_of_smoking_current_or_former_smokers_on_cl_f_and_f]` | 1.04 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_f_creatinine]` |  | 0.118 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_f_cyp3a4]` |  | 0.951 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_f_egfr]` |  | 0.155 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_f_height]` |  | 0.720 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_f_smoking]` |  | 1.04 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | finerenone | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | finerenone | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | pass |  |  |  |  |  |
| C1_half_life_beta | pass | 2.25 | 2.62 | 1.164 | 0.25 | reported t½β |
| C2_reference | pass |  |  |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  |  |  | ['Tab3:row2:col1', 'Tab3:row2:col2'] |
| C5_dimension_Q49 | pass | 1 / [time] |  |  |  | ['Tab3:row1:col1', 'Tab3:row1:col2'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  |  |  | ['Tab3:row4:col1', 'Tab3:row4:col2'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  |  |  | ['Tab3:row3:col1', 'Tab3:row3:col2'] |
| C5_dimension_Q83 | pass | [time] |  |  |  | ['Tab3:row6:col1'] |
| C7_apparent_coherence | pass |  |  |  |  |  |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 29.9 L/h |  |  | ['Tab3:row2:col1', 'Tab3:row2:col2'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 113 L |  |  | ['Tab3:row3:col1', 'Tab3:row3:col2'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=finerenone) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_topology_template |  | fail | 1C → PK_1C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | defaulted_parameters: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.594 (19 of 32 compared fields agree, 11 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.594 | cross-check contradicted by a second reader: verdict disputed; agreement 0.594 (19 of 32 compared fields agree, 11 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_cmax | reference | fail | 9.62e-05 | 1.043e-05 | 0.1084 | reported 96.2 µg/L→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.000118 | 1.043e-05 | 0.0884 | reported 118.0 µg/L→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 9.99e-05 | 1.043e-05 | 0.1044 | reported 99.9 µg/L→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 8.84e-05 | 1.043e-05 | 0.118 | reported 88.4 µg/L→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.000163 | 1.043e-05 | 0.064 | reported 163.0 µg/L→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.00016 | 1.043e-05 | 0.0652 | reported 160.0 µg/L→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.000149 | 1.043e-05 | 0.07 | reported 149.0 µg/L→SI vs simulated kg/m3 |
| T1_cmax | reference | skipped |  | 1.043e-05 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | skipped | 88.2 | 1.043e-05 |  | unresolved concentration unit (exp '%', sim 'kg/m3') |
| T1_cmax | reference | skipped | 122 | 1.043e-05 |  | unresolved concentration unit (exp '%', sim 'kg/m3') |
| T1_cmax | reference | skipped | 15.7 | 1.043e-05 |  | unresolved concentration unit (exp '%', sim 'kg/m3') |
| T1_t_half_beta | reference | skipped |  | 2.63 |  | the transcribed record carries no number for this value |
| T1_t_half_terminal | reference | pass | 2.25 | 2.63 | 1.169 | reported 2.25 h→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 2.23 | 2.63 | 1.179 | reported 2.23 h→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 2.6 | 2.63 | 1.012 | reported 2.6 h→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 2.78 | 2.63 | 0.946 | reported 2.78 h→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 2.59 | 2.63 | 1.015 | reported 2.59 h→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 3.18 | 2.63 | 0.827 | reported 3.18 h→SI vs simulated h |
| T1_t_half_terminal | reference | skipped |  | 2.63 |  | the transcribed record carries no number for this value |
| T1_t_half_terminal | reference | pass | 2.3 | 2.63 | 1.143 | reported 2.3 h→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 1.6 | 2.63 | 1.644 | reported 1.6 h→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 2.5 | 2.63 | 1.052 | reported 2.5 h→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 1.9 | 2.63 | 1.384 | reported 1.9 h→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 3.2 | 2.63 | 0.8218 | reported 3.2 h→SI vs simulated h |
| T1_t_half_terminal | reference | skipped |  | 2.63 |  | the transcribed record carries no number for this value |
| T1_t_half_terminal | reference | skipped |  | 2.63 |  | the transcribed record carries no number for this value |
| T1_tmax | reference | fail | 0.75 | 0.5432 | 0.7243 | reported 0.75 h→SI vs simulated h |
| T1_tmax | reference | pass | 0.5 | 0.5432 | 1.086 | reported 0.5 h→SI vs simulated h |
| T1_tmax | reference | fail | 0.75 | 0.5432 | 0.7243 | reported 0.75 h→SI vs simulated h |
| T1_tmax | reference | fail | 0.75 | 0.5432 | 0.7243 | reported 0.75 h→SI vs simulated h |
| T1_tmax | reference | pass | 0.65 | 0.5432 | 0.8357 | reported 0.65 h→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>No model archives available.</p>
</div></div>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfinerenone%5D%20Finerenone_Heinig2023_reference&amp;body=Drug%3A%20finerenone%0ARecord%3A%20Finerenone_Heinig2023_reference%0APaper%3A%20Heinig_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_finerenone%2FFinerenone_Heinig2023_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-09-30 08:21 UTC</sub>
