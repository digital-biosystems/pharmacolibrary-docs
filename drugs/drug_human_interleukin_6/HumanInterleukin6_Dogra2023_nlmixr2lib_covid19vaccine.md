<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Human interleukin-6&quot;,&quot;href&quot;:&quot;drugs/drug_human_interleukin_6/&quot;},{&quot;label&quot;:&quot;Dogra_2023 \u00b7 nlmixr2lib_covid19vaccine&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Human interleukin-6 — `HumanInterleukin6_Dogra2023_nlmixr2lib_covid19vaccine`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="Human interleukin-6" model-id="HumanInterleukin6_Dogra2023_nlmixr2lib_covid19vaccine" status="needs_review" stale="false" population="" measured-compound="human interleukin-6" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Dogra_2023)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Dogra_2023_covid19vaccine`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/therapeuticArea/Dogra_2023_covid19vaccine.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Healthy adults (Collier 2021, Bayart 2021, Papazisis 2022); moderately infected COVID-19 patients (Lucas 2020 calibration set); cancer patients undergoing chemotherapy (Peeters 2022 n=63) or immunotherapy (Peeters 2022 n=16) · condition Healthy adults (Collier 2021, Bayart 2021, Papazisis 2022); moderately infected COVID-19 patients (Lucas 2020 calibration set); cancer patients undergoing chemotherapy (Peeters 2022 n=63) or immunotherapy (Peeters 2022 n=16) · n = 458.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 37 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Dogra_2023_covid19vaccine` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale |
|---|---|---|---|
| `ab_escape` | 1 |  | as estimated |
| `apc_bar` | 1e+06 | cell/mL | as estimated |
| `bcell_bar` | 1e+05 | cell/mL | as estimated |
| `beta_inf` | 0.004 |  | as estimated |
| `cd4_bar` | 6.31e+05 | cell/mL | as estimated |
| `cd8_bar` | 1e+05 | cell/mL | as estimated |
| `cl_ab` | 0.0027 | 1/day | as estimated |
| `delta_apc` | 0.2 | 1/day | as estimated |
| `delta_c` | 4.51e-05 | mL/cell/day | as estimated |
| `delta_cyt` | 1.71 | 1/day | as estimated |
| `delta_ic` | 0.15 | 1/day | as estimated |
| `delta_p` | 1.23 | 1/day | as estimated |
| `delta_t` | 0.00039 | 1/day | as estimated |
| `f_immune` | 1 |  | as estimated |
| `gamma_apc` | 0.4873 | 1/day | as estimated |
| `gamma_b` | 0.462 | 1/day | as estimated |
| `gamma_cd4` | 1.512 | 1/day | as estimated |
| `gamma_cd8` | 2.079 | 1/day | as estimated |
| `k_ab` | 0.11 | mL/U/day | as estimated |
| `k_apc` | 1.16 | mL/cell/day | as estimated |
| `k_eff` | 18.95 | U/mL | as estimated |
| `k_ifn1` | 4.86 | pg/mL | as estimated |
| `k_ifn2` | 0.0835 | pg/mL | as estimated |
| `k_il6` | 18.93 | pg/mL | as estimated |
| `k_v` | 0.5 | 1/mL | as estimated |
| `p_ab` | 0.35 | U/cell/day | as estimated |
| `p_ifn1` | 4.2 | pg/cell/day | as estimated |
| `p_ifn2` | 0.174 | pg/cell/day | as estimated |
| `p_il6` | 0.273 | pg/cell/day | as estimated |
| `p_v` | 3.39 |  | as estimated |
| `t_apc` | 0.159 | 1/day | as estimated |
| `t_b` | 0.4965 | mL/cell/day | as estimated |
| `t_bc` | 0.36 | mL/cell/day | as estimated |
| `t_cd4` | 0.0223 | mL/cell/day | as estimated |
| `t_cd8` | 0.023 | mL/cell/day | as estimated |
| `t_np` | 1 | day | as estimated |
| `v_eff_max` | 92.47 | % | as estimated |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states depot_antigen, apc, apc_active, cd4, cd4_effector, cd8, cd8_effector, bcell …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Dogra_2023_covid19vaccine (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhuman_interleukin_6%5D%20HumanInterleukin6_Dogra2023_nlmixr2lib_covid19vaccine&amp;body=Drug%3A%20human_interleukin_6%0ARecord%3A%20HumanInterleukin6_Dogra2023_nlmixr2lib_covid19vaccine%0APaper%3A%20Dogra_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_human_interleukin_6%2FHumanInterleukin6_Dogra2023_nlmixr2lib_covid19vaccine%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
