<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B06A&quot;,&quot;href&quot;:&quot;atc/B06A.md&quot;},{&quot;label&quot;:&quot;garadacimab&quot;,&quot;href&quot;:&quot;drugs/drug_garadacimab/&quot;},{&quot;label&quot;:&quot;Garcia_2025 \u00b7 nlmixr2lib_hae_attack&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Garadacimab_Garcia2025_nlmixr2lib&quot;,&quot;label&quot;:&quot;Garcia_2025_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_garadacimab/Garadacimab_Garcia2025_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Garadacimab_Garcia2025_nlmixr2lib_hae_attack&quot;,&quot;label&quot;:&quot;Garcia_2025_nlmixr2lib_hae_attack&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_garadacimab/Garadacimab_Garcia2025_nlmixr2lib_hae_attack.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# garadacimab — `Garadacimab_Garcia2025_nlmixr2lib_hae_attack`

> ## <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

> The model does not reproduce the paper's peak concentration (Cmax) (paper 0.0145, model 0.00762); the covariate scenarios were not simulated.

<div class="pk-model-meta" hidden drug="garadacimab" model-id="Garadacimab_Garcia2025_nlmixr2lib_hae_attack" status="needs_review" stale="false" population="" measured-compound="garadacimab" parameterization="mechanistic" topology="2C"></div>

## Citation
Garcia R, Cheng S, Glassman F, Sharma A, De Miguel-Lillo B, Wiens M et al. Population Pharmacokinetic/Pharmacodynamic and Exposure-Response Modeling of Garadacimab in Healthy Volunteers and Patients With Hereditary Angioedema. CPT: pharmacometrics & systems pharmacology 14(5):954–963 (2025).
  ·  DOI: [10.1002/psp4.70009](https://doi.org/10.1002/psp4.70009)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Garcia_2025_garadacimab_hae_attack`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Garcia_2025_garadacimab_hae_attack.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at ALT = 25, CREAT = 0.75, DIS_HAE = 0, ON_TREATMENT = 0, RACE_CHINESE = 0, RACE_JAPANESE = 0, TBILI = 8, WT = 70, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** Patients with hereditary angioedema of all subtypes (HAE-C1INH-Type1, HAE-C1INH-Type2, and HAE-nC1INH including HAE-FXII and HAE-PLG), randomized to placebo or receiving at least one dose of garadacimab. · condition Patients with hereditary angioedema of all subtypes (HAE-C1INH-Type1, HAE-C1INH-Type2, and HAE-nC1INH including HAE-FXII and HAE-PLG), randomized to placebo or receiving at least one dose of garadacimab. · n = 177.

**Dosing:** oral.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 6 mapped to a Modelica template; the nlmixr2lib model has 19 estimated parameters (listed under Parameters).  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_garadacimab/Garadacimab_Garcia2025_nlmixr2lib_hae_attack/Garadacimab_Garcia2025_nlmixr2lib_hae_attack.svg" alt="Garadacimab_Garcia2025_nlmixr2lib_hae_attack diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_garadacimab v1_garadacimab q_garadacimab v2_garadacimab kabs_garadacimab fab_garadacimab"></div>

| label | parameter | value | unit |
|---|---|---|---|
| cl | CL | 0.00664 | L/h |
| vc | V1 | 2.37 | L |
| q | Q | 0.00685 | L/h |
| vp | V2 | 1.41 | L |
| ka | kabs | 0.00824 | 1/h |
| fdepot | Fab | 0.387 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_garadacimab/Garadacimab_Garcia2025_nlmixr2lib_hae_attack/Garadacimab_Garcia2025_nlmixr2lib_hae_attack_provenance.json" list="off"></dbs-provenance></details>

### Parameters of the nlmixr2lib model

Every fixed effect of `Garcia_2025_garadacimab_hae_attack` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `e_alt_cl` | -0.0773 |  | as estimated |  |  |
| `e_creat_cl` | -0.0343 |  | as estimated |  |  |
| `e_dis_hae_cl` | 0.04879 |  | as estimated |  |  |
| `e_race_chinese_cl` | 0.0198 |  | as estimated |  |  |
| `e_race_japanese_cl` | 0.239 |  | as estimated |  |  |
| `e_tbili_cl` | -0.136 |  | as estimated |  |  |
| `e_wt_cl` | 1.16 |  | as estimated |  |  |
| `e_wt_vc` | 0.843 |  | as estimated |  |  |
| `iplac` | 0.272 |  | as estimated |  |  |
| `lcl` | 0.00664 | L/h | log (shown back-transformed) |  |  |
| `lec50` | 303 | ng/mL | log (shown back-transformed) |  | 1184 |
| `lhaz_base` | 0.0044 | 1/h | log (shown back-transformed) |  | 47.83 |
| `lhill` | 1 |  | log (shown back-transformed) | yes |  |
| `lka` | 0.00824 | 1/h | log (shown back-transformed) |  |  |
| `logitfdepot` | 0.387 |  | logit (shown back-transformed) |  | 65.72 |
| `logitimax` | 0.9991 |  | logit (shown back-transformed) | yes |  |
| `lq` | 0.00685 | L/h | log (shown back-transformed) |  |  |
| `lvc` | 2.37 | L | log (shown back-transformed) |  |  |
| `lvp` | 1.41 | L | log (shown back-transformed) |  |  |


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

**The model does not reproduce the paper's peak concentration (Cmax) (paper 0.0145, model 0.00762); the covariate scenarios were not simulated.**

Simulated as the paper dosed it, the model's peak concentration (Cmax) differs from the value the paper reports by more than the tolerance. The base model was simulated, not the covariate effects the record defines. Extracted — garadacimab: CL 0.00664 L/h, V1 2.37 L, Q 0.00685 L/h, V2 1.41 L, kabs 0.00824 1/h, Fab 0.387.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| cl | `Q22` · CL | 0.00664 | L/h | 1.844e-09 | m3/s | L/h | nlmixr2lib_llm_read (1) | nlmixr2lib:model:cl |
| vc | `Q63` · V1 | 2.37 | L | 0.00237 | m3 | L | nlmixr2lib_llm_read (1) | nlmixr2lib:model:vc |
| q | `Q30` · Q | 0.00685 | L/h | 1.903e-09 | m3/s | L/h | nlmixr2lib_llm_read (1) | nlmixr2lib:model:q |
| vp | `Q64` · V2 | 1.41 | L | 0.00141 | m3 | L | nlmixr2lib_llm_read (1) | nlmixr2lib:model:vp |
| ka | `Q49` · kabs | 0.00824 | 1/h | 2.289e-06 | 1/s | 1/h | nlmixr2lib_llm_read (1) | nlmixr2lib:model:ka |
| fdepot | `Q40` · Fab | 0.387 |  | 0.387 |  |  | nlmixr2lib_llm_read (1) | nlmixr2lib:model:fdepot |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']

**Interpretation flags:**
- imported from nlmixr2lib model Garcia_2025_garadacimab_hae_attack (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates
- structure and parameter roles read by an LLM (ollama:glm-5.3) from the nlmixr2lib model code and confirmed by rules against the model and its rxode2 solve (pk.nlmixr2_read K1–K6)

## Validation

**Import checks (closed-form rules on the imported values):**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass |  |  | ['nlmixr2lib:model:cl'] |
| C5_dimension_Q30 | pass |  |  | ['nlmixr2lib:model:q'] |
| C5_dimension_Q40 | pass |  |  | ['nlmixr2lib:model:fdepot'] |
| C5_dimension_Q49 | pass |  |  | ['nlmixr2lib:model:ka'] |
| C5_dimension_Q63 | pass |  |  | ['nlmixr2lib:model:vc'] |
| C5_dimension_Q64 | pass |  |  | ['nlmixr2lib:model:vp'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.00664 | ['nlmixr2lib:model:cl'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.00664 L/h | ['nlmixr2lib:model:cl'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 2.37 L | ['nlmixr2lib:model:vc'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 1.41 L | ['nlmixr2lib:model:vp'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_output_variable |  | pass | C_central (measured=garadacimab) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_cmax | reference | fail | 0.0145 | 0.007615 | 0.5252 | reported 14.5 μg/mL→SI vs simulated kg/m3 |
| T1_cmin_ss | reference | skipped | 6 |  |  | no simulated metric for this quantity (single reference sim) |
| T1_nlmixr2lib_auc | reference | pass | 5357 | 5357 | 0.9999 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 100 mg and pulse), over the Modelica run |
| T1_nlmixr2lib_cmax | reference | pass | 7.614 | 7.615 | 1 | Modelica vs the nlmixr2lib model solved in rxode2 (typical subject, same dose 100 mg and pulse), over the Modelica run |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_garadacimab/Garadacimab_Garcia2025_nlmixr2lib_hae_attack/Garadacimab_Garcia2025_nlmixr2lib_hae_attack_modelica.zip" download>Garadacimab_Garcia2025_nlmixr2lib_hae_attack_modelica.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_garadacimab/Garadacimab_Garcia2025_nlmixr2lib_hae_attack/Garadacimab_Garcia2025_nlmixr2lib_hae_attack_fmi.zip" download>Garadacimab_Garcia2025_nlmixr2lib_hae_attack_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_garadacimab/Garadacimab_Garcia2025_nlmixr2lib_hae_attack/Garadacimab_Garcia2025_nlmixr2lib_hae_attack_matlab.zip" download>Garadacimab_Garcia2025_nlmixr2lib_hae_attack_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_garadacimab/Garadacimab_Garcia2025_nlmixr2lib_hae_attack/Garadacimab_Garcia2025_nlmixr2lib_hae_attack_matlab_simbio.zip" download>Garadacimab_Garcia2025_nlmixr2lib_hae_attack_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_garadacimab/Garadacimab_Garcia2025_nlmixr2lib_hae_attack/Garadacimab_Garcia2025_nlmixr2lib_hae_attack_sbml.zip" download>Garadacimab_Garcia2025_nlmixr2lib_hae_attack_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_garadacimab/Garadacimab_Garcia2025_nlmixr2lib_hae_attack/Garadacimab_Garcia2025_nlmixr2lib_hae_attack_cellml.zip" download>Garadacimab_Garcia2025_nlmixr2lib_hae_attack_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_garadacimab/Garadacimab_Garcia2025_nlmixr2lib_hae_attack/Garadacimab_Garcia2025_nlmixr2lib_hae_attack_nlmixr2.zip" download>Garadacimab_Garcia2025_nlmixr2lib_hae_attack_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 0.387 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0001 | kg |
| input | model | `Cl` | 1.844e-09 | m3/s |
| input | model | `VdPerKg` | 3.386e-05 | m3/kg |
| input | model | `VdpPerKg` | 2.014e-05 | m3/kg |
| input | model | `k12` | 1.903e-09 | m3/s |
| input | model | `k21` | 1.903e-09 | m3/s |
| input | model | `ka` | 2.289e-06 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Garcia R, Cheng S, Glassman F, Sharma A, De Miguel-Lillo B, Wiens M et al. Population Pharmacokinetic/Pharmacodynamic and Exposure-Response Modeling of Garadacimab in Healthy Volunteers and Patients With Hereditary Angioedema. CPT: pharmacometrics & systems pharmacology 14(5):954–963 (2025). [doi:10.1002/psp4.70009](https://doi.org/10.1002/psp4.70009)

**This record:** Pharmacolibrary, model `Garadacimab_Garcia2025_nlmixr2lib_hae_attack`. <https://pharmacolibrary.github.io/#/drugs/drug_garadacimab/Garadacimab_Garcia2025_nlmixr2lib_hae_attack>

```bibtex
@misc{pharmacolibrary_GaradacimabGarcia2025nlmixr2libhaeattack,
  title  = {{Pharmacolibrary model Garadacimab_Garcia2025_nlmixr2lib_hae_attack}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_garadacimab/Garadacimab_Garcia2025_nlmixr2lib_hae_attack},
  note   = {Parameters from doi:10.1002/psp4.70009},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 100 mg, single dose, first-order absorption (ka 0.00824 /h, F 0.387). _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/drug_garadacimab/Garadacimab_Garcia2025_nlmixr2lib_hae_attack/Garadacimab_Garcia2025_nlmixr2lib_hae_attack_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_garadacimab/Garadacimab_Garcia2025_nlmixr2lib_hae_attack/Garadacimab_Garcia2025_nlmixr2lib_hae_attack_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Garadacimab_Garcia2025_nlmixr2lib_hae_attack_params.json` · controls `Garadacimab_Garcia2025_nlmixr2lib_hae_attack_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bgaradacimab%5D%20Garadacimab_Garcia2025_nlmixr2lib_hae_attack&amp;body=Drug%3A%20garadacimab%0ARecord%3A%20Garadacimab_Garcia2025_nlmixr2lib_hae_attack%0APaper%3A%20Garcia_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_garadacimab%2FGaradacimab_Garcia2025_nlmixr2lib_hae_attack%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
