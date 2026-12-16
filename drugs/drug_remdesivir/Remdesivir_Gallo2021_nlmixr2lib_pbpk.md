<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;remdesivir&quot;,&quot;href&quot;:&quot;drugs/drug_remdesivir/&quot;},{&quot;label&quot;:&quot;Gallo_2021 \u00b7 nlmixr2lib_pbpk&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Remdesivir_Morrisette2020_reference&quot;,&quot;label&quot;:&quot;Morrisette_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_remdesivir/Remdesivir_Morrisette2020_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Remdesivir_Roberts2025_reference&quot;,&quot;label&quot;:&quot;Roberts_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_remdesivir/Remdesivir_Roberts2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Remdesivir_Sukeishi2022_estimates&quot;,&quot;label&quot;:&quot;Sukeishi_2022_estimates&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_remdesivir/Remdesivir_Sukeishi2022_estimates.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Remdesivir_Sukeishi2022_final_model_1485&quot;,&quot;label&quot;:&quot;Sukeishi_2022_final_model_1485&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_remdesivir/Remdesivir_Sukeishi2022_final_model_1485.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# remdesivir — `Remdesivir_Gallo2021_nlmixr2lib_pbpk`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="remdesivir" model-id="Remdesivir_Gallo2021_nlmixr2lib_pbpk" status="needs_review" stale="false" population="" measured-compound="remdesivir" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
Gallo JM. Hybrid physiologically-based pharmacokinetic model for remdesivir: Application to SARS-CoV-2. Clinical and translational science 14(3):1082–1091 (2021).
  ·  DOI: [10.1111/cts.12975](https://doi.org/10.1111/cts.12975)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Gallo_2021_remdesivir_pbpk`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Gallo_2021_remdesivir_pbpk.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** healthy adults (phase 1) · condition healthy adults (phase 1).

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 140 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Gallo_2021_remdesivir_pbpk` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `fu_p` | 0.12 |  | as estimated | yes |  |
| `fu_p_gs441524` | 1 |  | as estimated | yes |  |
| `lcl` | 44.6 | L/h | log (shown back-transformed) |  | 20 |
| `lcl_amp_adipose` | 17.38 | L/h | log (shown back-transformed) | yes |  |
| `lcl_amp_bone` | 10.3 | L/h | log (shown back-transformed) | yes |  |
| `lcl_amp_brain` | 1.45 | L/h | log (shown back-transformed) | yes |  |
| `lcl_amp_gut` | 1.14 | L/h | log (shown back-transformed) | yes |  |
| `lcl_amp_heart` | 0.32 | L/h | log (shown back-transformed) | yes |  |
| `lcl_amp_kidney` | 0.25 | L/h | log (shown back-transformed) | yes |  |
| `lcl_amp_liver` | 1.59 | L/h | log (shown back-transformed) | yes |  |
| `lcl_amp_lung` | 0.28 | L/h | log (shown back-transformed) | yes |  |
| `lcl_amp_muscle` | 27.36 | L/h | log (shown back-transformed) | yes |  |
| `lcl_amp_remainder` | 1 | L/h | log (shown back-transformed) | yes |  |
| `lcl_amp_skin` | 2.47 | L/h | log (shown back-transformed) | yes |  |
| `lcl_amp_spleen` | 0.11 | L/h | log (shown back-transformed) | yes |  |
| `lcl_mpn_adipose` | 34.76 | L/h | log (shown back-transformed) | yes |  |
| `lcl_mpn_bone` | 20.6 | L/h | log (shown back-transformed) | yes |  |
| `lcl_mpn_brain` | 2.9 | L/h | log (shown back-transformed) | yes |  |
| `lcl_mpn_gut` | 2.28 | L/h | log (shown back-transformed) | yes |  |
| `lcl_mpn_heart` | 0.64 | L/h | log (shown back-transformed) | yes |  |
| `lcl_mpn_kidney` | 0.5 | L/h | log (shown back-transformed) | yes |  |
| `lcl_mpn_liver` | 3.18 | L/h | log (shown back-transformed) | yes |  |
| `lcl_mpn_lung` | 0.56 | L/h | log (shown back-transformed) | yes |  |
| `lcl_mpn_muscle` | 54.72 | L/h | log (shown back-transformed) | yes |  |
| `lcl_mpn_remainder` | 2 | L/h | log (shown back-transformed) | yes |  |
| `lcl_mpn_skin` | 4.94 | L/h | log (shown back-transformed) | yes |  |
| `lcl_mpn_spleen` | 0.22 | L/h | log (shown back-transformed) | yes |  |
| `lcl_mptn_adipose` | 173.8 | L/h | log (shown back-transformed) | yes |  |
| `lcl_mptn_bone` | 100.3 | L/h | log (shown back-transformed) | yes |  |
| `lcl_mptn_brain` | 14.5 | L/h | log (shown back-transformed) | yes |  |
| `lcl_mptn_gut` | 11.4 | L/h | log (shown back-transformed) | yes |  |
| `lcl_mptn_heart` | 3.2 | L/h | log (shown back-transformed) | yes |  |
| `lcl_mptn_kidney` | 2.5 | L/h | log (shown back-transformed) | yes |  |
| `lcl_mptn_liver` | 15.9 | L/h | log (shown back-transformed) | yes |  |
| `lcl_mptn_lung` | 2.8 | L/h | log (shown back-transformed) | yes |  |
| `lcl_mptn_muscle` | 273.6 | L/h | log (shown back-transformed) | yes |  |
| `lcl_mptn_remainder` | 10 | L/h | log (shown back-transformed) | yes |  |
| `lcl_mptn_skin` | 24.7 | L/h | log (shown back-transformed) | yes |  |
| `lcl_mptn_spleen` | 1.1 | L/h | log (shown back-transformed) | yes |  |
| `lcl_nmp_adipose` | 8.68 | L/h | log (shown back-transformed) | yes |  |
| `lcl_nmp_bone` | 5.2 | L/h | log (shown back-transformed) | yes |  |
| `lcl_nmp_brain` | 0.725 | L/h | log (shown back-transformed) | yes |  |
| `lcl_nmp_gut` | 0.57 | L/h | log (shown back-transformed) | yes |  |
| `lcl_nmp_heart` | 0.16 | L/h | log (shown back-transformed) | yes |  |
| `lcl_nmp_kidney` | 0.125 | L/h | log (shown back-transformed) | yes |  |
| `lcl_nmp_liver` | 0.795 | L/h | log (shown back-transformed) | yes |  |
| `lcl_nmp_lung` | 0.14 | L/h | log (shown back-transformed) | yes |  |
| `lcl_nmp_muscle` | 13.68 | L/h | log (shown back-transformed) | yes |  |
| `lcl_nmp_remainder` | 0.5 | L/h | log (shown back-transformed) | yes |  |
| `lcl_nmp_skin` | 1.24 | L/h | log (shown back-transformed) | yes |  |
| `lcl_nmp_spleen` | 0.055 | L/h | log (shown back-transformed) | yes |  |
| `lcl_rdva_adipose` | 173.8 | L/h | log (shown back-transformed) | yes |  |
| `lcl_rdva_bone` | 100.3 | L/h | log (shown back-transformed) | yes |  |
| `lcl_rdva_brain` | 14.5 | L/h | log (shown back-transformed) | yes |  |
| `lcl_rdva_gut` | 11.4 | L/h | log (shown back-transformed) | yes |  |
| `lcl_rdva_heart` | 3.2 | L/h | log (shown back-transformed) | yes |  |
| `lcl_rdva_kidney` | 2.5 | L/h | log (shown back-transformed) | yes |  |
| `lcl_rdva_liver` | 15.9 | L/h | log (shown back-transformed) | yes |  |
| `lcl_rdva_lung` | 2.8 | L/h | log (shown back-transformed) | yes |  |
| `lcl_rdva_muscle` | 273.6 | L/h | log (shown back-transformed) | yes |  |
| `lcl_rdva_remainder` | 10 | L/h | log (shown back-transformed) | yes |  |
| `lcl_rdva_skin` | 24.7 | L/h | log (shown back-transformed) | yes |  |
| `lcl_rdva_spleen` | 1.1 | L/h | log (shown back-transformed) | yes |  |
| `lcl_tn_adipose` | 0.521 | L/h | log (shown back-transformed) | yes |  |
| `lcl_tn_bone` | 0.31 | L/h | log (shown back-transformed) | yes |  |
| `lcl_tn_brain` | 0.044 | L/h | log (shown back-transformed) | yes |  |
| `lcl_tn_gut` | 0.034 | L/h | log (shown back-transformed) | yes |  |
| `lcl_tn_heart` | 0.0096 | L/h | log (shown back-transformed) | yes |  |
| `lcl_tn_kidney` | 0.0075 | L/h | log (shown back-transformed) | yes |  |
| `lcl_tn_liver` | 0.048 | L/h | log (shown back-transformed) | yes |  |
| `lcl_tn_lung` | 0.0084 | L/h | log (shown back-transformed) | yes | 20 |
| `lcl_tn_muscle` | 0.82 | L/h | log (shown back-transformed) | yes |  |
| `lcl_tn_remainder` | 0.03 | L/h | log (shown back-transformed) | yes |  |
| `lcl_tn_skin` | 0.074 | L/h | log (shown back-transformed) | yes |  |
| `lcl_tn_spleen` | 0.0033 | L/h | log (shown back-transformed) | yes |  |
| `lclin_adipose` | 156.4 | L/h | log (shown back-transformed) | yes |  |
| `lclin_adipose_gs441524` | 17.38 | L/h | log (shown back-transformed) | yes |  |
| `lclin_bone` | 93.1 | L/h | log (shown back-transformed) | yes |  |
| `lclin_bone_gs441524` | 10.3 | L/h | log (shown back-transformed) | yes |  |
| `lclin_brain` | 13.1 | L/h | log (shown back-transformed) | yes |  |
| `lclin_brain_gs441524` | 1.45 | L/h | log (shown back-transformed) | yes |  |
| `lclin_gut` | 10.3 | L/h | log (shown back-transformed) | yes |  |
| `lclin_gut_gs441524` | 1.14 | L/h | log (shown back-transformed) | yes |  |
| `lclin_heart` | 2.56 | L/h | log (shown back-transformed) | yes |  |
| `lclin_heart_gs441524` | 0.32 | L/h | log (shown back-transformed) | yes |  |
| `lclin_kidney` | 2.3 | L/h | log (shown back-transformed) | yes |  |
| `lclin_kidney_gs441524` | 0.25 | L/h | log (shown back-transformed) | yes |  |
| `lclin_liver` | 14.3 | L/h | log (shown back-transformed) | yes |  |
| `lclin_liver_gs441524` | 1.59 | L/h | log (shown back-transformed) | yes |  |
| `lclin_lung` | 2.5 | L/h | log (shown back-transformed) | yes | 20 |
| `lclin_lung_gs441524` | 0.28 | L/h | log (shown back-transformed) | yes |  |
| `lclin_muscle` | 246.2 | L/h | log (shown back-transformed) | yes |  |
| `lclin_muscle_gs441524` | 27.36 | L/h | log (shown back-transformed) | yes |  |
| `lclin_remainder` | 9 | L/h | log (shown back-transformed) | yes |  |
| `lclin_remainder_gs441524` | 1 | L/h | log (shown back-transformed) | yes |  |
| `lclin_skin` | 22.2 | L/h | log (shown back-transformed) | yes |  |
| `lclin_skin_gs441524` | 2.47 | L/h | log (shown back-transformed) | yes |  |
| `lclin_spleen` | 1 | L/h | log (shown back-transformed) | yes |  |
| `lclin_spleen_gs441524` | 0.11 | L/h | log (shown back-transformed) | yes |  |
| `lk12` | 2.1 | 1/h | log (shown back-transformed) |  | 20 |
| `lk21` | 1.86 | 1/h | log (shown back-transformed) |  | 20 |
| `lk_amp_pbmc` | 1 | 1/h | log (shown back-transformed) |  |  |
| `lk_gs441524_form` | 0.32 | 1/h | log (shown back-transformed) |  | 20 |
| `lk_gs704277_form` | 0.17 | 1/h | log (shown back-transformed) |  | 20 |
| `lk_mpn_pbmc` | 2 | 1/h | log (shown back-transformed) |  |  |
| `lk_mptn_pbmc` | 10 | 1/h | log (shown back-transformed) |  |  |
| `lk_nmp_pbmc` | 0.5 | 1/h | log (shown back-transformed) |  |  |
| `lk_rdva_pbmc` | 10 | 1/h | log (shown back-transformed) |  |  |
| `lk_tn_pbmc` | 0.03 | 1/h | log (shown back-transformed) |  | 20 |
| `lkel_gs441524` | 0.04 | 1/h | log (shown back-transformed) |  | 20 |
| `lkel_gs704277` | 1.1 | 1/h | log (shown back-transformed) |  | 20 |
| `lkin_pbmc` | 9 | 1/h | log (shown back-transformed) |  | 20 |
| `lkin_pbmc_gs441524` | 1 | 1/h | log (shown back-transformed) |  |  |
| `lkp_adipose` | 12.2 |  | log (shown back-transformed) | yes |  |
| `lkp_adipose_gs441524` | 0.17 |  | log (shown back-transformed) | yes |  |
| `lkp_bone` | 4.23 |  | log (shown back-transformed) | yes |  |
| `lkp_bone_gs441524` | 0.51 |  | log (shown back-transformed) | yes |  |
| `lkp_brain` | 1.8 |  | log (shown back-transformed) | yes |  |
| `lkp_brain_gs441524` | 0.82 |  | log (shown back-transformed) | yes |  |
| `lkp_gut` | 1.09 |  | log (shown back-transformed) | yes |  |
| `lkp_gut_gs441524` | 0.81 |  | log (shown back-transformed) | yes |  |
| `lkp_heart` | 2.88 |  | log (shown back-transformed) | yes |  |
| `lkp_heart_gs441524` | 0.76 |  | log (shown back-transformed) | yes |  |
| `lkp_kidney` | 0.95 |  | log (shown back-transformed) | yes |  |
| `lkp_kidney_gs441524` | 0.8 |  | log (shown back-transformed) | yes |  |
| `lkp_liver` | 1.21 |  | log (shown back-transformed) | yes |  |
| `lkp_liver_gs441524` | 0.78 |  | log (shown back-transformed) | yes |  |
| `lkp_lung` | 0.32 |  | log (shown back-transformed) | yes |  |
| `lkp_lung_gs441524` | 0.84 |  | log (shown back-transformed) | yes |  |
| `lkp_muscle` | 1.35 |  | log (shown back-transformed) | yes |  |
| `lkp_muscle_gs441524` | 0.84 |  | log (shown back-transformed) | yes |  |
| `lkp_pbmc` | 1 |  | log (shown back-transformed) | yes |  |
| `lkp_pbmc_gs441524` | 1 |  | log (shown back-transformed) | yes |  |
| `lkp_remainder` | 1.9 |  | log (shown back-transformed) | yes |  |
| `lkp_remainder_gs441524` | 0.74 |  | log (shown back-transformed) | yes |  |
| `lkp_skin` | 1.7 |  | log (shown back-transformed) | yes |  |
| `lkp_skin_gs441524` | 0.81 |  | log (shown back-transformed) | yes |  |
| `lkp_spleen` | 0.41 |  | log (shown back-transformed) | yes |  |
| `lkp_spleen_gs441524` | 0.81 |  | log (shown back-transformed) | yes |  |
| `lvc` | 4.6 | L | log (shown back-transformed) |  | 20 |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states central_gs704277, central_gs441524, arterial, arterial_gs704277, arterial_gs441524, pbmc, pbmc_gs704277, pbmc_gs441524mp …), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Gallo_2021_remdesivir_pbpk (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

## Validation

**Import checks (closed-form rules on the imported values):**

| check | status | obtained |
|---|---|---|
| C0_has_structural_params | fail | 0 |
| C0b_disposition_core | fail |  |
| C8_topology | fail |  |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td></tr>
</tbody></table>
<p>No model archives available.</p>
</div></div>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bremdesivir%5D%20Remdesivir_Gallo2021_nlmixr2lib_pbpk&amp;body=Drug%3A%20remdesivir%0ARecord%3A%20Remdesivir_Gallo2021_nlmixr2lib_pbpk%0APaper%3A%20Gallo_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_remdesivir%2FRemdesivir_Gallo2021_nlmixr2lib_pbpk%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
