<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;R03D&quot;,&quot;href&quot;:&quot;atc/R03D.md&quot;},{&quot;label&quot;:&quot;depemokimab&quot;,&quot;href&quot;:&quot;drugs/drug_depemokimab/&quot;},{&quot;label&quot;:&quot;Thorsted_2026 \u00b7 nlmixr2lib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;pd_Barcel_2023_PAGE_blood_eosinophil_count&quot;,&quot;label&quot;:&quot;Barcel\u00f3_2023_PAGE \u00b7 blood eosinophil count&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_depemokimab/pd_Barcel_2023_PAGE_blood_eosinophil_count.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# depemokimab — `Depemokimab_Thorsted2026_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="depemokimab" model-id="Depemokimab_Thorsted2026_nlmixr2lib" status="needs_review" stale="false" population="" measured-compound="depemokimab" parameterization="apparent" topology="manual_model_class"></div>

## Citation
not matched (stem Thorsted_2026)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Thorsted_2026_depemokimab`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Thorsted_2026_depemokimab.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at AGE = 50, ALB = 45, CRCL = 94, DIS_CHRONIC_RHINOSINUSITIS_NASAL_POLYPS = 0, DIS_HEALTHY = 0, DOSE_LOW = 0, INJSITE_ARM = 0, INJSITE_THIGH = 0, RACE_ASIAN = 0, STUDY_205722 = 0, STUDY_208021 = 0, WT = 76, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Healthy volunteers (160), asthma (529; mild-to-moderate in the first-time-in-human study, type 2 asthma with exacerbations in SWIFT-1/-2) and inadequately controlled CRSwNP (272; ANCHOR-1/-2) · condition Healthy volunteers (160), asthma (529; mild-to-moderate in the first-time-in-human study, type 2 asthma with exacerbations in SWIFT-1/-2) and inadequately controlled CRSwNP (272; ANCHOR-1/-2) · n = 961.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 39 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Thorsted_2026_depemokimab` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `e_age_emax` | 0.0066 | 1/year | as estimated |  |  |
| `e_age_ka` | -0.00735 | 1/year | as estimated |  |  |
| `e_alb_cl` | -0.00684 |  | as estimated |  |  |
| `e_crcl_cl` | 0.00134 |  | as estimated |  |  |
| `e_dis_chronic_rhinosinusitis_nasal_polyps_cl` | 0.0625 |  | as estimated |  |  |
| `e_dis_chronic_rhinosinusitis_nasal_polyps_emax` | 0.32 |  | as estimated |  |  |
| `e_dis_chronic_rhinosinusitis_nasal_polyps_fdepot` | -0.0509 |  | as estimated |  |  |
| `e_dis_healthy_ka` | 0.588 |  | as estimated |  |  |
| `e_dis_healthy_vc` | -0.0513 |  | as estimated |  |  |
| `e_dose_low_cl` | -0.349 |  | as estimated |  |  |
| `e_injsite_abdomen_ka` | 0.52 |  | as estimated |  |  |
| `e_lrbase_emax` | 0.834 |  | as estimated |  |  |
| `e_race_asian_asthma_emax` | 0.45 |  | as estimated |  |  |
| `e_race_asian_crswnp_emax` | 0.187 |  | as estimated |  |  |
| `e_race_asian_vc` | 0.0788 |  | as estimated |  |  |
| `e_study_205722_cl` | 0.155 |  | as estimated |  |  |
| `e_study_205722_ec50` | -0.561 |  | as estimated |  |  |
| `e_study_205722_expSd_blood_eosinophils` | -0.242 |  | as estimated |  |  |
| `e_study_205722_fdepot` | -0.173 |  | as estimated |  |  |
| `e_study_205722_ka` | 0.627 |  | as estimated |  |  |
| `e_study_205722_slope_placebo` | 0.357 | 1/year | as estimated |  |  |
| `e_study_208021_cl` | -0.219 |  | as estimated |  |  |
| `e_study_208021_ka` | 0.405 |  | as estimated |  |  |
| `e_tadlt3h_expSd` | 5.18 |  | as estimated |  |  |
| `e_wt_cl` | 0.841 |  | as estimated |  |  |
| `e_wt_emax` | -0.00471 | 1/kg | as estimated |  |  |
| `e_wt_vc` | 0.887 |  | as estimated |  |  |
| `expSd` | 0.178 |  | as estimated |  |  |
| `expSd_blood_eosinophils` | 0.426 |  | as estimated |  |  |
| `lcl` | 0.092 | L/day | log (shown back-transformed) |  | 10.13 |
| `lec50` | 0.194 | ug/mL | log (shown back-transformed) |  |  |
| `lfdepot` | 1 |  | log (shown back-transformed) | yes | 16.82 |
| `lhill` | 1.64 |  | log (shown back-transformed) |  |  |
| `lka` | 0.212 | 1/day | log (shown back-transformed) |  | 36.21 |
| `lkout` | 0.225 | 1/day | log (shown back-transformed) |  |  |
| `logitemax` | 0.848 |  | logit (shown back-transformed) |  | 52.93 |
| `lrbase` | 317 | cells/uL | log (shown back-transformed) |  | 71.96 |
| `lvc` | 6.29 | L | log (shown back-transformed) |  |  |
| `slope_placebo` | -0.0466 | 1/year | as estimated |  |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states blood_eosinophils), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Thorsted_2026_depemokimab (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdepemokimab%5D%20Depemokimab_Thorsted2026_nlmixr2lib&amp;body=Drug%3A%20depemokimab%0ARecord%3A%20Depemokimab_Thorsted2026_nlmixr2lib%0APaper%3A%20Thorsted_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_depemokimab%2FDepemokimab_Thorsted2026_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
