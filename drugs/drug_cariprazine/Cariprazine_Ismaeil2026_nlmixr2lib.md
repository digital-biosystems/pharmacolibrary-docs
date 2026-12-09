<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N05A&quot;,&quot;href&quot;:&quot;atc/N05A.md&quot;},{&quot;label&quot;:&quot;cariprazine&quot;,&quot;href&quot;:&quot;drugs/drug_cariprazine/&quot;},{&quot;label&quot;:&quot;Ismaeil_2026 \u00b7 nlmixr2lib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;pd_Periclou_2020_PANSS_total&quot;,&quot;label&quot;:&quot;Periclou_2020 \u00b7 PANSS total&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_cariprazine/pd_Periclou_2020_PANSS_total.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Periclou_2020_YMRS_total&quot;,&quot;label&quot;:&quot;Periclou_2020 \u00b7 YMRS total&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_cariprazine/pd_Periclou_2020_YMRS_total.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Girgis_2016_OCC_D2&quot;,&quot;label&quot;:&quot;Girgis_2016 \u00b7 OCC_D2&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_cariprazine/pd_Girgis_2016_OCC_D2.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Girgis_2016_OCC_D3&quot;,&quot;label&quot;:&quot;Girgis_2016 \u00b7 OCC_D3&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_cariprazine/pd_Girgis_2016_OCC_D3.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# cariprazine — `Cariprazine_Ismaeil2026_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="cariprazine" model-id="Cariprazine_Ismaeil2026_nlmixr2lib" status="needs_review" stale="false" population="" measured-compound="cariprazine" parameterization="apparent" topology="manual_model_class"></div>

## Citation
not matched (stem Ismaeil_2026)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Ismaeil_2026_cariprazine`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Ismaeil_2026_cariprazine.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at RACE_ASIAN = 0, RACE_BLACK = 0, RACE_JAPANESE = 0, SEXF = 0, STUDY_CARIPRAZINE_FULLPROFILE = 0, WT = 79, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Pediatric patients with schizophrenia (13-17 years) or bipolar I disorder (10-17 years), and adults with schizophrenia (18-40 years) · condition Pediatric patients with schizophrenia (13-17 years) or bipolar I disorder (10-17 years), and adults with schizophrenia (18-40 years) · n = 101.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 47 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Ismaeil_2026_cariprazine` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `e_asian_cl` | -0.178 |  | as estimated | yes |  |
| `e_asian_cl_dcar` | -0.0861 |  | as estimated | yes |  |
| `e_asian_cl_ddcar` | -0.194 |  | as estimated | yes |  |
| `e_asian_vc_ddcar` | -0.24 |  | as estimated | yes |  |
| `e_black_cl` | -0.0907 |  | as estimated | yes |  |
| `e_black_cl_dcar` | 0.249 |  | as estimated | yes |  |
| `e_black_cl_ddcar` | 0.547 |  | as estimated | yes |  |
| `e_black_vc_ddcar` | 0.676 |  | as estimated | yes |  |
| `e_fd_q` | 39.4 |  | as estimated | yes |  |
| `e_fd_vc` | 2.84 |  | as estimated | yes |  |
| `e_fd_vc_dcar` | 1.27 |  | as estimated | yes |  |
| `e_fd_vp` | 2.61 |  | as estimated | yes |  |
| `e_fd_vp_dcar` | 0.535 |  | as estimated | yes |  |
| `e_japanese_cl` | -0.111 |  | as estimated | yes |  |
| `e_japanese_cl_dcar` | -0.145 |  | as estimated | yes |  |
| `e_japanese_cl_ddcar` | -0.156 |  | as estimated | yes |  |
| `e_japanese_vc_ddcar` | 0.0888 |  | as estimated | yes |  |
| `e_sexf_cl_dcar` | -0.16 |  | as estimated | yes |  |
| `e_wt_cl` | 0.0977 |  | as estimated |  |  |
| `e_wt_cl_dcar` | 0.0697 |  | as estimated |  |  |
| `e_wt_cl_ddcar` | 0.511 |  | as estimated |  |  |
| `e_wt_vc` | 0.998 |  | as estimated |  |  |
| `e_wt_vc_dcar` | 0.284 |  | as estimated |  |  |
| `e_wt_vc_ddcar` | 0.244 |  | as estimated |  |  |
| `lcl` | 21.5 | L/h | log (shown back-transformed) | yes | 25.04 |
| `lcl_dcar` | 77.3 | L/h | log (shown back-transformed) | yes | 33.27 |
| `lcl_ddcar` | 9.24 | L/h | log (shown back-transformed) | yes | 42.63 |
| `ld1` | 2.57 | h | log (shown back-transformed) | yes |  |
| `lka` | 0.352 | 1/h | log (shown back-transformed) | yes | 121.4 |
| `lktr` | 0.0269 | 1/h | log (shown back-transformed) | yes |  |
| `lq` | 0.431 | L/h | log (shown back-transformed) | yes |  |
| `lq2` | 100 | L/h | log (shown back-transformed) | yes |  |
| `lq_dcar` | 78.5 | L/h | log (shown back-transformed) | yes |  |
| `lq_ddcar` | 0.386 | L/h | log (shown back-transformed) | yes |  |
| `lvc` | 266 | L | log (shown back-transformed) | yes | 183 |
| `lvc_dcar` | 128 | L | log (shown back-transformed) | yes | 193.9 |
| `lvc_ddcar` | 1310 | L | log (shown back-transformed) | yes | 58.58 |
| `lvp` | 149 | L | log (shown back-transformed) | yes |  |
| `lvp2` | 501 | L | log (shown back-transformed) | yes |  |
| `lvp_dcar` | 347 | L | log (shown back-transformed) | yes |  |
| `lvp_ddcar` | 258 | L | log (shown back-transformed) | yes |  |
| `propSd_Cc_intensive` | 0.107 |  | as estimated |  |  |
| `propSd_Cc_sparse` | 0.154 |  | as estimated | yes |  |
| `propSd_dcar_intensive` | 0.0688 |  | as estimated |  |  |
| `propSd_dcar_sparse` | 0.141 |  | as estimated | yes |  |
| `propSd_ddcar_intensive` | 0.047 |  | as estimated |  |  |
| `propSd_ddcar_sparse` | 0.0875 |  | as estimated | yes |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states central_dcar, peripheral1_dcar, transit1, central_ddcar, peripheral1_ddcar), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (modelled infusion duration or rate), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Ismaeil_2026_cariprazine (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcariprazine%5D%20Cariprazine_Ismaeil2026_nlmixr2lib&amp;body=Drug%3A%20cariprazine%0ARecord%3A%20Cariprazine_Ismaeil2026_nlmixr2lib%0APaper%3A%20Ismaeil_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cariprazine%2FCariprazine_Ismaeil2026_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
