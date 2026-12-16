<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C09A&quot;,&quot;href&quot;:&quot;atc/C09A.md&quot;},{&quot;label&quot;:&quot;enalapril&quot;,&quot;href&quot;:&quot;drugs/drug_enalapril/&quot;},{&quot;label&quot;:&quot;Kechagia_2015 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Enalapril_Kechagia2015_reference&quot;,&quot;label&quot;:&quot;Kechagia_2015_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_enalapril/Enalapril_Kechagia2015_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Enalapril_Steichert2025_reference&quot;,&quot;label&quot;:&quot;Steichert_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_enalapril/Enalapril_Steichert2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Enalapril_Faisal2019v2_reference&quot;,&quot;label&quot;:&quot;Faisal_2019_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_enalapril/Enalapril_Faisal2019v2_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Enalapril_Faisal2023_reference&quot;,&quot;label&quot;:&quot;Faisal_2023_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_enalapril/Enalapril_Faisal2023_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Arafat_2005_DBP&quot;,&quot;label&quot;:&quot;Arafat_2005 \u00b7 % DBP&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_enalapril/pd_Arafat_2005_DBP.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Arafat_2005_DBP_2&quot;,&quot;label&quot;:&quot;Arafat_2005 \u00b7 % DBP&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_enalapril/pd_Arafat_2005_DBP_2.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Kechagia_2015_DBP&quot;,&quot;label&quot;:&quot;Kechagia_2015 \u00b7 DBP&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_enalapril/pd_Kechagia_2015_DBP.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# enalapril — `Enalapril_Kechagia2015_reference`

> ## <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

> The covariate scenarios were not simulated; cross_check_disputed (+1 more).

<div class="pk-model-meta" hidden drug="enalapril" model-id="Enalapril_Kechagia2015_reference" status="needs_review" stale="false" population="paediatric patients (0-16 years)" measured-compound="enalapril" parameterization="apparent" topology="2C"></div>

## Citation
Kechagia IA, Kalantzi L, Dokoumetzidis A. Extrapolation of enalapril efficacy from adults to children using pharmacokinetic/pharmacodynamic modelling. The Journal of pharmacy and pharmacology 67(11):1537–1545 (2015).
  ·  DOI: [10.1111/jphp.12471](https://doi.org/10.1111/jphp.12471)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** paediatric patients (0-16 years) · condition hypertension · age group mixed.

**Dosing:** 2.5, 5 mg, oral, multiple, every 24 h.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted, plus 4 covariate effects.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_enalapril/Enalapril_Kechagia2015_reference/Enalapril_Kechagia2015_reference.svg" alt="Enalapril_Kechagia2015_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_enalapril v1_f_enalapril tlag_enalapril kabs_enalapril q_enalapril v2_f_enalapril inter_group_variability_for_cl_cv_enalapril inter_group_variability_for_v1_cv_enalapril theta_q319_wt_power_enalapril theta_q319_wt_power_enalapril_2"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| CL a , L/h | CL/F | 8.31 | L/h | 0.498 |
| V1 a , L | V1/F | 90 | L | 3.8 |
| Tlag, h | tlag | 0.78 | h | 0.0178 |
| Ka a , 1/h | kabs | 0.93 | 1/h | 0.114 |
| Q a , L/h | Q | 2.65 | L/h | 1.29 |
| V2 a , L | V2/F | 40.7 | L | 8.63 |
| inter_group_variability_for_cl_cv | inter_group_variability_for_cl_cv | 6.44 |  | 4.69 |
| inter_group_variability_for_v1_cv | inter_group_variability_for_v1_cv | 2.97 |  | 16 |
| theta_q319_wt_power | theta_q319_wt_power | 0.82 |  | 0.0417 |
| theta_q319_wt_power | theta_q319_wt_power | 0.66 |  | 0.1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_enalapril/Enalapril_Kechagia2015_reference/Enalapril_Kechagia2015_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.88). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The covariate scenarios were not simulated; cross_check_disputed (+1 more).**

The base model was simulated, not the covariate effects the record defines. Extracted — enalapril: CL/F 8.31 L/h, V1/F 90 L, tlag 0.78 h, kabs 0.93 1/h, Q 2.65 L/h, V2/F 40.7 L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which molecule was measured: this record has enalapril, the second reading enalaprilat; it also differs on 2 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| CL a , L/h | `Q27` · CL/F | 8.31 | L/h | 2.308e-06 | m3/s | l/h | 0.498 | llm_corrected (0.6) | tab_3:row1:col1, tab_3:row1:col2 |
| V1 a , L | `Q290` · V1/F | 90 | L | 0.09 | m3 | l | 3.8 | llm_corrected (0.6) | tab_3:row2:col1, tab_3:row2:col2 |
| Tlag, h | `Q83` · tlag | 0.78 | h | 2808 | s | h | 0.0178 | exact (1) | tab_3:row3:col1, tab_3:row3:col2 |
| Ka a , 1/h | `Q49` · kabs | 0.93 | 1/h | 0.0002583 | 1/s | 1/h | 0.114 | llm_confirmed (0.6) | tab_3:row4:col1, tab_3:row4:col2 |
| Q a , L/h | `Q30` · Q | 2.65 | L/h | 7.361e-07 | m3/s | l/h | 1.29 | llm (0.6) | tab_3:row5:col1, tab_3:row5:col2 |
| V2 a , L | `Q82` · V2/F | 40.7 | L | 0.0407 | m3 | l | 8.63 | llm_corrected (0.6) | tab_3:row6:col1, tab_3:row6:col2 |
| inter_group_variability_for_cl_cv | `Q900` · inter_group_variability_for_cl_cv | 6.44 |  |  |  |  | 4.69 |  | tab_3:row9:col1, tab_3:row9:col2 |
| inter_group_variability_for_v1_cv | `Q900` · inter_group_variability_for_v1_cv | 2.97 |  |  |  |  | 16 |  | tab_3:row10:col1, tab_3:row10:col2 |
| theta_q319_wt_power | `Q900` · theta_q319_wt_power | 0.82 |  |  |  |  | 0.0417 |  | tab_3:row7:col1, tab_3:row7:col2 |
| theta_q319_wt_power | `Q900` · theta_q319_wt_power | 0.66 |  |  |  |  | 0.1 |  | tab_3:row8:col1, tab_3:row8:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- covariate level 'Inter group variability for CL, %CV' → Q900:inter_group_variability_for_cl_cv = 6.44 (additive_shift on Q27)
- covariate level 'Inter group variability for V1, %CV' → Q900:inter_group_variability_for_v1_cv = 2.97 (additive_shift on Q27)
- covariate effect for Q319 has no base parameter row (kept as unattached equation-variable)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=enalapril

**Extraction notes:**
- LLM selected parameter table(s) 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.88 (22/25 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[q a].parameter_id` | Q30 | Q22 | mismatch |
| `gpt-oss-120b` | `parameters[v2 a].parameter_id` | Q82 | Q64 | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | enalapril | enalaprilat | mismatch |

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
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['tab_3:row1:col1', 'tab_3:row1:col2'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['tab_3:row2:col1', 'tab_3:row2:col2'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['tab_3:row5:col1', 'tab_3:row5:col2'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['tab_3:row4:col1', 'tab_3:row4:col2'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['tab_3:row6:col1', 'tab_3:row6:col2'] |
| C5_dimension_Q83 | pass | [time] |  | ['tab_3:row3:col1', 'tab_3:row3:col2'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 8.31 L/h | ['tab_3:row1:col1', 'tab_3:row1:col2'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 90 L | ['tab_3:row2:col1', 'tab_3:row2:col2'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 40.7 L | ['tab_3:row6:col1', 'tab_3:row6:col2'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=enalapril) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 6 scholar param(s) emitted or defaulted | 6 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.88 (22 of 25 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.88 | cross-check contradicted by a second reader: verdict disputed; agreement 0.88 (22 of 25 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_enalapril/Enalapril_Kechagia2015_reference/Enalapril_Kechagia2015_reference_modelica.zip" download>Enalapril_Kechagia2015_reference_modelica.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_enalapril/Enalapril_Kechagia2015_reference/Enalapril_Kechagia2015_reference_fmi.zip" download>Enalapril_Kechagia2015_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_enalapril/Enalapril_Kechagia2015_reference/Enalapril_Kechagia2015_reference_matlab.zip" download>Enalapril_Kechagia2015_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_enalapril/Enalapril_Kechagia2015_reference/Enalapril_Kechagia2015_reference_matlab_simbio.zip" download>Enalapril_Kechagia2015_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_enalapril/Enalapril_Kechagia2015_reference/Enalapril_Kechagia2015_reference_sbml.zip" download>Enalapril_Kechagia2015_reference_sbml.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_enalapril/Enalapril_Kechagia2015_reference/Enalapril_Kechagia2015_reference_cellml.zip" download>Enalapril_Kechagia2015_reference_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_enalapril/Enalapril_Kechagia2015_reference/Enalapril_Kechagia2015_reference_nlmixr2.zip" download>Enalapril_Kechagia2015_reference_nlmixr2.zip</a> <span class="pk-size">(2.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.3764 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 2808 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 2.5e-06 | kg |
| input | model | `Cl` | 2.308e-06 | m3/s |
| input | model | `VdPerKg` | 0.001286 | m3/kg |
| input | model | `VdpPerKg` | 0.0005814 | m3/kg |
| input | model | `k12` | 7.361e-07 | m3/s |
| input | model | `k21` | 7.361e-07 | m3/s |
| input | model | `ka` | 0.0002583 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Kechagia IA, Kalantzi L, Dokoumetzidis A. Extrapolation of enalapril efficacy from adults to children using pharmacokinetic/pharmacodynamic modelling. The Journal of pharmacy and pharmacology 67(11):1537–1545 (2015). [doi:10.1111/jphp.12471](https://doi.org/10.1111/jphp.12471)

**This record:** Pharmacolibrary, model `Enalapril_Kechagia2015_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_enalapril/Enalapril_Kechagia2015_reference>

```bibtex
@misc{pharmacolibrary_EnalaprilKechagia2015reference,
  title  = {{Pharmacolibrary model Enalapril_Kechagia2015_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_enalapril/Enalapril_Kechagia2015_reference},
  note   = {Parameters from doi:10.1111/jphp.12471},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 2.5 mg, single dose, first-order absorption (ka 0.93 /h, lag 46.8 min, F 1). Doses in the paper: 2.5, 5 mg.

<dbs-fmusim paramsurl="drugs/drug_enalapril/Enalapril_Kechagia2015_reference/Enalapril_Kechagia2015_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_enalapril/Enalapril_Kechagia2015_reference/Enalapril_Kechagia2015_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Enalapril_Kechagia2015_reference_params.json` · controls `Enalapril_Kechagia2015_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Benalapril%5D%20Enalapril_Kechagia2015_reference&amp;body=Drug%3A%20enalapril%0ARecord%3A%20Enalapril_Kechagia2015_reference%0APaper%3A%20Kechagia_2015%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_enalapril%2FEnalapril_Kechagia2015_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 05:42 UTC</sub>
