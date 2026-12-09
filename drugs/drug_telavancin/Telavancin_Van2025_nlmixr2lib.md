<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01X&quot;,&quot;href&quot;:&quot;atc/J01X.md&quot;},{&quot;label&quot;:&quot;telavancin&quot;,&quot;href&quot;:&quot;drugs/drug_telavancin/&quot;},{&quot;label&quot;:&quot;Van_2025 \u00b7 nlmixr2lib&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# telavancin — `Telavancin_Van2025_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="telavancin" model-id="Telavancin_Van2025_nlmixr2lib" status="needs_review" stale="false" population="" measured-compound="telavancin" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
Van Wart SA, Safir MC, Bhavnani SM, Lodise TP, Rubino CM. Population pharmacokinetic analyses for telavancin using data from healthy subjects and patients with infections. Antimicrobial agents and chemotherapy 69(7):e0138224 (2025).
  ·  DOI: [10.1128/aac.01382-24](https://doi.org/10.1128/aac.01382-24)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`VanWart_2025_telavancin`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/VanWart_2025_telavancin.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at AGE = 47.1, BMI = 27.3, CRCL = 100, DIS_BACTEREMIA = 0, DIS_CSSSI = 0, DIS_HABP = 0, DIS_VABP = 0, RRT_HEMODIAL_ACTIVE = 0, RRT_HEMODIAL_STATUS = 0, SEXF = 0, STUDY_TLV_PHASE2 = 0, STUDY_TLV_PHASE3 = 0, T_POST_HEMODIAL = None, WT = 79.7, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Pooled healthy subjects (33.9%) and patients with complicated skin and skin-structure infection (46.2%), hospital-acquired or ventilator-associated bacterial pneumonia (18.3%), or uncomplicated Staphylococcus aureus bacteremia (1.5%) · condition Pooled healthy subjects (33.9%) and patients with complicated skin and skin-structure infection (46.2%), hospital-acquired or ventilator-associated bacterial pneumonia (18.3%), or uncomplicated Staphylococcus aureus bacteremia (1.5%) · n = 1205.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 30 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `VanWart_2025_telavancin` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `crcl50_cl_renal` | 68.3 | mL/min/1.73 m^2 | as estimated |  |  |
| `e_age_cl` | 0.0921 |  | as estimated |  |  |
| `e_age_vc` | 0.188 |  | as estimated |  |  |
| `e_age_vp` | 0.272 |  | as estimated |  |  |
| `e_bacteremia_habp_vabp_cl` | 0.418 |  | as estimated |  |  |
| `e_bacteremia_habp_vabp_vc` | 0.578 |  | as estimated |  |  |
| `e_bacteremia_habp_vabp_vp` | 0.329 |  | as estimated |  |  |
| `e_bmi_vp` | -0.308 |  | as estimated |  |  |
| `e_csssi_cl` | 0.228 |  | as estimated |  |  |
| `e_csssi_vc` | 0.313 |  | as estimated |  |  |
| `e_csssi_vp` | 0.118 |  | as estimated |  |  |
| `e_sexf_vc` | -0.0584 |  | as estimated |  |  |
| `e_t_post_hemodial_vc` | 1.55 | L | as estimated | yes |  |
| `e_wt_cl` | 0.532 |  | as estimated |  |  |
| `e_wt_q` | 0.772 |  | as estimated |  |  |
| `e_wt_vc` | 0.469 |  | as estimated |  |  |
| `e_wt_vp` | 0.976 |  | as estimated |  |  |
| `hill_cl_renal` | 1.88 |  | as estimated |  |  |
| `lcl_hemodialysis` | 1.77 | L/h | log (shown back-transformed) |  | 25.94 |
| `lcl_nonren` | 0.407 | L/h | log (shown back-transformed) |  |  |
| `lcl_renal` | 1.04 | L/h | log (shown back-transformed) |  |  |
| `ldur` | 1 | h | log (shown back-transformed) | yes | 28.73 |
| `lk13` | 0.0107 | 1/h | log (shown back-transformed) |  |  |
| `lk30` | 0.154 | 1/h | log (shown back-transformed) |  | 34.59 |
| `lq` | 3.73 | L/h | log (shown back-transformed) |  | 36.95 |
| `lvc` | 5.75 | L | log (shown back-transformed) |  | 28.54 |
| `lvp` | 5.52 | L | log (shown back-transformed) |  | 22.1 |
| `propSd_Cc_phase14` | 0.0992 |  | as estimated |  |  |
| `propSd_Cc_phase2` | 0.13 |  | as estimated |  |  |
| `propSd_Cc_phase3` | 0.21 |  | as estimated |  |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states effect), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (modelled infusion duration or rate), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no reference value for covariates T_POST_HEMODIAL), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model VanWart_2025_telavancin (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btelavancin%5D%20Telavancin_Van2025_nlmixr2lib&amp;body=Drug%3A%20telavancin%0ARecord%3A%20Telavancin_Van2025_nlmixr2lib%0APaper%3A%20Van_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_telavancin%2FTelavancin_Van2025_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
