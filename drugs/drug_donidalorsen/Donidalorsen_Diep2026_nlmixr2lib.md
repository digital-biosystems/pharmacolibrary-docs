<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B06A&quot;,&quot;href&quot;:&quot;atc/B06A.md&quot;},{&quot;label&quot;:&quot;donidalorsen&quot;,&quot;href&quot;:&quot;drugs/drug_donidalorsen/&quot;},{&quot;label&quot;:&quot;Diep_2026 \u00b7 nlmixr2lib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Donidalorsen_Diep2026_nlmixr2lib&quot;,&quot;label&quot;:&quot;Diep_2026_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_donidalorsen/Donidalorsen_Diep2026_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# donidalorsen — `Donidalorsen_Diep2026_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

> The model does not reproduce the paper's peak concentration (Cmax); the covariate scenarios were not simulated.

<div class="pk-model-meta" hidden drug="donidalorsen" model-id="Donidalorsen_Diep2026_nlmixr2lib" status="needs_review" stale="false" population="" measured-compound="donidalorsen" parameterization="apparent" topology="2C"></div>

## Citation
Diep JK, Liu M, Singh P, Dorow S, Cohn DM, Bordone L et al. Population Pharmacokinetic/Pharmacodynamic Modeling of Donidalorsen, an Antisense Oligonucleotide in Development for Prophylaxis of Hereditary Angioedema. CPT: pharmacometrics & systems pharmacology 15(2):e70206 (2026).
  ·  DOI: [10.1002/psp4.70206](https://doi.org/10.1002/psp4.70206)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Diep_2026_donidalorsen`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Diep_2026_donidalorsen.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at DEVICE_AI = 0, DIS_HAE = 0, INJSITE_ARM = 0, WT = 70, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** Pooled adult and adolescent patients with hereditary angioedema (HAE-C1INH-Type1, HAE-C1INH-Type2, or HAE-nC1INH) together with healthy volunteers across the phase 1 to phase 3 program for donidalorsen. · condition Pooled adult and adolescent patients with hereditary angioedema (HAE-C1INH-Type1, HAE-C1INH-Type2, or HAE-nC1INH) together with healthy volunteers across the phase 1 to phase 3 program for donidalorsen. · n = 177.

**Dosing:** oral.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F, Q/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 mapped to a Modelica template; the nlmixr2lib model has 19 estimated parameters (listed under Parameters).  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_donidalorsen/Donidalorsen_Diep2026_nlmixr2lib/Donidalorsen_Diep2026_nlmixr2lib.svg" alt="Donidalorsen_Diep2026_nlmixr2lib diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_donidalorsen cl_f_donidalorsen v1_f_donidalorsen q_f_donidalorsen v2_f_donidalorsen"></div>

| label | parameter | value | unit |
|---|---|---|---|
| ka | kabs | 0.952 | 1/h |
| cl | CL/F | 12.8 | L/h |
| vc | V1/F | 69.8 | L |
| q | Q/F | 2.58 | L/h |
| vp | V2/F | 1840 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_donidalorsen/Donidalorsen_Diep2026_nlmixr2lib/Donidalorsen_Diep2026_nlmixr2lib_provenance.json" list="off"></dbs-provenance></details>

### Parameters of the nlmixr2lib model

Every fixed effect of `Diep_2026_donidalorsen` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | IIV (CV%) |
|---|---|---|---|---|
| `e_device_ai_ka` | 0.262 |  | as estimated |  |
| `e_dis_hae_ic50` | 0.77 |  | as estimated |  |
| `e_dis_hae_q` | -0.261 |  | as estimated |  |
| `e_dis_hae_rbase` | -0.132 |  | as estimated |  |
| `e_dis_hae_vc` | 0.426 |  | as estimated |  |
| `e_injsite_arm_ka` | -0.338 |  | as estimated |  |
| `e_wt_cl` | 1.52 |  | as estimated |  |
| `e_wt_q` | 1.79 |  | as estimated |  |
| `e_wt_vc` | 2.34 |  | as estimated |  |
| `e_wt_vp` | 1.6 |  | as estimated |  |
| `imax` | 0.992 |  | as estimated |  |
| `lcl` | 12.8 | L/h | log (shown back-transformed) |  |
| `lic50` | 0.158 | ng/mL | log (shown back-transformed) | 83.1 |
| `lka` | 0.952 | 1/h | log (shown back-transformed) |  |
| `lkout` | 0.00266 | 1/h | log (shown back-transformed) | 36.6 |
| `lq` | 2.58 | L/h | log (shown back-transformed) |  |
| `lrbase` | 139 | mg/L | log (shown back-transformed) | 25.9 |
| `lvc` | 69.8 | L | log (shown back-transformed) |  |
| `lvp` | 1840 | L | log (shown back-transformed) |  |


## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's peak concentration (Cmax); the covariate scenarios were not simulated.**

Simulated as the paper dosed it, the model's peak concentration (Cmax) differs from the value the paper reports by more than the tolerance. The base model was simulated, not the covariate effects the record defines. Extracted — donidalorsen: kabs 0.952 1/h, CL/F 12.8 L/h, V1/F 69.8 L, Q/F 2.58 L/h, V2/F 1.84e+03 L.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| ka | `Q49` · kabs | 0.952 | 1/h | 0.0002644 | 1/s | 1/h | nlmixr2lib_llm_read (1) | nlmixr2lib:model:ka |
| cl | `Q27` · CL/F | 12.8 | L/h | 3.556e-06 | m3/s | L/h | nlmixr2lib_llm_read (1) | nlmixr2lib:model:cl |
| vc | `Q290` · V1/F | 69.8 | L | 0.0698 | m3 | L | nlmixr2lib_llm_read (1) | nlmixr2lib:model:vc |
| q | `Q69` · Q/F | 2.58 | L/h | 7.167e-07 | m3/s | L/h | nlmixr2lib_llm_read (1) | nlmixr2lib:model:q |
| vp | `Q82` · V2/F | 1840 | L | 1.84 | m3 | L | nlmixr2lib_llm_read (1) | nlmixr2lib:model:vp |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- imported from nlmixr2lib model Diep_2026_donidalorsen (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates
- structure and parameter roles read by an LLM (ollama:glm-5.3) from the nlmixr2lib model code and confirmed by rules against the model and its rxode2 solve (pk.nlmixr2_read K1–K6)

## Validation

**Import checks (closed-form rules on the imported values):**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass |  |  | ['nlmixr2lib:model:cl'] |
| C5_dimension_Q290 | pass |  |  | ['nlmixr2lib:model:vc'] |
| C5_dimension_Q49 | pass |  |  | ['nlmixr2lib:model:ka'] |
| C5_dimension_Q69 | pass |  |  | ['nlmixr2lib:model:q'] |
| C5_dimension_Q82 | pass |  |  | ['nlmixr2lib:model:vp'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 12.8 L/h | ['nlmixr2lib:model:cl'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 69.8 L | ['nlmixr2lib:model:vc'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 1.84e+03 L | ['nlmixr2lib:model:vp'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=donidalorsen) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_cmax | reference | skipped |  | 0.0009219 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | skipped |  | 0.0009219 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | skipped |  | 0.0009219 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | fail | 0.000277 | 0.0009219 | 3.328 | reported 277.0 ng/mL→SI vs simulated kg/m3 |
| T1_cmax | reference | pass | 0.000868 | 0.0009219 | 1.062 | reported 868.0 ng/mL→SI vs simulated kg/m3 |
| T1_cmin_ss | reference | skipped | 0.573 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_cmin_ss | reference | skipped | 1.18 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_nlmixr2lib_auc | reference | pass | 6.481 | 6.479 | 0.9998 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 100 mg and pulse), over the Modelica run |
| T1_nlmixr2lib_cmax | reference | pass | 0.9218 | 0.9219 | 1 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 100 mg and pulse), over the Modelica run |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_donidalorsen/Donidalorsen_Diep2026_nlmixr2lib/Donidalorsen_Diep2026_nlmixr2lib_modelica.zip" download>Donidalorsen_Diep2026_nlmixr2lib_modelica.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_donidalorsen/Donidalorsen_Diep2026_nlmixr2lib/Donidalorsen_Diep2026_nlmixr2lib_fmi.zip" download>Donidalorsen_Diep2026_nlmixr2lib_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_donidalorsen/Donidalorsen_Diep2026_nlmixr2lib/Donidalorsen_Diep2026_nlmixr2lib_matlab.zip" download>Donidalorsen_Diep2026_nlmixr2lib_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_donidalorsen/Donidalorsen_Diep2026_nlmixr2lib/Donidalorsen_Diep2026_nlmixr2lib_matlab_simbio.zip" download>Donidalorsen_Diep2026_nlmixr2lib_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_donidalorsen/Donidalorsen_Diep2026_nlmixr2lib/Donidalorsen_Diep2026_nlmixr2lib_sbml.zip" download>Donidalorsen_Diep2026_nlmixr2lib_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_donidalorsen/Donidalorsen_Diep2026_nlmixr2lib/Donidalorsen_Diep2026_nlmixr2lib_cellml.zip" download>Donidalorsen_Diep2026_nlmixr2lib_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_donidalorsen/Donidalorsen_Diep2026_nlmixr2lib/Donidalorsen_Diep2026_nlmixr2lib_nlmixr2.zip" download>Donidalorsen_Diep2026_nlmixr2lib_nlmixr2.zip</a> <span class="pk-size">(2.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0001 | kg |
| input | model | `Cl` | 3.556e-06 | m3/s |
| input | model | `VdPerKg` | 0.0009971 | m3/kg |
| input | model | `VdpPerKg` | 0.02629 | m3/kg |
| input | model | `k12` | 7.167e-07 | m3/s |
| input | model | `k21` | 7.167e-07 | m3/s |
| input | model | `ka` | 0.0002644 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Diep JK, Liu M, Singh P, Dorow S, Cohn DM, Bordone L et al. Population Pharmacokinetic/Pharmacodynamic Modeling of Donidalorsen, an Antisense Oligonucleotide in Development for Prophylaxis of Hereditary Angioedema. CPT: pharmacometrics & systems pharmacology 15(2):e70206 (2026). [doi:10.1002/psp4.70206](https://doi.org/10.1002/psp4.70206)

**This record:** Pharmacolibrary, model `Donidalorsen_Diep2026_nlmixr2lib`. <https://pharmacolibrary.github.io/#/drugs/drug_donidalorsen/Donidalorsen_Diep2026_nlmixr2lib>

```bibtex
@misc{pharmacolibrary_DonidalorsenDiep2026nlmixr2lib,
  title  = {{Pharmacolibrary model Donidalorsen_Diep2026_nlmixr2lib}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_donidalorsen/Donidalorsen_Diep2026_nlmixr2lib},
  note   = {Parameters from doi:10.1002/psp4.70206},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 100 mg, single dose, first-order absorption (ka 0.952 /h, F 1). _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/drug_donidalorsen/Donidalorsen_Diep2026_nlmixr2lib/Donidalorsen_Diep2026_nlmixr2lib_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_donidalorsen/Donidalorsen_Diep2026_nlmixr2lib/Donidalorsen_Diep2026_nlmixr2lib_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Donidalorsen_Diep2026_nlmixr2lib_params.json` · controls `Donidalorsen_Diep2026_nlmixr2lib_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdonidalorsen%5D%20Donidalorsen_Diep2026_nlmixr2lib&amp;body=Drug%3A%20donidalorsen%0ARecord%3A%20Donidalorsen_Diep2026_nlmixr2lib%0APaper%3A%20Diep_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_donidalorsen%2FDonidalorsen_Diep2026_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
