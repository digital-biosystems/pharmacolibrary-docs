<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N01A&quot;,&quot;href&quot;:&quot;atc/N01A.md&quot;},{&quot;label&quot;:&quot;trichloroethylene&quot;,&quot;href&quot;:&quot;drugs/drug_trichloroethylene/&quot;},{&quot;label&quot;:&quot;Chiu_2014 \u00b7 nlmixr2lib_mouse_pbpk&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# trichloroethylene — `Trichloroethylene_Chiu2014_nlmixr2lib_mouse_pbpk`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="trichloroethylene" model-id="Trichloroethylene_Chiu2014_nlmixr2lib_mouse_pbpk" status="needs_review" stale="false" population="" measured-compound="trichloroethylene" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Chiu_2014)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Chiu_2014_tce_mouse_pbpk`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Chiu_2014_tce_mouse_pbpk.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at WT = 70, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** healthy (TCE metabolism / risk-assessment study) · condition healthy (TCE metabolism / risk-assessment study) · n = 17.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 61 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Chiu_2014_tce_mouse_pbpk` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `clkid0` | 0.34 | L/h/kg | as estimated | yes |
| `fqc_fat` | 0.07 |  | as estimated | yes |
| `fqc_gut` | 0.141 |  | as estimated | yes |
| `fqc_kid` | 0.091 |  | as estimated | yes |
| `fqc_liv` | 0.02 |  | as estimated | yes |
| `fqc_slw` | 0.217 |  | as estimated | yes |
| `frac_plas` | 0.52 |  | as estimated | yes |
| `frackiddcvc` | 0.5 |  | as estimated | yes |
| `fvc_bld` | 0.049 |  | as estimated | yes |
| `fvc_fat` | 0.07 |  | as estimated | yes |
| `fvc_gut` | 0.049 |  | as estimated | yes |
| `fvc_kid` | 0.017 |  | as estimated | yes |
| `fvc_liv` | 0.055 |  | as estimated | yes |
| `fvc_perf` | 0.8897 |  | as estimated | yes |
| `fvc_rap` | 0.1 |  | as estimated | yes |
| `lkAD` | 0.2618 | 1/h | log (shown back-transformed) | yes |
| `lkAS` | 0.9266 | 1/h | log (shown back-transformed) | yes |
| `lkTSD` | 3.896 | 1/h | log (shown back-transformed) | yes |
| `lnBMaxkDC` | 1.523 | umol/L | log (shown back-transformed) | yes |
| `lnClDCVGC` | 0.02652 |  | log (shown back-transformed) | yes |
| `lnFracOtherC` | 0.01537 |  | logit (shown back-transformed) | yes |
| `lnFracTCAC` | 0.2393 |  | log (shown back-transformed) | yes |
| `lnKMC` | 0.08716 | mg/L | log (shown back-transformed) | yes |
| `lnKMGluc` | 30.27 | mg/L | log (shown back-transformed) | yes |
| `lnKMTCOH` | 0.9377 | mg/L | log (shown back-transformed) | yes |
| `lnPRBCPlasTCAC` | 2.433 |  | log (shown back-transformed) | yes |
| `lnPeffDCA` | 39.25 |  | log (shown back-transformed) | yes |
| `lnPeffDCVC` | 395.4 |  | log (shown back-transformed) | yes |
| `lnPeffDCVG` | 1.095 |  | log (shown back-transformed) | yes |
| `lnQCC` | 1.164 | L/h | log (shown back-transformed) | yes |
| `lnVMaxC` | 0.531 | mg/h | log (shown back-transformed) | yes |
| `lnVMaxDCVGC` | 0.007013 | mg/h | log (shown back-transformed) | yes |
| `lnVMaxGlucC` | 102.5 | mg/h | log (shown back-transformed) | yes |
| `lnVMaxTCOHC` | 3.127 | mg/h | log (shown back-transformed) | yes |
| `lnVPRC` | 0.7269 |  | log (shown back-transformed) | yes |
| `lnkBileC` | 2.37 | 1/h | log (shown back-transformed) | yes |
| `lnkClearDCAC` | 0.07654 | 1/h | log (shown back-transformed) | yes |
| `lnkDCAcen_perC` | 3.49 | 1/h | log (shown back-transformed) | yes |
| `lnkDCAper_cenC` | 0.1177 | 1/h | log (shown back-transformed) | yes |
| `lnkDCVGC` | 8.935 | 1/h | log (shown back-transformed) | yes |
| `lnkDissocC` | 1.595 | umol/L | log (shown back-transformed) | yes |
| `lnkEHRC` | 0.03877 | 1/h | log (shown back-transformed) | yes |
| `lnkElimDCVCC` | 0.3198 | 1/h | log (shown back-transformed) | yes |
| `lnkMetTCAC` | 0.4976 | 1/h | log (shown back-transformed) | yes |
| `lnkMetTCOHC` | 7.243 | 1/h | log (shown back-transformed) | yes |
| `lnkUrnTCAC` | 0.1212 | 1/h | log (shown back-transformed) | yes |
| `lnkUrnTCOGC` | 10.28 | 1/h | log (shown back-transformed) | yes |
| `pb_tce` | 15 |  | as estimated | yes |
| `pbod_tca0` | 0.88 |  | as estimated | yes |
| `pbod_tcog` | 1.11 |  | as estimated | yes |
| `pbod_tcoh` | 1.11 |  | as estimated | yes |
| `pfat_tce` | 36 |  | as estimated | yes |
| `pgut_tce` | 1.9 |  | as estimated | yes |
| `pkid_tce` | 2.1 |  | as estimated | yes |
| `pliv_tca0` | 1.18 |  | as estimated | yes |
| `pliv_tce` | 1.7 |  | as estimated | yes |
| `pliv_tcog` | 1.3 |  | as estimated | yes |
| `pliv_tcoh` | 1.3 |  | as estimated | yes |
| `prap_tce` | 1.9 |  | as estimated | yes |
| `pslw_tce` | 2.4 |  | as estimated | yes |
| `vmaxkid0` | 60 | mg/h/kg | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states AStom, ADuod, ABld, ARap, ASlw, AFat, AGut, ALiv …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (Michaelis-Menten elimination), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Chiu_2014_tce_mouse_pbpk (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btrichloroethylene%5D%20Trichloroethylene_Chiu2014_nlmixr2lib_mouse_pbpk&amp;body=Drug%3A%20trichloroethylene%0ARecord%3A%20Trichloroethylene_Chiu2014_nlmixr2lib_mouse_pbpk%0APaper%3A%20Chiu_2014%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_trichloroethylene%2FTrichloroethylene_Chiu2014_nlmixr2lib_mouse_pbpk%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
