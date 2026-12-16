<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C10A&quot;,&quot;href&quot;:&quot;atc/C10A.md&quot;},{&quot;label&quot;:&quot;bempedoic acid&quot;,&quot;href&quot;:&quot;drugs/drug_bempedoic_acid/&quot;},{&quot;label&quot;:&quot;Jadhav_2023 \u00b7 nlmixr2lib_ldlc&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;BempedoicAcid_Jadhav2023_reference&quot;,&quot;label&quot;:&quot;Jadhav_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_bempedoic_acid/BempedoicAcid_Jadhav2023_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# bempedoic acid — `BempedoicAcid_Jadhav2023_nlmixr2lib_ldlc`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="bempedoic acid" model-id="BempedoicAcid_Jadhav2023_nlmixr2lib_ldlc" status="needs_review" stale="false" population="" measured-compound="bempedoic acid" parameterization="apparent" topology="manual_model_class"></div>

## Citation
Jadhav SB, Amore BM, Bockbrader H, Crass RL, Chapel S, Sasiela WJ et al. Population pharmacokinetic and pharmacokinetic-pharmacodynamic modeling of bempedoic acid and low-density lipoprotein cholesterol in healthy subjects and patients with dyslipidemia. Journal of pharmacokinetics and pharmacodynamics 50(5):351–364 (2023).
  ·  DOI: [10.1007/s10928-023-09864-w](https://doi.org/10.1007/s10928-023-09864-w)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Jadhav_2023_bempedoicAcid_ldlc`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Jadhav_2023_bempedoicAcid_ldlc.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at AGE = 62, CONMED_ATORVASTATIN = 0, CONMED_EZE = 0, CONMED_SIMVASTATIN = 0, CONMED_STATIN_HI = 0, CONMED_STATIN_LI = 0, CONMED_STATIN_MI = 0, CRCL = 89.3, DIS_DIAB = 0, DIS_HEFH = 0, DIS_HYPERLIP = 0, FED = 0, PRIOR_EZE = 0, PRIOR_STATIN = 0, RACE_BLACK = 0, SAMPLE_INTENSIVE = 0, SEXF = 0, WT = 83.7, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Patients with hyperlipidemia (97.7%), including cohorts with prior ASCVD and/or heterozygous familial hypercholesterolemia on maximally tolerated statin therapy and cohorts with statin intolerance; 21.1% had type 2 diabetes mellitus. A single phase 1 study (Study 04) contributed 24 healthy subjects. · condition Patients with hyperlipidemia (97.7%), including cohorts with prior ASCVD and/or heterozygous familial hypercholesterolemia on maximally tolerated statin therapy and cohorts with statin intolerance; 21.1% had type 2 diabetes mellitus. A single phase 1 study (Study 04) contributed 24 healthy subjects. · n = 4459.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 40 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Jadhav_2023_bempedoicAcid_ldlc` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `e_age_vc` | 0.743 |  | as estimated |  |  |
| `e_conmed_atorvastatin_fdepot` | 0.142 |  | as estimated |  |  |
| `e_conmed_eze_cl` | -0.0934 |  | as estimated |  |  |
| `e_conmed_eze_imax` | 0.19 |  | as estimated |  |  |
| `e_conmed_simvastatin_vc` | -0.154 |  | as estimated |  |  |
| `e_conmed_statin_hi_imax` | -0.424 |  | as estimated |  |  |
| `e_conmed_statin_hi_rbase` | -0.293 |  | as estimated |  |  |
| `e_conmed_statin_li_imax` | -0.238 |  | as estimated |  |  |
| `e_conmed_statin_li_rbase` | -0.159 |  | as estimated |  |  |
| `e_conmed_statin_mi_imax` | -0.302 |  | as estimated |  |  |
| `e_conmed_statin_mi_rbase` | -0.268 |  | as estimated |  |  |
| `e_crcl_cl` | 0.574 |  | as estimated |  |  |
| `e_dis_diab_cl` | -0.177 |  | as estimated |  |  |
| `e_dis_diab_rbase` | -0.0661 |  | as estimated |  |  |
| `e_dis_hefh_rbase` | 0.0671 |  | as estimated |  |  |
| `e_dis_hyperlip_cl` | -0.0945 |  | as estimated |  |  |
| `e_fed_ka` | -0.777 |  | as estimated |  |  |
| `e_prior_eze_rbase` | -0.0596 |  | as estimated |  |  |
| `e_prior_statin_imax` | -0.373 |  | as estimated |  |  |
| `e_prior_statin_rbase` | -0.296 |  | as estimated |  |  |
| `e_race_black_cl` | -0.143 |  | as estimated |  |  |
| `e_race_black_imax` | -0.24 |  | as estimated |  |  |
| `e_sexf_cl` | -0.127 |  | as estimated |  |  |
| `e_sexf_imax` | 0.203 |  | as estimated |  |  |
| `e_sexf_vc` | -0.0895 |  | as estimated |  |  |
| `e_wt_cl` | 0.61 |  | as estimated |  |  |
| `e_wt_imax` | 0.544 |  | as estimated |  |  |
| `e_wt_vc` | 0.94 |  | as estimated |  |  |
| `lcl` | 0.755 | L/h | log (shown back-transformed) |  | 29.7 |
| `lfdepot` | 1 |  | log (shown back-transformed) | yes |  |
| `lic50` | 3.17 | ug/mL | log (shown back-transformed) |  |  |
| `limax` | 0.35 |  | log (shown back-transformed) |  | 43.1 |
| `lk12` | 0.184 | 1/h | log (shown back-transformed) |  |  |
| `lk21` | 0.156 | 1/h | log (shown back-transformed) |  |  |
| `lka` | 1.41 | 1/h | log (shown back-transformed) |  | 73.9 |
| `lkout` | 0.01166 | 1/h | log (shown back-transformed) |  |  |
| `lrbase` | 143 | mg/dL | log (shown back-transformed) |  | 23.9 |
| `lvc` | 19.1 | L | log (shown back-transformed) |  | 100 |
| `propSd_Cc_intensive` | 0.319 |  | as estimated |  |  |
| `propSd_Cc_sparse` | 0.543 |  | as estimated |  |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states transit1, LDL), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Jadhav_2023_bempedoicAcid_ldlc (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbempedoic_acid%5D%20BempedoicAcid_Jadhav2023_nlmixr2lib_ldlc&amp;body=Drug%3A%20bempedoic_acid%0ARecord%3A%20BempedoicAcid_Jadhav2023_nlmixr2lib_ldlc%0APaper%3A%20Jadhav_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_bempedoic_acid%2FBempedoicAcid_Jadhav2023_nlmixr2lib_ldlc%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
