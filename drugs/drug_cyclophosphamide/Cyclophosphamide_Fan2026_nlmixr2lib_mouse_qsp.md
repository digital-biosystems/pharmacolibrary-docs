<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01A&quot;,&quot;href&quot;:&quot;atc/L01A.md&quot;},{&quot;label&quot;:&quot;cyclophosphamide&quot;,&quot;href&quot;:&quot;drugs/drug_cyclophosphamide/&quot;},{&quot;label&quot;:&quot;Fan_2026 \u00b7 nlmixr2lib_mouse_qsp&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Cyclophosphamide_Iliopoulou2021_reference&quot;,&quot;label&quot;:&quot;Iliopoulou_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_cyclophosphamide/Cyclophosphamide_Iliopoulou2021_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# cyclophosphamide — `Cyclophosphamide_Fan2026_nlmixr2lib_mouse_qsp`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="cyclophosphamide" model-id="Cyclophosphamide_Fan2026_nlmixr2lib_mouse_qsp" status="needs_review" stale="false" population="" measured-compound="cyclophosphamide" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Fan_2026)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Fan_2026_cyclophosphamide_mouse_qsp`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Fan_2026_cyclophosphamide_mouse_qsp.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at WT = 70, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** T-cell-replete MHC-haploidentical murine hematopoietic cell transplant after total body irradiation; recipients received 10e6 T-cell-depleted bone marrow cells and 40e6 splenocytes on day 0 (Wachsmuth 2019 preclinical data). · condition T-cell-replete MHC-haploidentical murine hematopoietic cell transplant after total body irradiation; recipients received 10e6 T-cell-depleted bone marrow cells and 40e6 splenocytes on day 0 (Wachsmuth 2019 preclinical data)..

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 64 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Fan_2026_cyclophosphamide_mouse_qsp` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `cap_liver_tc` | 3.974e+06 | cells | as estimated | yes |
| `cap_liver_th` | 2.727e+06 | cells | as estimated | yes |
| `cap_liver_treg` | 7.299e+04 | cells | as estimated | yes |
| `cap_lnode_tc` | 8.111e+05 | cells | as estimated | yes |
| `cap_lnode_th` | 1.412e+06 | cells | as estimated | yes |
| `cap_lnode_treg` | 1.051e+05 | cells | as estimated | yes |
| `cap_spleen_tc` | 3.313e+06 | cells | as estimated | yes |
| `cap_spleen_th` | 7.367e+06 | cells | as estimated | yes |
| `cap_spleen_treg` | 6.761e+04 | cells | as estimated | yes |
| `frac_tcell_graft` | 0.343 |  | as estimated | yes |
| `frac_treg_cd4` | 0.004 |  | as estimated | yes |
| `fu` | 0.26 |  | as estimated | yes |
| `fu_4ohctx` | 0.39 |  | as estimated | yes |
| `fu_cepm` | 0.31 |  | as estimated | yes |
| `graft_splenocytes` | 4e+07 | cells | as estimated | yes |
| `hill_cap` | 6 |  | as estimated | yes |
| `lcl` | 4.4 | L/h/kg | log (shown back-transformed) | yes |
| `lcl_4ohctx` | 11 | L/h/kg | log (shown back-transformed) | yes |
| `lcl_cepm` | 6.4 | L/h/kg | log (shown back-transformed) | yes |
| `lclef` | 0.0024 | L/h/kg | log (shown back-transformed) | yes |
| `lclef_4ohctx` | 0.0033 | L/h/kg | log (shown back-transformed) | yes |
| `lclef_cepm` | 0.0015 | L/h/kg | log (shown back-transformed) | yes |
| `lclin` | 0.00043 | L/h/kg | log (shown back-transformed) | yes |
| `lclin_4ohctx` | 0.00023 | L/h/kg | log (shown back-transformed) | yes |
| `lclin_cepm` | 8.8e-05 | L/h/kg | log (shown back-transformed) | yes |
| `lec50` | 85 | umol/L | log (shown back-transformed) | yes |
| `lemax` | 350 | 1/day | log (shown back-transformed) | yes |
| `lh50_tc` | 3e+04 | cells | log (shown back-transformed) | yes |
| `lh50_th` | 2.4e+04 | cells | log (shown back-transformed) | yes |
| `lh50_treg` | 4289 | cells | log (shown back-transformed) |  |
| `lhill` | 4 |  | log (shown back-transformed) | yes |
| `lk_blood_gut` | 5.5 | 1/h | log (shown back-transformed) | yes |
| `lk_blood_liver` | 8.61 | 1/h | log (shown back-transformed) | yes |
| `lk_blood_lnode` | 0.7 | 1/h | log (shown back-transformed) | yes |
| `lk_blood_lung` | 23.64 | 1/h | log (shown back-transformed) | yes |
| `lk_blood_spleen` | 5.4 | 1/h | log (shown back-transformed) | yes |
| `lk_gut_blood` | 0.1 | 1/h | log (shown back-transformed) | yes |
| `lk_liver_blood` | 0.2369 | 1/h | log (shown back-transformed) |  |
| `lk_lnode_blood` | 0.8827 | 1/h | log (shown back-transformed) |  |
| `lk_lung_blood` | 1.7 | 1/h | log (shown back-transformed) | yes |
| `lk_spleen_blood` | 0.5307 | 1/h | log (shown back-transformed) |  |
| `lkdeath_tc` | 0.018 | 1/day | log (shown back-transformed) | yes |
| `lkdeath_th` | 0.023 | 1/day | log (shown back-transformed) | yes |
| `lkdeath_treg` | 0.014 | 1/day | log (shown back-transformed) | yes |
| `lkprol_tc` | 1 | 1/day | log (shown back-transformed) | yes |
| `lkprol_th` | 1 | 1/day | log (shown back-transformed) | yes |
| `lkprol_treg` | 1 | 1/day | log (shown back-transformed) | yes |
| `llambda0_tc` | 4.652e+09 | cells/day | log (shown back-transformed) |  |
| `llambda0_treg` | 6.866e+07 | cells/day | log (shown back-transformed) |  |
| `llambda_b` | 28.7 | day | log (shown back-transformed) |  |
| `llambda_r` | 20 |  | log (shown back-transformed) | yes |
| `lq` | 0.18 | L/h/kg | log (shown back-transformed) | yes |
| `lq_4ohctx` | 0.075 | L/h/kg | log (shown back-transformed) | yes |
| `lq_cepm` | 1.6 | L/h/kg | log (shown back-transformed) | yes |
| `ltau` | 0.4 | day | log (shown back-transformed) | yes |
| `lvc` | 0.65 | L/kg | log (shown back-transformed) | yes |
| `lvc_4ohctx` | 2.4 | L/kg | log (shown back-transformed) | yes |
| `lvc_cepm` | 1.1 | L/kg | log (shown back-transformed) | yes |
| `lvecf` | 0.001 | L/kg | log (shown back-transformed) | yes |
| `lvp` | 0.062 | L/kg | log (shown back-transformed) | yes |
| `lvp_4ohctx` | 0.22 | L/kg | log (shown back-transformed) | yes |
| `lvp_cepm` | 1.7 | L/kg | log (shown back-transformed) | yes |
| `ratio_cd4_cd8` | 0.598 |  | as estimated | yes |
| `vblood_per_wt` | 77 | uL/g | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states ecf, central_4ohctx, peripheral1_4ohctx, ecf_4ohctx, central_cepm, peripheral1_cepm, ecf_cepm, transit1 …), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Fan_2026_cyclophosphamide_mouse_qsp (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcyclophosphamide%5D%20Cyclophosphamide_Fan2026_nlmixr2lib_mouse_qsp&amp;body=Drug%3A%20cyclophosphamide%0ARecord%3A%20Cyclophosphamide_Fan2026_nlmixr2lib_mouse_qsp%0APaper%3A%20Fan_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cyclophosphamide%2FCyclophosphamide_Fan2026_nlmixr2lib_mouse_qsp%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
