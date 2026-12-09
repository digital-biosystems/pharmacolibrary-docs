<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Aceglutamide&quot;,&quot;href&quot;:&quot;drugs/drug_aceglutamide/&quot;},{&quot;label&quot;:&quot;Chen_2024 \u00b7 nlmixr2lib_nacetylglutamine_rat&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Aceglutamide — `Aceglutamide_Chen2024_nlmixr2lib_nacetylglutamine_rat`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="Aceglutamide" model-id="Aceglutamide_Chen2024_nlmixr2lib_nacetylglutamine_rat" status="needs_review" stale="false" population="" measured-compound="aceglutamide" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
Chen HY, Li C, Shao CY, Wu YJ, Wan HT, He Y. An auxiliary strategy of partial least squares regression in pharmacokinetic/pharmacodynamic studies: A case of application of guhong injection in myocardial ischemia/reperfusion rats. Journal of food and drug analysis (2024).
  ·  DOI: [10.38212/2224-6614.3492](https://doi.org/10.38212/2224-6614.3492)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Chen_2024_nAcetylglutamine_rat`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Chen_2024_nAcetylglutamine_rat.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at DOSE_GHI_MLKG = None, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** myocardial ischemia/reperfusion injury (30 min LAD ligation, 1 h reperfusion) · condition myocardial ischemia/reperfusion injury (30 min LAD ligation, 1 h reperfusion) · n = 18.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 45 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Chen_2024_nAcetylglutamine_rat` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `lcl_ghih` | 1.633 | L/h/kg | log (shown back-transformed) | yes |
| `lcl_ghil` | 1.577 | L/h/kg | log (shown back-transformed) | yes |
| `lcl_ghim` | 1.133 | L/h/kg | log (shown back-transformed) | yes |
| `lec50_ckmb_ghil` | 23.59 | ug/mL | log (shown back-transformed) | yes |
| `lec50_ckmb_ghim` | 87.95 | ug/mL | log (shown back-transformed) | yes |
| `lec50_ctni_ghih` | 273.6 | ug/mL | log (shown back-transformed) | yes |
| `lec50_ctni_ghil` | 39.99 | ug/mL | log (shown back-transformed) | yes |
| `lec50_ctni_ghim` | 79.99 | ug/mL | log (shown back-transformed) | yes |
| `lec50_hbdh_ghih` | 154.6 | ug/mL | log (shown back-transformed) | yes |
| `lec50_hbdh_ghil` | 39.96 | ug/mL | log (shown back-transformed) | yes |
| `lec50_hbdh_ghim` | 211.8 | ug/mL | log (shown back-transformed) | yes |
| `lec50_ima_ghih` | 278.4 | ug/mL | log (shown back-transformed) | yes |
| `lec50_ima_ghil` | 34.03 | ug/mL | log (shown back-transformed) | yes |
| `lec50_ima_ghim` | 257.8 | ug/mL | log (shown back-transformed) | yes |
| `lemax_ckmb_ghil` | 11.04 | ng/mL | log (shown back-transformed) | yes |
| `lemax_ckmb_ghim` | 13.09 | ng/mL | log (shown back-transformed) | yes |
| `lemax_ctni_ghih` | 10.16 | ng/mL | log (shown back-transformed) | yes |
| `lemax_ctni_ghil` | 4.608 | ng/mL | log (shown back-transformed) | yes |
| `lemax_ctni_ghim` | 6.714 | ng/mL | log (shown back-transformed) | yes |
| `lemax_hbdh_ghih` | 91.93 | ng/mL | log (shown back-transformed) | yes |
| `lemax_hbdh_ghil` | 48.85 | ng/mL | log (shown back-transformed) | yes |
| `lemax_hbdh_ghim` | 72.31 | ng/mL | log (shown back-transformed) | yes |
| `lemax_ima_ghih` | 77.92 | U/mL | log (shown back-transformed) | yes |
| `lemax_ima_ghil` | 31.14 | U/mL | log (shown back-transformed) | yes |
| `lemax_ima_ghim` | 42.73 | U/mL | log (shown back-transformed) | yes |
| `lhill_ckmb_ghil` | 0.077 |  | log (shown back-transformed) | yes |
| `lhill_ckmb_ghim` | 0.096 |  | log (shown back-transformed) | yes |
| `lhill_ctni_ghih` | 0.228 |  | log (shown back-transformed) | yes |
| `lhill_ctni_ghil` | 0.037 |  | log (shown back-transformed) | yes |
| `lhill_ctni_ghim` | 0.035 |  | log (shown back-transformed) | yes |
| `lhill_hbdh_ghih` | 0.136 |  | log (shown back-transformed) | yes |
| `lhill_hbdh_ghil` | 0.023 |  | log (shown back-transformed) | yes |
| `lhill_hbdh_ghim` | 0.01 |  | log (shown back-transformed) | yes |
| `lhill_ima_ghih` | 0.398 |  | log (shown back-transformed) | yes |
| `lhill_ima_ghil` | 0.055 |  | log (shown back-transformed) | yes |
| `lhill_ima_ghim` | 0.01 |  | log (shown back-transformed) | yes |
| `lq_ghih` | 8.631 | L/h/kg | log (shown back-transformed) | yes |
| `lq_ghil` | 8.185 | L/h/kg | log (shown back-transformed) | yes |
| `lq_ghim` | 1.771 | L/h/kg | log (shown back-transformed) | yes |
| `lvc_ghih` | 0.339 | L/kg | log (shown back-transformed) | yes |
| `lvc_ghil` | 0.223 | L/kg | log (shown back-transformed) | yes |
| `lvc_ghim` | 0.024 | L/kg | log (shown back-transformed) | yes |
| `lvp_ghih` | 1.144 | L/kg | log (shown back-transformed) | yes |
| `lvp_ghil` | 1.381 | L/kg | log (shown back-transformed) | yes |
| `lvp_ghim` | 0.445 | L/kg | log (shown back-transformed) | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (no reference value for covariates DOSE_GHI_MLKG), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Chen_2024_nAcetylglutamine_rat (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Baceglutamide%5D%20Aceglutamide_Chen2024_nlmixr2lib_nacetylglutamine_rat&amp;body=Drug%3A%20aceglutamide%0ARecord%3A%20Aceglutamide_Chen2024_nlmixr2lib_nacetylglutamine_rat%0APaper%3A%20Chen_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_aceglutamide%2FAceglutamide_Chen2024_nlmixr2lib_nacetylglutamine_rat%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
