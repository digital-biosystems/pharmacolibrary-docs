<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;naked antibody&quot;,&quot;href&quot;:&quot;drugs/drug_naked_antibody/&quot;},{&quot;label&quot;:&quot;Chang_2023 \u00b7 nlmixr2lib_trastuzumab_vc_mmae_mouse_qsp&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# naked antibody — `NakedAntibody_Chang2023_nlmixr2lib_trastuzumab_vc_mmae_mouse`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="naked antibody" model-id="NakedAntibody_Chang2023_nlmixr2lib_trastuzumab_vc_mmae_mouse" status="needs_review" stale="false" population="" measured-compound="naked antibody" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Chang_2023)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Chang_2023_trastuzumab_vc_mmae_mouse_qsp`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Chang_2023_trastuzumab_vc_mmae_mouse_qsp.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at ROUTE_IT = 0, TUM_VOL = None, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** HER2-overexpressing NCI-N87 gastric-carcinoma flank xenograft · condition HER2-overexpressing NCI-N87 gastric-carcinoma flank xenograft · n = 49.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 38 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Chang_2023_trastuzumab_vc_mmae_mouse_qsp` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `lantigen` | 1799 | nM | log (shown back-transformed) | yes |  |
| `lcldmab` | 0.04 | mL/h | log (shown back-transformed) | yes |  |
| `lcldpl` | 0.811 | mL/h | log (shown back-transformed) | yes |  |
| `lclmab` | 0.006 | mL/h | log (shown back-transformed) | yes |  |
| `lclpl` | 15.9 | mL/h | log (shown back-transformed) | yes |  |
| `ld_ab` | 0.00054 | mm^2/h | log (shown back-transformed) | yes |  |
| `ld_mmae` | 1.04 | mm^2/h | log (shown back-transformed) | yes |  |
| `ldar0` | 3.5 |  | log (shown back-transformed) | yes |  |
| `lec50` | 17.9 | % | log (shown back-transformed) |  |  |
| `leps_ab` | 0.24 |  | log (shown back-transformed) | yes |  |
| `leps_mmae` | 0.44 |  | log (shown back-transformed) | yes |  |
| `lfdec` | 30.8 |  | log (shown back-transformed) |  |  |
| `lfit` | 0.75 |  | log (shown back-transformed) |  |  |
| `lfsc` | 0.476 |  | log (shown back-transformed) |  |  |
| `lka` | 0.0498 | 1/h | log (shown back-transformed) |  |  |
| `lkdecadc` | 0.00344 | 1/h | log (shown back-transformed) |  |  |
| `lkdecpl` | 0.00905 | 1/h | log (shown back-transformed) |  |  |
| `lkge` | 0.0018 | 1/h | log (shown back-transformed) |  |  |
| `lkgl` | 3.08 | mm^3/h | log (shown back-transformed) |  | 53.8 |
| `lkin` | 0.075 | 1/h | log (shown back-transformed) | yes |  |
| `lkint_cplx` | 0.112 | 1/h | log (shown back-transformed) |  |  |
| `lkint_mab` | 0.027 | 1/h | log (shown back-transformed) | yes |  |
| `lkmax` | 0.00673 | 1/h | log (shown back-transformed) |  | 43.2 |
| `lkoff_ag` | 2.26 | 1/h | log (shown back-transformed) | yes |  |
| `lkoff_tub` | 0.545 | 1/h | log (shown back-transformed) | yes |  |
| `lkon_ag` | 1.25 | 1/nM/h | log (shown back-transformed) | yes |  |
| `lkon_tub` | 0.00187 | 1/nM/h | log (shown back-transformed) | yes |  |
| `lkout` | 0.0116 | 1/h | log (shown back-transformed) |  |  |
| `lp_ab` | 0.01 | mm/h | log (shown back-transformed) | yes |  |
| `lp_mmae` | 0.0875 | mm/h | log (shown back-transformed) | yes |  |
| `lrcap` | 0.008 | mm | log (shown back-transformed) | yes |  |
| `lrkrogh` | 0.075 | mm | log (shown back-transformed) | yes |  |
| `ltau` | 19.3 | h | log (shown back-transformed) |  | 131 |
| `ltubulin` | 500 | nM | log (shown back-transformed) | yes |  |
| `lv1mab` | 1.41 | mL | log (shown back-transformed) | yes |  |
| `lv1pl` | 2.25 | mL | log (shown back-transformed) | yes |  |
| `lv2mab` | 0.861 | mL | log (shown back-transformed) | yes |  |
| `lv2pl` | 5.6 | mL | log (shown back-transformed) | yes |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states depot_adc, depot_acpl, adc_central, adc_peripheral, mab_central, mab_peripheral, acpl_central, acpl_peripheral …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (Michaelis-Menten elimination), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no reference value for covariates TUM_VOL), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Chang_2023_trastuzumab_vc_mmae_mouse_qsp (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnaked_antibody%5D%20NakedAntibody_Chang2023_nlmixr2lib_trastuzumab_vc_mmae_mouse&amp;body=Drug%3A%20naked_antibody%0ARecord%3A%20NakedAntibody_Chang2023_nlmixr2lib_trastuzumab_vc_mmae_mouse%0APaper%3A%20Chang_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_naked_antibody%2FNakedAntibody_Chang2023_nlmixr2lib_trastuzumab_vc_mmae_mouse%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
