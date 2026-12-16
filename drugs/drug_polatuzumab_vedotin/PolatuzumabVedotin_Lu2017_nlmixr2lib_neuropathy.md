<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01F&quot;,&quot;href&quot;:&quot;atc/L01F.md&quot;},{&quot;label&quot;:&quot;polatuzumab vedotin&quot;,&quot;href&quot;:&quot;drugs/drug_polatuzumab_vedotin/&quot;},{&quot;label&quot;:&quot;Lu_2017 \u00b7 nlmixr2lib_neuropathy&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# polatuzumab vedotin — `PolatuzumabVedotin_Lu2017_nlmixr2lib_neuropathy`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="polatuzumab vedotin" model-id="PolatuzumabVedotin_Lu2017_nlmixr2lib_neuropathy" status="needs_review" stale="false" population="" measured-compound="polatuzumab vedotin" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Lu_2017)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Lu_2017_polatuzumab_neuropathy`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Lu_2017_polatuzumab_neuropathy.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at AGE = 65, ALB = 35, BLBCELL = None, BL_PN_GR1 = 0, CONMED_RITUX = 0, LINE_1L = 0, PRIOR_PLATIN = 0, PRIOR_RADIATION = 0, PRIOR_VINCA = 0, RACE_ASIAN = 0, SEXF = 0, TUMSZ = 5000, TUMTP_DLBCL = 0, TUMTP_OTHER_NHL = 0, WT = 75, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Relapsed/refractory B-cell non-Hodgkin lymphoma (NHL): follicular lymphoma (FL), diffuse large B-cell lymphoma (DLBCL), and other non-FL non-DLBCL histologies (mantle cell lymphoma, marginal-zone lymphoma, small lymphocytic lymphoma, transformed FL, CLL). · condition Relapsed/refractory B-cell non-Hodgkin lymphoma (NHL): follicular lymphoma (FL), diffuse large B-cell lymphoma (DLBCL), and other non-FL non-DLBCL histologies (mantle cell lymphoma, marginal-zone lymphoma, small lymphocytic lymphoma, transformed FL, CLL). · n = 155.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 42 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Lu_2017_polatuzumab_neuropathy` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | IIV (CV%) |
|---|---|---|---|---|
| `bcell_thr_cl_time` | 121 | cells/uL | as estimated |  |
| `clss_emax` | 0.223 |  | as estimated |  |
| `e_age_haz` | -0.00255 | 1/year | as estimated |  |
| `e_alb_cl` | -0.247 |  | as estimated |  |
| `e_alb_haz` | 0.0582 |  | as estimated |  |
| `e_asian_vc` | 0.929 |  | as estimated |  |
| `e_bl_pn_gr1_haz` | -0.222 |  | as estimated |  |
| `e_blbcell_cl` | 0.0212 |  | as estimated |  |
| `e_blbcell_cl_time` | 0.578 |  | as estimated |  |
| `e_conmed_ritux_cl` | 0.844 |  | as estimated |  |
| `e_conmed_ritux_haz` | -0.577 |  | as estimated |  |
| `e_conmed_ritux_kdes` | 0.932 |  | as estimated |  |
| `e_line1l_cl_time` | 3.53 |  | as estimated |  |
| `e_line1l_kdes` | 3.38 |  | as estimated |  |
| `e_line1l_vc` | 1.2 |  | as estimated |  |
| `e_prior_platin_haz` | 0.159 |  | as estimated |  |
| `e_prior_radiation_haz` | -0.00794 |  | as estimated |  |
| `e_prior_vinca_haz` | -0.102 |  | as estimated |  |
| `e_sexf_cl` | 0.9091 |  | as estimated |  |
| `e_sexf_haz` | 0.296 |  | as estimated |  |
| `e_sexf_vc` | 0.8333 |  | as estimated |  |
| `e_tumsz_cl` | 0.0521 |  | as estimated |  |
| `e_tumsz_haz` | 0.169 |  | as estimated |  |
| `e_tumtp_dlbcl_haz` | -0.0697 |  | as estimated |  |
| `e_tumtp_other_nhl_haz` | 0.688 |  | as estimated |  |
| `e_wt_cl` | 0.73 |  | as estimated |  |
| `e_wt_haz` | 0.0219 | 1/kg | as estimated |  |
| `e_wt_vc` | 0.5 |  | as estimated |  |
| `gamma_ns` | 2.27 |  | as estimated |  |
| `lalpha_haz` | 2.26e-06 | mL/ng/h | log (shown back-transformed) |  |
| `lbeta_haz` | 1.37 |  | log (shown back-transformed) |  |
| `lcl` | 0.0344 | L/h | log (shown back-transformed) | 19.57 |
| `lcl_exp_component` | 0.00623 | L/h | log (shown back-transformed) | 237.1 |
| `lcl_exp_kdes` | 0.0046 | 1/h | log (shown back-transformed) |  |
| `lk1e_haz` | 0.00036 | 1/h | log (shown back-transformed) |  |
| `lkm_ac` | 0.604 | ng/mL | log (shown back-transformed) |  |
| `lq` | 0.0145 | L/h | log (shown back-transformed) | 23.51 |
| `lt50_mo` | 3.53 | month | log (shown back-transformed) |  |
| `lvc` | 3.15 | L | log (shown back-transformed) | 12.33 |
| `lvmax` | 0.0203 | ng/mL/h | log (shown back-transformed) | 76.63 |
| `lvp` | 3.98 | L | log (shown back-transformed) | 33.61 |
| `tmbd50_cl_time` | 1150 | mm^2 | as estimated |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states effect, cumhaz), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (Michaelis-Menten elimination), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no reference value for covariates BLBCELL), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Lu_2017_polatuzumab_neuropathy (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpolatuzumab_vedotin%5D%20PolatuzumabVedotin_Lu2017_nlmixr2lib_neuropathy&amp;body=Drug%3A%20polatuzumab_vedotin%0ARecord%3A%20PolatuzumabVedotin_Lu2017_nlmixr2lib_neuropathy%0APaper%3A%20Lu_2017%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_polatuzumab_vedotin%2FPolatuzumabVedotin_Lu2017_nlmixr2lib_neuropathy%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
