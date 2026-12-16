<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L03A&quot;,&quot;href&quot;:&quot;atc/L03A.md&quot;},{&quot;label&quot;:&quot;albinterferon alfa-2b&quot;,&quot;href&quot;:&quot;drugs/drug_albinterferon_alfa_2b/&quot;},{&quot;label&quot;:&quot;Riggs_2012 \u00b7 nlmixr2lib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;AlbinterferonAlfa2b_Riggs2012_reference&quot;,&quot;label&quot;:&quot;Riggs_2012_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_albinterferon_alfa_2b/AlbinterferonAlfa2b_Riggs2012_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# albinterferon alfa-2b — `AlbinterferonAlfa2b_Riggs2012_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="albinterferon alfa-2b" model-id="AlbinterferonAlfa2b_Riggs2012_nlmixr2lib" status="needs_review" stale="false" population="" measured-compound="albinterferon alfa-2b" parameterization="apparent" topology="manual_model_class"></div>

## Citation
Riggs MM, Bergsma TT, Rogers JA, Gastonguay MR, Subramanian GM, Chen C et al. Population pharmacokinetics and exposure-response of albinterferon alfa-2b. Journal of clinical pharmacology 52(4):475–486 (2012).
  ·  DOI: [10.1177/0091270011399576](https://doi.org/10.1177/0091270011399576)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Riggs_2012_albinterferon`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Riggs_2012_albinterferon.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at ADA_POS = 0, AGE = 45, ALB = 4.2, ALT = 34, CONMED_CYP2D6_INH = 0, CONMED_CYP3A4_INH = 0, CRCL = 100, DOSE_RBV_MGD = 200, HCV_GT2 = 0, HCV_GT3 = 0, HCV_GT4 = 0, HCV_VLOAD = None, INJSITE_THIGH = 0, RACE_ASIAN = 0, RACE_BLACK = 0, RACE_OTHER = 0, SEXF = 0, WT = 75, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Chronic hepatitis C virus infection with detectable serum HCV RNA and compensated liver disease. 66% HCV genotype 1, the remainder genotype 2 or 3 apart from 5 patients with genotype 4. Interferon-treatment-naive except for one phase 2 trial (NCT00097435), which enrolled patients who had failed prev · condition Chronic hepatitis C virus infection with detectable serum HCV RNA and compensated liver disease. 66% HCV genotype 1, the remainder genotype 2 or 3 apart from 5 patients with genotype 4. Interferon-treatment-naive except for one phase 2 trial (NCT00097435), which enrolled patients who had failed prev · n = 1984.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 45 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Riggs_2012_albinterferon` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `e_ada_cl` | 0.942 |  | as estimated |  |  |
| `e_age_cl` | 0.0221 |  | as estimated |  |  |
| `e_age_ka` | -0.541 |  | as estimated |  |  |
| `e_age_vc` | -0.0713 |  | as estimated |  |  |
| `e_alb_cl` | 0.507 |  | as estimated |  |  |
| `e_alb_vc` | 0.358 |  | as estimated |  |  |
| `e_alt_cl` | 0.0224 |  | as estimated |  |  |
| `e_conmed_cyp2d6_inh_cl` | 1.05 |  | as estimated |  |  |
| `e_conmed_cyp3a4_inh_cl` | 0.961 |  | as estimated |  |  |
| `e_crcl_cl` | 0.116 |  | as estimated |  |  |
| `e_hcv_gt2_cl` | 0.971 |  | as estimated |  |  |
| `e_hcv_gt2_ka` | 1.14 |  | as estimated |  |  |
| `e_hcv_gt2_vc` | 0.952 |  | as estimated |  |  |
| `e_hcv_gt3_cl` | 0.994 |  | as estimated |  |  |
| `e_hcv_gt3_ka` | 0.854 |  | as estimated |  |  |
| `e_hcv_gt3_vc` | 0.891 |  | as estimated |  |  |
| `e_hcv_gt4_cl` | 0.886 |  | as estimated |  |  |
| `e_hcv_gt4_ka` | 0.202 |  | as estimated |  |  |
| `e_hcv_gt4_vc` | 0.595 |  | as estimated |  |  |
| `e_hcv_vload_cl` | 0.988 |  | as estimated |  |  |
| `e_hcv_vload_ka` | 1.09 |  | as estimated |  |  |
| `e_hcv_vload_vc` | 0.989 |  | as estimated |  |  |
| `e_injsite_thigh_fdepot` | 1.07 |  | as estimated |  |  |
| `e_injsite_thigh_ka` | 1.09 |  | as estimated |  |  |
| `e_male_cl` | 1.05 |  | as estimated |  |  |
| `e_male_ka` | 1.16 |  | as estimated |  |  |
| `e_male_vc` | 0.891 |  | as estimated |  |  |
| `e_norbv_cl` | 1.1 |  | as estimated |  |  |
| `e_race_asian_cl` | 1.03 |  | as estimated |  |  |
| `e_race_asian_ka` | 0.867 |  | as estimated |  |  |
| `e_race_asian_vc` | 1.15 |  | as estimated |  |  |
| `e_race_black_cl` | 0.926 |  | as estimated |  |  |
| `e_race_black_ka` | 0.918 |  | as estimated |  |  |
| `e_race_black_vc` | 0.932 |  | as estimated |  |  |
| `e_race_other_cl` | 0.877 |  | as estimated |  |  |
| `e_race_other_ka` | 1.22 |  | as estimated |  |  |
| `e_race_other_vc` | 0.996 |  | as estimated |  |  |
| `e_rbv_cl` | 0.0436 |  | as estimated |  |  |
| `e_wt_cl` | 0.686 |  | as estimated |  |  |
| `e_wt_ka` | 0.0548 |  | as estimated |  |  |
| `e_wt_vc` | 0.888 |  | as estimated |  |  |
| `lcl` | 0.0389 | L/h | log (shown back-transformed) |  | 21 |
| `lfdepot` | 1 |  | log (shown back-transformed) | yes |  |
| `lka` | 0.0148 | 1/h | log (shown back-transformed) |  | 24 |
| `lvc` | 11.6 | L | log (shown back-transformed) |  | 34 |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (no reference value for covariates HCV_VLOAD), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Riggs_2012_albinterferon (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Balbinterferon_alfa_2b%5D%20AlbinterferonAlfa2b_Riggs2012_nlmixr2lib&amp;body=Drug%3A%20albinterferon_alfa_2b%0ARecord%3A%20AlbinterferonAlfa2b_Riggs2012_nlmixr2lib%0APaper%3A%20Riggs_2012%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_albinterferon_alfa_2b%2FAlbinterferonAlfa2b_Riggs2012_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
