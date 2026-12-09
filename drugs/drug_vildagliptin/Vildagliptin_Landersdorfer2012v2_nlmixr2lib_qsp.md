<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A10B&quot;,&quot;href&quot;:&quot;atc/A10B.md&quot;},{&quot;label&quot;:&quot;vildagliptin&quot;,&quot;href&quot;:&quot;drugs/drug_vildagliptin/&quot;},{&quot;label&quot;:&quot;Landersdorfer_2012_2 \u00b7 nlmixr2lib_qsp&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Vildagliptin_Dias2026_reference&quot;,&quot;label&quot;:&quot;Dias_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_vildagliptin/Vildagliptin_Dias2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# vildagliptin — `Vildagliptin_Landersdorfer2012v2_nlmixr2lib_qsp`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="vildagliptin" model-id="Vildagliptin_Landersdorfer2012v2_nlmixr2lib_qsp" status="needs_review" stale="false" population="" measured-compound="vildagliptin" parameterization="apparent" topology="manual_model_class"></div>

## Citation
Landersdorfer CB, He YL, Jusko WJ. Mechanism-based population modelling of the effects of vildagliptin on GLP-1, glucose and insulin in patients with type 2 diabetes. British journal of clinical pharmacology 73(3):373–390 (2012).
  ·  DOI: [10.1111/j.1365-2125.2011.04109.x](https://doi.org/10.1111/j.1365-2125.2011.04109.x)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Landersdorfer_2012_vildagliptin_qsp`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Landersdorfer_2012_vildagliptin_qsp.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Type 2 diabetes mellitus diagnosed at least 3 months before screening; washout from hypoglycaemic drugs of up to 4 weeks before dosing. · condition Type 2 diabetes mellitus diagnosed at least 3 months before screening; washout from hypoglycaemic drugs of up to 4 weeks before dosing. · n = 13.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 35 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Landersdorfer_2012_vildagliptin_qsp` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `lbl_glc` | 133 | mg/dL | log (shown back-transformed) |  | 21.23 |
| `lbl_glp` | 1.68 | pmol/L | log (shown back-transformed) |  | 75.27 |
| `lbl_ins` | 9.75 | mIU/L | log (shown back-transformed) |  | 94.68 |
| `lcf1` | 2.8 | mU/mL/min/nmol | log (shown back-transformed) |  | 17.12 |
| `lcf2` | 0.641 | 1/h/nmol | log (shown back-transformed) |  | 109.9 |
| `lcl` | 36.4 | L/h | log (shown back-transformed) |  | 25.4 |
| `lfdepot` | 0.772 |  | log (shown back-transformed) | yes |  |
| `lfdepot_breakfast` | 0.796 |  | log (shown back-transformed) |  | 27.5 |
| `lfdepot_dinner` | 0.817 |  | log (shown back-transformed) |  | 16.1 |
| `lfdepot_lunch` | 0.865 |  | log (shown back-transformed) |  | 16.1 |
| `lfdepot_snack` | 0.342 |  | log (shown back-transformed) |  | 60.69 |
| `lk2` | 23.4 | 1/h | log (shown back-transformed) |  | 79.52 |
| `lka1` | 1.26 | 1/h | log (shown back-transformed) |  | 48.54 |
| `lka2` | 1.05 | 1/h | log (shown back-transformed) |  | 14.07 |
| `lka_breakfast` | 0.732 | 1/h | log (shown back-transformed) |  | 45.07 |
| `lka_dinner` | 0.252 | 1/h | log (shown back-transformed) |  | 31.76 |
| `lka_lunch` | 0.52 | 1/h | log (shown back-transformed) |  | 46.22 |
| `lka_snack` | 0.169 | 1/h | log (shown back-transformed) |  | 109.9 |
| `lkd` | 71.9 | nmol/L | log (shown back-transformed) |  | 58.19 |
| `lkdeg` | 0.11 | 1/h | log (shown back-transformed) |  | 96.29 |
| `lkoff` | 0.612 | 1/h | log (shown back-transformed) |  | 119.1 |
| `lkout_glc` | 0.334 | 1/h | log (shown back-transformed) |  | 102.9 |
| `lkout_glp_lin` | 2.07 | 1/h | log (shown back-transformed) |  | 131.1 |
| `lkout_ins` | 14 | 1/h | log (shown back-transformed) |  | 127 |
| `lq` | 40.1 | L/h | log (shown back-transformed) |  | 35.01 |
| `lrmaxc` | 5 | nmol | log (shown back-transformed) |  | 12.04 |
| `lrmaxp` | 1.3e+04 | nmol | log (shown back-transformed) |  | 71.15 |
| `ls1` | 0.049 | 1/g | log (shown back-transformed) |  | 25.4 |
| `ls2` | 0.0701 | L/pmol | log (shown back-transformed) |  | 576.8 |
| `ls3` | 0.0185 | dL/mg | log (shown back-transformed) |  | 227.8 |
| `ls4` | 1.9 | L/pmol | log (shown back-transformed) |  | 48.54 |
| `ls5` | 0.584 | mL/mIU | log (shown back-transformed) |  | 291.3 |
| `lv_glc` | 250 | dL | log (shown back-transformed) | yes |  |
| `lvc` | 22.2 | L | log (shown back-transformed) |  | 38.3 |
| `lvp` | 97.3 | L | log (shown back-transformed) |  | 38.3 |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states transit1, complex, complex_peripheral, glucose_gut_breakfast, glucose_gut_lunch, glucose_gut_dinner, glucose_gut_snack, glp1 …), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Landersdorfer_2012_vildagliptin_qsp (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bvildagliptin%5D%20Vildagliptin_Landersdorfer2012v2_nlmixr2lib_qsp&amp;body=Drug%3A%20vildagliptin%0ARecord%3A%20Vildagliptin_Landersdorfer2012v2_nlmixr2lib_qsp%0APaper%3A%20Landersdorfer_2012_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_vildagliptin%2FVildagliptin_Landersdorfer2012v2_nlmixr2lib_qsp%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
