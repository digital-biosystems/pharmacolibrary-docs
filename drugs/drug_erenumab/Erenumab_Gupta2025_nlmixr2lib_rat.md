<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N02C&quot;,&quot;href&quot;:&quot;atc/N02C.md&quot;},{&quot;label&quot;:&quot;erenumab&quot;,&quot;href&quot;:&quot;drugs/drug_erenumab/&quot;},{&quot;label&quot;:&quot;Gupta_2025 \u00b7 nlmixr2lib_rat&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# erenumab — `Erenumab_Gupta2025_nlmixr2lib_rat`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="erenumab" model-id="Erenumab_Gupta2025_nlmixr2lib_rat" status="needs_review" stale="false" population="" measured-compound="erenumab" parameterization="apparent" topology="manual_model_class"></div>

## Citation
Gupta P, Ryman JT, Jawa V, Meibohm B. A Semi-Mechanistic Mathematical Model of Immune Tolerance Induction to Support Preclinical Studies of Human Monoclonal Antibodies in Rats. Pharmaceutics 17(7) (2025).
  ·  DOI: [10.3390/pharmaceutics17070845](https://doi.org/10.3390/pharmaceutics17070845)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Gupta_2025_erenumab_rat`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Gupta_2025_erenumab_rat.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at FORM_ERENUMAB_AGGREGATE = 0, OCC = None, STUDY_ERENUMAB_S2 = 0, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Healthy animals in two 12-week erenumab immune-tolerance studies (4-week induction, 4-week washout, 4-week rechallenge). · condition Healthy animals in two 12-week erenumab immune-tolerance studies (4-week induction, 4-week washout, 4-week rechallenge). · n = 52.

**Dosing:** oral.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 46 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Gupta_2025_erenumab_rat` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `ND0` | 3700 | cells/uL | as estimated | yes |  |
| `NThlp0` | 723 | cells/uL | as estimated | yes |  |
| `NTreg0` | 62 | cells/uL | as estimated | yes |  |
| `addSd` | 0.09 | ug/mL | as estimated |  |  |
| `addSd_s2` | 0.12 | ug/mL | as estimated |  |  |
| `alphaADA` | 77 | nmol/day | as estimated | yes |  |
| `betaAThlp` | 0.05 | 1/day | as estimated | yes |  |
| `betaATreg` | 0.18 | 1/day | as estimated | yes |  |
| `betaMD` | 0.231 | 1/day | as estimated | yes |  |
| `betaND` | 0.0924 | 1/day | as estimated | yes |  |
| `betaNThlp` | 0.0056 | 1/day | as estimated | yes |  |
| `betaNTreg` | 0.0056 | 1/day | as estimated | yes |  |
| `deltaND` | 1.5 | 1/day | as estimated | yes |  |
| `deltaNThlp` | 1.5 | 1/day | as estimated | yes |  |
| `deltaNTreg` | 1.5 | 1/day | as estimated | yes |  |
| `e_ada_cl` | 0.37 |  | as estimated |  |  |
| `e_aggregate_cl` | 2.4 |  | as estimated |  |  |
| `e_aggregate_ka` | 0.12 |  | as estimated |  |  |
| `ec50` | 9.85 | ug/mL | as estimated | yes |  |
| `ec50_aggregate` | 2.02 | ug/mL | as estimated | yes |  |
| `f_methotrexate` | 1 |  | as estimated | yes |  |
| `f_tacrolimus` | 0.2 |  | as estimated | yes |  |
| `ic50_methotrexate` | 1 | nM | as estimated | yes |  |
| `ic50_tacrolimus` | 0.2 | nM | as estimated | yes |  |
| `kADA` | 0.138 | 1/day | as estimated | yes |  |
| `kADAprop` | 500 | cells/day | as estimated | yes |  |
| `ka_methotrexate` | 88.56 | 1/day | as estimated | yes |  |
| `ka_tacrolimus` | 7.2 | 1/day | as estimated | yes |  |
| `kel_methotrexate` | 56.41 | 1/day | as estimated | yes |  |
| `kel_tacrolimus` | 3.6 | 1/day | as estimated | yes |  |
| `lATreg50` | 1000 | cells/uL | log (shown back-transformed) |  | 3.401 |
| `lcl` | 1.83 | mL/day | log (shown back-transformed) |  | 17.94 |
| `lka` | 0.91 | 1/day | log (shown back-transformed) |  |  |
| `lrhoATreg` | 3.02 | 1/day | log (shown back-transformed) |  | 15.39 |
| `ltlag_ada` | 28.3 | day | log (shown back-transformed) |  | 56.95 |
| `lvc` | 32.6 | mL | log (shown back-transformed) |  | 106.2 |
| `mw_methotrexate` | 454.4 | g/mol | as estimated | yes |  |
| `mw_tacrolimus` | 804 | g/mol | as estimated | yes |  |
| `nADA` | 1000 | nmol/uL | as estimated | yes |  |
| `propSd` | 0.29 |  | as estimated |  |  |
| `propSd_s2` | 0.13 |  | as estimated |  |  |
| `rhoAThlp` | 2.45 | 1/day | as estimated | yes |  |
| `sn_cutoff` | 2 |  | as estimated | yes |  |
| `sn_cutoff_s2` | 1.5 |  | as estimated | yes |  |
| `vc_methotrexate` | 0.174 | L/kg | as estimated | yes |  |
| `vc_tacrolimus` | 10 | L/kg | as estimated | yes |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states depot_tacrolimus, central_tacrolimus, depot_methotrexate, central_methotrexate, ND, MD, NThlp, AThlp …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no reference value for covariates OCC), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Gupta_2025_erenumab_rat (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Berenumab%5D%20Erenumab_Gupta2025_nlmixr2lib_rat&amp;body=Drug%3A%20erenumab%0ARecord%3A%20Erenumab_Gupta2025_nlmixr2lib_rat%0APaper%3A%20Gupta_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_erenumab%2FErenumab_Gupta2025_nlmixr2lib_rat%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
