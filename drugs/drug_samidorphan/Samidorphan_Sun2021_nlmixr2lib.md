<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N05A&quot;,&quot;href&quot;:&quot;atc/N05A.md&quot;},{&quot;label&quot;:&quot;Samidorphan&quot;,&quot;href&quot;:&quot;drugs/drug_samidorphan/&quot;},{&quot;label&quot;:&quot;Sun_2021 \u00b7 nlmixr2lib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Samidorphan_Sun2021_nlmixr2lib&quot;,&quot;label&quot;:&quot;Sun_2021_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_samidorphan/Samidorphan_Sun2021_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;pd_Sun_2020_QTcF&quot;,&quot;label&quot;:&quot;Sun_2020 \u00b7 QTcF&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_samidorphan/pd_Sun_2020_QTcF.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Samidorphan — `Samidorphan_Sun2021_nlmixr2lib`

> ## <span class="pk-badge pk-badge--green" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Reproduces with caveats</span>

<div class="pk-model-meta" hidden drug="Samidorphan" model-id="Samidorphan_Sun2021_nlmixr2lib" status="accepted_with_caveats" stale="false" population="healthy subjects and patients with schizophrenia" measured-compound="samidorphan" parameterization="apparent" topology="2C"></div>

## Citation
Sun L, Mills R, Sadler BM, Rege B. Population Pharmacokinetics of Olanzapine and Samidorphan When Administered in Combination in Healthy Subjects and Patients With Schizophrenia. Journal of clinical pharmacology 61(11):1430–1441 (2021).
  ·  DOI: [10.1002/jcph.1911](https://doi.org/10.1002/jcph.1911)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Sun_2021_samidorphan`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Sun_2021_samidorphan.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at CONMED_RIFAMPICIN = 0, FED = 0, FORM_SAM_TAB = 0, HEPIMP_MOD = 0, RENALIMP_SEV = 0, STUDY_ALK3831A305 = 0, WT = 70, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve.

## Population and dosing

**Population:** Healthy adults (57%) and adults with schizophrenia (43%) · condition Healthy adults (57%) and adults with schizophrenia (43%) · n = 521.

**Dosing:** oral.

**Dosed compound ≠ measured compound:** dosed olanzapine and samidorphan (OLZ/SAM combination tablet), measured samidorphan.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F, Q/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

<figure class="pk-models-diagram"><img src="drugs/drug_samidorphan/Samidorphan_Sun2021_nlmixr2lib/Samidorphan_Sun2021_nlmixr2lib.svg" alt="Samidorphan_Sun2021_nlmixr2lib diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_f_samidorphan v1_f_samidorphan q_f_samidorphan v2_f_samidorphan kabs_samidorphan tlag_samidorphan"></div>

| label | parameter | value | unit |
|---|---|---|---|
| cl | CL/F | 35.4 | L/h |
| vc | V1/F | 297 | L |
| q | Q/F | 12.1 | L/h |
| vp | V2/F | 124 | L |
| ka | kabs | 6.61 | 1/h |
| tlag | tlag | 0.323 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_samidorphan/Samidorphan_Sun2021_nlmixr2lib/Samidorphan_Sun2021_nlmixr2lib_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--green" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Reproduces with caveats</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.705). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Reproduces with caveats; the covariate scenarios were not simulated (advisory).**

The base model was simulated, not the covariate effects the record defines.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has olanzapine and samidorphan (OLZ/SAM combination tablet), the second reading unknown; it also differs on 12 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| cl | `Q27` · CL/F | 35.4 | L/h | 9.833e-06 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:cl |
| vc | `Q290` · V1/F | 297 | L | 0.297 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vc |
| q | `Q69` · Q/F | 12.1 | L/h | 3.361e-06 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:q |
| vp | `Q82` · V2/F | 124 | L | 0.124 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vp |
| ka | `Q49` · kabs | 6.61 | 1/h | 0.001836 | 1/s | 1/h | nlmixr2lib_name (1) | nlmixr2lib:model:ka |
| tlag | `Q83` · tlag | 0.323 | h | 1163 | s | h | nlmixr2lib_name (1) | nlmixr2lib:model:tlag |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- imported from nlmixr2lib model Sun_2021_samidorphan (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

**Extraction notes:**
- unparsed cell jcph1911-tbl-0004:row1:col3 = '34.3‐36.5'
- unparsed cell jcph1911-tbl-0004:row2:col3 = '288‐306'
- unparsed cell jcph1911-tbl-0004:row3:col3 = '102‐146'
- unparsed cell jcph1911-tbl-0004:row4:col3 = '4.77‐8.45'
- unparsed cell jcph1911-tbl-0004:row5:col3 = '0.288‐0.358'
- unparsed cell jcph1911-tbl-0004:row6:col3 = '10.2‐14.0'
- unparsed cell jcph1911-tbl-0004:row9:col3 = '2.54‐2.86'
- unparsed cell jcph1911-tbl-0004:row10:col3 = '0.667‐0.953'
- unparsed cell jcph1911-tbl-0004:row11:col3 = '0.503‐0.637'
- unparsed cell jcph1911-tbl-0004:row12:col3 = '0.0296‐0.184'
- unparsed cell jcph1911-tbl-0004:row13:col3 = '7.92‐12.3'
- unparsed cell jcph1911-tbl-0004:row14:col3 = '1.25‐1.57'
- unparsed cell jcph1911-tbl-0004:row16:col3 = '0.066‐0.107'
- unparsed cell jcph1911-tbl-0004:row17:col3 = '0.034‐0.075'
- unparsed cell jcph1911-tbl-0004:row18:col3 = '1.18‐2.34'
- unparsed cell jcph1911-tbl-0004:row19:col3 = '0.067‐0.195'
- unparsed cell jcph1911-tbl-0004:row20:col3 = '0.354‐1.010'
- unparsed cell jcph1911-tbl-0004:row22:col3 = '0.053‐0.069'
- unparsed cell Sun_2021_table_3:row0:col3 = '14.6‐16.4'
- unparsed cell Sun_2021_table_3:row1:col3 = '627‐685'
- unparsed cell Sun_2021_table_3:row2:col3 = '0.765‐0.957'
- unparsed cell Sun_2021_table_3:row4:col3 = '183‐267'
- unparsed cell Sun_2021_table_3:row5:col3 = '3.94‐8.36'
- unparsed cell Sun_2021_table_3:row8:col3 = '1.64‐1.96'
- unparsed cell Sun_2021_table_3:row9:col3 = '1.21‐1.39'
- unparsed cell Sun_2021_table_3:row10:col3 = '0.901‐0.985'
- unparsed cell Sun_2021_table_3:row11:col3 = '0.273‐0.439'
- unparsed cell Sun_2021_table_3:row13:col3 = '0.712‐0.890'
- unparsed cell Sun_2021_table_3:row14:col3 = '1.03‐1.17'
- unparsed cell Sun_2021_table_3:row15:col3 = '0.802‐0.922'
- unparsed cell Sun_2021_table_3:row17:col3 = '0.137‐0.205'
- unparsed cell Sun_2021_table_3:row18:col3 = '0.084‐0.171'
- unparsed cell Sun_2021_table_3:row19:col3 = '0.003‐0.415'
- unparsed cell Sun_2021_table_3:row20:col3 = '0.259‐0.379'
- unparsed cell Sun_2021_table_3:row23:col3 = '0.455‐0.805'
- unparsed cell Sun_2021_table_3:row24:col3 = '0.0405‐0.0519'
- companion parameter table 3 transcribed (50 record(s), model stage 'final')
- LLM selected parameter table(s) 3, 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `glm-5.3-flash`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.705 (31/44 fields) | 13 |

<details><summary>13 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl/f].covariate_forms` | ['linear_fractional', 'linear_fractional', 'linear_fractional', 'linear_fractional', 'linear_fractional', 'linear_fractional'] | ['linear_fractional', 'linear_fractional', 'linear_fractional', 'linear_fractional', 'linear_fractional', 'linear_fractional', 'linear_fractional', 'linear_fractional'] | mismatch |
| `gpt-oss-120b` | `parameters[rifampin inducer effect (in the presence vs absence of rifampin) on cl/f]` |  | 1.80 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_f_hepatic].rse_percent` |  | 9.04 | mismatch |
| `gpt-oss-120b` | `parameters[theta_cl_f_hepatic].value` | 0.875 | 0.810 | mismatch |
| `gpt-oss-120b` | `parameters[theta_cl_f_race]` |  | 1.10 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q314_race]` | 1.10 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q314_wt]` | 0.75 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q31_hepatic]` | 0.810 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v1_f_wt]` |  | 1.0 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc/f].covariate_forms` | ['linear_fractional'] | ['linear_fractional', 'linear_fractional', 'linear_fractional'] | mismatch |
| `gpt-oss-120b` | `parameters[wt_on_vc_f_b]` | 1.0 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | olanzapine and samidorphan (OLZ/SAM combination tablet) | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | samidorphan | unknown | mismatch |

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
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:cl'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vc'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['nlmixr2lib:model:ka'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:q'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vp'] |
| C5_dimension_Q83 | pass | [time] |  | ['nlmixr2lib:model:tlag'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 35.4 L/h | ['nlmixr2lib:model:cl'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 297 L | ['nlmixr2lib:model:vc'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 124 L | ['nlmixr2lib:model:vp'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=samidorphan) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 6 scholar param(s) emitted or defaulted | 6 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_cmax | reference | skipped |  | 0.0003068 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | skipped | 0.59 | 0.0003068 |  | unresolved concentration unit (exp '', sim 'kg/m3') |
| T1_cmax | reference | skipped | 1.46 | 0.0003068 |  | unresolved concentration unit (exp '', sim 'kg/m3') |
| T1_cmax | reference | skipped | 0.52 | 0.0003068 |  | unresolved concentration unit (exp '', sim 'kg/m3') |
| T1_cmax | reference | skipped | 1.49 | 0.0003068 |  | unresolved concentration unit (exp '', sim 'kg/m3') |
| T1_nlmixr2lib_auc | reference | pass | 2.534 | 2.534 | 0.9999 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 100 mg and pulse), over the Modelica run |
| T1_nlmixr2lib_cmax | reference | pass | 0.3068 | 0.3068 | 1 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 100 mg and pulse), over the Modelica run |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_samidorphan/Samidorphan_Sun2021_nlmixr2lib/Samidorphan_Sun2021_nlmixr2lib_modelica.zip" download>Samidorphan_Sun2021_nlmixr2lib_modelica.zip</a> <span class="pk-size">(3.8 kB)</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_samidorphan/Samidorphan_Sun2021_nlmixr2lib/Samidorphan_Sun2021_nlmixr2lib_fmi.zip" download>Samidorphan_Sun2021_nlmixr2lib_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_samidorphan/Samidorphan_Sun2021_nlmixr2lib/Samidorphan_Sun2021_nlmixr2lib_matlab.zip" download>Samidorphan_Sun2021_nlmixr2lib_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_samidorphan/Samidorphan_Sun2021_nlmixr2lib/Samidorphan_Sun2021_nlmixr2lib_matlab_simbio.zip" download>Samidorphan_Sun2021_nlmixr2lib_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_samidorphan/Samidorphan_Sun2021_nlmixr2lib/Samidorphan_Sun2021_nlmixr2lib_sbml.zip" download>Samidorphan_Sun2021_nlmixr2lib_sbml.zip</a> <span class="pk-size">(3.0 kB)</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_samidorphan/Samidorphan_Sun2021_nlmixr2lib/Samidorphan_Sun2021_nlmixr2lib_cellml.zip" download>Samidorphan_Sun2021_nlmixr2lib_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_samidorphan/Samidorphan_Sun2021_nlmixr2lib/Samidorphan_Sun2021_nlmixr2lib_nlmixr2.zip" download>Samidorphan_Sun2021_nlmixr2lib_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.3704 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 1163 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0001 | kg |
| input | model | `Cl` | 9.833e-06 | m3/s |
| input | model | `VdPerKg` | 0.004243 | m3/kg |
| input | model | `VdpPerKg` | 0.001771 | m3/kg |
| input | model | `k12` | 3.361e-06 | m3/s |
| input | model | `k21` | 3.361e-06 | m3/s |
| input | model | `ka` | 0.001836 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Sun L, Mills R, Sadler BM, Rege B. Population Pharmacokinetics of Olanzapine and Samidorphan When Administered in Combination in Healthy Subjects and Patients With Schizophrenia. Journal of clinical pharmacology 61(11):1430–1441 (2021). [doi:10.1002/jcph.1911](https://doi.org/10.1002/jcph.1911)

**This record:** Pharmacolibrary, model `Samidorphan_Sun2021_nlmixr2lib`. <https://pharmacolibrary.github.io/#/drugs/drug_samidorphan/Samidorphan_Sun2021_nlmixr2lib>

```bibtex
@misc{pharmacolibrary_SamidorphanSun2021nlmixr2lib,
  title  = {{Pharmacolibrary model Samidorphan_Sun2021_nlmixr2lib}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_samidorphan/Samidorphan_Sun2021_nlmixr2lib},
  note   = {Parameters from doi:10.1002/jcph.1911},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 100 mg, single dose, first-order absorption (ka 6.61 /h, lag 19.4 min, F 1). _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/drug_samidorphan/Samidorphan_Sun2021_nlmixr2lib/Samidorphan_Sun2021_nlmixr2lib_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_samidorphan/Samidorphan_Sun2021_nlmixr2lib/Samidorphan_Sun2021_nlmixr2lib_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Samidorphan_Sun2021_nlmixr2lib_params.json` · controls `Samidorphan_Sun2021_nlmixr2lib_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsamidorphan%5D%20Samidorphan_Sun2021_nlmixr2lib&amp;body=Drug%3A%20samidorphan%0ARecord%3A%20Samidorphan_Sun2021_nlmixr2lib%0APaper%3A%20Sun_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_samidorphan%2FSamidorphan_Sun2021_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-06 17:18 UTC</sub>
