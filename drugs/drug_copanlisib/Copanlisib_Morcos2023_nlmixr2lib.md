<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;copanlisib&quot;,&quot;href&quot;:&quot;drugs/drug_copanlisib/&quot;},{&quot;label&quot;:&quot;Morcos_2023 \u00b7 nlmixr2lib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Copanlisib_Morcos2023_nlmixr2lib&quot;,&quot;label&quot;:&quot;Morcos_2023_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_copanlisib/Copanlisib_Morcos2023_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Copanlisib_Morcos2023v2_nlmixr2lib_morcos_2023b&quot;,&quot;label&quot;:&quot;Morcos_2023_2_nlmixr2lib_morcos_2023b&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_copanlisib/Copanlisib_Morcos2023v2_nlmixr2lib_morcos_2023b.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# copanlisib — `Copanlisib_Morcos2023_nlmixr2lib`

> ## <span class="pk-badge pk-badge--green" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Reproduces with caveats</span>

<div class="pk-model-meta" hidden drug="copanlisib" model-id="Copanlisib_Morcos2023_nlmixr2lib" status="accepted_with_caveats" stale="false" population="patients with relapsed indolent non-Hodgkin lymphoma" measured-compound="copanlisib" parameterization="mechanistic" topology="3C"></div>

## Citation
Morcos PN, Moss J, Austin R, Hiemeyer F, Zinzani PL, Beckert V et al. Copanlisib population pharmacokinetics from phase I-III studies and exposure-response relationships in combination with rituximab. CPT: pharmacometrics & systems pharmacology 12(11):1666–1686 (2023).
  ·  DOI: [10.1002/psp4.13000](https://doi.org/10.1002/psp4.13000)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Morcos_2023_copanlisib`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Morcos_2023_copanlisib.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at CONMED_ITRACONAZOLE = 0, CONMED_RIFAMPICIN = 0, HEPIMP = 0, REGION_JAPAN = 0, SEXF = 0, STUDY_CHRONOS3 = 0, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve.

## Population and dosing

**Population:** advanced solid tumors, aggressive non-Hodgkin lymphoma, or indolent non-Hodgkin lymphoma (chiefly relapsed follicular lymphoma); one phase I study also enrolled healthy participants alongside hepatic- and renal-impairment cohorts · condition advanced solid tumors, aggressive non-Hodgkin lymphoma, or indolent non-Hodgkin lymphoma (chiefly relapsed follicular lymphoma); one phase I study also enrolled healthy participants alongside hepatic- and renal-impairment cohorts · n = 712.

**Dosing:** iv.

## Model

**Structure:** 3-compartment, IV mammillary model — template `PK_3C`.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

<figure class="pk-models-diagram"><img src="drugs/drug_copanlisib/Copanlisib_Morcos2023_nlmixr2lib/Copanlisib_Morcos2023_nlmixr2lib.svg" alt="Copanlisib_Morcos2023_nlmixr2lib diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_copanlisib v1_copanlisib q_copanlisib v2_copanlisib q2_copanlisib v3_copanlisib"></div>

| label | parameter | value | unit |
|---|---|---|---|
| cl | CL | 22.2 | L/h |
| vc | V1 | 92.1 | L |
| q | Q | 79.3 | L/h |
| vp | V2 | 508 | L |
| q2 | Q2 | 7.34 | L/h |
| vp2 | V3 | 522 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_copanlisib/Copanlisib_Morcos2023_nlmixr2lib/Copanlisib_Morcos2023_nlmixr2lib_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--green" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Reproduces with caveats</span> <span class="pk-badge pk-badge--red" title="re-read by qwen3.8-27b (not confirmed, agreement 0.6). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Reproduces with caveats; the covariate scenarios were not simulated (advisory).**

The base model was simulated, not the covariate effects the record defines.

A second, independent reading of the paper (`qwen3.8-27b`) disagrees on how the model is parameterised: this record has apparent, the second reading mechanistic; it also differs on 9 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| cl | `Q22` · CL | 22.2 | L/h | 6.167e-06 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:cl |
| vc | `Q63` · V1 | 92.1 | L | 0.0921 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vc |
| q | `Q30` · Q | 79.3 | L/h | 2.203e-05 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:q |
| vp | `Q64` · V2 | 508 | L | 0.508 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vp |
| q2 | `Q99` · Q2 | 7.34 | L/h | 2.039e-06 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:q2 |
| vp2 | `Q77` · V3 | 522 | L | 0.522 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vp2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Morcos_2023_copanlisib (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

**Extraction notes:**
- unparsed cell psp413000-tbl-0002:row3:col6 = 'Volume of distribution for compartment 1 for a patient with reference values of covariates e'
- unparsed cell psp413000-tbl-0002:row4:col6 = 'Inter‐compartment clearance for compartments 1 and 2'
- unparsed cell psp413000-tbl-0002:row5:col6 = 'Volume of distribution for compartment 2'
- unparsed cell psp413000-tbl-0002:row6:col6 = 'Inter‐compartment clearance for compartments 1 and 3'
- unparsed cell psp413000-tbl-0002:row7:col6 = 'Volume of distribution for compartment 3'
- unparsed cell psp413000-tbl-0002:row10:col6 = 'Parameter describing influence of study 17067 (CHRONOS‐3) on clearance'
- unparsed cell psp413000-tbl-0002:row11:col6 = 'Parameter describing influence of sex on V1'
- unparsed cell psp413000-tbl-0002:row14:col6 = 'Parameter describing influence of rifampin on V1'
- unparsed cell psp413000-tbl-0002:row20:col6 = 'Variance of exponential inter‐individual variability on V1pop'
- unparsed cell psp413000-tbl-0002:row24:col6 = 'Variance of additive residual error for log‐transformed observations during first 20 min of an infusion'
- unparsed cell psp413000-tbl-0002:row26:col6 = 'Variance of additive residual error for log‐transformed observations in phase I and phase II studies after first 20 min of an infusion'
- unparsed cell psp413000-tbl-0002:row28:col6 = 'Variance of additive residual error for log‐transformed observations in phase III for study 17067 (CHRONOS‐3) after first 20 min of an infusion'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `gpt-6-luna`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `qwen3.8-27b` | not confirmed | 0.6 (15/25 fields) | 10 |

<details><summary>10 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `qwen3.8-27b` | `model.parameterization` | apparent | mechanistic | mismatch |
| `qwen3.8-27b` | `parameters[cl]` |  | 36.3 | only_one_extracted |
| `qwen3.8-27b` | `parameters[clpop]` | 22.2 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[θitracl]` |  | -0.361 | only_one_extracted |
| `qwen3.8-27b` | `parameters[θjapcl].parameter_id` | Q27 | Q900 | mismatch |
| `qwen3.8-27b` | `parameters[θjapcl].rse_percent` | 29.3 |  | mismatch |
| `qwen3.8-27b` | `parameters[θncicl]` |  | -0.192 | only_one_extracted |
| `qwen3.8-27b` | `parameters[θrifcl].rse_percent` | 3.56 |  | mismatch |
| `qwen3.8-27b` | `parameters[θrifv1]` |  | 1.08 | only_one_extracted |
| `qwen3.8-27b` | `parameters[θsexcl]` |  | -0.167 | only_one_extracted |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:cl'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:q'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vc'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vp'] |
| C5_dimension_Q77 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vp2'] |
| C5_dimension_Q99 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:q2'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 22.2 | ['nlmixr2lib:model:cl'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 22.2 L/h | ['nlmixr2lib:model:cl'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 92.1 L | ['nlmixr2lib:model:vc'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 508 L | ['nlmixr2lib:model:vp'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_output_variable |  | pass | C_central (measured=copanlisib) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 3C → PK_3C* | PK_3C |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_nlmixr2lib_auc | reference | pass | 0.154 | 0.1539 | 0.9999 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 6.43 mg and pulse), over the Modelica run |
| T1_nlmixr2lib_cmax | reference | pass | 0.06341 | 0.06341 | 1 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 6.43 mg and pulse), over the Modelica run |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_copanlisib/Copanlisib_Morcos2023_nlmixr2lib/Copanlisib_Morcos2023_nlmixr2lib_modelica.zip" download>Copanlisib_Morcos2023_nlmixr2lib_modelica.zip</a> <span class="pk-size">(3.8 kB)</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_copanlisib/Copanlisib_Morcos2023_nlmixr2lib/Copanlisib_Morcos2023_nlmixr2lib_fmi.zip" download>Copanlisib_Morcos2023_nlmixr2lib_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_3C.fmu" download>PK_3C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_copanlisib/Copanlisib_Morcos2023_nlmixr2lib/Copanlisib_Morcos2023_nlmixr2lib_matlab.zip" download>Copanlisib_Morcos2023_nlmixr2lib_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_copanlisib/Copanlisib_Morcos2023_nlmixr2lib/Copanlisib_Morcos2023_nlmixr2lib_matlab_simbio.zip" download>Copanlisib_Morcos2023_nlmixr2lib_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_copanlisib/Copanlisib_Morcos2023_nlmixr2lib/Copanlisib_Morcos2023_nlmixr2lib_sbml.zip" download>Copanlisib_Morcos2023_nlmixr2lib_sbml.zip</a> <span class="pk-size">(2.8 kB)</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_copanlisib/Copanlisib_Morcos2023_nlmixr2lib/Copanlisib_Morcos2023_nlmixr2lib_cellml.zip" download>Copanlisib_Morcos2023_nlmixr2lib_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_copanlisib/Copanlisib_Morcos2023_nlmixr2lib/Copanlisib_Morcos2023_nlmixr2lib_nlmixr2.zip" download>Copanlisib_Morcos2023_nlmixr2lib_nlmixr2.zip</a> <span class="pk-size">(2.3 kB)</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_3C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.4805 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 6.43e-06 | kg |
| input | model | `Cl` | 6.167e-06 | m3/s |
| input | model | `VdPerKg` | 0.001316 | m3/kg |
| input | model | `Vdp2PerKg` | 0.007457 | m3/kg |
| input | model | `VdpPerKg` | 0.007257 | m3/kg |
| input | model | `k12` | 2.203e-05 | m3/s |
| input | model | `k13` | 2.039e-06 | m3/s |
| input | model | `k21` | 2.203e-05 | m3/s |
| input | model | `k31` | 2.039e-06 | m3/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_3C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Morcos PN, Moss J, Austin R, Hiemeyer F, Zinzani PL, Beckert V et al. Copanlisib population pharmacokinetics from phase I-III studies and exposure-response relationships in combination with rituximab. CPT: pharmacometrics & systems pharmacology 12(11):1666–1686 (2023). [doi:10.1002/psp4.13000](https://doi.org/10.1002/psp4.13000)

**This record:** Pharmacolibrary, model `Copanlisib_Morcos2023_nlmixr2lib`. <https://pharmacolibrary.github.io/#/drugs/drug_copanlisib/Copanlisib_Morcos2023_nlmixr2lib>

```bibtex
@misc{pharmacolibrary_CopanlisibMorcos2023nlmixr2lib,
  title  = {{Pharmacolibrary model Copanlisib_Morcos2023_nlmixr2lib}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_copanlisib/Copanlisib_Morcos2023_nlmixr2lib},
  note   = {Parameters from doi:10.1002/psp4.13000},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 6.43 mg infusion over 10 min, single dose. _The paper's dose was not captured; the default is the WHO ATC DDD 6.43 mg parenteral (L01EM02) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/drug_copanlisib/Copanlisib_Morcos2023_nlmixr2lib/Copanlisib_Morcos2023_nlmixr2lib_params.json" metaurl="assets/fmu/PK_3C.vr.json" wasmurl="assets/fmu/PK_3C.js" controlsurl="drugs/drug_copanlisib/Copanlisib_Morcos2023_nlmixr2lib/Copanlisib_Morcos2023_nlmixr2lib_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_3C` · parameters `Copanlisib_Morcos2023_nlmixr2lib_params.json` · controls `Copanlisib_Morcos2023_nlmixr2lib_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcopanlisib%5D%20Copanlisib_Morcos2023_nlmixr2lib&amp;body=Drug%3A%20copanlisib%0ARecord%3A%20Copanlisib_Morcos2023_nlmixr2lib%0APaper%3A%20Morcos_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_copanlisib%2FCopanlisib_Morcos2023_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-23 11:31 UTC</sub>
