<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Dotatate&quot;,&quot;href&quot;:&quot;drugs/drug_dotatate/&quot;},{&quot;label&quot;:&quot;Budiansah_2025 \u00b7 nlmixr2lib_pbpk&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Dotatate — `Dotatate_Budiansah2025_nlmixr2lib_pbpk`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="Dotatate" model-id="Dotatate_Budiansah2025_nlmixr2lib_pbpk" status="needs_review" stale="false" population="" measured-compound="dotatate" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
Budiansah I, Hardiansyah D, Riana A, Pawiro SA, Beer AJ, Glatting G. Accuracy and precision analyses of single-time-point dosimetry utilising physiologically-based pharmacokinetic modelling and non-linear mixed-effects modelling. EJNMMI physics (2025).
  ·  DOI: [10.1186/s40658-025-00726-7](https://doi.org/10.1186/s40658-025-00726-7)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Budiansah_2025_dotatate_pbpk`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Budiansah_2025_dotatate_pbpk.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at BSA = 1.73, CRCL = 100, HCT = 0.42, ORGVOL_KIDNEY = None, ORGVOL_LIVER = None, ORGVOL_SPLEEN = None, SEXF = 0, TUMTP_NET = 0, TUM_VOL = None, WT = 71, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Four patients with metastasised neuroendocrine tumours and four with meningiomas, all scheduled for two to three cycles of [90Y]Y-DOTA-TATE peptide receptor radionuclide therapy. · condition Four patients with metastasised neuroendocrine tumours and four with meningiomas, all scheduled for two to three cycles of [90Y]Y-DOTA-TATE peptide receptor radionuclide therapy. · n = 8.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 36 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Budiansah_2025_dotatate_pbpk` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `f_ex_frac` | 0.98 |  | as estimated | yes |  |
| `fperf_adren` | 6 | mL/min/g | as estimated | yes |  |
| `fperf_prost` | 0.18 | mL/min/g | as estimated | yes |  |
| `fperf_tu_men` | 0.9 | mL/min/g | as estimated | yes |  |
| `fperf_tu_net` | 1 | mL/min/g | as estimated | yes |  |
| `fperf_uterus` | 1 | mL/min/g | as estimated | yes |  |
| `kdiss` | 0.4 | nmol/L | as estimated | yes |  |
| `koff` | 0.04 | 1/min | as estimated | yes |  |
| `kps_liver` | 2 | mL/min/g | as estimated | yes |  |
| `kps_muscle` | 0.02 | mL/min/g | as estimated | yes |  |
| `kps_prost` | 0.1 | mL/min/g | as estimated | yes |  |
| `kps_tu_men` | 0.31 | mL/min/g | as estimated | yes |  |
| `kps_tu_net` | 0.2 | mL/min/g | as estimated | yes |  |
| `kps_uterus` | 0.2 | mL/min/g | as estimated | yes |  |
| `lambda_phy` | 0.000171 | 1/min | as estimated | yes |  |
| `lkdeg_nt` | 0.000101 | 1/min | log (shown back-transformed) |  | 19 |
| `lkdeg_tumor` | 0.000115 | 1/min | log (shown back-transformed) |  | 36 |
| `lkint_nt` | 0.00236 | 1/min | log (shown back-transformed) |  | 28 |
| `lkint_tumor` | 0.00139 | 1/min | log (shown back-transformed) |  | 37 |
| `lkpr` | 0.00055 | 1/min | log (shown back-transformed) |  | 52 |
| `lrdens_kidney` | 4.55 | nmol/L | log (shown back-transformed) |  | 45 |
| `lrdens_liver` | 0.94 | nmol/L | log (shown back-transformed) |  | 43 |
| `lrdens_rest` | 0.36 | nmol/L | log (shown back-transformed) |  | 97 |
| `lrdens_spleen` | 7.37 | nmol/L | log (shown back-transformed) |  | 52 |
| `lrdens_tumor` | 15.9 | nmol/L | log (shown back-transformed) |  | 101 |
| `phi_gfr` | 0.66 |  | as estimated | yes |  |
| `rratio_adren` | 1.65 |  | as estimated | yes |  |
| `rratio_gi` | 0.16 |  | as estimated | yes |  |
| `rratio_muscle` | 0.0056 |  | as estimated | yes |  |
| `rratio_prost` | 0.26 |  | as estimated | yes |  |
| `rratio_rm` | 0.028 |  | as estimated | yes |  |
| `rratio_uterus` | 0.092 |  | as estimated | yes |  |
| `vfrac_tu_int_men` | 0.23 |  | as estimated | yes |  |
| `vfrac_tu_int_net` | 0.3 |  | as estimated | yes |  |
| `vfrac_tu_v_men` | 0.11 |  | as estimated | yes |  |
| `vfrac_tu_v_net` | 0.1 |  | as estimated | yes |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states pv_tumor_tot, pv_liver_tot, pv_spleen_tot, pv_gi_tot, pv_muscle_tot, pv_redmarrow_tot, pv_reprod_tot, pv_adrenals_tot …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no reference value for covariates ORGVOL_KIDNEY, ORGVOL_LIVER, ORGVOL_SPLEEN, TUM_VOL), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Budiansah_2025_dotatate_pbpk (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdotatate%5D%20Dotatate_Budiansah2025_nlmixr2lib_pbpk&amp;body=Drug%3A%20dotatate%0ARecord%3A%20Dotatate_Budiansah2025_nlmixr2lib_pbpk%0APaper%3A%20Budiansah_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dotatate%2FDotatate_Budiansah2025_nlmixr2lib_pbpk%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
