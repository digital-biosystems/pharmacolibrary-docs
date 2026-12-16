<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;P02B&quot;,&quot;href&quot;:&quot;atc/P02B.md&quot;},{&quot;label&quot;:&quot;praziquantel&quot;,&quot;href&quot;:&quot;drugs/drug_praziquantel/&quot;},{&quot;label&quot;:&quot;Bustinduy_2016 \u00b7 nlmixr2lib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Praziquantel_Bustinduy2016_nlmixr2lib&quot;,&quot;label&quot;:&quot;Bustinduy_2016_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_praziquantel/Praziquantel_Bustinduy2016_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Praziquantel_Bustinduy2016_mean&quot;,&quot;label&quot;:&quot;Bustinduy_2016_mean&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_praziquantel/Praziquantel_Bustinduy2016_mean.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Praziquantel_Bustinduy2016_median&quot;,&quot;label&quot;:&quot;Bustinduy_2016_median&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_praziquantel/Praziquantel_Bustinduy2016_median.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# praziquantel — `Praziquantel_Bustinduy2016_nlmixr2lib`

> ## <span class="pk-badge pk-badge--blue">Simulated</span>

<div class="pk-model-meta" hidden drug="praziquantel" model-id="Praziquantel_Bustinduy2016_nlmixr2lib" status="simulated" stale="false" population="" measured-compound="praziquantel" parameterization="apparent" topology="2C"></div>

## Citation
Bustinduy AL, Waterhouse D, de Sousa-Figueiredo JC, Roberts SA, Atuhaire A, Van Dam GJ et al. Population Pharmacokinetics and Pharmacodynamics of Praziquantel in Ugandan Children with Intestinal Schistosomiasis: Higher Dosages Are Required for Maximal Efficacy. mBio 7(4) (2016).
  ·  DOI: [10.1128/mBio.00227-16](https://doi.org/10.1128/mBio.00227-16)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Bustinduy_2016_praziquantel`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Bustinduy_2016_praziquantel.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** Egg-patent Schistosoma mansoni intestinal schistosomiasis in a hyperendemic setting. Baseline intensity by Kato-Katz: heavy (&gt;400 epg) 23 children, medium (100-399 epg) 17, light (1-100 epg) 19, and 1 child egg-negative but CCA-positive. Arithmetic mean baseline egg count 950.4 epg (40 mg/kg arm) an · condition Egg-patent Schistosoma mansoni intestinal schistosomiasis in a hyperendemic setting. Baseline intensity by Kato-Katz: heavy (&gt;400 epg) 23 children, medium (100-399 epg) 17, light (1-100 epg) 19, and 1 child egg-negative but CCA-positive. Arithmetic mean baseline egg count 950.4 epg (40 mg/kg arm) an · n = 59.

**Dosing:** oral.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F, Q/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 mapped to a Modelica template; the nlmixr2lib model has 7 estimated parameters (listed under Parameters).  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_praziquantel/Praziquantel_Bustinduy2016_nlmixr2lib/Praziquantel_Bustinduy2016_nlmixr2lib.svg" alt="Praziquantel_Bustinduy2016_nlmixr2lib diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_f_praziquantel v1_f_praziquantel q_f_praziquantel v2_f_praziquantel kabs_praziquantel tlag_praziquantel"></div>

| label | parameter | value | unit |
|---|---|---|---|
| cl | CL/F | 608.02 | L/h |
| vc | V1/F | 473.97 | L |
| q | Q/F | 12275.8 | L/h |
| vp | V2/F | 368.643 | L |
| ka | kabs | 14.89 | 1/h |
| tlag | tlag | 1.94 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_praziquantel/Praziquantel_Bustinduy2016_nlmixr2lib/Praziquantel_Bustinduy2016_nlmixr2lib_provenance.json" list="off"></dbs-provenance></details>

### Parameters of the nlmixr2lib model

Every fixed effect of `Bustinduy_2016_praziquantel` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `lcl` | 608 | L/h | log (shown back-transformed) |  |  |
| `lfdepot` | 1 |  | log (shown back-transformed) | yes |  |
| `lk12` | 25.9 | 1/h | log (shown back-transformed) |  | 72.92 |
| `lk21` | 33.3 | 1/h | log (shown back-transformed) |  | 78.32 |
| `lka` | 14.89 | 1/h | log (shown back-transformed) |  |  |
| `ltlag` | 1.94 | h | log (shown back-transformed) |  |  |
| `lvc` | 474 | L | log (shown back-transformed) |  |  |


## Compared with the nlmixr2lib model

This pipeline also extracted this paper: record [`Praziquantel_Bustinduy2016_median`](drugs/drug_praziquantel/Praziquantel_Bustinduy2016_median.md). Its Modelica model is compared with this nlmixr2lib model's rxode2 solve.

**Verdict: Disagrees** — simulations differ by more than 10% (Cmax ratio 1.433, AUC ratio 0.894).  
_Cmax or AUC differs by more than 10 %. The record needs review: either this pipeline's extraction or the nlmixr2lib model is wrong, or they describe different subjects._

| | this pipeline | nlmixr2lib | ratio |
|---|---|---|---|
| Cmax (mg/L) | 3.998 | 2.79 | 1.433 |
| AUC (mg·h/L) | 4.132 | 4.622 | 0.8939 |

<sub>Dose 2800 mg, over 24 h; pass within 2%, fail beyond 10%.</sub>

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 677.59 liter/h | 608.02 L/h | 1.114 | ✗ |
| V1 | 503.90 liter | 473.97 L | 1.063 | ✗ |
| Q | — | 12275.8 L/h | — | nlmixr2lib only |
| V2 | — | 368.643 L | — | nlmixr2lib only |
| ka | 9.88 h−1 | 14.89 1/h | 0.6635 | ✗ |
| tlag | 1.67 h | 1.94 h | 0.8608 | ✗ |
| k12 | 22.28 h−1 | — | — | pipeline only |
| k21 | 25.71 h−1 | — | — | pipeline only |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--blue">Simulated</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Reproduces paper: every check that could be run on this record passed.**

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| cl | `Q27` · CL/F | 608.02 | L/h | 0.0001689 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:cl |
| vc | `Q290` · V1/F | 473.97 | L | 0.474 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vc |
| q | `Q69` · Q/F | 12275.8 | L/h | 0.00341 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:q |
| vp | `Q82` · V2/F | 368.643 | L | 0.3686 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vp |
| ka | `Q49` · kabs | 14.89 | 1/h | 0.004136 | 1/s | 1/h | nlmixr2lib_name (1) | nlmixr2lib:model:ka |
| tlag | `Q83` · tlag | 1.94 | h | 6984 | s | h | nlmixr2lib_name (1) | nlmixr2lib:model:tlag |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- imported from nlmixr2lib model Bustinduy_2016_praziquantel (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

## Validation

**Import checks (closed-form rules on the imported values):**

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
| C9_phys_window_Q27 | pass | clearance within physiological range | 608 L/h | ['nlmixr2lib:model:cl'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 474 L | ['nlmixr2lib:model:vc'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 369 L | ['nlmixr2lib:model:vp'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=praziquantel) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 6 scholar param(s) emitted or defaulted | 6 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_nlmixr2lib_auc | reference | pass | 4.952 | 4.934 | 0.9962 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 3000 mg and pulse), over the Modelica run |
| T1_nlmixr2lib_cmax | reference | pass | 2.989 | 3.006 | 1.006 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 3000 mg and pulse), over the Modelica run |
| T1_t_half_terminal | reference | skipped |  | 0.9672 |  | the transcribed record carries no number for this value |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_praziquantel/Praziquantel_Bustinduy2016_nlmixr2lib/Praziquantel_Bustinduy2016_nlmixr2lib_modelica.zip" download>Praziquantel_Bustinduy2016_nlmixr2lib_modelica.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_praziquantel/Praziquantel_Bustinduy2016_nlmixr2lib/Praziquantel_Bustinduy2016_nlmixr2lib_fmi.zip" download>Praziquantel_Bustinduy2016_nlmixr2lib_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_praziquantel/Praziquantel_Bustinduy2016_nlmixr2lib/Praziquantel_Bustinduy2016_nlmixr2lib_matlab.zip" download>Praziquantel_Bustinduy2016_nlmixr2lib_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_praziquantel/Praziquantel_Bustinduy2016_nlmixr2lib/Praziquantel_Bustinduy2016_nlmixr2lib_matlab_simbio.zip" download>Praziquantel_Bustinduy2016_nlmixr2lib_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_praziquantel/Praziquantel_Bustinduy2016_nlmixr2lib/Praziquantel_Bustinduy2016_nlmixr2lib_sbml.zip" download>Praziquantel_Bustinduy2016_nlmixr2lib_sbml.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_praziquantel/Praziquantel_Bustinduy2016_nlmixr2lib/Praziquantel_Bustinduy2016_nlmixr2lib_cellml.zip" download>Praziquantel_Bustinduy2016_nlmixr2lib_cellml.zip</a> <span class="pk-size">(3.6 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_praziquantel/Praziquantel_Bustinduy2016_nlmixr2lib/Praziquantel_Bustinduy2016_nlmixr2lib_nlmixr2.zip" download>Praziquantel_Bustinduy2016_nlmixr2lib_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.3124 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 6984 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.003 | kg |
| input | model | `Cl` | 0.0001689 | m3/s |
| input | model | `VdPerKg` | 0.006771 | m3/kg |
| input | model | `VdpPerKg` | 0.005266 | m3/kg |
| input | model | `k12` | 0.00341 | m3/s |
| input | model | `k21` | 0.00341 | m3/s |
| input | model | `ka` | 0.004136 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Bustinduy AL, Waterhouse D, de Sousa-Figueiredo JC, Roberts SA, Atuhaire A, Van Dam GJ et al. Population Pharmacokinetics and Pharmacodynamics of Praziquantel in Ugandan Children with Intestinal Schistosomiasis: Higher Dosages Are Required for Maximal Efficacy. mBio 7(4) (2016). [doi:10.1128/mBio.00227-16](https://doi.org/10.1128/mBio.00227-16)

**This record:** Pharmacolibrary, model `Praziquantel_Bustinduy2016_nlmixr2lib`. <https://pharmacolibrary.github.io/#/drugs/drug_praziquantel/Praziquantel_Bustinduy2016_nlmixr2lib>

```bibtex
@misc{pharmacolibrary_PraziquantelBustinduy2016nlmixr2lib,
  title  = {{Pharmacolibrary model Praziquantel_Bustinduy2016_nlmixr2lib}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_praziquantel/Praziquantel_Bustinduy2016_nlmixr2lib},
  note   = {Parameters from doi:10.1128/mBio.00227-16},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 3000 mg, single dose, first-order absorption (ka 14.9 /h, lag 116 min, F 1). _The paper's dose was not captured; the default is the WHO ATC DDD 3000 mg oral (P02BA01) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/drug_praziquantel/Praziquantel_Bustinduy2016_nlmixr2lib/Praziquantel_Bustinduy2016_nlmixr2lib_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_praziquantel/Praziquantel_Bustinduy2016_nlmixr2lib/Praziquantel_Bustinduy2016_nlmixr2lib_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Praziquantel_Bustinduy2016_nlmixr2lib_params.json` · controls `Praziquantel_Bustinduy2016_nlmixr2lib_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpraziquantel%5D%20Praziquantel_Bustinduy2016_nlmixr2lib&amp;body=Drug%3A%20praziquantel%0ARecord%3A%20Praziquantel_Bustinduy2016_nlmixr2lib%0APaper%3A%20Bustinduy_2016%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_praziquantel%2FPraziquantel_Bustinduy2016_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
