<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D06B&quot;,&quot;href&quot;:&quot;atc/D06B.md&quot;},{&quot;label&quot;:&quot;aciclovir&quot;,&quot;href&quot;:&quot;drugs/drug_aciclovir/&quot;},{&quot;label&quot;:&quot;Maximova_2022 \u00b7 all_patients&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Aciclovir_DAgate2019_reference&quot;,&quot;label&quot;:&quot;DAgate_2019_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_aciclovir/Aciclovir_DAgate2019_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Aciclovir_Maximova2022_all_patients&quot;,&quot;label&quot;:&quot;Maximova_2022_all_patients&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_aciclovir/Aciclovir_Maximova2022_all_patients.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Aciclovir_Maximova2022_final_model&quot;,&quot;label&quot;:&quot;Maximova_2022_final_model&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_aciclovir/Aciclovir_Maximova2022_final_model.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# aciclovir — `Aciclovir_Maximova2022_all_patients`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The model does not reproduce the paper's peak concentration (Cmax) (paper 0.0076, model 0.0263).

<div class="pk-model-meta" hidden drug="aciclovir" model-id="Aciclovir_Maximova2022_all_patients" status="needs_review" stale="false" population="pediatric oncology patients" measured-compound="acyclovir" parameterization="mechanistic" topology="1C"></div>

## Citation
Maximova N, Nisticò D, Luci G, Simeone R, Piscianz E, Segat L et al. Population Pharmacokinetics of Intravenous Acyclovir in Oncologic Pediatric Patients. Frontiers in pharmacology 13:865871 (2022).
  ·  DOI: [10.3389/fphar.2022.865871](https://doi.org/10.3389/fphar.2022.865871)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** pediatric oncology patients · condition hematological malignancies / HSCT · age group child.

**Dosing:** 700, 1400 mg, iv, multiple, every 8 h.

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_aciclovir/Aciclovir_Maximova2022_all_patients/Aciclovir_Maximova2022_all_patients.svg" alt="Aciclovir_Maximova2022_all_patients diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_acyclovir auc_acyclovir v_acyclovir kel_acyclovir t1_2z_acyclovir"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL (L/h) | CL | 14.0 | L/h |
| AUC (hxmg/L) | AUC | 26.0 | h*mg/L |
| V (L) | V | 25.4 | L |
| kel (h−1) | kel | 0.574 | h−1 |
| t1/2 (h) | t1/2z | 1.364 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_aciclovir/Aciclovir_Maximova2022_all_patients/Aciclovir_Maximova2022_all_patients_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.385). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's peak concentration (Cmax) (paper 0.0076, model 0.0263).**

Simulated as the paper dosed it, the model's peak concentration (Cmax) differs from the value the paper reports by more than the tolerance. A reported unit could not be converted (AUC), so that value has no SI equivalent. Extracted — aciclovir: CL 14 L/h, AUC 26 h*mg/L, V 25.4 L, kel 0.574 h−1, t1/2z 1.36 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has acyclovir, the second reading unknown; it also differs on 7 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL (L/h) | `Q22` · CL | 14.0 | L/h | 3.889e-06 | m3/s | l/h | exact (1) | Maximova_2022_table_3:row2:col1, Maximova_2022_table_3:row2:col2 |
| AUC (hxmg/L) | `Q88` · AUC | 26.0 | h*mg/L |  |  | h*mg/L | exact (1) | Maximova_2022_table_3:row3:col1, Maximova_2022_table_3:row3:col2 |
| V (L) | `Q61` · V | 25.4 | L | 0.0254 | m3 | l | exact (1) | Maximova_2022_table_3:row4:col1, Maximova_2022_table_3:row4:col2 |
| kel (h−1) | `Q47` · kel | 0.574 | h−1 | 0.0001594 | 1/s | 1/h | exact (1) | Maximova_2022_table_3:row5:col1, Maximova_2022_table_3:row5:col2 |
| t1/2 (h) | `Q57` · t1/2z | 1.364 | h | 4910 | s | h | half_life_rule (0.95) | Maximova_2022_table_3:row6:col1, Maximova_2022_table_3:row6:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Dose (mg)' — extend the ontology if this is a real PK parameter (source ['Maximova_2022_table_3:row1:col1', 'Maximova_2022_table_3:row1:col2'])
- unit_dimension_unknown: 'hxmg/L' (AUC)
- implicit units: 'AUC (hxmg/L)' → h*mg/L (from the paper text: "The parameter label in the provided list includes the unit '(hxmg/L)' directly next to 'AUC', and the text discusses pla")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=acyclovir
- population split: 'all patients (n = 120)' subgroup of Maximova_2022 (paper reports 2 populations: all patients (n = 120), final model)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- unparsed cell T2:row10:col1 = 'η1 shrinkage'
- unparsed cell T2:row10:col3 = 'η2 shrinkage'
- companion parameter table 3 transcribed (12 record(s), model stage 'final')
- transposed table Maximova_2022_table_4: parameters were across the columns, populations/subgroups down the first column — transposed for parsing
- unparsed cell Maximova_2022_table_4:row0:col2 = '(350.0)'
- unparsed cell Maximova_2022_table_4:row0:col3 = '0.213**'
- unparsed cell Maximova_2022_table_4:row0:col5 = '(350.0)'
- unparsed cell Maximova_2022_table_4:row1:col2 = '(14.1)'
- unparsed cell Maximova_2022_table_4:row1:col3 = '0.440*'
- unparsed cell Maximova_2022_table_4:row1:col5 = '(14.6)'
- unparsed cell Maximova_2022_table_4:row2:col2 = '(23.3)'
- unparsed cell Maximova_2022_table_4:row2:col3 = '0.755**'
- unparsed cell Maximova_2022_table_4:row2:col5 = '(23.9)'
- unparsed cell Maximova_2022_table_4:row3:col2 = '(25.4)'
- unparsed cell Maximova_2022_table_4:row3:col3 = '0.300*'
- unparsed cell Maximova_2022_table_4:row3:col5 = '(28.0)'
- unparsed cell Maximova_2022_table_4:row4:col2 = '(1.237)'
- unparsed cell Maximova_2022_table_4:row4:col3 = '0.924**'
- unparsed cell Maximova_2022_table_4:row4:col5 = '(1.238)'
- companion parameter table 4 transcribed (10 record(s))
- transposed table Maximova_2022_table_5: parameters were across the columns, populations/subgroups down the first column — transposed for parsing
- unparsed cell Maximova_2022_table_5:row0:col1 = '199.2 ± 157.8 (123.0)'
- unparsed cell Maximova_2022_table_5:row0:col2 = '283.1 ± 188.6 (250.0)'
- unparsed cell Maximova_2022_table_5:row0:col3 = '298.5 ± 177.6 (300.0)'
- unparsed cell Maximova_2022_table_5:row1:col1 = '12.5 ± 5.3 (13.3)'
- unparsed cell Maximova_2022_table_5:row1:col2 = '11.74 ± 4.7 (12.5)'
- unparsed cell Maximova_2022_table_5:row1:col3 = '12.3 ± 4.0 (12.3)'
- unparsed cell Maximova_2022_table_5:row2:col1 = '17.4 ± 11.8 (13.1)'
- unparsed cell Maximova_2022_table_5:row2:col2 = '26.7 ± 21.4 (20.0)'
- unparsed cell Maximova_2022_table_5:row2:col3 = '24.3 ± 11.5 (24.4)'
- unparsed cell Maximova_2022_table_5:row3:col1 = '22.5 ± 10.9 (20.2)'
- unparsed cell Maximova_2022_table_5:row3:col2 = '24.4 ± 11.5 (25.5)'
- unparsed cell Maximova_2022_table_5:row3:col3 = '24.4 ± 11.5 (25.5)'
- unparsed cell Maximova_2022_table_5:row4:col1 = '1.310 ± 0.501 (1.100)'
- unparsed cell Maximova_2022_table_5:row4:col2 = '1.533 ± 0.816 (1.425)'
- unparsed cell Maximova_2022_table_5:row4:col3 = '1.441 ± 0.661 (1.319)'
- companion parameter table 5 transcribed (5 record(s))
- LLM selected parameter table(s) 3, 4, 5
- dropped sensitivity-analysis table(s) 2 from the LLM selection — perturbations of a model, not a model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.385 (5/13 fields) | 8 |

<details><summary>8 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl].value` | 2.965 | 1.630 | mismatch |
| `gpt-oss-120b` | `parameters[dose]` |  | 334.0 | only_one_extracted |
| `gpt-oss-120b` | `parameters[egfr_on_cl]` | 0.769 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[kel]` | 0.574 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_egfr]` |  | 0.269 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v].value` | 14.945 | 2.135 | mismatch |
| `gpt-oss-120b` | `screen.dose_compound` | acyclovir | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | acyclovir | unknown | mismatch |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Maximova_2022_table_3:row2:col1', 'Maximova_2022_table_3:row2:col2'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Maximova_2022_table_3:row5:col1', 'Maximova_2022_table_3:row5:col2'] |
| C5_dimension_Q57 | pass | [time] |  | ['Maximova_2022_table_3:row6:col1', 'Maximova_2022_table_3:row6:col2'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Maximova_2022_table_3:row4:col1', 'Maximova_2022_table_3:row4:col2'] |
| C5_dimension_Q88 | pass | [time] * [mass] / [length] ** 3 |  | ['Maximova_2022_table_3:row3:col1', 'Maximova_2022_table_3:row3:col2'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 14 | ['Maximova_2022_table_3:row2:col1', 'Maximova_2022_table_3:row2:col2'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 14 L/h | ['Maximova_2022_table_3:row2:col1', 'Maximova_2022_table_3:row2:col2'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 25.4 L | ['Maximova_2022_table_3:row4:col1', 'Maximova_2022_table_3:row4:col2'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | C_central (measured=acyclovir) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 3 scholar param(s) emitted or defaulted | 3 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_cmax | reference | fail | 0.0076 | 0.02633 | 3.465 | reported 7.6 mg/L→SI vs simulated kg/m3 |
| T1_cmin_ss | reference | skipped | 1 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmin_ss | reference | skipped | 0.85 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_t_half_terminal | reference | skipped |  | 1.197 |  | the transcribed record carries no number for this value |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_aciclovir/Aciclovir_Maximova2022_all_patients/Aciclovir_Maximova2022_all_patients_modelica.zip" download>Aciclovir_Maximova2022_all_patients_modelica.zip</a> <span class="pk-size">(4.3 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_aciclovir/Aciclovir_Maximova2022_all_patients/Aciclovir_Maximova2022_all_patients_fmi.zip" download>Aciclovir_Maximova2022_all_patients_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_1C.fmu" download>PK_1C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_aciclovir/Aciclovir_Maximova2022_all_patients/Aciclovir_Maximova2022_all_patients_matlab.zip" download>Aciclovir_Maximova2022_all_patients_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_aciclovir/Aciclovir_Maximova2022_all_patients/Aciclovir_Maximova2022_all_patients_matlab_simbio.zip" download>Aciclovir_Maximova2022_all_patients_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_aciclovir/Aciclovir_Maximova2022_all_patients/Aciclovir_Maximova2022_all_patients_sbml.zip" download>Aciclovir_Maximova2022_all_patients_sbml.zip</a> <span class="pk-size">(2.6 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_aciclovir/Aciclovir_Maximova2022_all_patients/Aciclovir_Maximova2022_all_patients_cellml.zip" download>Aciclovir_Maximova2022_all_patients_cellml.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_aciclovir/Aciclovir_Maximova2022_all_patients/Aciclovir_Maximova2022_all_patients_nlmixr2.zip" download>Aciclovir_Maximova2022_all_patients_nlmixr2.zip</a> <span class="pk-size">(2.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.2252 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0007 | kg |
| input | model | `Cl` | 3.889e-06 | m3/s |
| input | model | `VdPerKg` | 0.0003629 | m3/kg |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Maximova N, Nisticò D, Luci G, Simeone R, Piscianz E, Segat L et al. Population Pharmacokinetics of Intravenous Acyclovir in Oncologic Pediatric Patients. Frontiers in pharmacology 13:865871 (2022). [doi:10.3389/fphar.2022.865871](https://doi.org/10.3389/fphar.2022.865871)

**This record:** Pharmacolibrary, model `Aciclovir_Maximova2022_all_patients`. <https://pharmacolibrary.github.io/#/drugs/drug_aciclovir/Aciclovir_Maximova2022_all_patients>

```bibtex
@misc{pharmacolibrary_AciclovirMaximova2022allpatients,
  title  = {{Pharmacolibrary model Aciclovir_Maximova2022_all_patients}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_aciclovir/Aciclovir_Maximova2022_all_patients},
  note   = {Parameters from doi:10.3389/fphar.2022.865871},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 700 mg infusion over 10 min, single dose. Doses in the paper: 700, 1400 mg.

<dbs-fmusim paramsurl="drugs/drug_aciclovir/Aciclovir_Maximova2022_all_patients/Aciclovir_Maximova2022_all_patients_params.json" metaurl="assets/fmu/PK_1C.vr.json" wasmurl="assets/fmu/PK_1C.js" controlsurl="drugs/drug_aciclovir/Aciclovir_Maximova2022_all_patients/Aciclovir_Maximova2022_all_patients_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C` · parameters `Aciclovir_Maximova2022_all_patients_params.json` · controls `Aciclovir_Maximova2022_all_patients_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Baciclovir%5D%20Aciclovir_Maximova2022_all_patients&amp;body=Drug%3A%20aciclovir%0ARecord%3A%20Aciclovir_Maximova2022_all_patients%0APaper%3A%20Maximova_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_aciclovir%2FAciclovir_Maximova2022_all_patients%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 22:02 UTC</sub>
