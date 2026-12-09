<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;V03A&quot;,&quot;href&quot;:&quot;atc/V03A.md&quot;},{&quot;label&quot;:&quot;glutathione&quot;,&quot;href&quot;:&quot;drugs/drug_glutathione/&quot;},{&quot;label&quot;:&quot;Campbell_2023 \u00b7 nlmixr2lib_chloroprene_mouse_pbpk&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# glutathione — `Glutathione_Campbell2023_nlmixr2lib_chloroprene_mouse_pbpk`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="glutathione" model-id="Glutathione_Campbell2023_nlmixr2lib_chloroprene_mouse_pbpk" status="needs_review" stale="false" population="" measured-compound="glutathione" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Campbell_2023)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Campbell_2023_chloroprene_mouse_pbpk`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Campbell_2023_chloroprene_mouse_pbpk.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at WT = 70, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** healthy reference animal (inhalation toxicology model) · condition healthy reference animal (inhalation toxicology model) · n = 0.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 57 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Campbell_2023_chloroprene_mouse_pbpk` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `alphal` | 0.02 |  | as estimated | yes |
| `alphalu` | 0.03 |  | as estimated | yes |
| `beta` | 0.33 |  | as estimated | yes |
| `conc_air_ppm` | 0 | ppm | as estimated | yes |
| `e_wt_flow` | 0.75 |  | as estimated | yes |
| `e_wt_kp` | -0.3 |  | as estimated | yes |
| `exp_days_per_week` | 5 | day/week | as estimated | yes |
| `exp_hours_per_day` | 6 | h | as estimated | yes |
| `gso` | 7000 | uM | as estimated | yes |
| `gsolu` | 1500 | uM | as estimated | yes |
| `kfeec` | 35 | 1/h | as estimated | yes |
| `kgshlc` | 0.13 | L/umol/h | as estimated | yes |
| `kgshluc` | 0.13 | L/umol/h | as estimated | yes |
| `km` | 0.04 | mg/L | as estimated | yes |
| `km1` | 1.9 | mg/L | as estimated | yes |
| `km1o` | 1.5 | mg/L | as estimated | yes |
| `kmlu` | 0.21 | mg/L | as estimated | yes |
| `kmlu1` | 4.6 | mg/L | as estimated | yes |
| `kpc` | 0.06 | 1/h/kg^-0.3 | as estimated | yes |
| `lleeact` | 0.14 |  | as estimated | yes |
| `lloxact` | 0.42 |  | as estimated | yes |
| `molar_vol` | 2.445e+04 | mL/mol | as estimated | yes |
| `mw` | 88.5 | g/mol | as estimated | yes |
| `mwceo` | 104.5 | g/mol | as estimated | yes |
| `pa1` | 1 |  | as estimated | yes |
| `pb` | 7.83 |  | as estimated | yes |
| `pb1` | 5.74 |  | as estimated | yes |
| `pf` | 17.35 |  | as estimated | yes |
| `pf1` | 5.15 |  | as estimated | yes |
| `pk` | 1.76 |  | as estimated | yes |
| `pl` | 1.26 |  | as estimated | yes |
| `pl1` | 1.18 |  | as estimated | yes |
| `plu` | 2.38 |  | as estimated | yes |
| `plu1` | 0.69 |  | as estimated | yes |
| `pr` | 1.76 |  | as estimated | yes |
| `pr1` | 1.18 |  | as estimated | yes |
| `ps` | 0.59 |  | as estimated | yes |
| `ps1` | 0.69 |  | as estimated | yes |
| `qcc` | 20.1 | L/h/kg^0.75 | as estimated | yes |
| `qfc` | 0.07 |  | as estimated | yes |
| `qkc` | 0.09 |  | as estimated | yes |
| `qlc` | 0.161 |  | as estimated | yes |
| `qp_per_kg` | 29.1 | L/h/kg^0.75 | as estimated | yes |
| `qrc` | 0.52 |  | as estimated | yes |
| `qsc` | 0.159 |  | as estimated | yes |
| `vfc` | 0.1 |  | as estimated | yes |
| `vkc` | 0.0167 |  | as estimated | yes |
| `vlc` | 0.0549 |  | as estimated | yes |
| `vluc` | 0.0073 |  | as estimated | yes |
| `vmaxc` | 7.99 | mg/h/kg^0.75 | as estimated | yes |
| `vmaxc1` | 10.65 | mg/h/kg^0.75 | as estimated | yes |
| `vmaxc1o` | 2.25 | mg/h/kg^0.75 | as estimated | yes |
| `vmaxclu` | 0.12 | mg/h/kg^0.75 | as estimated | yes |
| `vmaxclu1` | 0.64 | mg/h/kg^0.75 | as estimated | yes |
| `vrc` | 0.08098 |  | as estimated | yes |
| `vsc` | 0.384 |  | as estimated | yes |
| `vtot_b` | 0.644 |  | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states a_lung, a_liver, a_kidney, a_slow, a_rapid, a_fat, a_inhaled, a_exhaled …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (Michaelis-Menten elimination), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Campbell_2023_chloroprene_mouse_pbpk (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bglutathione%5D%20Glutathione_Campbell2023_nlmixr2lib_chloroprene_mouse_pbpk&amp;body=Drug%3A%20glutathione%0ARecord%3A%20Glutathione_Campbell2023_nlmixr2lib_chloroprene_mouse_pbpk%0APaper%3A%20Campbell_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_glutathione%2FGlutathione_Campbell2023_nlmixr2lib_chloroprene_mouse_pbpk%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
