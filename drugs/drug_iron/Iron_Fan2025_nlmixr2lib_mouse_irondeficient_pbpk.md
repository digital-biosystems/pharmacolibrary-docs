<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A11A&quot;,&quot;href&quot;:&quot;atc/A11A.md&quot;},{&quot;label&quot;:&quot;Iron&quot;,&quot;href&quot;:&quot;drugs/drug_iron/&quot;},{&quot;label&quot;:&quot;Fan_2025 \u00b7 nlmixr2lib_mouse_irondeficient_pbpk&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Iron — `Iron_Fan2025_nlmixr2lib_mouse_irondeficient_pbpk`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">human + animal</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="Iron" model-id="Iron_Fan2025_nlmixr2lib_mouse_irondeficient_pbpk" status="needs_review" stale="false" population="" measured-compound="iron" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
Fan X, Cao K, Wong RSM, Yan X. A whole-body mechanistic physiologically-based pharmacokinetic modeling of intravenous iron. Drug delivery and translational research 15(4):1109-1120 (2025).
  ·  DOI: [10.1007/s13346-024-01675-x](https://doi.org/10.1007/s13346-024-01675-x)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Fan_2025_iron_mouse_irondeficient_pbpk`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Fan_2025_iron_mouse_irondeficient_pbpk.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Iron-deficient dietary iron status induced by diet · condition Iron-deficient dietary iron status induced by diet · n = not reported; digitised group mean data.

**Dosing:** iv.

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 40 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Fan_2025_iron_mouse_irondeficient_pbpk` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `bw` | 0.025 | kg | as estimated | yes |
| `co_allom` | 0.275 | L/min/kg^0.75 | as estimated | yes |
| `fq_adipose` | 0.07 |  | as estimated | yes |
| `fq_bone` | 0.0407 |  | as estimated | yes |
| `fq_brain` | 0.033 |  | as estimated | yes |
| `fq_gut` | 0.1408 |  | as estimated | yes |
| `fq_heart` | 0.066 |  | as estimated | yes |
| `fq_kidney` | 0.091 |  | as estimated | yes |
| `fq_liver` | 0.161 |  | as estimated | yes |
| `fq_muscle` | 0.159 |  | as estimated | yes |
| `fq_skin` | 0.058 |  | as estimated | yes |
| `fq_spleen` | 0.0112 |  | as estimated | yes |
| `lcl` | 1.24e-05 | L/h | log (shown back-transformed) |  |
| `lkp_adipose` | 0.186 |  | log (shown back-transformed) |  |
| `lkp_bone` | 3.635 |  | log (shown back-transformed) |  |
| `lkp_brain` | 1.075 |  | log (shown back-transformed) |  |
| `lkp_gut` | 5.213 |  | log (shown back-transformed) |  |
| `lkp_heart` | 10.08 |  | log (shown back-transformed) |  |
| `lkp_kidney` | 6.541 |  | log (shown back-transformed) |  |
| `lkp_liver` | 9.38 |  | log (shown back-transformed) |  |
| `lkp_lung` | 17.86 |  | log (shown back-transformed) |  |
| `lkp_muscle` | 1.288 |  | log (shown back-transformed) |  |
| `lkp_other` | 4.93 |  | log (shown back-transformed) |  |
| `lkp_skin` | 0.101 |  | log (shown back-transformed) |  |
| `lkp_spleen` | 10.13 |  | log (shown back-transformed) |  |
| `lmtt_rbc` | 41.53 | h | log (shown back-transformed) |  |
| `lq_bone_rbc` | 0.000434 | L/h | log (shown back-transformed) |  |
| `v_adipose` | 0.002158 | L | as estimated | yes |
| `v_body` | 0.0326 | L | as estimated | yes |
| `v_bone` | 0.003498 | L | as estimated | yes |
| `v_brain` | 0.0004167 | L | as estimated | yes |
| `v_gut` | 0.001058 | L | as estimated | yes |
| `v_heart` | 0.000125 | L | as estimated | yes |
| `v_kidney` | 0.0004167 | L | as estimated | yes |
| `v_liver` | 0.001375 | L | as estimated | yes |
| `v_lung` | 0.0001833 | L | as estimated | yes |
| `v_muscle` | 0.009583 | L | as estimated | yes |
| `v_plasma` | 0.001095 | L | as estimated | yes |
| `v_skin` | 0.004125 | L | as estimated | yes |
| `v_spleen` | 9.167e-05 | L | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states plasma, bone, gut, heart, kidney, muscle, skin, brain …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Fan_2025_iron_mouse_irondeficient_pbpk (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Biron%5D%20Iron_Fan2025_nlmixr2lib_mouse_irondeficient_pbpk&amp;body=Drug%3A%20iron%0ARecord%3A%20Iron_Fan2025_nlmixr2lib_mouse_irondeficient_pbpk%0APaper%3A%20Fan_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_iron%2FIron_Fan2025_nlmixr2lib_mouse_irondeficient_pbpk%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
