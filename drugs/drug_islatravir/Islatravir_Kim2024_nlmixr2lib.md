<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Islatravir&quot;,&quot;href&quot;:&quot;drugs/drug_islatravir/&quot;},{&quot;label&quot;:&quot;Kim_2024 \u00b7 nlmixr2lib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Islatravir_Kinsale2024_nlmixr2lib_rat&quot;,&quot;label&quot;:&quot;Kinsale_2024_nlmixr2lib_rat&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_islatravir/Islatravir_Kinsale2024_nlmixr2lib_rat.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Islatravir — `Islatravir_Kim2024_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="Islatravir" model-id="Islatravir_Kim2024_nlmixr2lib" status="needs_review" stale="false" population="" measured-compound="islatravir" parameterization="apparent" topology="manual_model_class"></div>

## Citation
not matched (stem Kim_2024)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Kim_2024_islatravir`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Kim_2024_islatravir.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at DOSE_ISLATRAVIR_MG = 0.1, ROUTE_ORAL = 0, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Adults without HIV (oral single doses 5-400 mg and all implant cohorts) and treatment-naive adults with HIV-1 (oral single doses 0.5-30 mg, also the viral-load data) · condition Adults without HIV (oral single doses 5-400 mg and all implant cohorts) and treatment-naive adults with HIV-1 (oral single doses 0.5-30 mg, also the viral-load data) · n = 114.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 59 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Kim_2024_islatravir` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `beta_m` | 1e-13 |  | as estimated | yes |
| `beta_t` | 8e-12 |  | as estimated | yes |
| `cl_virus` | 23 | 1/day | as estimated | yes |
| `cl_virus_naive` | 2.3 | 1/day | as estimated | yes |
| `delta_m` | 0.0069 | 1/day | as estimated | yes |
| `delta_m1` | 0.0069 | 1/day | as estimated | yes |
| `delta_m2` | 0.09 | 1/day | as estimated | yes |
| `delta_pic_m` | 0.0035 | 1/day | as estimated | yes |
| `delta_pic_t` | 0.35 | 1/day | as estimated | yes |
| `delta_t` | 0.02 | 1/day | as estimated | yes |
| `delta_t1` | 0.5 | 1/day | as estimated | yes |
| `delta_t2` | 1.4 | 1/day | as estimated | yes |
| `k_m` | 0.07 | 1/day | as estimated | yes |
| `k_t` | 0.35 | 1/day | as estimated | yes |
| `kce_s6_exp` | -0.371 |  | as estimated |  |
| `kce_s6_int` | 81.45 | 1/h | log (shown back-transformed) |  |
| `lambda_m` | 6.9e+07 | cells/day | as estimated | yes |
| `lambda_t` | 2e+09 | cells/day | as estimated | yes |
| `lfsc_gt54` | 0.0583 |  | log (shown back-transformed) |  |
| `lfsc_le54` | 0.0412 |  | log (shown back-transformed) |  |
| `lic50` | 429.7 | nM | log (shown back-transformed) |  |
| `lk12` | 1.849 | 1/h | log (shown back-transformed) |  |
| `lk13` | 5.273 | 1/h | log (shown back-transformed) |  |
| `lk21` | 0.0023 | 1/h | log (shown back-transformed) |  |
| `lk31` | 0.0237 | 1/h | log (shown back-transformed) |  |
| `lka` | 0.4232 | 1/h | log (shown back-transformed) |  |
| `lkce_implant_48` | 25.3 | 1/h | log (shown back-transformed) |  |
| `lkce_implant_52` | 32.55 | 1/h | log (shown back-transformed) |  |
| `lkce_implant_54` | 19.35 | 1/h | log (shown back-transformed) |  |
| `lkce_implant_56` | 41.98 | 1/h | log (shown back-transformed) |  |
| `lkce_implant_62` | 36.87 | 1/h | log (shown back-transformed) |  |
| `lkce_oral_0p1` | 56.64 | 1/h | log (shown back-transformed) |  |
| `lkce_oral_0p25` | 40.32 | 1/h | log (shown back-transformed) |  |
| `lkce_oral_0p5` | 37.69 | 1/h | log (shown back-transformed) |  |
| `lkce_oral_0p75` | 26.82 | 1/h | log (shown back-transformed) |  |
| `lkce_oral_1` | 28.17 | 1/h | log (shown back-transformed) |  |
| `lkce_oral_10` | 17.46 | 1/h | log (shown back-transformed) |  |
| `lkce_oral_100` | 8.83 | 1/h | log (shown back-transformed) |  |
| `lkce_oral_15` | 13.81 | 1/h | log (shown back-transformed) |  |
| `lkce_oral_2` | 16.56 | 1/h | log (shown back-transformed) |  |
| `lkce_oral_200` | 10.57 | 1/h | log (shown back-transformed) |  |
| `lkce_oral_30` | 16.95 | 1/h | log (shown back-transformed) |  |
| `lkce_oral_400` | 9.1 | 1/h | log (shown back-transformed) |  |
| `lkce_oral_5` | 12.59 | 1/h | log (shown back-transformed) |  |
| `lkel` | 6.9 | 1/h | log (shown back-transformed) |  |
| `lkel_pbmc` | 0.0088 | 1/h | log (shown back-transformed) |  |
| `lkimpl_48` | 0.000192 | 1/h | log (shown back-transformed) |  |
| `lkimpl_52` | 0.000277 | 1/h | log (shown back-transformed) |  |
| `lkimpl_54` | 0.000307 | 1/h | log (shown back-transformed) |  |
| `lkimpl_56` | 0.000345 | 1/h | log (shown back-transformed) |  |
| `lkimpl_62` | 0.00046 | 1/h | log (shown back-transformed) |  |
| `lkr` | 0.000218 | 1/h | log (shown back-transformed) |  |
| `lksc_0` | 0.1521 | 1/h | log (shown back-transformed) |  |
| `lksc_c` | 0.0151 | 1/h | log (shown back-transformed) |  |
| `lvc` | 3.5 | L | log (shown back-transformed) | yes |
| `n_m` | 67 |  | as estimated | yes |
| `n_m_noninf` | 33 |  | as estimated | yes |
| `n_t` | 670 |  | as estimated | yes |
| `n_t_noninf` | 330 |  | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states implant, sc, pbmc_isltp, tcell_uninfected, macro_uninfected, tcell_early, macro_early, tcell_infected …), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Kim_2024_islatravir (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bislatravir%5D%20Islatravir_Kim2024_nlmixr2lib&amp;body=Drug%3A%20islatravir%0ARecord%3A%20Islatravir_Kim2024_nlmixr2lib%0APaper%3A%20Kim_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_islatravir%2FIslatravir_Kim2024_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
