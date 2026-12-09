<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Human interleukin-6&quot;,&quot;href&quot;:&quot;drugs/drug_human_interleukin_6/&quot;},{&quot;label&quot;:&quot;Swierczek_2021 \u00b7 nlmixr2lib_grms55_mouse&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Human interleukin-6 — `HumanInterleukin6_Swierczek2021_nlmixr2lib_grms55_mouse`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="Human interleukin-6" model-id="HumanInterleukin6_Swierczek2021_nlmixr2lib_grms55_mouse" status="needs_review" stale="false" population="" measured-compound="human interleukin-6" parameterization="apparent" topology="manual_model_class"></div>

## Citation
not matched (stem Swierczek_2021)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Swierczek_2021_GRMS55_mouse`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Swierczek_2021_GRMS55_mouse.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** ConA-induced hepatitis (20 mg/kg IV ConA), a model of acute-onset autoimmune hepatitis; healthy animals for the PK study · condition ConA-induced hepatitis (20 mg/kg IV ConA), a model of acute-onset autoimmune hepatitis; healthy animals for the PK study.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 34 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Swierczek_2021_GRMS55_mouse` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `imax_ifng` | 1 |  | as estimated | yes |
| `imax_il6` | 1 |  | as estimated | yes |
| `imax_tnf` | 1 |  | as estimated | yes |
| `lic50_ifng` | 12.27 | mg/L | log (shown back-transformed) |  |
| `lic50_il6` | 13.4 | mg/L | log (shown back-transformed) |  |
| `lic50_tnf` | 7.97 | mg/L | log (shown back-transformed) |  |
| `lka` | 1.49 | 1/h | log (shown back-transformed) |  |
| `lkel` | 4.59 | 1/h | log (shown back-transformed) |  |
| `lkin_il10_dis` | 160.8 | ng/L/h | log (shown back-transformed) |  |
| `lkinhib_ifng_il10` | 0.0002 | L/ng | log (shown back-transformed) |  |
| `lkout_alt` | 0.0997 | 1/h | log (shown back-transformed) |  |
| `lkout_ast` | 0.0817 | 1/h | log (shown back-transformed) |  |
| `lkout_ifng` | 0.234 | 1/h | log (shown back-transformed) |  |
| `lkout_il10` | 1.841 | 1/h | log (shown back-transformed) |  |
| `lkout_il6` | 0.531 | 1/h | log (shown back-transformed) |  |
| `lkout_tnf` | 0.209 | 1/h | log (shown back-transformed) |  |
| `lrbase_alt` | 220 | IU/L | log (shown back-transformed) | yes |
| `lrbase_ast` | 200 | IU/L | log (shown back-transformed) | yes |
| `lrbase_ifng` | 6 | ng/L | log (shown back-transformed) | yes |
| `lrbase_il10` | 4.5 | ng/L | log (shown back-transformed) | yes |
| `lrbase_il6` | 12 | ng/L | log (shown back-transformed) | yes |
| `lrbase_tnf` | 2.2 | ng/L | log (shown back-transformed) | yes |
| `lsstim_ifng_alt` | 0.0002 |  | log (shown back-transformed) |  |
| `lsstim_ifng_ast` | 0.0007 | L/ng | log (shown back-transformed) |  |
| `lsstim_signal_ifng` | 5856 |  | log (shown back-transformed) |  |
| `lsstim_signal_il10` | 2.035 |  | log (shown back-transformed) |  |
| `lsstim_signal_il6` | 1.032e+04 |  | log (shown back-transformed) |  |
| `lsstim_signal_tnf` | 453.9 |  | log (shown back-transformed) |  |
| `lsstim_tnf_alt` | 0.0072 |  | log (shown back-transformed) |  |
| `lsstim_tnf_ast` | 0.7727 | L/ng | log (shown back-transformed) |  |
| `ltau` | 0.405 | h | log (shown back-transformed) |  |
| `lvc` | 1.81 | L/kg | log (shown back-transformed) |  |
| `pow_ifng_alt` | 1.5 |  | as estimated | yes |
| `pow_tnf_alt` | 1.5 |  | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states signal, tnf_transit1, tnf, ifng_transit1, ifng_transit2, ifng_transit3, ifng_transit4, ifng_transit5 …), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Swierczek_2021_GRMS55_mouse (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhuman_interleukin_6%5D%20HumanInterleukin6_Swierczek2021_nlmixr2lib_grms55_mouse&amp;body=Drug%3A%20human_interleukin_6%0ARecord%3A%20HumanInterleukin6_Swierczek2021_nlmixr2lib_grms55_mouse%0APaper%3A%20Swierczek_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_human_interleukin_6%2FHumanInterleukin6_Swierczek2021_nlmixr2lib_grms55_mouse%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
