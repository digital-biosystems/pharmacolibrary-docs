<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Durlobactam&quot;,&quot;href&quot;:&quot;drugs/drug_durlobactam/&quot;},{&quot;label&quot;:&quot;Cammarata_2025 \u00b7 nlmixr2lib_sulbactam&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Durlobactam — `Durlobactam_Cammarata2025_nlmixr2lib_sulbactam`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="Durlobactam" model-id="Durlobactam_Cammarata2025_nlmixr2lib_sulbactam" status="needs_review" stale="false" population="" measured-compound="durlobactam" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
Cammarata AP, Safir MC, Trang M, Larson KB, O'Donnell JP, Bhavnani SM et al. Population pharmacokinetic analyses for sulbactam-durlobactam using Phase 1, 2, and 3 data. Antimicrobial agents and chemotherapy 69(1):e0048524 (2025).
  ·  DOI: [10.1128/aac.00485-24](https://doi.org/10.1128/aac.00485-24)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Cammarata_2024_sulbactam_durlobactam`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Cammarata_2024_sulbactam_durlobactam.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at CRCL = 100, DIS_AP = 0, DIS_BACTEREMIA = 0, DIS_CUTI = 0, DIS_HABP = 0, DIS_VABP = 0, REGION_EASTASIA = 0, RENALIMP_SEV = 0, RRT_HEMODIAL_ACTIVE = 0, STUDY_SULDUR_PHASE2 = 0, STUDY_SULDUR_PHASE3 = 0, WT = 75, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Pooled healthy adults (six Phase 1 studies including a dedicated renal-impairment study spanning normal renal function to end-stage renal disease on hemodialysis), adults with complicated urinary tract infection or acute pyelonephritis (Phase 2 Study CS2514-2017-0003), and adults with hospital-acqui · condition Pooled healthy adults (six Phase 1 studies including a dedicated renal-impairment study spanning normal renal function to end-stage renal disease on hemodialysis), adults with complicated urinary tract infection or acute pyelonephritis (Phase 2 Study CS2514-2017-0003), and adults with hospital-acqui · n = 373.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 41 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Cammarata_2024_sulbactam_durlobactam` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `addSd_Cc_phase1` | 0.03688 | mg/L | as estimated |  |  |
| `e_ap_cl_sbt` | -0.382 |  | as estimated |  |  |
| `e_ap_vc_sbt` | -0.704 |  | as estimated |  |  |
| `e_bacteremia_cl_sbt` | -0.444 |  | as estimated |  |  |
| `e_bacteremia_vc` | 3.32 |  | as estimated |  |  |
| `e_bacteremia_vc_sbt` | 1.85 |  | as estimated |  |  |
| `e_crcl_cl_renal` | 0.875 |  | as estimated |  |  |
| `e_crcl_cl_renal_sbt` | 1.14 |  | as estimated |  |  |
| `e_cuti_cl_sbt` | -0.157 |  | as estimated |  |  |
| `e_cuti_vc` | 0.343 |  | as estimated |  |  |
| `e_cuti_vc_sbt` | 0.17 |  | as estimated |  |  |
| `e_habp_cl_sbt` | -0.424 |  | as estimated |  |  |
| `e_habp_vabp_vc` | 1.52 |  | as estimated |  |  |
| `e_habp_vc_sbt` | 0.836 |  | as estimated |  |  |
| `e_hemodial_active_cl` | 1.831 |  | as estimated |  |  |
| `e_hemodial_active_cl_sbt` | 2.103 |  | as estimated |  |  |
| `e_region_eastasia_cl` | -0.199 |  | as estimated |  |  |
| `e_region_eastasia_vc` | -0.263 |  | as estimated |  |  |
| `e_renalimp_sev_cl` | -0.58 |  | as estimated |  |  |
| `e_renalimp_sev_cl_sbt` | -0.635 |  | as estimated |  |  |
| `e_vabp_cl_sbt` | -0.298 |  | as estimated |  |  |
| `e_vabp_vc_sbt` | 1.43 |  | as estimated |  |  |
| `e_wt_cl` | 0.646 |  | as estimated |  |  |
| `e_wt_cl_sbt` | 1.01 |  | as estimated |  |  |
| `e_wt_vc` | 0.521 |  | as estimated |  |  |
| `e_wt_vc_sbt` | 0.831 |  | as estimated |  |  |
| `f_renal` | 0.479 |  | as estimated | yes |  |
| `f_renal_sbt` | 0.479 |  | as estimated | yes |  |
| `lcl` | 9.33 | L/h | log (shown back-transformed) |  | 28.44 |
| `lcl_sbt` | 13.5 | L/h | log (shown back-transformed) |  | 49.73 |
| `lq` | 4.43 | L/h | log (shown back-transformed) |  |  |
| `lq_sbt` | 7.88 | L/h | log (shown back-transformed) |  |  |
| `lrelf` | 0.372 |  | log (shown back-transformed) |  |  |
| `lrelf_sbt` | 0.533 |  | log (shown back-transformed) |  |  |
| `lvc` | 12.5 | L | log (shown back-transformed) |  | 28.04 |
| `lvc_sbt` | 12 | L | log (shown back-transformed) |  | 31.86 |
| `lvp` | 5.83 | L | log (shown back-transformed) |  | 28.35 |
| `lvp_sbt` | 6.99 | L | log (shown back-transformed) |  | 46.53 |
| `propSd_Cc_phase1` | 0.1378 |  | as estimated |  |  |
| `propSd_Cc_phase2` | 0.2818 |  | as estimated |  |  |
| `propSd_Cc_phase3` | 0.4506 |  | as estimated |  |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states central_sbt, peripheral1_sbt), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Cammarata_2024_sulbactam_durlobactam (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdurlobactam%5D%20Durlobactam_Cammarata2025_nlmixr2lib_sulbactam&amp;body=Drug%3A%20durlobactam%0ARecord%3A%20Durlobactam_Cammarata2025_nlmixr2lib_sulbactam%0APaper%3A%20Cammarata_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_durlobactam%2FDurlobactam_Cammarata2025_nlmixr2lib_sulbactam%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
