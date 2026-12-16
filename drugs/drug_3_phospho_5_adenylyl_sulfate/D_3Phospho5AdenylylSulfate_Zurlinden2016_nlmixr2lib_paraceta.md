<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;3&#x27;-phospho-5&#x27;-adenylyl sulfate&quot;,&quot;href&quot;:&quot;drugs/drug_3_phospho_5_adenylyl_sulfate/&quot;},{&quot;label&quot;:&quot;Zurlinden_2016 \u00b7 nlmixr2lib_paracetamol&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# 3'-phospho-5'-adenylyl sulfate — `D_3Phospho5AdenylylSulfate_Zurlinden2016_nlmixr2lib_paraceta`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="3&#39;-phospho-5&#39;-adenylyl sulfate" model-id="D_3Phospho5AdenylylSulfate_Zurlinden2016_nlmixr2lib_paraceta" status="needs_review" stale="false" population="" measured-compound="3&#39;-phospho-5&#39;-adenylyl sulfate" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Zurlinden_2016)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Zurlinden_2016_paracetamol`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/ddmore/Zurlinden_2016_paracetamol.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at WT = 70, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Healthy adult, no co-medication, single 1000 mg oral paracetamol dose. The Bayesian population fit in Zurlinden & Reisfeld (2016) used pooled human PK data from multiple published studies (per Methods of the publication, which was not available when this model was built); the DDMORE bundle does not · condition Healthy adult, no co-medication, single 1000 mg oral paracetamol dose. The Bayesian population fit in Zurlinden & Reisfeld (2016) used pooled human PK data from multiple published studies (per Methods of the publication, which was not available when this model was built); the DDMORE bundle does not.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 63 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Zurlinden_2016_paracetamol` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale |
|---|---|---|---|
| `BP_APAP` | 0.9 |  | as estimated |
| `CLC_AG` | 0.137 | L/h/kg | as estimated |
| `CLC_APAP` | 0.009501 | L/h/kg | as estimated |
| `CLC_AS` | 0.13 | L/h/kg | as estimated |
| `CYP_Km` | 123 | umol/L | as estimated |
| `CYP_VmaxC` | 1.096 | umol/h/kg^0.75 | as estimated |
| `Km_AG` | 1.486e+04 | umol | as estimated |
| `Km_AS` | 1.668e+04 | umol | as estimated |
| `MW_AG` | 327.3 | g/mol | as estimated |
| `MW_APAP` | 151.2 | g/mol | as estimated |
| `MW_AS` | 231.2 | g/mol | as estimated |
| `OralDose_APAP_mg` | 1000 | mg | as estimated |
| `PF_AG` | 0.128 |  | as estimated |
| `PF_APAP` | 0.447 |  | as estimated |
| `PF_AS` | 0.088 |  | as estimated |
| `PK_AG` | 0.392 |  | as estimated |
| `PK_APAP` | 0.711 |  | as estimated |
| `PK_AS` | 0.261 |  | as estimated |
| `PL_AG` | 0.321 |  | as estimated |
| `PL_APAP` | 0.687 |  | as estimated |
| `PL_AS` | 0.203 |  | as estimated |
| `PM_AG` | 0.336 |  | as estimated |
| `PM_APAP` | 0.687 |  | as estimated |
| `PM_AS` | 0.199 |  | as estimated |
| `PR_AG` | 0.364 |  | as estimated |
| `PR_APAP` | 0.676 |  | as estimated |
| `PR_AS` | 0.207 |  | as estimated |
| `PS_AG` | 0.351 |  | as estimated |
| `PS_APAP` | 0.606 |  | as estimated |
| `PS_AS` | 0.254 |  | as estimated |
| `QCC` | 16.2 | L/h/kg^0.75 | as estimated |
| `QFC` | 0.052 |  | as estimated |
| `QGC` | 0.181 |  | as estimated |
| `QKC` | 0.175 |  | as estimated |
| `QLBC` | 0.046 |  | as estimated |
| `QMC` | 0.191 |  | as estimated |
| `QRC` | 0.215 |  | as estimated |
| `QSC` | 0.14 |  | as estimated |
| `SULT_Ki` | 402.8 | umol/L | as estimated |
| `SULT_Km_apap` | 854.7 | umol/L | as estimated |
| `SULT_Km_paps` | 0.3169 |  | as estimated |
| `SULT_VmaxC` | 383.5 | umol/h/kg^0.75 | as estimated |
| `Tg` | 0.3145 | h | as estimated |
| `Tp` | 0.128 | h | as estimated |
| `UGT_Ki` | 4.665e+04 | umol/L | as estimated |
| `UGT_Km` | 3924 | umol/L | as estimated |
| `UGT_Km_GA` | 0.2254 |  | as estimated |
| `UGT_VmaxC` | 3743 | umol/h/kg^0.75 | as estimated |
| `VBLAC` | 0.0243 | kg/kg | as estimated |
| `VBLVC` | 0.0557 | kg/kg | as estimated |
| `VFC` | 0.214 | kg/kg | as estimated |
| `VKC` | 0.0044 | kg/kg | as estimated |
| `VLC` | 0.0257 | kg/kg | as estimated |
| `VMC` | 0.4 | kg/kg | as estimated |
| `VRC` | 0.0765 | kg/kg | as estimated |
| `VSC` | 0.185 | kg/kg | as estimated |
| `Vmax_AG` | 5.985e+04 | umol/h | as estimated |
| `Vmax_AS` | 8.722e+05 | umol/h | as estimated |
| `alpha_AG` | 1 |  | as estimated |
| `alpha_APAP` | 1 |  | as estimated |
| `alpha_AS` | 1 |  | as estimated |
| `kGA_syn` | 8459 | 1/h | as estimated |
| `kPAPS_syn` | 2766 | 1/h | as estimated |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states a_liver_apap, a_fat_apap, a_muscle_apap, a_kidney_apap, a_rapidly_perfused_apap, a_slowly_perfused_apap, a_venous_apap, a_arterial_apap …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Zurlinden_2016_paracetamol (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B3_phospho_5_adenylyl_sulfate%5D%20D_3Phospho5AdenylylSulfate_Zurlinden2016_nlmixr2lib_paraceta&amp;body=Drug%3A%203_phospho_5_adenylyl_sulfate%0ARecord%3A%20D_3Phospho5AdenylylSulfate_Zurlinden2016_nlmixr2lib_paraceta%0APaper%3A%20Zurlinden_2016%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_3_phospho_5_adenylyl_sulfate%2FD_3Phospho5AdenylylSulfate_Zurlinden2016_nlmixr2lib_paraceta%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
