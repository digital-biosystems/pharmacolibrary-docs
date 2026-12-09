<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C01B&quot;,&quot;href&quot;:&quot;atc/C01B.md&quot;},{&quot;label&quot;:&quot;quinidine&quot;,&quot;href&quot;:&quot;drugs/drug_quinidine/&quot;},{&quot;label&quot;:&quot;Asaumi_2022 \u00b7 nlmixr2lib_rifampicin_pbpk&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Quinidine_Kuroda2024_nlmixr2lib_horse&quot;,&quot;label&quot;:&quot;Kuroda_2024_nlmixr2lib_horse&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_quinidine/Quinidine_Kuroda2024_nlmixr2lib_horse.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# quinidine — `Quinidine_Asaumi2022_nlmixr2lib_rifampicin_pbpk`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="quinidine" model-id="Quinidine_Asaumi2022_nlmixr2lib_rifampicin_pbpk" status="needs_review" stale="false" population="" measured-compound="quinidine" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Asaumi_2022)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Asaumi_2022_quinidine_rifampicin_pbpk`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Asaumi_2022_quinidine_rifampicin_pbpk.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at STUDY_DAMKIER1999 = 0, STUDY_TWUM1981_IV = 0, STUDY_TWUM1981_PO = 0, WT = 5, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** healthy volunteers · condition healthy volunteers.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 122 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Asaumi_2022_quinidine_rifampicin_pbpk` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `beta_rif` | 0.2 |  | as estimated | yes |
| `cl_met_ent` | 0.008 | L/h/kg | as estimated | yes |
| `cl_met_ent_rif` | 0.005 | L/h/kg | as estimated | yes |
| `ec50u_rif` | 0.0639 | umol/L | as estimated | yes |
| `emax_cyp3a` | 4.57 |  | as estimated | yes |
| `emax_pgp` | 4.01 |  | as estimated | yes |
| `emax_ugt` | 1.34 |  | as estimated | yes |
| `fb` | 0.218 |  | as estimated | yes |
| `fb_rif` | 0.0778 |  | as estimated | yes |
| `fbclint_all` | 0.35 | L/h/kg | as estimated |  |
| `fbclint_all_rif` | 0.251 | L/h/kg | as estimated | yes |
| `fbclint_dam` | 0.14 | L/h/kg | as estimated |  |
| `fbclint_twiv` | 0.17 | L/h/kg | as estimated |  |
| `fbclint_twpo` | 0.12 | L/h/kg | as estimated |  |
| `fcyp_duo` | 0.138 |  | as estimated | yes |
| `fcyp_ile` | 0.317 |  | as estimated | yes |
| `fcyp_jej` | 0.545 |  | as estimated | yes |
| `fent` | 0.215 |  | as estimated | yes |
| `fent_rif` | 0.115 |  | as estimated | yes |
| `fh_rif` | 0.0814 |  | as estimated | yes |
| `fm_cyp3a4` | 0.962 |  | as estimated | yes |
| `fm_ugt` | 0.759 |  | as estimated | yes |
| `fpgp_ent` | 1 |  | as estimated | yes |
| `fpgp_kidney` | 1 |  | as estimated | yes |
| `frenal` | 0.856 |  | as estimated | yes |
| `fsa_duo` | 0.076 |  | as estimated | yes |
| `fsa_ile` | 0.53 |  | as estimated | yes |
| `fsa_jej` | 0.394 |  | as estimated | yes |
| `gamma_eff_cc` | 2.5 |  | as estimated | yes |
| `gamma_eff_dc` | 4.35 |  | as estimated | yes |
| `gamma_eff_pc` | 6.41 |  | as estimated | yes |
| `gamma_ent` | 1 |  | as estimated | yes |
| `gamma_ent_rif` | 0.778 |  | as estimated | yes |
| `gamma_inf_cc` | 7.22 |  | as estimated | yes |
| `gamma_inf_dc` | 5.96 |  | as estimated | yes |
| `gamma_inf_pc` | 7.22 |  | as estimated | yes |
| `gamma_rif` | 0.778 |  | as estimated | yes |
| `gfr` | 0.107 | L/h/kg | as estimated | yes |
| `k_feces_duo` | 5.13 | 1/h | as estimated | yes |
| `k_feces_ile` | 1.21 | 1/h | as estimated | yes |
| `k_feces_jej` | 1.47 | 1/h | as estimated | yes |
| `kdeg_gut` | 0.0288 | 1/h | as estimated | yes |
| `kdeg_liver` | 0.0158 | 1/h | as estimated | yes |
| `kdeg_pgp_kidney` | 0.0158 | 1/h | as estimated | yes |
| `ki_pgp_rif` | 402 | ng/mL | as estimated | yes |
| `km_cyp3a` | 1996 | ng/mL | as estimated | yes |
| `km_oatp_rif` | 146 | ng/mL | as estimated | yes |
| `km_pgp` | 409 | ng/mL | as estimated | yes |
| `lcl_renal_rif` | 0.011 | L/h/kg | log (shown back-transformed) | yes |
| `lkp_adipose` | 0.229 |  | log (shown back-transformed) | yes |
| `lkp_adipose_rif` | 0.0629 |  | log (shown back-transformed) | yes |
| `lkp_liver` | 0.409 |  | log (shown back-transformed) | yes |
| `lkp_muscle` | 0.434 |  | log (shown back-transformed) | yes |
| `lkp_muscle_rif` | 0.0947 |  | log (shown back-transformed) | yes |
| `lkp_serosa` | 0.523 |  | log (shown back-transformed) | yes |
| `lkp_serosa_rif` | 0.2 |  | log (shown back-transformed) | yes |
| `lkp_skin` | 0.589 |  | log (shown back-transformed) | yes |
| `lkp_skin_rif` | 0.326 |  | log (shown back-transformed) | yes |
| `lkstomach` | 5 | 1/h | log (shown back-transformed) |  |
| `ltlag_rif` | 0.255 | h | log (shown back-transformed) | yes |
| `ps_dif_cc` | 0.000579 | L/h/kg | as estimated | yes |
| `ps_dif_dc` | 0.0027 | L/h/kg | as estimated | yes |
| `ps_dif_gut` | 0.011 | L/h/kg | as estimated | yes |
| `ps_dif_gut_rif` | 0.08 | L/h/kg | as estimated | yes |
| `ps_dif_pc_t` | 0.0784 | L/h/kg | as estimated | yes |
| `ps_dif_pc_v` | 0.0104 | L/h/kg | as estimated | yes |
| `q_adipose` | 0.223 | L/h/kg | as estimated | yes |
| `q_dt_cd` | 1.03 | L/h/kg | as estimated | yes |
| `q_glom_pt` | 0.956 | L/h/kg | as estimated | yes |
| `q_hart` | 0.31 | L/h/kg | as estimated | yes |
| `q_liver` | 1.24 | L/h/kg | as estimated | yes |
| `q_muc_duo` | 0.0164 | L/h/kg | as estimated | yes |
| `q_muc_ile` | 0.0796 | L/h/kg | as estimated | yes |
| `q_muc_jej` | 0.09 | L/h/kg | as estimated | yes |
| `q_muscle` | 0.642 | L/h/kg | as estimated | yes |
| `q_pt_dt` | 0.991 | L/h/kg | as estimated | yes |
| `q_renal` | 1.06 | L/h/kg | as estimated | yes |
| `q_serosa` | 0.744 | L/h/kg | as estimated | yes |
| `q_skin` | 0.257 | L/h/kg | as estimated | yes |
| `qu_cd` | 0.000833 | L/h/kg | as estimated | yes |
| `qu_dt_cd` | 0.00994 | L/h/kg | as estimated | yes |
| `qu_pt_dt` | 0.037 | L/h/kg | as estimated | yes |
| `rb` | 0.919 |  | as estimated | yes |
| `rdif_eff_duo` | 1.38 |  | as estimated | yes |
| `rdif_eff_ile` | 0.315 |  | as estimated | yes |
| `rdif_eff_jej` | 0.385 |  | as estimated | yes |
| `rdif_eff_kidney` | 0.3 |  | as estimated | yes |
| `rdif_inf_kidney` | 0.02 |  | as estimated | yes |
| `rdif_rif` | 0.129 |  | as estimated | yes |
| `sf_renal` | 0.1 |  | as estimated | yes |
| `sfkp` | 6.1 |  | as estimated |  |
| `sfkp_dam` | 6.2 |  | as estimated |  |
| `sfkp_rif` | 6.65 |  | as estimated | yes |
| `sfkp_twiv` | 5.5 |  | as estimated |  |
| `sfkp_twpo` | 1.2 |  | as estimated |  |
| `v_adipose` | 0.143 | L/kg | as estimated | yes |
| `v_blood` | 0.0743 | L/kg | as estimated | yes |
| `v_cd_b` | 0.000577 | L/kg | as estimated | yes |
| `v_cd_c` | 0.00048 | L/kg | as estimated | yes |
| `v_cd_u` | 0.000884 | L/kg | as estimated | yes |
| `v_dt_b` | 0.000102 | L/kg | as estimated | yes |
| `v_dt_c` | 8.52e-05 | L/kg | as estimated | yes |
| `v_dt_u` | 0.000157 | L/kg | as estimated | yes |
| `v_ent_duo` | 0.000842 | L/kg | as estimated | yes |
| `v_ent_ile` | 0.00356 | L/kg | as estimated | yes |
| `v_ent_jej` | 0.00299 | L/kg | as estimated | yes |
| `v_glom_b` | 4.65e-05 | L/kg | as estimated | yes |
| `v_glom_u` | 7.13e-05 | L/kg | as estimated | yes |
| `v_hc` | 0.0174 | L/kg | as estimated | yes |
| `v_he` | 0.0067 | L/kg | as estimated | yes |
| `v_lumen_duo` | 0.000935 | L/kg | as estimated | yes |
| `v_lumen_ile` | 0.00395 | L/kg | as estimated | yes |
| `v_lumen_jej` | 0.00331 | L/kg | as estimated | yes |
| `v_muc_duo` | 0.000113 | L/kg | as estimated | yes |
| `v_muc_ile` | 0.000477 | L/kg | as estimated | yes |
| `v_muc_jej` | 0.0004 | L/kg | as estimated | yes |
| `v_muscle` | 0.429 | L/kg | as estimated | yes |
| `v_pt_b` | 0.000474 | L/kg | as estimated | yes |
| `v_pt_c` | 0.000395 | L/kg | as estimated | yes |
| `v_pt_u` | 0.000727 | L/kg | as estimated | yes |
| `v_serosa` | 0.00702 | L/kg | as estimated | yes |
| `v_skin` | 0.111 | L/kg | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states central_rif, is_liver1_rif, is_liver2_rif, is_liver3_rif, is_liver4_rif, is_liver5_rif, int_liver1_rif, int_liver2_rif …), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Asaumi_2022_quinidine_rifampicin_pbpk (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bquinidine%5D%20Quinidine_Asaumi2022_nlmixr2lib_rifampicin_pbpk&amp;body=Drug%3A%20quinidine%0ARecord%3A%20Quinidine_Asaumi2022_nlmixr2lib_rifampicin_pbpk%0APaper%3A%20Asaumi_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_quinidine%2FQuinidine_Asaumi2022_nlmixr2lib_rifampicin_pbpk%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
