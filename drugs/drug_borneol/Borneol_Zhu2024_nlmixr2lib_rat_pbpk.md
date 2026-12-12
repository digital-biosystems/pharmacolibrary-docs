<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Borneol&quot;,&quot;href&quot;:&quot;drugs/drug_borneol/&quot;},{&quot;label&quot;:&quot;Zhu_2024 \u00b7 nlmixr2lib_rat_pbpk&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Borneol — `Borneol_Zhu2024_nlmixr2lib_rat_pbpk`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="Borneol" model-id="Borneol_Zhu2024_nlmixr2lib_rat_pbpk" status="needs_review" stale="false" population="" measured-compound="borneol" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
Zhu X, Kong W, Wang Z, Liu X, Liu L. Prediction of SPT-07A Pharmacokinetics in Rats, Dogs, and Humans Using a Physiologically-Based Pharmacokinetic Model and In Vitro Data. Pharmaceutics 16(12) (2024).
  ·  DOI: [10.3390/pharmaceutics16121596](https://doi.org/10.3390/pharmaceutics16121596)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Zhu_2024_borneol_rat_pbpk`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Zhu_2024_borneol_rat_pbpk.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Healthy rats (kinetic and tissue-distribution studies; no disease model) · condition Healthy rats (kinetic and tissue-distribution studies; no disease model) · n = 258.

**Dosing:** iv.

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from the LLM relevance screen, p(non-human) 0.50).

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 46 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Zhu_2024_borneol_rat_pbpk` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `BW` | 0.25 | kg | as estimated | yes |
| `CLintIntestine` | 17.2 | mL/min/kg | as estimated | yes |
| `CLintKidney` | 196 | mL/min/kg | as estimated | yes |
| `CLintLiver` | 3390 | mL/min/kg | as estimated | yes |
| `Kpadipose` | 1.92 |  | as estimated | yes |
| `Kpbrain` | 1.46 |  | as estimated | yes |
| `Kpheart` | 1.13 |  | as estimated | yes |
| `Kpintestine` | 1 |  | as estimated | yes |
| `Kpkidney` | 1.51 |  | as estimated | yes |
| `Kpliver` | 1.53 |  | as estimated | yes |
| `Kplung` | 0.59 |  | as estimated | yes |
| `Kpmuscle` | 0.9 |  | as estimated | yes |
| `Kpother` | 1 |  | as estimated | yes |
| `Kpskin` | 7.2 |  | as estimated | yes |
| `Kpspleen` | 0.98 |  | as estimated | yes |
| `Kpstomach` | 1 |  | as estimated | yes |
| `PS` | 0.5 | mL/min | as estimated | yes |
| `Qadipose` | 5.82 | mL/min | as estimated | yes |
| `Qbrain` | 1.66 | mL/min | as estimated | yes |
| `Qheart` | 4.07 | mL/min | as estimated | yes |
| `Qhepart` | 1.99 | mL/min | as estimated | yes |
| `Qintestine` | 7.52 | mL/min | as estimated | yes |
| `Qkidney` | 11.71 | mL/min | as estimated | yes |
| `Qmuscle` | 8.23 | mL/min | as estimated | yes |
| `Qother` | 35.29 | mL/min | as estimated | yes |
| `Qskin` | 4.82 | mL/min | as estimated | yes |
| `Qspleen` | 1.66 | mL/min | as estimated | yes |
| `Qstomach` | 1.13 | mL/min | as estimated | yes |
| `Qtotal` | 83.9 | mL/min | as estimated | yes |
| `Rb` | 1.1 |  | as estimated | yes |
| `Vadipose1` | 2.66 | mL | as estimated | yes |
| `Vadipose2` | 16.34 | mL | as estimated | yes |
| `Varterial` | 6.8 | mL | as estimated | yes |
| `Vbrain` | 1.43 | mL | as estimated | yes |
| `Vheart` | 0.83 | mL | as estimated | yes |
| `Vintestine` | 10.01 | mL | as estimated | yes |
| `Vkidney` | 1.83 | mL | as estimated | yes |
| `Vliver` | 9.15 | mL | as estimated | yes |
| `Vlung` | 1.25 | mL | as estimated | yes |
| `Vmuscle` | 117.5 | mL | as estimated | yes |
| `Vother` | 19.5 | mL | as estimated | yes |
| `Vskin` | 47.5 | mL | as estimated | yes |
| `Vspleen` | 0.5 | mL | as estimated | yes |
| `Vstomach` | 1.1 | mL | as estimated | yes |
| `Vvenous` | 13.6 | mL | as estimated | yes |
| `fup` | 0.287 |  | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states heart, brain, muscle, skin, other, spleen, stomach, vp_adipose …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Zhu_2024_borneol_rat_pbpk (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bborneol%5D%20Borneol_Zhu2024_nlmixr2lib_rat_pbpk&amp;body=Drug%3A%20borneol%0ARecord%3A%20Borneol_Zhu2024_nlmixr2lib_rat_pbpk%0APaper%3A%20Zhu_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_borneol%2FBorneol_Zhu2024_nlmixr2lib_rat_pbpk%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
