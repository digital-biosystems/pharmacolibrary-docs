<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N06D&quot;,&quot;href&quot;:&quot;atc/N06D.md&quot;},{&quot;label&quot;:&quot;aducanumab&quot;,&quot;href&quot;:&quot;drugs/drug_aducanumab/&quot;},{&quot;label&quot;:&quot;Kandadi_2022 \u00b7 nlmixr2lib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Aducanumab_Kandadi2022_nlmixr2lib&quot;,&quot;label&quot;:&quot;Kandadi_2022_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_aducanumab/Aducanumab_Kandadi2022_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Aducanumab_Kandadi2018_reference&quot;,&quot;label&quot;:&quot;Kandadi_2018_ACoP_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_aducanumab/Aducanumab_Kandadi2018_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Kandadi_2022_SUVR&quot;,&quot;label&quot;:&quot;Kandadi_2022 \u00b7 SUVR&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_aducanumab/pd_Kandadi_2022_SUVR.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# aducanumab — `Aducanumab_Kandadi2022_nlmixr2lib`

> ## <span class="pk-badge pk-badge--blue" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Simulated</span>

<div class="pk-model-meta" hidden drug="aducanumab" model-id="Aducanumab_Kandadi2022_nlmixr2lib" status="simulated" stale="false" population="" measured-compound="aducanumab" parameterization="mechanistic" topology="2C"></div>

## Citation
Kandadi Muralidharan K, Tong X, Kowalski KG, Rajagovindan R, Lin L, Budd Haberlain S et al. Population pharmacokinetics and standard uptake value ratio of aducanumab, an amyloid plaque-removing agent, in patients with Alzheimer's disease. CPT: pharmacometrics & systems pharmacology 11(1):7–19 (2022).
  ·  DOI: [10.1002/psp4.12728](https://doi.org/10.1002/psp4.12728)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`KandadiMuralidharan_2022_aducanumab`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/KandadiMuralidharan_2022_aducanumab.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at AGE = 71, APOE4_HET = 0, APOE4_HOM = 0, RACE_ASIAN = 0, SCORE_MMSE = 26, SEXF = 0, WT = 70.9, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** Early Alzheimer's disease (80% mild cognitive impairment due to AD) in the phase III ENGAGE (221AD301) and EMERGE (221AD302) trials; prodromal or mild AD in PRIME (221AD103); mild to moderate AD in 221AD101 and in the Japanese PROPEL (221AD104) study · condition Early Alzheimer's disease (80% mild cognitive impairment due to AD) in the phase III ENGAGE (221AD301) and EMERGE (221AD302) trials; prodromal or mild AD in PRIME (221AD103); mild to moderate AD in 221AD101 and in the Japanese PROPEL (221AD104) study · n = 2961.

**Dosing:** iv.

## Model

**Structure:** 2-compartment, IV mammillary model — template `PK_2C`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 mapped to a Modelica template; the nlmixr2lib model has 27 estimated parameters (listed under Parameters).  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_aducanumab/Aducanumab_Kandadi2022_nlmixr2lib/Aducanumab_Kandadi2022_nlmixr2lib.svg" alt="Aducanumab_Kandadi2022_nlmixr2lib diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_aducanumab v1_aducanumab v2_aducanumab q_aducanumab"></div>

| label | parameter | value | unit |
|---|---|---|---|
| cl | CL | 0.0180306 | L/h |
| vc | V1 | 4.11414 | L |
| vp | V2 | 6.81916 | L |
| q | Q | 0.0194 | L/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_aducanumab/Aducanumab_Kandadi2022_nlmixr2lib/Aducanumab_Kandadi2022_nlmixr2lib_provenance.json" list="off"></dbs-provenance></details>

### Parameters of the nlmixr2lib model

Every fixed effect of `KandadiMuralidharan_2022_aducanumab` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | IIV (CV%) |
|---|---|---|---|---|
| `addSd` | 0.202 | mg/L | as estimated |  |
| `e_age_emax` | 1.94 |  | as estimated |  |
| `e_age_rbase` | 0.1007 |  | as estimated |  |
| `e_age_vp` | 0.207 |  | as estimated |  |
| `e_apoe4hom_rbase` | 0.008958 |  | as estimated |  |
| `e_apoe4non_rbase` | -0.04037 |  | as estimated |  |
| `e_male_cl` | 0.134 |  | as estimated |  |
| `e_male_vc` | 0.146 |  | as estimated |  |
| `e_male_vp` | 0.129 |  | as estimated |  |
| `e_mmse_rbase` | -0.1863 |  | as estimated |  |
| `e_mmse_vp` | 0.182 |  | as estimated |  |
| `e_race_asian_cl` | 0.125 |  | as estimated |  |
| `e_race_asian_vc` | -0.044 |  | as estimated |  |
| `e_race_asian_vp` | -0.148 |  | as estimated |  |
| `e_wt_cl` | 0.561 |  | as estimated |  |
| `e_wt_kout` | 0.4137 |  | as estimated |  |
| `e_wt_vc` | 0.506 |  | as estimated |  |
| `e_wt_vp` | 0.32 |  | as estimated |  |
| `lcl` | 0.0159 | L/h | log (shown back-transformed) |  |
| `lec50` | 46.42 | mg/L | log (shown back-transformed) | 101.4 |
| `lemax` | 0.7024 |  | log (shown back-transformed) | 25.74 |
| `lkout` | 8.512e-05 | 1/h | log (shown back-transformed) | 46.48 |
| `lq` | 0.0194 | L/h | log (shown back-transformed) |  |
| `lrbase` | 1.4 |  | log (shown back-transformed) | 12.82 |
| `lvc` | 3.59 | L | log (shown back-transformed) |  |
| `lvp` | 6.04 | L | log (shown back-transformed) |  |
| `propSd` | 0.148 |  | as estimated |  |


## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

## Compared with the nlmixr2lib model

This pipeline also extracted this paper: record [`Aducanumab_Kandadi2022_reference`](drugs/drug_aducanumab/Aducanumab_Kandadi2022_reference.md). Its Modelica model is compared with this nlmixr2lib model's rxode2 solve.

**Verdict: Not comparable** — the pipeline's record has no simulated Modelica model.  
_No comparison of the curves: the pipeline's record has no simulated model, the import kept no rxode2 curve, the routes or the typical subjects' body weights differ, or the paper's DOI does not match._

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | — | 0.0180306 L/h | — | nlmixr2lib only |
| V1 | — | 4.11414 L | — | nlmixr2lib only |
| Q | — | 0.0194 L/h | — | nlmixr2lib only |
| V2 | — | 6.81916 L | — | nlmixr2lib only |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--blue" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Simulated</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Reproduces with caveats; the covariate scenarios were not simulated (advisory).**

The base model was simulated, not the covariate effects the record defines.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| cl | `Q22` · CL | 0.0180306 | L/h | 5.008e-09 | m3/s | L/h | nlmixr2lib_llm_read (1) | nlmixr2lib:model:cl |
| vc | `Q63` · V1 | 4.11414 | L | 0.004114 | m3 | L | nlmixr2lib_llm_read (1) | nlmixr2lib:model:vc |
| vp | `Q64` · V2 | 6.81916 | L | 0.006819 | m3 | L | nlmixr2lib_llm_read (1) | nlmixr2lib:model:vp |
| q | `Q30` · Q | 0.0194 | L/h | 5.389e-09 | m3/s | L/h | nlmixr2lib_llm_read (1) | nlmixr2lib:model:q |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model KandadiMuralidharan_2022_aducanumab (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates
- structure and parameter roles read by an LLM (ollama:glm-5.3) from the nlmixr2lib model code and confirmed by rules against the model and its rxode2 solve (pk.nlmixr2_read K1–K6)

## Validation

**Import checks (closed-form rules on the imported values):**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass |  |  | ['nlmixr2lib:model:cl'] |
| C5_dimension_Q30 | pass |  |  | ['nlmixr2lib:model:q'] |
| C5_dimension_Q63 | pass |  |  | ['nlmixr2lib:model:vc'] |
| C5_dimension_Q64 | pass |  |  | ['nlmixr2lib:model:vp'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.01803 | ['nlmixr2lib:model:cl'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.018 L/h | ['nlmixr2lib:model:cl'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 4.11 L | ['nlmixr2lib:model:vc'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 6.82 L | ['nlmixr2lib:model:vp'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_output_variable |  | pass | C_central (measured=aducanumab) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 4 scholar param(s) emitted or defaulted | 4 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_nlmixr2lib_auc | reference | pass | 414.9 | 414.9 | 0.9999 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 10 mg and pulse), over the Modelica run |
| T1_nlmixr2lib_cmax | reference | pass | 2.429 | 2.429 | 1 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 10 mg and pulse), over the Modelica run |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_aducanumab/Aducanumab_Kandadi2022_nlmixr2lib/Aducanumab_Kandadi2022_nlmixr2lib_modelica.zip" download>Aducanumab_Kandadi2022_nlmixr2lib_modelica.zip</a> <span class="pk-size">(3.9 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_aducanumab/Aducanumab_Kandadi2022_nlmixr2lib/Aducanumab_Kandadi2022_nlmixr2lib_fmi.zip" download>Aducanumab_Kandadi2022_nlmixr2lib_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_2C.fmu" download>PK_2C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_aducanumab/Aducanumab_Kandadi2022_nlmixr2lib/Aducanumab_Kandadi2022_nlmixr2lib_matlab.zip" download>Aducanumab_Kandadi2022_nlmixr2lib_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_aducanumab/Aducanumab_Kandadi2022_nlmixr2lib/Aducanumab_Kandadi2022_nlmixr2lib_matlab_simbio.zip" download>Aducanumab_Kandadi2022_nlmixr2lib_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_aducanumab/Aducanumab_Kandadi2022_nlmixr2lib/Aducanumab_Kandadi2022_nlmixr2lib_sbml.zip" download>Aducanumab_Kandadi2022_nlmixr2lib_sbml.zip</a> <span class="pk-size">(2.8 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_aducanumab/Aducanumab_Kandadi2022_nlmixr2lib/Aducanumab_Kandadi2022_nlmixr2lib_cellml.zip" download>Aducanumab_Kandadi2022_nlmixr2lib_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_aducanumab/Aducanumab_Kandadi2022_nlmixr2lib/Aducanumab_Kandadi2022_nlmixr2lib_nlmixr2.zip" download>Aducanumab_Kandadi2022_nlmixr2lib_nlmixr2.zip</a> <span class="pk-size">(2.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-05 | kg |
| input | model | `Cl` | 5.008e-09 | m3/s |
| input | model | `VdPerKg` | 5.877e-05 | m3/kg |
| input | model | `VdpPerKg` | 9.742e-05 | m3/kg |
| input | model | `k12` | 5.389e-09 | m3/s |
| input | model | `k21` | 5.389e-09 | m3/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Kandadi Muralidharan K, Tong X, Kowalski KG, Rajagovindan R, Lin L, Budd Haberlain S et al. Population pharmacokinetics and standard uptake value ratio of aducanumab, an amyloid plaque-removing agent, in patients with Alzheimer's disease. CPT: pharmacometrics & systems pharmacology 11(1):7–19 (2022). [doi:10.1002/psp4.12728](https://doi.org/10.1002/psp4.12728)

**This record:** Pharmacolibrary, model `Aducanumab_Kandadi2022_nlmixr2lib`. <https://pharmacolibrary.github.io/#/drugs/drug_aducanumab/Aducanumab_Kandadi2022_nlmixr2lib>

```bibtex
@misc{pharmacolibrary_AducanumabKandadi2022nlmixr2lib,
  title  = {{Pharmacolibrary model Aducanumab_Kandadi2022_nlmixr2lib}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_aducanumab/Aducanumab_Kandadi2022_nlmixr2lib},
  note   = {Parameters from doi:10.1002/psp4.12728},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 10 mg infusion over 10 min, single dose. _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/drug_aducanumab/Aducanumab_Kandadi2022_nlmixr2lib/Aducanumab_Kandadi2022_nlmixr2lib_params.json" metaurl="assets/fmu/PK_2C.vr.json" wasmurl="assets/fmu/PK_2C.js" controlsurl="drugs/drug_aducanumab/Aducanumab_Kandadi2022_nlmixr2lib/Aducanumab_Kandadi2022_nlmixr2lib_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C` · parameters `Aducanumab_Kandadi2022_nlmixr2lib_params.json` · controls `Aducanumab_Kandadi2022_nlmixr2lib_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Baducanumab%5D%20Aducanumab_Kandadi2022_nlmixr2lib&amp;body=Drug%3A%20aducanumab%0ARecord%3A%20Aducanumab_Kandadi2022_nlmixr2lib%0APaper%3A%20Kandadi_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_aducanumab%2FAducanumab_Kandadi2022_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
