<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Sodium dehydroacetate&quot;,&quot;href&quot;:&quot;drugs/toxin_sodium_dehydroacetate/&quot;},{&quot;label&quot;:&quot;Chen_2021 \u00b7 pop_2&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;SodiumDehydroacetate_Chen2021_pop&quot;,&quot;label&quot;:&quot;Chen_2021_pop&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_sodium_dehydroacetate/SodiumDehydroacetate_Chen2021_pop.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;SodiumDehydroacetate_Chen2021_pop_2&quot;,&quot;label&quot;:&quot;Chen_2021_pop_2&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_sodium_dehydroacetate/SodiumDehydroacetate_Chen2021_pop_2.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;SodiumDehydroacetate_Liu2018_reference&quot;,&quot;label&quot;:&quot;Liu_2018_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_sodium_dehydroacetate/SodiumDehydroacetate_Liu2018_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;SodiumDehydroacetate_Zhang2024_reference&quot;,&quot;label&quot;:&quot;Zhang_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_sodium_dehydroacetate/SodiumDehydroacetate_Zhang2024_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Sodium dehydroacetate — `SodiumDehydroacetate_Chen2021_pop_2`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM popPK screen).">rat</span>

> The model does not reproduce the paper's terminal half-life (paper 60, model 17.7); the model does not reproduce the paper's time of the peak (tmax) (paper 60, model 0.183).

<div class="pk-model-meta" hidden drug="Sodium dehydroacetate" model-id="SodiumDehydroacetate_Chen2021_pop_2" status="needs_review" stale="false" population="male and female Wistar rats" measured-compound="Sodium dehydroacetate" parameterization="mechanistic" topology="1C"></div>

## Citation
Chen X, Hao F, Zhang M, Xiao J, Zhao W, Zhao Z et al. Sex Metabolic Differences and Effects on Blood Coagulation Among Rats Exposed to Sodium Dehydroacetate. Frontiers in pharmacology 12:727084 (2021).
  ·  DOI: [10.3389/fphar.2021.727084](https://doi.org/10.3389/fphar.2021.727084)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** male and female Wistar rats · condition healthy (single gavage dose) · age group adult.

**Dosing:** 14000 mg, oral (gavage), single and multiple.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM popPK screen).

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/toxin_sodium_dehydroacetate/SodiumDehydroacetate_Chen2021_pop_2/SodiumDehydroacetate_Chen2021_pop_2.svg" alt="SodiumDehydroacetate_Chen2021_pop_2 diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_sodium_dehydroacetate tmax_sodium_dehydroacetate cmax_sodium_dehydroacetate auc_sodium_dehydroacetate v_sodium_dehydroacetate cl_sodium_dehydroacetate mrt_sodium_dehydroacetate"></div>

| label | parameter | value | unit |
|---|---|---|---|
| t1/2 (h) | t1/2z | 18.94 | h |
| tmax (h) | tmax | 0.85 | h |
| Cmax (mg/L) | Cmax | 322.19 | mg/L |
| AUC (mg/L*h) | AUC | 7556.82 | mg/L*h |
| Vz (L/kg) | V | 0.51 | L/kg |
| Cl (L/h/kg) | CL | 0.02 | L/h/kg |
| MRT (h) | MRT | 25.59 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_sodium_dehydroacetate/SodiumDehydroacetate_Chen2021_pop_2/SodiumDehydroacetate_Chen2021_pop_2_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--green" title="re-read by gpt-oss-120b (confirmed, agreement 1.0). Primary extraction retained.">cross-checked ✓</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM popPK screen).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's terminal half-life (paper 60, model 17.7); the model does not reproduce the paper's time of the peak (tmax) (paper 60, model 0.183).**

Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's time of the peak (tmax) differs from the value the paper reports by more than the tolerance. Extracted — sodium dehydroacetate: t1/2z 18.9 h, tmax 0.85 h, Cmax 322 mg/L, AUC 7.56e+03 mg/L*h, V 0.51 L/kg, CL 0.02 L/h/kg, MRT 25.6 h.

