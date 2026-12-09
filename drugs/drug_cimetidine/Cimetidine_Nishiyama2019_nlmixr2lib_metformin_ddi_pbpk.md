<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A02B&quot;,&quot;href&quot;:&quot;atc/A02B.md&quot;},{&quot;label&quot;:&quot;cimetidine&quot;,&quot;href&quot;:&quot;drugs/drug_cimetidine/&quot;},{&quot;label&quot;:&quot;Nishiyama_2019 \u00b7 nlmixr2lib_metformin_ddi_pbpk&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# cimetidine — `Cimetidine_Nishiyama2019_nlmixr2lib_metformin_ddi_pbpk`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="cimetidine" model-id="Cimetidine_Nishiyama2019_nlmixr2lib_metformin_ddi_pbpk" status="needs_review" stale="false" population="" measured-compound="cimetidine" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Nishiyama_2019)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Nishiyama_2019_metformin_cimetidine_ddi_pbpk`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Nishiyama_2019_metformin_cimetidine_ddi_pbpk.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** healthy adults · condition healthy adults · n = 6.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 76 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Nishiyama_2019_metformin_cimetidine_ddi_pbpk` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `beta_kidney_met` | 0.1 |  | as estimated | yes |
| `beta_liver_met` | 0.5 |  | as estimated | yes |
| `cl_met_h_cim` | 11.3 | L/h | as estimated | yes |
| `clint_all_met` | 10.7 | L/h | as estimated | yes |
| `fafg_cim` | 0.92 |  | as estimated | yes |
| `fafg_met` | 0.84 |  | as estimated | yes |
| `fu_cim` | 0.8 |  | as estimated | yes |
| `ht` | 0.44 |  | as estimated | yes |
| `ki_mate_um` | 3.93 | umol/L | as estimated | yes |
| `ki_oct1_um` | 104 | umol/L | as estimated | yes |
| `ki_oct2_um` | 159 | umol/L | as estimated | yes |
| `kin_rbc_met` | 0.006 | 1/h | as estimated | yes |
| `km_mate_um_cim` | 7.7 | umol/L | as estimated | yes |
| `km_mate_um_met` | 740 | umol/L | as estimated | yes |
| `km_oat3_um_cim` | 161 | umol/L | as estimated | yes |
| `km_oct1_um_met` | 1470 | umol/L | as estimated | yes |
| `km_oct2_um_cim` | 72.6 | umol/L | as estimated | yes |
| `km_oct2_um_met` | 1178 | umol/L | as estimated | yes |
| `kout_rbc_met` | 0.02 | 1/h | as estimated | yes |
| `kp_adipose_cim` | 0.24 |  | as estimated | yes |
| `kp_adipose_met` | 0.27 |  | as estimated | yes |
| `kp_muscle_cim` | 0.86 |  | as estimated | yes |
| `kp_muscle_met` | 2.09 |  | as estimated | yes |
| `kp_skin_cim` | 0.72 |  | as estimated | yes |
| `kp_skin_met` | 1.46 |  | as estimated | yes |
| `lam_cim` | 0.1 |  | as estimated | yes |
| `lka_cim` | 0.7 | 1/h | log (shown back-transformed) | yes |
| `lka_met` | 0.21 | 1/h | log (shown back-transformed) |  |
| `lktrans_met` | 0.61 | 1/h | log (shown back-transformed) |  |
| `lr_mate_dif_met` | 183 |  | log (shown back-transformed) |  |
| `ltlag_cim` | 0.15 | h | log (shown back-transformed) | yes |
| `pd_cim` | 7.9e-05 | m/h | as estimated | yes |
| `pd_met` | 1.8e-05 | m/h | as estimated | yes |
| `ph_b_cim` | 7.4 |  | as estimated | yes |
| `ph_c_cim` | 7.2 |  | as estimated | yes |
| `ph_u_cd_cim` | 6.4 |  | as estimated | yes |
| `ph_u_dt_cim` | 6.7 |  | as estimated | yes |
| `ph_u_pt_cim` | 7 |  | as estimated | yes |
| `pka_cim` | 6.9 |  | as estimated | yes |
| `ps_act_cim` | 12 | L/h | as estimated | yes |
| `qadipose` | 15.6 | L/h | as estimated | yes |
| `qgfr` | 7.5 | L/h | as estimated | yes |
| `qh` | 87 | L/h | as estimated | yes |
| `qmuscle` | 45 | L/h | as estimated | yes |
| `qr` | 74.4 | L/h | as estimated | yes |
| `qskin` | 18 | L/h | as estimated | yes |
| `qurine` | 0.06 | L/h | as estimated | yes |
| `r_oct1_met` | 1.32 |  | as estimated | yes |
| `r_oct2_cim` | 1.32 |  | as estimated | yes |
| `r_oct2_met` | 1.32 |  | as estimated | yes |
| `rb_cim` | 0.97 |  | as estimated | yes |
| `rdif_cim` | 1.16 |  | as estimated | yes |
| `rdif_met` | 0.186 |  | as estimated | yes |
| `sa_r_cd` | 0.045 | m^2 | as estimated | yes |
| `sa_r_dt` | 0.21 | m^2 | as estimated | yes |
| `sa_r_pt` | 0.81 | m^2 | as estimated | yes |
| `sa_u_cd` | 0.045 | m^2 | as estimated | yes |
| `sa_u_dt` | 0.21 | m^2 | as estimated | yes |
| `sa_u_pt` | 6.1 | m^2 | as estimated | yes |
| `vadipose` | 10 | L | as estimated | yes |
| `vblood` | 5.2 | L | as estimated | yes |
| `veh` | 0.469 | L | as estimated | yes |
| `vhc` | 1.22 | L | as estimated | yes |
| `vkidney` | 0.28 | L | as estimated | yes |
| `vmax_mate_umol_cim` | 453 | umol/h | as estimated | yes |
| `vmax_oat3_umol_cim` | 4124 | umol/h | as estimated | yes |
| `vmax_oct2_umol_cim` | 7265 | umol/h | as estimated | yes |
| `vmuscle` | 35 | L | as estimated | yes |
| `volt_h` | -40 | mV | as estimated | yes |
| `volt_ucd` | -30 | mV | as estimated | yes |
| `volt_udt` | -50 | mV | as estimated | yes |
| `volt_upt` | -60 | mV | as estimated | yes |
| `volt_vcd` | -70 | mV | as estimated | yes |
| `volt_vdt` | -60 | mV | as estimated | yes |
| `volt_vpt` | -70 | mV | as estimated | yes |
| `vskin` | 7.8 | L | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states intestine_cim, a_feces_cim, blood_cim, muscle_cim, skin_cim, adipose_cim, is_liver_cim, int_liver_cim …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Nishiyama_2019_metformin_cimetidine_ddi_pbpk (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcimetidine%5D%20Cimetidine_Nishiyama2019_nlmixr2lib_metformin_ddi_pbpk&amp;body=Drug%3A%20cimetidine%0ARecord%3A%20Cimetidine_Nishiyama2019_nlmixr2lib_metformin_ddi_pbpk%0APaper%3A%20Nishiyama_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cimetidine%2FCimetidine_Nishiyama2019_nlmixr2lib_metformin_ddi_pbpk%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
