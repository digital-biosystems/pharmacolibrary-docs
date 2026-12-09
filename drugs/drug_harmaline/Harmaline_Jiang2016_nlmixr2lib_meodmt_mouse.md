<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Harmaline&quot;,&quot;href&quot;:&quot;drugs/drug_harmaline/&quot;},{&quot;label&quot;:&quot;Jiang_2016 \u00b7 nlmixr2lib_meodmt_mouse&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Harmaline — `Harmaline_Jiang2016_nlmixr2lib_meodmt_mouse`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="Harmaline" model-id="Harmaline_Jiang2016_nlmixr2lib_meodmt_mouse" status="needs_review" stale="false" population="" measured-compound="harmaline" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Jiang_2016)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Jiang_2016_harmaline_meodmt_mouse`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Jiang_2016_harmaline_meodmt_mouse.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at CONMED_HARMALINE = 0, CYP2D6_TG = 0, DOSE_HARMALINE_MGKG = None, INJ_REPEAT = 0, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** healthy; drug-induced thermoregulatory perturbation · condition healthy; drug-induced thermoregulatory perturbation.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 37 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Jiang_2016_harmaline_meodmt_mouse` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `drift_rbase` | 0.00322 | degC/min | as estimated |  |
| `fcyp2d6_odm_meodmt` | 0.301 |  | as estimated | yes |
| `fdepot_harmaline_tg_d15` | 0.801 |  | as estimated | yes |
| `fdepot_harmaline_tg_d2` | 0.368 |  | as estimated | yes |
| `fdepot_harmaline_tg_d5` | 0.688 |  | as estimated | yes |
| `fdepot_harmaline_wt_d15` | 0.903 |  | as estimated | yes |
| `fdepot_harmaline_wt_d2` | 0.346 |  | as estimated | yes |
| `fdepot_harmaline_wt_d5` | 0.742 |  | as estimated | yes |
| `fdepot_meodmt` | 0.748 |  | as estimated | yes |
| `lcl_cyp2d6_harmaline` | 0.0608 | L/min/kg | log (shown back-transformed) | yes |
| `lcl_other_harmaline` | 0.0962 | L/min/kg | log (shown back-transformed) | yes |
| `lec50_meodmt_ddi` | 0.496 | umol/L | log (shown back-transformed) |  |
| `lec50_meodmt_nonddi` | 1.88 | umol/L | log (shown back-transformed) |  |
| `lemax_meodmt` | 0.134 |  | log (shown back-transformed) |  |
| `lka_harmaline` | 0.307 | 1/min | log (shown back-transformed) | yes |
| `lka_meodmt` | 0.0748 | 1/min | log (shown back-transformed) | yes |
| `lkel_stress` | 0.103 | 1/min | log (shown back-transformed) |  |
| `lki_mao_harmaline` | 0.048 | umol/L | log (shown back-transformed) | yes |
| `lki_odm_harmaline` | 7.13 | umol/L | log (shown back-transformed) | yes |
| `lkm_mao_meodmt` | 16.7 | umol/L | log (shown back-transformed) | yes |
| `lkm_odm_meodmt` | 1.27 | umol/L | log (shown back-transformed) | yes |
| `lkm_other_meodmt` | 0.446 | umol/L | log (shown back-transformed) | yes |
| `lkout` | 0.0291 | 1/min | log (shown back-transformed) |  |
| `lks_harmaline_ddi` | 0.0136 | L/umol | log (shown back-transformed) |  |
| `lks_harmaline_single` | 0.0347 | L/umol | log (shown back-transformed) |  |
| `lq_harmaline` | 0.879 | L/min/kg | log (shown back-transformed) | yes |
| `lq_meodmt` | 0.301 | L/min/kg | log (shown back-transformed) | yes |
| `lrbase` | 35.8 | degC | log (shown back-transformed) |  |
| `ltau` | 6.2 | min | log (shown back-transformed) |  |
| `lvc_harmaline` | 2.43 | L/kg | log (shown back-transformed) | yes |
| `lvc_meodmt` | 0.46 | L/kg | log (shown back-transformed) | yes |
| `lvmax_mao_meodmt` | 2.69 | umol/min/kg | log (shown back-transformed) | yes |
| `lvmax_odm_meodmt` | 0.0334 | umol/min/kg | log (shown back-transformed) | yes |
| `lvmax_other_meodmt` | 0.061 | umol/min/kg | log (shown back-transformed) | yes |
| `lvp_harmaline` | 2.86 | L/kg | log (shown back-transformed) | yes |
| `lvp_meodmt` | 2.29 | L/kg | log (shown back-transformed) | yes |
| `s0_stress` | 0.265 |  | as estimated |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states depot_harmaline, central_harmaline, peripheral1_harmaline, depot_meodmt, central_meodmt, peripheral1_meodmt, stress, transit1 …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no reference value for covariates DOSE_HARMALINE_MGKG), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Jiang_2016_harmaline_meodmt_mouse (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bharmaline%5D%20Harmaline_Jiang2016_nlmixr2lib_meodmt_mouse&amp;body=Drug%3A%20harmaline%0ARecord%3A%20Harmaline_Jiang2016_nlmixr2lib_meodmt_mouse%0APaper%3A%20Jiang_2016%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_harmaline%2FHarmaline_Jiang2016_nlmixr2lib_meodmt_mouse%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