Independently confirmed by `gpt-oss-120b`.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| t1/2 (h) | `Q57` · t1/2z | 18.94 | h | 6.818e+04 | s | h | half_life_rule (0.95) | T2:row1:col1, Chen_2021_table_4:row1:col2, Chen_2021_table_4:row3:col2, Chen_2021_table_4:row5:col2, Chen_2021_table_4:row7:col2 |
| tmax (h) | `Q56` · tmax | 0.85 | h | 3060 | s | h | exact (1) | T2:row1:col2, Chen_2021_table_4:row1:col3, Chen_2021_table_4:row3:col3, Chen_2021_table_4:row5:col3, Chen_2021_table_4:row7:col3 |
| Cmax (mg/L) | `Q32` · Cmax | 322.19 | mg/L | 0.3222 | kg/m3 | mg/l | exact (1) | T2:row1:col3, Chen_2021_table_4:row1:col4, Chen_2021_table_4:row3:col4, Chen_2021_table_4:row5:col4, Chen_2021_table_4:row7:col4 |
| AUC (mg/L*h) | `Q88` · AUC | 7556.82 | mg/L*h | 2.72e+04 | kg*s/m3 | mg/(h·l) | exact (1) | T2:row1:col4, Chen_2021_table_4:row1:col5, Chen_2021_table_4:row3:col5, Chen_2021_table_4:row5:col5, Chen_2021_table_4:row7:col5 |
| Vz (L/kg) | `Q61` · V | 0.51 | L/kg | 0.0357 | m3 | l/kg | exact (1) | T2:row1:col5, Chen_2021_table_4:row1:col6, Chen_2021_table_4:row3:col6, Chen_2021_table_4:row5:col6, Chen_2021_table_4:row7:col6 |
| Cl (L/h/kg) | `Q22` · CL | 0.02 | L/h/kg | 3.889e-07 | m3/s | l/(h·kg) | exact (1) | T2:row1:col6, Chen_2021_table_4:row1:col7, Chen_2021_table_4:row3:col7, Chen_2021_table_4:row5:col7, Chen_2021_table_4:row7:col7 |
| MRT (h) | `Q53` · MRT | 25.59 | h | 9.212e+04 | s | h | exact (1) | T2:row1:col7 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped value-less row: 'Na-DHA (200 mg/kg) was singly administered to the rats, and blood samples were collected at different time points during 0∼24 h. Pharmacokinetic parameters were analyzed using WinNonlin5.3 software based on the plasma Na-DHA concentration in six male or six female rats, as determined by HPLC.'
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Sodium dehydroacetate
- toxin: 1 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- population split: '♂' subgroup of Chen_2021 (paper reports 2 populations: ♀, ♂)
- molar mass: none found for 'Sodium dehydroacetate' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- transposed table T2: logical view retains original source coordinates
- table Chen_2021_table_4: missing_label
- table Chen_2021_table_4: ragged_grid
- transposed table Chen_2021_table_4: logical view retains original source coordinates
- companion parameter table 4 transcribed (52 record(s))
- LLM selected parameter table(s) 2, 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--green">cross-checked ✓</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | confirmed | 1.0 (11/11 fields) | none |

