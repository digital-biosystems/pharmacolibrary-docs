<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;mab&quot;,&quot;href&quot;:&quot;drugs/drug_mab/&quot;},{&quot;label&quot;:&quot;Patidar_2024 \u00b7 nlmixr2lib_mouse&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# mab — `Mab_Patidar2024_nlmixr2lib_mouse`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="mab" model-id="Mab_Patidar2024_nlmixr2lib_mouse" status="needs_review" stale="false" population="" measured-compound="mab" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Patidar_2024)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Patidar_2024_mAb_mouse`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Patidar_2024_mAb_mouse.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Healthy wild-type mice, FcRn knockout mice, and human-FcRn transgenic mice; plus tumour-bearing mice for the anti-CEA target-mediated case. · condition Healthy wild-type mice, FcRn knockout mice, and human-FcRn transgenic mice; plus tumour-bearing mice for the anti-CEA target-mediated case..

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 44 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Patidar_2024_mAb_mouse` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `alpha_l` | 0.042 |  | as estimated | yes |
| `bw` | 0.028 | kg | as estimated | yes |
| `charge` | 0 |  | as estimated | yes |
| `clcat` | 5.396e-05 | L/h | as estimated | yes |
| `clrec_p` | 7.27e-06 | L/h | as estimated | yes |
| `fcrn_b` | 4e+04 | nM | as estimated | yes |
| `fr` | 0.715 |  | as estimated | yes |
| `gfr` | 0.0167 | L/h | as estimated | yes |
| `icc_t` | 0 | nM | as estimated | yes |
| `icc_tm` | 0 | nM | as estimated | yes |
| `k1off_per_h` | 1.8 | 1/h | as estimated | yes |
| `k1on_per_nm_h` | 0.12 |  | as estimated | yes |
| `kdeg_per_h` | 42.9 | 1/h | as estimated | yes |
| `keoff_per_h` | 0.0508 | 1/h | as estimated | yes |
| `keon_per_nm_h` | 5.904 |  | as estimated | yes |
| `kint_per_h` | 0.015 | 1/h | as estimated | yes |
| `koff_per_h` | 0.0508 | 1/h | as estimated | yes |
| `kon_per_nm_h` | 5.9 |  | as estimated | yes |
| `kpt_per_h` | 0.3465 | 1/h | as estimated | yes |
| `kptm_per_h` | 0.0192 | 1/h | as estimated | yes |
| `kup_p_per_h` | 0.05 | 1/h | as estimated | yes |
| `kup_per_h` | 0.0276 | 1/h | as estimated | yes |
| `l1` | 0.0002782 | L/h | as estimated | yes |
| `l2` | 0.0004679 | L/h | as estimated | yes |
| `ltot` | 0.000738 | L/h | as estimated | yes |
| `lvp` | 0.00085 | L | log (shown back-transformed) | yes |
| `mw` | 1.5e+05 | Da | as estimated | yes |
| `r_large` | 22.85 | nm | as estimated | yes |
| `r_small` | 4.44 | nm | as estimated | yes |
| `rm_total` | 71.86 | nM | as estimated | yes |
| `sigma_leaky` | 0.86 |  | as estimated | yes |
| `sigma_tight` | 0.9 |  | as estimated | yes |
| `spino1` | 1 |  | as estimated | yes |
| `spino2` | 1 |  | as estimated | yes |
| `spino_p` | 1 |  | as estimated | yes |
| `ve1` | 9.404e-05 | L | as estimated | yes |
| `ve2` | 3.685e-05 | L | as estimated | yes |
| `vis1` | 0.003554 | L | as estimated | yes |
| `vis2` | 0.001354 | L | as estimated | yes |
| `vlymph` | 0.001717 | L | as estimated | yes |
| `vv1` | 0.0004695 | L | as estimated | yes |
| `vv2` | 0.0003477 | L | as estimated | yes |
| `x_j` | 0.38 |  | as estimated | yes |
| `xp_nm3` | 1.32e+04 | nm^3 | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states a_p, t_p, atc_p, a_e, t_e, atc_e, fcrn_e, fcrna_e …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Patidar_2024_mAb_mouse (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmab%5D%20Mab_Patidar2024_nlmixr2lib_mouse&amp;body=Drug%3A%20mab%0ARecord%3A%20Mab_Patidar2024_nlmixr2lib_mouse%0APaper%3A%20Patidar_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_mab%2FMab_Patidar2024_nlmixr2lib_mouse%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
