<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;lenacapavir&quot;,&quot;href&quot;:&quot;drugs/drug_lenacapavir/&quot;},{&quot;label&quot;:&quot;Kim_2026 \u00b7 nlmixr2lib&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# lenacapavir — `Lenacapavir_Kim2026_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="lenacapavir" model-id="Lenacapavir_Kim2026_nlmixr2lib" status="needs_review" stale="false" population="" measured-compound="lenacapavir" parameterization="apparent" topology="manual_model_class"></div>

## Citation
not matched (stem Kim_2026)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Kim_2026_lenacapavir`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Kim_2026_lenacapavir.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at DOSE_LENACAPAVIR_PO_MG = None, FORM_LENACAPAVIR_IM_ETOH10 = 0, FORM_LENACAPAVIR_IM_ETOH5 = 0, FORM_LENACAPAVIR_SCAQ = 0, STUDY_GSUS2004072 = 0, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Healthy adults (Studies 1, 2, 4 and 5) and adults with untreated HIV-1 infection (Study 3, also the viral-load data) · condition Healthy adults (Studies 1, 2, 4 and 5) and adults with untreated HIV-1 infection (Study 3, also the viral-load data) · n = 136.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 65 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Kim_2026_lenacapavir` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `beta_m` | 2e-14 |  | as estimated | yes |
| `beta_t` | 1.8e-12 |  | as estimated | yes |
| `cl_virus` | 23 | 1/day | as estimated | yes |
| `cl_virus_naive` | 2.3 | 1/day | as estimated | yes |
| `delta_m` | 0.0069 | 1/day | as estimated | yes |
| `delta_m1` | 0.0069 | 1/day | as estimated | yes |
| `delta_m2` | 0.09 | 1/day | as estimated | yes |
| `delta_pic_m` | 0.0035 | 1/day | as estimated | yes |
| `delta_pic_t` | 0.35 | 1/day | as estimated | yes |
| `delta_t` | 0.02 | 1/day | as estimated | yes |
| `delta_t1` | 0.7 | 1/day | as estimated | yes |
| `delta_t2` | 1 | 1/day | as estimated | yes |
| `e_dose_vc_oral` | 0.61 |  | as estimated |  |
| `fc_m66i_t107a` | 386.3 |  | as estimated | yes |
| `fc_n74d` | 18.1 |  | as estimated | yes |
| `fc_q67h` | 4.7 |  | as estimated | yes |
| `fc_q67h_k70r` | 28.6 |  | as estimated | yes |
| `fc_q67h_k70r_t107n` | 259 |  | as estimated | yes |
| `fc_q67h_n74d` | 467 |  | as estimated | yes |
| `fc_q67h_t107n` | 47.8 |  | as estimated | yes |
| `fit_m66i_t107a` | 0.154 |  | as estimated | yes |
| `fit_n74d` | 0.48 |  | as estimated | yes |
| `fit_q67h` | 0.825 |  | as estimated | yes |
| `fit_q67h_k70r` | 0.6115 |  | as estimated | yes |
| `fit_q67h_k70r_t107n` | 0.8305 |  | as estimated | yes |
| `fit_q67h_n74d` | 0.29 |  | as estimated | yes |
| `fit_q67h_t107n` | 0.41 |  | as estimated | yes |
| `hill` | 2.1 |  | as estimated | yes |
| `k_int_plas` | 50 |  | as estimated | yes |
| `k_m` | 0.07 | 1/day | as estimated | yes |
| `k_t` | 0.35 | 1/day | as estimated | yes |
| `lambda_m` | 6.9e+07 | cells/day | as estimated | yes |
| `lambda_t` | 2e+09 | cells/day | as estimated | yes |
| `lic50` | 1.6 | ng/mL | log (shown back-transformed) |  |
| `lka_im` | 0.00026 | 1/h | log (shown back-transformed) |  |
| `lka_oral` | 1.08 | 1/h | log (shown back-transformed) | yes |
| `lka_scaq1` | 0.1 | 1/h | log (shown back-transformed) |  |
| `lka_scaq3` | 0.063 | 1/h | log (shown back-transformed) |  |
| `lka_scpeg` | 0.039 | 1/h | log (shown back-transformed) |  |
| `lkel` | 0.0026 | 1/h | log (shown back-transformed) | yes |
| `lktr_im` | 0.00041 | 1/h | log (shown back-transformed) |  |
| `lktr_scaq1` | 0.00065 | 1/h | log (shown back-transformed) |  |
| `lktr_scaq3` | 0.0052 | 1/h | log (shown back-transformed) |  |
| `lktr_scpeg` | 0.00063 | 1/h | log (shown back-transformed) |  |
| `logitfrel_im_etoh10` | -0.2574 |  | logit; inverse logit 0.436 |  |
| `logitfrel_im_etoh5` | -1.919 |  | logit; inverse logit 0.128 |  |
| `logitfrel_scaq1` | -1.992 |  | logit; inverse logit 0.12 |  |
| `logitfrel_scaq3` | -1.658 |  | logit; inverse logit 0.16 |  |
| `logitfrel_scpeg` | -4.185 |  | logit; inverse logit 0.015 |  |
| `lvc` | 1618 | L | log (shown back-transformed) |  |
| `lvc_oral` | 508.2 | L | log (shown back-transformed) |  |
| `n_m` | 67 |  | as estimated | yes |
| `n_m_total` | 100 |  | as estimated | yes |
| `n_t` | 670 |  | as estimated | yes |
| `n_t_total` | 1000 |  | as estimated | yes |
| `ntr_im` | 2 | count | as estimated | yes |
| `ntr_scaq1` | 1 | count | as estimated | yes |
| `ntr_scaq3` | 3 | count | as estimated | yes |
| `ntr_scpeg` | 2 | count | as estimated | yes |
| `p_infect_success` | 0.5 |  | as estimated | yes |
| `pkvar_lower` | 0.15 |  | as estimated | yes |
| `pkvar_upper` | 4 |  | as estimated | yes |
| `rna_per_virion` | 2 | copies | as estimated | yes |
| `v_int` | 9.6 | L | as estimated | yes |
| `v_plas` | 3.1 | L | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states depot_oral, transit1, transit2, transit3, tcell_uninfected, macro_uninfected, tcell_early, macro_early …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no reference value for covariates DOSE_LENACAPAVIR_PO_MG), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Kim_2026_lenacapavir (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blenacapavir%5D%20Lenacapavir_Kim2026_nlmixr2lib&amp;body=Drug%3A%20lenacapavir%0ARecord%3A%20Lenacapavir_Kim2026_nlmixr2lib%0APaper%3A%20Kim_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lenacapavir%2FLenacapavir_Kim2026_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
