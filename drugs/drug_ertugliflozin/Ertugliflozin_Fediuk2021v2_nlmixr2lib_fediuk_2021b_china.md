<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A10B&quot;,&quot;href&quot;:&quot;atc/A10B.md&quot;},{&quot;label&quot;:&quot;ertugliflozin&quot;,&quot;href&quot;:&quot;drugs/drug_ertugliflozin/&quot;},{&quot;label&quot;:&quot;Fediuk_2021_2 \u00b7 nlmixr2lib_fediuk_2021b_china&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Ertugliflozin_Fediuk2021_nlmixr2lib&quot;,&quot;label&quot;:&quot;Fediuk_2021_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ertugliflozin/Ertugliflozin_Fediuk2021_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china&quot;,&quot;label&quot;:&quot;Fediuk_2021_2_nlmixr2lib_fediuk_2021b_china&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ertugliflozin/Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_esea&quot;,&quot;label&quot;:&quot;Fediuk_2021_2_nlmixr2lib_fediuk_2021b_esea&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_ertugliflozin/Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_esea.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Fediuk_2021_3_HbA1c&quot;,&quot;label&quot;:&quot;Fediuk_2021_3 \u00b7 HbA1c&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_ertugliflozin/pd_Fediuk_2021_3_HbA1c.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Fediuk_2021_3_UGE24&quot;,&quot;label&quot;:&quot;Fediuk_2021_3 \u00b7 UGE24&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_ertugliflozin/pd_Fediuk_2021_3_UGE24.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# ertugliflozin — `Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china`

> ## <span class="pk-badge pk-badge--blue" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Simulated</span>

<div class="pk-model-meta" hidden drug="ertugliflozin" model-id="Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china" status="simulated" stale="false" population="" measured-compound="ertugliflozin" parameterization="mechanistic" topology="2C"></div>

## Citation
Fediuk DJ, Sahasrabudhe V, Dawra VK, Zhou S, Sweeney K. Population Pharmacokinetic Analyses of Ertugliflozin in Select Ethnic Populations. Clinical pharmacology in drug development 10(11):1297–1306 (2021).
  ·  DOI: [10.1002/cpdd.970](https://doi.org/10.1002/cpdd.970)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Fediuk_2021b_ertugliflozin_china`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Fediuk_2021b_ertugliflozin_china.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at AGE = 65, CRCL = 100, DIS_DIAB = 0, FED = 0, FED_MISSING = 0, RACE_ASIAN = 0, REGION_CHINA = 0, SEXF = 0, STUDY_PHASE2 = 0, STUDY_PHASE3 = 0, WT = 85, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** 2412 adults with type 2 diabetes mellitus (92.1%) and 208 healthy subjects (7.94%). · condition 2412 adults with type 2 diabetes mellitus (92.1%) and 208 healthy subjects (7.94%). · n = 2620.

**Dosing:** oral.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 7 mapped to a Modelica template; the nlmixr2lib model has 24 estimated parameters (listed under Parameters).  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_ertugliflozin/Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china/Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china.svg" alt="Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_ertugliflozin v1_ertugliflozin q_ertugliflozin v2_ertugliflozin kabs_ertugliflozin tlag_ertugliflozin fab_ertugliflozin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| cl | CL | 12.3716 | L/h |
| vc | V1 | 5.23 | L |
| q | Q | 7.17 | L/h |
| vp | V2 | 113 | L |
| ka | kabs | 0.323 | 1/h |
| tlag | tlag | 0.227 | h |
| fdepot | Fab | 1 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_ertugliflozin/Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china/Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china_provenance.json" list="off"></dbs-provenance></details>

### Parameters of the nlmixr2lib model

Every fixed effect of `Fediuk_2021b_ertugliflozin_china` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `e_age_vc` | -0.603 |  | as estimated |  |
| `e_asian_china_cl` | 1.04 |  | as estimated |  |
| `e_asian_china_vc` | 1.44 |  | as estimated |  |
| `e_asian_row_cl` | 1.08 |  | as estimated |  |
| `e_asian_row_vc` | 2.15 |  | as estimated |  |
| `e_crcl_cl` | 0.449 |  | as estimated |  |
| `e_dis_diab_cl` | 0.856 |  | as estimated |  |
| `e_fed_fdepot` | 0.157 |  | as estimated |  |
| `e_fed_ka` | 0.639 |  | as estimated |  |
| `e_fed_missing_fdepot` | 0.148 |  | as estimated |  |
| `e_fed_missing_ka` | 0.796 |  | as estimated |  |
| `e_sexf_cl` | 0.97 |  | as estimated |  |
| `e_sexf_vc` | 1.66 |  | as estimated |  |
| `e_wt_cl_q` | 0.75 |  | as estimated | yes |
| `e_wt_vc_vp` | 1 |  | as estimated | yes |
| `expSd_Cc_phase1` | 0.486 |  | as estimated |  |
| `expSd_Cc_phase23` | 0.831 |  | as estimated |  |
| `lcl` | 11.8 | L/h | log (shown back-transformed) |  |
| `lfdepot` | 1 |  | log (shown back-transformed) | yes |
| `lka` | 0.323 | 1/h | log (shown back-transformed) |  |
| `lq` | 7.17 | L/h | log (shown back-transformed) |  |
| `ltlag` | 0.227 | h | log (shown back-transformed) |  |
| `lvc` | 5.23 | L | log (shown back-transformed) |  |
| `lvp` | 113 | L | log (shown back-transformed) |  |


## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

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
| cl | `Q22` · CL | 12.3716 | L/h | 3.437e-06 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:cl |
| vc | `Q63` · V1 | 5.23 | L | 0.00523 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vc |
| q | `Q30` · Q | 7.17 | L/h | 1.992e-06 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:q |
| vp | `Q64` · V2 | 113 | L | 0.113 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vp |
| ka | `Q49` · kabs | 0.323 | 1/h | 8.972e-05 | 1/s | 1/h | nlmixr2lib_name (1) | nlmixr2lib:model:ka |
| tlag | `Q83` · tlag | 0.227 | h | 817.2 | s | h | nlmixr2lib_name (1) | nlmixr2lib:model:tlag |
| fdepot | `Q40` · Fab | 1 |  | 1 |  |  | nlmixr2lib_name (1) | nlmixr2lib:model:fdepot |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Fediuk_2021b_ertugliflozin_china (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

## Validation

**Import checks (closed-form rules on the imported values):**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:cl'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:q'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['nlmixr2lib:model:ka'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vc'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vp'] |
| C5_dimension_Q83 | pass | [time] |  | ['nlmixr2lib:model:tlag'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 12.37 | ['nlmixr2lib:model:cl'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 12.4 L/h | ['nlmixr2lib:model:cl'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 5.23 L | ['nlmixr2lib:model:vc'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 113 L | ['nlmixr2lib:model:vp'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_output_variable |  | pass | C_central (measured=ertugliflozin) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 6 scholar param(s) emitted or defaulted | 6 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_nlmixr2lib_auc | reference | pass | 0.6738 | 0.6737 | 0.9998 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 10 mg and pulse), over the Modelica run |
| T1_nlmixr2lib_cmax | reference | pass | 0.1319 | 0.1319 | 1 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 10 mg and pulse), over the Modelica run |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_ertugliflozin/Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china/Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china_modelica.zip" download>Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china_modelica.zip</a> <span class="pk-size">(3.9 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_ertugliflozin/Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china/Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china_fmi.zip" download>Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_ertugliflozin/Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china/Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china_matlab.zip" download>Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_ertugliflozin/Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china/Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china_matlab_simbio.zip" download>Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_ertugliflozin/Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china/Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china_sbml.zip" download>Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china_sbml.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_ertugliflozin/Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china/Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china_cellml.zip" download>Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china_cellml.zip</a> <span class="pk-size">(3.6 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_ertugliflozin/Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china/Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china_nlmixr2.zip" download>Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.4369 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 817.2 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-05 | kg |
| input | model | `Cl` | 3.437e-06 | m3/s |
| input | model | `VdPerKg` | 7.471e-05 | m3/kg |
| input | model | `VdpPerKg` | 0.001614 | m3/kg |
| input | model | `k12` | 1.992e-06 | m3/s |
| input | model | `k21` | 1.992e-06 | m3/s |
| input | model | `ka` | 8.972e-05 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Fediuk DJ, Sahasrabudhe V, Dawra VK, Zhou S, Sweeney K. Population Pharmacokinetic Analyses of Ertugliflozin in Select Ethnic Populations. Clinical pharmacology in drug development 10(11):1297–1306 (2021). [doi:10.1002/cpdd.970](https://doi.org/10.1002/cpdd.970)

**This record:** Pharmacolibrary, model `Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china`. <https://pharmacolibrary.github.io/#/drugs/drug_ertugliflozin/Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china>

```bibtex
@misc{pharmacolibrary_ErtugliflozinFediuk2021v2nlmixr2libfediuk2021bchina,
  title  = {{Pharmacolibrary model Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_ertugliflozin/Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china},
  note   = {Parameters from doi:10.1002/cpdd.970},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 10 mg, single dose, first-order absorption (ka 0.323 /h, lag 13.6 min, F 1). _The paper's dose was not captured; the default is the WHO ATC DDD 10 mg oral (A10BK04) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/drug_ertugliflozin/Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china/Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_ertugliflozin/Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china/Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china_params.json` · controls `Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bertugliflozin%5D%20Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china&amp;body=Drug%3A%20ertugliflozin%0ARecord%3A%20Ertugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china%0APaper%3A%20Fediuk_2021_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_ertugliflozin%2FErtugliflozin_Fediuk2021v2_nlmixr2lib_fediuk_2021b_china%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
