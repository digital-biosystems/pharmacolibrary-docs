<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Contezolid&quot;,&quot;href&quot;:&quot;drugs/drug_contezolid/&quot;},{&quot;label&quot;:&quot;Bulitta_2024 \u00b7 nlmixr2lib&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Contezolid — `Contezolid_Bulitta2024_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="Contezolid" model-id="Contezolid_Bulitta2024_nlmixr2lib" status="needs_review" stale="false" population="" measured-compound="contezolid" parameterization="apparent" topology="manual_model_class"></div>

## Citation
Bulitta JB, Fang E, Stryjewski ME, Wang W, Atiee GJ, Stark JG et al. Population pharmacokinetic rationale for intravenous contezolid acefosamil followed by oral contezolid dosage regimens. Antimicrobial agents and chemotherapy 68(4):e0140023 (2024).
  ·  DOI: [10.1128/aac.01400-23](https://doi.org/10.1128/aac.01400-23)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Bulitta_2024_contezolid`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Bulitta_2024_contezolid.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at DIS_CSSSI = 0, DOSE_CONTEZOLID_MG = None, FED = 0, OCC = 0, STUDY_MRX4002 = 0, WT = 70, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** 110 healthy volunteers (MRX4-002, MRX-I-02) and 74 adult phase 2 patients with acute bacterial skin and skin structure infection (MRX-I-03) · condition 110 healthy volunteers (MRX4-002, MRX-I-02) and 74 adult phase 2 patients with acute bacterial skin and skin structure infection (MRX-I-03) · n = 184.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 46 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Bulitta_2024_contezolid` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `addSd` | 0.00233 | mg/L | as estimated |  |  |
| `addSd_Cc_iv` | 0.0392 | mg/L | as estimated |  |  |
| `addSd_mrx1320` | 0.00133 | mg/L | as estimated |  |  |
| `addSd_mrx1320_iv` | 0.00636 | mg/L | as estimated |  |  |
| `cl_time_hill_mrx1352` | 2.72 |  | as estimated |  |  |
| `e_wt_cl` | 0.75 |  | as estimated | yes |  |
| `e_wt_vc` | 1 |  | as estimated | yes |  |
| `lcl` | 2.322 | L/h | as estimated |  | 23.72 |
| `lcl_csssi` | 2.425 | L/h | as estimated |  | 57.94 |
| `lcl_loss_mrx1352` | 0.00987 | L/h | log (shown back-transformed) |  | 105.2 |
| `lcl_mrx1320` | 0.853 | L/h | log (shown back-transformed) |  | 16.51 |
| `lcl_mrx1352` | 1.46 | L/h | log (shown back-transformed) |  | 20.2 |
| `lcl_ss_mrx1352` | 6.6 | L/h | log (shown back-transformed) |  | 10.93 |
| `lcl_t50_mrx1352` | 116 | h | log (shown back-transformed) |  | 20.2 |
| `lec50_mrx1352` | 64.9 | mg/L | log (shown back-transformed) |  | 12.75 |
| `lemax_loss_mrx1352` | 2.94e+04 |  | log (shown back-transformed) |  | 6.768 |
| `lemax_mrx1352` | 145 |  | log (shown back-transformed) |  | 62.47 |
| `lfdepot` | 0.64 |  | log (shown back-transformed) |  | 15.08 |
| `lfdepot_1200fasted` | -0.7236 |  | as estimated |  | 10.03 |
| `lfdepot_1200fed` | -0.1985 |  | as estimated |  | 10.03 |
| `lfdepot_400fasted` | -0.5009 |  | as estimated |  | 10.03 |
| `lfdepot_400fed` | -0.07904 |  | as estimated |  | 10.03 |
| `lfdepot_800fasted` | -0.7614 |  | as estimated |  | 10.03 |
| `lhill_mrx1352` | 7.01 |  | log (shown back-transformed) |  | 10.03 |
| `lka` | -0.3548 | 1/h | as estimated |  | 15.08 |
| `lka_fasted` | -0.5121 | 1/h | as estimated |  | 39.53 |
| `lkel_cza` | 2.111 | 1/h | log (shown back-transformed) |  | 58.56 |
| `lkm_cza` | 0.96 | mg | log (shown back-transformed) |  | 15.08 |
| `lkm_mrx1320` | 0.657 | mg/L | log (shown back-transformed) |  | 52.21 |
| `lmtt` | -0.2336 | h | as estimated |  | 69.93 |
| `lmtt_fasted` | -0.9808 | h | as estimated |  | 108.8 |
| `lq` | 69.9 | L/h | log (shown back-transformed) |  | 235.2 |
| `lq_mrx1320` | 16.4 | L/h | log (shown back-transformed) |  | 27.29 |
| `lq_mrx1352` | 10.2 | L/h | log (shown back-transformed) |  | 28.35 |
| `lvc` | 3 | L | log (shown back-transformed) | yes | 28.77 |
| `lvc_mrx1320` | 29.6 | L | log (shown back-transformed) |  | 61.45 |
| `lvc_mrx1352` | 7.61 | L | log (shown back-transformed) |  | 14.68 |
| `lvmax_cza` | 802 | mg/h | log (shown back-transformed) |  | 37.42 |
| `lvmax_mrx1320` | 74.2 | mg/h | log (shown back-transformed) |  | 31.33 |
| `lvp` | 14.1 | L | log (shown back-transformed) |  | 28.35 |
| `lvp_mrx1320` | 67.9 | L | log (shown back-transformed) |  | 63.75 |
| `lvp_mrx1352` | 13 | L | log (shown back-transformed) |  | 21.54 |
| `propSd` | 0.536 |  | as estimated |  |  |
| `propSd_Cc_iv` | 0.192 |  | as estimated |  |  |
| `propSd_mrx1320` | 0.495 |  | as estimated |  |  |
| `propSd_mrx1320_iv` | 0.117 |  | as estimated |  |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states depot_iv, central_mrx1352, peripheral1_mrx1352, transit1, transit2, transit3, central_mrx1320, peripheral1_mrx1320), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no reference value for covariates DOSE_CONTEZOLID_MG), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Bulitta_2024_contezolid (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

## Validation

**Import checks (closed-form rules on the imported values):**

| check | status | obtained |
|---|---|---|
| C0_has_structural_params | fail | 0 |
| C0b_disposition_core | fail |  |
| C7_apparent_coherence | pass |  |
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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcontezolid%5D%20Contezolid_Bulitta2024_nlmixr2lib&amp;body=Drug%3A%20contezolid%0ARecord%3A%20Contezolid_Bulitta2024_nlmixr2lib%0APaper%3A%20Bulitta_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_contezolid%2FContezolid_Bulitta2024_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
