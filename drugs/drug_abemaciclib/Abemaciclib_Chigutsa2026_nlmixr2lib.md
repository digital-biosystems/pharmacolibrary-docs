<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;abemaciclib&quot;,&quot;href&quot;:&quot;drugs/drug_abemaciclib/&quot;},{&quot;label&quot;:&quot;Chigutsa_2026 \u00b7 nlmixr2lib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Abemaciclib_Tate2015_reference&quot;,&quot;label&quot;:&quot;Tate_2015_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_abemaciclib/Abemaciclib_Tate2015_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Chigutsa_2026_TSL&quot;,&quot;label&quot;:&quot;Chigutsa_2026 \u00b7 TSL&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_abemaciclib/pd_Chigutsa_2026_TSL.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# abemaciclib — `Abemaciclib_Chigutsa2026_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="abemaciclib" model-id="Abemaciclib_Chigutsa2026_nlmixr2lib" status="needs_review" stale="false" population="" measured-compound="abemaciclib" parameterization="apparent" topology="manual_model_class"></div>

## Citation
Chigutsa E, Chapman SC, Turner PK. Longitudinal Tumor Size and Survival Modeling for Exposure-Response Analysis of Drugs with Frequent Dose Reductions: Dose Justification of Abemaciclib in Patients with Metastatic Breast Cancer. Clinical pharmacology and therapeutics 119(4):1070–1079 (2026).
  ·  DOI: [10.1002/cpt.70212](https://doi.org/10.1002/cpt.70212)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Chigutsa_2026_abemaciclib`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Chigutsa_2026_abemaciclib.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at AE_DIARRHEA = 0, ECOG_GE1 = 0, FORM_ABEMACICLIB_C2 = 0, FORM_ABEMACICLIB_C3 = 0, HT = 170, LMET = 0, MIX_HIGH_TS_HAZARD = 0, RECIST_NONMEASURABLE = 0, TRT_ABEMACICLIB = 0, WT = 70, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** HR+/HER2- advanced or metastatic breast cancer that progressed on endocrine therapy; 477 with measurable disease (tumor-size data) and 186 with non-measurable bone-only disease. · condition HR+/HER2- advanced or metastatic breast cancer that progressed on endocrine therapy; 477 with measurable disease (tumor-size data) and 186 with non-measurable bone-only disease. · n = 663.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 37 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Chigutsa_2026_abemaciclib` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `boxcox_ld1` | 0.292 |  | as estimated |  |  |
| `bp` | 0.84 |  | as estimated | yes |  |
| `e_ae_diarrhea_fa` | -1.28 |  | as estimated |  |  |
| `e_cfb_haz` | 0.0156 | 1/mm | as estimated |  |  |
| `e_ecog_ge1_haz` | 0.479 |  | as estimated |  |  |
| `e_form_c2_tlag` | 0.822 |  | as estimated |  |  |
| `e_form_c3_tlag` | 1.06 |  | as estimated |  |  |
| `e_form_c3_tmax_abs` | -0.16 |  | as estimated |  |  |
| `e_lmet_haz` | 1.23 |  | as estimated |  |  |
| `e_mix_high_ts_hazard_cfb` | 13.6 |  | as estimated |  |  |
| `fu` | 0.027 |  | as estimated | yes |  |
| `lclint_m2` | 285 | L/h | log (shown back-transformed) |  | 7.08 |
| `lclint_m20` | 819 | L/h | log (shown back-transformed) |  | 7.08 |
| `ld1` | 2.84 | h | log (shown back-transformed) |  | 390.9 |
| `lkgl` | 0.00715 | mm/week | log (shown back-transformed) |  | 1.14e+04 |
| `lkgutex_m2` | 0.347 | 1/h | log (shown back-transformed) |  | 7.08 |
| `lkgutex_m20` | 0.259 | 1/h | log (shown back-transformed) |  | 7.08 |
| `lkkill` | 0.00647 | 1/week | log (shown back-transformed) |  | 268 |
| `lkkill_slope` | 0.0399 |  | log (shown back-transformed) |  | 293 |
| `lkt_abs` | 53.6 | umol | log (shown back-transformed) |  | 7.08 |
| `lktr` | 0.934 | 1/week | log (shown back-transformed) |  | 15.08 |
| `llam_haz` | 0.0157 | 1/week | log (shown back-transformed) |  |  |
| `llam_haz_nonmeasurable` | 0.0103 | 1/week | log (shown back-transformed) |  |  |
| `lmtt` | 1.54 | h | log (shown back-transformed) |  | 76.9 |
| `logitfa` | 0.92 |  | logit (shown back-transformed) |  | 7.08 |
| `logitfdepot` | 0.493 |  | logit (shown back-transformed) |  | 7.08 |
| `lq` | 4.37 | L/h | log (shown back-transformed) |  | 7.08 |
| `lrbase` | 36.7 | mm | log (shown back-transformed) |  | 79 |
| `ltdelay_res` | 7.11 | week | log (shown back-transformed) |  | 473 |
| `lthalf_haz` | 12.2 | week | log (shown back-transformed) |  |  |
| `lthalf_res` | 2.51 | week | log (shown back-transformed) |  | 19.7 |
| `lthalf_res_abemaciclib` | 8.44 | week | log (shown back-transformed) |  | 203 |
| `ltlag` | 1.71 | h | log (shown back-transformed) |  | 7.08 |
| `ltmax_abs` | 94.1 | umol/h | log (shown back-transformed) |  | 61 |
| `lvc` | 549 | L | log (shown back-transformed) |  | 70.3 |
| `lvp` | 174 | L | log (shown back-transformed) |  | 7.08 |
| `slope_haz` | 1.42 | L/umol | as estimated |  |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states transit1, transit2, transit3, transit4, liver, cycling_cells, damaged_cells1, damaged_cells2 …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (modelled infusion duration or rate), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Chigutsa_2026_abemaciclib (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Babemaciclib%5D%20Abemaciclib_Chigutsa2026_nlmixr2lib&amp;body=Drug%3A%20abemaciclib%0ARecord%3A%20Abemaciclib_Chigutsa2026_nlmixr2lib%0APaper%3A%20Chigutsa_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_abemaciclib%2FAbemaciclib_Chigutsa2026_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
