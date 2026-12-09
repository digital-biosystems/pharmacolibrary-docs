<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A01A&quot;,&quot;href&quot;:&quot;atc/A01A.md&quot;},{&quot;label&quot;:&quot;minocycline&quot;,&quot;href&quot;:&quot;drugs/drug_minocycline/&quot;},{&quot;label&quot;:&quot;Athanassa_2025 \u00b7 nlmixr2lib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Minocycline_Athanassa2025_nlmixr2lib&quot;,&quot;label&quot;:&quot;Athanassa_2025_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_minocycline/Minocycline_Athanassa2025_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Minocycline_Pardos2024_reference&quot;,&quot;label&quot;:&quot;Pardos_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_minocycline/Minocycline_Pardos2024_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Minocycline_Tynan2016_reference&quot;,&quot;label&quot;:&quot;Tynan_2016_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_minocycline/Minocycline_Tynan2016_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Aranzana_Climent_2020_highly_resistant_bacteria_count&quot;,&quot;label&quot;:&quot;Aranzana-Climent_2020 \u00b7 highly resistant bacteria count&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_minocycline/pd_Aranzana_Climent_2020_highly_resistant_bacteria_count.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Aranzana_Climent_2020_total_bacteria_count&quot;,&quot;label&quot;:&quot;Aranzana-Climent_2020 \u00b7 total bacteria count&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_minocycline/pd_Aranzana_Climent_2020_total_bacteria_count.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# minocycline — `Minocycline_Athanassa2025_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The model does not reproduce the paper's terminal half-life (paper 19.4, model 19.4); the model does not reproduce the paper's peak concentration (Cmax) (+1 more).

<div class="pk-model-meta" hidden drug="minocycline" model-id="Minocycline_Athanassa2025_nlmixr2lib" status="needs_review" stale="false" population="critically ill adult patients with ventilator-associated pneumonia" measured-compound="minocycline" parameterization="apparent" topology="1C"></div>

## Citation
Athanassa Z, Papakyriakopoulou P, Marquez Megias S, Saitani EM, Manioudaki S, Dimoula K et al. Population pharmacokinetic model of oral minocycline in critically ill adult patients with ventilator-associated pneumonia. The Journal of antimicrobial chemotherapy 80(5):1420–1426 (2025).
  ·  DOI: [10.1093/jac/dkaf090](https://doi.org/10.1093/jac/dkaf090)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Athanassa_2025_minocycline`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Athanassa_2025_minocycline.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve.

## Population and dosing

**Population:** Critically ill mechanically-ventilated ICU adults with ventilator-associated pneumonia caused by multidrug-resistant Acinetobacter baumannii; median SOFA score 9 (IQR 8-10) at admission; 84% admitted for COVID-19 infection; VAP diagnosed after a median ICU stay of 16 days · condition Critically ill mechanically-ventilated ICU adults with ventilator-associated pneumonia caused by multidrug-resistant Acinetobacter baumannii; median SOFA score 9 (IQR 8-10) at admission; 84% admitted for COVID-19 infection; VAP diagnosed after a median ICU stay of 16 days · n = 24.

**Dosing:** oral.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CL/F, V1/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 3 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

<figure class="pk-models-diagram"><img src="drugs/drug_minocycline/Minocycline_Athanassa2025_nlmixr2lib/Minocycline_Athanassa2025_nlmixr2lib.svg" alt="Minocycline_Athanassa2025_nlmixr2lib diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_minocycline v1_f_minocycline kabs_minocycline"></div>

| label | parameter | value | unit |
|---|---|---|---|
| cl | CL/F | 6.55 | L/h |
| vc | V1/F | 183.3 | L |
| ka | kabs | 1.66 | 1/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_minocycline/Minocycline_Athanassa2025_nlmixr2lib/Minocycline_Athanassa2025_nlmixr2lib_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.714). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's terminal half-life (paper 19.4, model 19.4); the model does not reproduce the paper's peak concentration (Cmax) (+1 more).**

Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's peak concentration (Cmax) differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's time of the peak (tmax) differs from the value the paper reports by more than the tolerance. Extracted — minocycline: CL/F 6.55 L/h, V1/F 183 L, kabs 1.66 1/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has minocycline, the second reading unknown; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| cl | `Q27` · CL/F | 6.55 | L/h | 1.819e-06 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:cl |
| vc | `Q290` · V1/F | 183.3 | L | 0.1833 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vc |
| ka | `Q49` · kabs | 1.66 | 1/h | 0.0004611 | 1/s | 1/h | nlmixr2lib_name (1) | nlmixr2lib:model:ka |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- imported from nlmixr2lib model Athanassa_2025_minocycline (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

**Extraction notes:**
- unparsed cell dkaf090-T2:row2:col1 = '6.55 (17.2%)'
- unparsed cell dkaf090-T2:row2:col3 = '6.48 (22.6%)'
- unparsed cell dkaf090-T2:row3:col1 = '183.3 (25.9%)'
- unparsed cell dkaf090-T2:row3:col3 = '183.4 (34.6%)'
- unparsed cell dkaf090-T2:row4:col1 = '1.66 (41.9%)'
- unparsed cell dkaf090-T2:row4:col3 = '1.61 (47.2%)'
- unparsed cell dkaf090-T2:row5:col1 = '0.59 (23.8%)'
- unparsed cell dkaf090-T2:row5:col2 = '64% (16.9%)'
- unparsed cell dkaf090-T2:row5:col3 = '0.57 (48.7%)'
- unparsed cell dkaf090-T2:row6:col1 = '1.16 (16.4%)'
- unparsed cell dkaf090-T2:row6:col2 = '116% (−2.7%)'
- unparsed cell dkaf090-T2:row6:col3 = '1.13 (19.3%)'
- unparsed cell dkaf090-T2:row7:col1 = '0.616 (5.9%)'
- unparsed cell dkaf090-T2:row7:col3 = '0.612 (6.9%)'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.714 (5/7 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `screen.dose_compound` | minocycline | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | minocycline | unknown | mismatch |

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
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:cl'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vc'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['nlmixr2lib:model:ka'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 6.55 L/h | ['nlmixr2lib:model:cl'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 183 L | ['nlmixr2lib:model:vc'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=minocycline) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 3 scholar param(s) emitted or defaulted | 3 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_cmax | reference | skipped |  | 5.014e-06 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | skipped |  | 5.014e-06 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | fail | 0.00123 | 5.014e-06 | 0.0041 | reported 1.23 mg/L→SI vs simulated kg/m3 |
| T1_cmax | reference | skipped |  | 5.014e-06 |  | the transcribed record carries no number for this value |
| T1_nlmixr2lib_auc | reference | pass | 0.1505 | 0.1505 | 0.9998 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 1 mg and pulse), over the Modelica run |
| T1_nlmixr2lib_cmax | reference | pass | 0.005013 | 0.005014 | 1 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 1 mg and pulse), over the Modelica run |
| T1_t_half_terminal | reference | pass | 19.4 | 19.39 | 0.9993 | reported 19.4 h→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 0.42 | 19.39 | 46.16 | reported 0.42 h→SI vs simulated h |
| T1_tmax | reference | pass | 2 | 2.405 | 1.202 | reported 2.0 h→SI vs simulated h |
| T1_tmax | reference | fail | 1 | 2.405 | 2.405 | reported 1.0 h→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_minocycline/Minocycline_Athanassa2025_nlmixr2lib/Minocycline_Athanassa2025_nlmixr2lib_modelica.zip" download>Minocycline_Athanassa2025_nlmixr2lib_modelica.zip</a> <span class="pk-size">(4.2 kB)</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_minocycline/Minocycline_Athanassa2025_nlmixr2lib/Minocycline_Athanassa2025_nlmixr2lib_fmi.zip" download>Minocycline_Athanassa2025_nlmixr2lib_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_minocycline/Minocycline_Athanassa2025_nlmixr2lib/Minocycline_Athanassa2025_nlmixr2lib_matlab.zip" download>Minocycline_Athanassa2025_nlmixr2lib_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_minocycline/Minocycline_Athanassa2025_nlmixr2lib/Minocycline_Athanassa2025_nlmixr2lib_matlab_simbio.zip" download>Minocycline_Athanassa2025_nlmixr2lib_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_minocycline/Minocycline_Athanassa2025_nlmixr2lib/Minocycline_Athanassa2025_nlmixr2lib_sbml.zip" download>Minocycline_Athanassa2025_nlmixr2lib_sbml.zip</a> <span class="pk-size">(2.8 kB)</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_minocycline/Minocycline_Athanassa2025_nlmixr2lib/Minocycline_Athanassa2025_nlmixr2lib_cellml.zip" download>Minocycline_Athanassa2025_nlmixr2lib_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_minocycline/Minocycline_Athanassa2025_nlmixr2lib/Minocycline_Athanassa2025_nlmixr2lib_nlmixr2.zip" download>Minocycline_Athanassa2025_nlmixr2lib_nlmixr2.zip</a> <span class="pk-size">(2.3 kB)</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.4575 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-06 | kg |
| input | model | `Cl` | 1.819e-06 | m3/s |
| input | model | `VdPerKg` | 0.002619 | m3/kg |
| input | model | `ka` | 0.0004611 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Athanassa Z, Papakyriakopoulou P, Marquez Megias S, Saitani EM, Manioudaki S, Dimoula K et al. Population pharmacokinetic model of oral minocycline in critically ill adult patients with ventilator-associated pneumonia. The Journal of antimicrobial chemotherapy 80(5):1420–1426 (2025). [doi:10.1093/jac/dkaf090](https://doi.org/10.1093/jac/dkaf090)

**This record:** Pharmacolibrary, model `Minocycline_Athanassa2025_nlmixr2lib`. <https://pharmacolibrary.github.io/#/drugs/drug_minocycline/Minocycline_Athanassa2025_nlmixr2lib>

```bibtex
@misc{pharmacolibrary_MinocyclineAthanassa2025nlmixr2lib,
  title  = {{Pharmacolibrary model Minocycline_Athanassa2025_nlmixr2lib}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_minocycline/Minocycline_Athanassa2025_nlmixr2lib},
  note   = {Parameters from doi:10.1093/jac/dkaf090},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 1 mg, single dose, first-order absorption (ka 1.66 /h, F 1). _The paper's dose was not captured; the default is the WHO ATC DDD 1 mg oral (A01AB23) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/drug_minocycline/Minocycline_Athanassa2025_nlmixr2lib/Minocycline_Athanassa2025_nlmixr2lib_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/drug_minocycline/Minocycline_Athanassa2025_nlmixr2lib/Minocycline_Athanassa2025_nlmixr2lib_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `Minocycline_Athanassa2025_nlmixr2lib_params.json` · controls `Minocycline_Athanassa2025_nlmixr2lib_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bminocycline%5D%20Minocycline_Athanassa2025_nlmixr2lib&amp;body=Drug%3A%20minocycline%0ARecord%3A%20Minocycline_Athanassa2025_nlmixr2lib%0APaper%3A%20Athanassa_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_minocycline%2FMinocycline_Athanassa2025_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-04 02:12 UTC</sub>
