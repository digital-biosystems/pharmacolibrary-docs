<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B06A&quot;,&quot;href&quot;:&quot;atc/B06A.md&quot;},{&quot;label&quot;:&quot;lanadelumab&quot;,&quot;href&quot;:&quot;drugs/drug_lanadelumab/&quot;},{&quot;label&quot;:&quot;Sexton_2024 \u00b7 nlmixr2lib_qsp&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Lanadelumab_Wang2020_final&quot;,&quot;label&quot;:&quot;Wang_2020_final&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_lanadelumab/Lanadelumab_Wang2020_final.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Lanadelumab_Chang2018_reference&quot;,&quot;label&quot;:&quot;Chang_2018_ACoP_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_lanadelumab/Lanadelumab_Chang2018_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Chang_2018_ACoP_cHMWK&quot;,&quot;label&quot;:&quot;Chang_2018_ACoP \u00b7 cHMWK&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_lanadelumab/pd_Chang_2018_ACoP_cHMWK.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Wang_2020_cHMWK&quot;,&quot;label&quot;:&quot;Wang_2020 \u00b7 cHMWK&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_lanadelumab/pd_Wang_2020_cHMWK.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Wang_2020_HAE_attack_rate&quot;,&quot;label&quot;:&quot;Wang_2020 \u00b7 HAE attack rate&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_lanadelumab/pd_Wang_2020_HAE_attack_rate.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# lanadelumab — `Lanadelumab_Sexton2024_nlmixr2lib_qsp`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="lanadelumab" model-id="Lanadelumab_Sexton2024_nlmixr2lib_qsp" status="needs_review" stale="false" population="" measured-compound="lanadelumab" parameterization="apparent" topology="manual_model_class"></div>

## Citation
not matched (stem Sexton_2024)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Sexton_2024_lanadelumab_qsp`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Sexton_2024_lanadelumab_qsp.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at WT = 70, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Hereditary angioedema (HAE) due to C1-inhibitor deficiency (type I / II), simulated during remission and during acute attacks; healthy-control behaviour is obtained by raising ksyn_c1inh from 11.883 to 39.608 nM/h (Param_HAE.r line 8). · condition Hereditary angioedema (HAE) due to C1-inhibitor deficiency (type I / II), simulated during remission and during acute attacks; healthy-control behaviour is obtained by raising ksyn_c1inh from 11.883 to 39.608 nM/h (Param_HAE.r line 8). · n = 1000.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 59 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Sexton_2024_lanadelumab_qsp` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `aa_duration` | 12 | h | as estimated | yes |  |
| `aa_fold_max` | 12 |  | as estimated | yes |  |
| `avogadro` | 6.02e+23 | 1/mol | as estimated | yes |  |
| `bk_exchange_ratio` | 30 |  | as estimated | yes |  |
| `bk_threshold` | 0.02 | nM | as estimated | yes |  |
| `circ_rate` | 0.01 | 1/s | as estimated | yes |  |
| `e_wt_cl` | 0.891 |  | as estimated | yes |  |
| `e_wt_vc` | 0.717 |  | as estimated | yes |  |
| `init_bdkrb2` | 1e+05 | receptors/cell | as estimated | yes |  |
| `init_c1inh` | 720 | nM | as estimated | yes |  |
| `init_fxii` | 375 | nM | as estimated | yes |  |
| `init_gc1qr` | 1e+05 | receptors/cell | as estimated | yes |  |
| `init_hmwk` | 670 | nM | as estimated | yes |  |
| `init_prekal` | 450 | nM | as estimated | yes |  |
| `kcat_fxii_act` | 15 | 1/h | as estimated | yes |  |
| `kcat_fxii_autoact` | 0.0475 | 1/h | as estimated | yes |  |
| `kcat_hmwk_cleave` | 394.7 | 1/h | as estimated | yes |  |
| `kcat_prekal_act` | 18 | 1/h | as estimated | yes |  |
| `kd_bk_bdkrb2` | 0.5 | nM | as estimated | yes |  |
| `kd_c1inh_fxiia` | 1720 | nM | as estimated | yes |  |
| `kd_c1inh_kal` | 150 | nM | as estimated | yes |  |
| `kd_chmwk_gc1qr` | 10.35 | nM | as estimated | yes |  |
| `kd_fxii_gc1qr` | 144 | nM | as estimated | yes |  |
| `kd_fxiia_gc1qr` | 144 | nM | as estimated | yes |  |
| `kd_hmwk_gc1qr` | 10.35 | nM | as estimated | yes |  |
| `kd_kal_chmwk` | 72 | nM | as estimated | yes |  |
| `kd_kal_hmwk` | 15 | nM | as estimated | yes |  |
| `kd_kal_lana` | 0.12 | nM | as estimated | yes |  |
| `kd_prekal_hmwk` | 12 | nM | as estimated | yes |  |
| `km_fxii_act` | 510 | nM | as estimated | yes |  |
| `km_prekal_act` | 91 | nM | as estimated | yes |  |
| `kon_bk_bdkrb2` | 36 |  | as estimated | yes |  |
| `kon_c1inh_fxiia` | 0.1332 |  | as estimated | yes |  |
| `kon_c1inh_kal` | 0.0612 |  | as estimated | yes |  |
| `kon_complex_ratio` | 10 |  | as estimated | yes |  |
| `kon_hmwk_gc1qr` | 0.4428 |  | as estimated | yes |  |
| `kon_kal_lana` | 12.1 |  | as estimated | yes |  |
| `ksyn_c1inh` | 11.88 | nM/h | as estimated | yes |  |
| `ksyn_fxii` | 10.83 | nM/h | as estimated | yes |  |
| `ksyn_hmwk` | 39.93 | nM/h | as estimated | yes |  |
| `ksyn_prekal` | 41.59 | nM/h | as estimated | yes |  |
| `lcl` | 0.0249 | L/h | log (shown back-transformed) | yes | 31.7 |
| `lka` | 0.0179 | 1/h | log (shown back-transformed) | yes | 88.7 |
| `lvc` | 12.8 | L | log (shown back-transformed) | yes | 29.6 |
| `mw_lana` | 1.5e+05 | g/mol | as estimated | yes |  |
| `pct_chmwk_basal` | 35.6 | % | as estimated | yes |  |
| `thalf_bdkrb2` | 2 | h | as estimated | yes |  |
| `thalf_bk` | 0.0125 | h | as estimated | yes |  |
| `thalf_bound_c1inh` | 0.05 | h | as estimated | yes |  |
| `thalf_c1inh` | 42 | h | as estimated | yes |  |
| `thalf_chmwk` | 11.21 | h | as estimated | yes |  |
| `thalf_fxii` | 60 | h | as estimated | yes |  |
| `thalf_fxiia` | 0.08333 | h | as estimated | yes |  |
| `thalf_gc1qr` | 2 | h | as estimated | yes |  |
| `thalf_hmwk` | 157 | h | as estimated | yes |  |
| `thalf_kal` | 0.08333 | h | as estimated | yes |  |
| `thalf_prekal` | 24 | h | as estimated | yes |  |
| `v_medium` | 1.23e-12 | L | as estimated | yes |  |
| `v_proximal` | 8e-15 | L | as estimated | yes |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states trigger, fxii, fxiia, c1inh, hmwk, prekal, kal, chmwk …), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Sexton_2024_lanadelumab_qsp (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blanadelumab%5D%20Lanadelumab_Sexton2024_nlmixr2lib_qsp&amp;body=Drug%3A%20lanadelumab%0ARecord%3A%20Lanadelumab_Sexton2024_nlmixr2lib_qsp%0APaper%3A%20Sexton_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_lanadelumab%2FLanadelumab_Sexton2024_nlmixr2lib_qsp%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