_All readers agree on the compared fields of this record._

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['T2:row1:col6', 'Chen_2021_table_4:row1:col7', 'Chen_2021_table_4:row3:col7', 'Chen_2021_table_4:row5:col7', 'Chen_2021_table_4:row7:col7'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['T2:row1:col3', 'Chen_2021_table_4:row1:col4', 'Chen_2021_table_4:row3:col4', 'Chen_2021_table_4:row5:col4', 'Chen_2021_table_4:row7:col4'] |
| C5_dimension_Q53 | pass | [time] |  | ['T2:row1:col7'] |
| C5_dimension_Q56 | pass | [time] |  | ['T2:row1:col2', 'Chen_2021_table_4:row1:col3', 'Chen_2021_table_4:row3:col3', 'Chen_2021_table_4:row5:col3', 'Chen_2021_table_4:row7:col3'] |
| C5_dimension_Q57 | pass | [time] |  | ['T2:row1:col1', 'Chen_2021_table_4:row1:col2', 'Chen_2021_table_4:row3:col2', 'Chen_2021_table_4:row5:col2', 'Chen_2021_table_4:row7:col2'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['T2:row1:col5', 'Chen_2021_table_4:row1:col6', 'Chen_2021_table_4:row3:col6', 'Chen_2021_table_4:row5:col6', 'Chen_2021_table_4:row7:col6'] |
| C5_dimension_Q88 | pass | [mass] * [time] / [length] ** 3 |  | ['T2:row1:col4', 'Chen_2021_table_4:row1:col5', 'Chen_2021_table_4:row3:col5', 'Chen_2021_table_4:row5:col5', 'Chen_2021_table_4:row7:col5'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.02 | ['T2:row1:col6', 'Chen_2021_table_4:row1:col7', 'Chen_2021_table_4:row3:col7', 'Chen_2021_table_4:row5:col7', 'Chen_2021_table_4:row7:col7'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 1.4 L/h | ['T2:row1:col6', 'Chen_2021_table_4:row1:col7', 'Chen_2021_table_4:row3:col7', 'Chen_2021_table_4:row5:col7', 'Chen_2021_table_4:row7:col7'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 35.7 L | ['T2:row1:col5', 'Chen_2021_table_4:row1:col6', 'Chen_2021_table_4:row3:col6', 'Chen_2021_table_4:row5:col6', 'Chen_2021_table_4:row7:col6'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | C_central (measured=Sodium dehydroacetate) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 2 scholar param(s) emitted or defaulted | 2 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | pass |  | verdict confirmed; agreement 1.0 (11 of 11 compared fields agree); 1 of 1 reader(s) without a contradiction (gpt-oss-120b) | 1 | a second reader did not contradict the extraction |
| T1_cmax | reference | skipped | 50 | 0.3909 |  | unresolved concentration unit (exp '', sim 'kg/m3') |
| T1_cmax | reference | skipped | 54 | 0.3909 |  | unresolved concentration unit (exp '', sim 'kg/m3') |
| T1_t_half_terminal | reference | fail | 60 | 17.67 | 0.2946 | reported 60.0 →SI vs simulated h |
| T1_tmax | reference | fail | 60 | 0.1833 | 0.0031 | reported 60.0 →SI vs simulated h |
| T1_tmax | reference | fail | 67 | 0.1833 | 0.0027 | reported 67.0 →SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_sodium_dehydroacetate/SodiumDehydroacetate_Chen2021_pop_2/SodiumDehydroacetate_Chen2021_pop_2_modelica.zip" download>SodiumDehydroacetate_Chen2021_pop_2_modelica.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_sodium_dehydroacetate/SodiumDehydroacetate_Chen2021_pop_2/SodiumDehydroacetate_Chen2021_pop_2_fmi.zip" download>SodiumDehydroacetate_Chen2021_pop_2_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_1C.fmu" download>PK_1C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_sodium_dehydroacetate/SodiumDehydroacetate_Chen2021_pop_2/SodiumDehydroacetate_Chen2021_pop_2_matlab.zip" download>SodiumDehydroacetate_Chen2021_pop_2_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_sodium_dehydroacetate/SodiumDehydroacetate_Chen2021_pop_2/SodiumDehydroacetate_Chen2021_pop_2_matlab_simbio.zip" download>SodiumDehydroacetate_Chen2021_pop_2_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_sodium_dehydroacetate/SodiumDehydroacetate_Chen2021_pop_2/SodiumDehydroacetate_Chen2021_pop_2_sbml.zip" download>SodiumDehydroacetate_Chen2021_pop_2_sbml.zip</a> <span class="pk-size">(2.7 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_sodium_dehydroacetate/SodiumDehydroacetate_Chen2021_pop_2/SodiumDehydroacetate_Chen2021_pop_2_cellml.zip" download>SodiumDehydroacetate_Chen2021_pop_2_cellml.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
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
| input | dosing | `adminMass` | 0.014 | kg |
| input | model | `Cl` | 3.889e-07 | m3/s |
| input | model | `VdPerKg` | 0.00051 | m3/kg |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Chen X, Hao F, Zhang M, Xiao J, Zhao W, Zhao Z et al. Sex Metabolic Differences and Effects on Blood Coagulation Among Rats Exposed to Sodium Dehydroacetate. Frontiers in pharmacology 12:727084 (2021). [doi:10.3389/fphar.2021.727084](https://doi.org/10.3389/fphar.2021.727084)

**This record:** Pharmacolibrary, model `SodiumDehydroacetate_Chen2021_pop_2`. <https://pharmacolibrary.github.io/#/drugs/toxin_sodium_dehydroacetate/SodiumDehydroacetate_Chen2021_pop_2>

```bibtex
@misc{pharmacolibrary_SodiumDehydroacetateChen2021pop2,
  title  = {{Pharmacolibrary model SodiumDehydroacetate_Chen2021_pop_2}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_sodium_dehydroacetate/SodiumDehydroacetate_Chen2021_pop_2},
  note   = {Parameters from doi:10.3389/fphar.2021.727084},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 14000 mg infusion over 10 min, single dose. Dose in the paper: 14000 mg.

<dbs-fmusim paramsurl="drugs/toxin_sodium_dehydroacetate/SodiumDehydroacetate_Chen2021_pop_2/SodiumDehydroacetate_Chen2021_pop_2_params.json" metaurl="assets/fmu/PK_1C.vr.json" wasmurl="assets/fmu/PK_1C.js" controlsurl="drugs/toxin_sodium_dehydroacetate/SodiumDehydroacetate_Chen2021_pop_2/SodiumDehydroacetate_Chen2021_pop_2_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C` · parameters `SodiumDehydroacetate_Chen2021_pop_2_params.json` · controls `SodiumDehydroacetate_Chen2021_pop_2_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsodium_dehydroacetate%5D%20SodiumDehydroacetate_Chen2021_pop_2&amp;body=Drug%3A%20sodium_dehydroacetate%0ARecord%3A%20SodiumDehydroacetate_Chen2021_pop_2%0APaper%3A%20Chen_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_sodium_dehydroacetate%2FSodiumDehydroacetate_Chen2021_pop_2%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 12:17 UTC</sub>
