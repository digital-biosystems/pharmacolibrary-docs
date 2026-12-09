<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;G03A&quot;,&quot;href&quot;:&quot;atc/G03A.md&quot;},{&quot;label&quot;:&quot;estradiol&quot;,&quot;href&quot;:&quot;drugs/drug_estradiol/&quot;},{&quot;label&quot;:&quot;Sier_2017 \u00b7 nlmixr2lib_liverode_pbpk&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# estradiol — `Estradiol_Sier2017_nlmixr2lib_liverode_pbpk`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="estradiol" model-id="Estradiol_Sier2017_nlmixr2lib_liverode_pbpk" status="needs_review" stale="false" population="" measured-compound="estradiol" parameterization="apparent" topology="manual_model_class"></div>

## Citation
not matched (stem Sier_2017)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Sier_2017_estradiol_liverode_pbpk`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Sier_2017_estradiol_liverode_pbpk.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at AGE = 5.4, HT = 170, WT = 70, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** healthy women (endogenous estradiol plus single exogenous doses) · condition healthy women (endogenous estradiol plus single exogenous doses) · n = 1495.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 106 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Sier_2017_estradiol_liverode_pbpk` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `abund_abcg2` | 83 | nM | as estimated | yes |
| `abund_comt` | 596 | nM | as estimated | yes |
| `abund_cyp1a2` | 1.388e+04 | nM | as estimated | yes |
| `abund_cyp3a4` | 1.022e+04 | nM | as estimated | yes |
| `abund_hsd17b1` | 541 | nM | as estimated | yes |
| `abund_hsd17b2` | 1435 | nM | as estimated | yes |
| `abund_mdr1` | 223 | nM | as estimated | yes |
| `abund_mrp2` | 153 | nM | as estimated | yes |
| `abund_mrp3` | 362 | nM | as estimated | yes |
| `abund_mrp4` | 100 | nM | as estimated | yes |
| `abund_sult1e1` | 2932 | nM | as estimated | yes |
| `abund_sult2a1` | 6.407e+04 | nM | as estimated | yes |
| `abund_ugt1a1` | 1980 | nM | as estimated | yes |
| `abund_ugt1a3` | 2684 | nM | as estimated | yes |
| `abund_ugt2b7` | 1.796e+04 | nM | as estimated | yes |
| `bl_albumin` | 5e+05 | nM | as estimated | yes |
| `bl_er_gonads` | 140 | nM | as estimated | yes |
| `bl_er_liver` | 46 | nM | as estimated | yes |
| `bl_nsb_liver` | 13.5 | nM | as estimated | yes |
| `bl_shbg` | 40 | nM | as estimated | yes |
| `f_protein_expression` | 1 |  | as estimated | yes |
| `kcat_abcg2_e13s_bile` | 8.46e+06 | 1/h | as estimated | yes |
| `kcat_abcg2_e217bg_bile` | 3.724e+05 | 1/h | as estimated | yes |
| `kcat_comt_oh2e1_me2e1` | 198 | 1/h | as estimated | yes |
| `kcat_comt_oh2e2_me2e2` | 408 | 1/h | as estimated | yes |
| `kcat_comt_oh4e1_me4e1` | 402 | 1/h | as estimated | yes |
| `kcat_comt_oh4e2_me4e2` | 204 | 1/h | as estimated | yes |
| `kcat_cyp1a2_e1_oh2e1` | 552 | 1/h | as estimated | yes |
| `kcat_cyp1a2_e1_oh4e1` | 120 | 1/h | as estimated | yes |
| `kcat_cyp1a2_e2_oh16ae2` | 42 | 1/h | as estimated | yes |
| `kcat_cyp1a2_e2_oh2e2` | 660 | 1/h | as estimated | yes |
| `kcat_cyp1a2_e2_oh4e2` | 54 | 1/h | as estimated | yes |
| `kcat_cyp3a4_e1_oh16ae1` | 30 | 1/h | as estimated | yes |
| `kcat_cyp3a4_e1_oh2e1` | 42 | 1/h | as estimated | yes |
| `kcat_cyp3a4_e1_oh4e1` | 30 | 1/h | as estimated | yes |
| `kcat_cyp3a4_e2_oh16ae2` | 24 | 1/h | as estimated | yes |
| `kcat_cyp3a4_e2_oh2e2` | 48 | 1/h | as estimated | yes |
| `kcat_cyp3a4_e2_oh4e2` | 18 | 1/h | as estimated | yes |
| `kcat_hsd17b1_e1_e2` | 5400 | 1/h | as estimated | yes |
| `kcat_hsd17b1_e2_e1` | 43.4 | 1/h | as estimated | yes |
| `kcat_hsd17b2_e2_e1` | 1.693e+04 | 1/h | as estimated | yes |
| `kcat_mdr1_e217bg_bile` | 6.198e+04 | 1/h | as estimated | yes |
| `kcat_mrp2_e217bg_bile` | 1.9e+07 | 1/h | as estimated | yes |
| `kcat_mrp3_e217bg_blood` | 6.298e+04 | 1/h | as estimated | yes |
| `kcat_mrp4_e217bg_blood` | 3.05e+05 | 1/h | as estimated | yes |
| `kcat_sult1e1_e1_e13s` | 150 | 1/h | as estimated | yes |
| `kcat_sult2a1_e2_e23s` | 93.7 | 1/h | as estimated | yes |
| `kcat_ugt1a1_e1_e13g` | 15.2 | 1/h | as estimated | yes |
| `kcat_ugt1a1_e2_e217bg` | 212.5 | 1/h | as estimated | yes |
| `kcat_ugt1a1_e2_e23g` | 470.6 | 1/h | as estimated | yes |
| `kcat_ugt1a3_e1_e13g` | 186.6 | 1/h | as estimated | yes |
| `kcat_ugt1a3_e2_e217bg` | 48.5 | 1/h | as estimated | yes |
| `kcat_ugt1a3_e2_e23g` | 145.5 | 1/h | as estimated | yes |
| `kcat_ugt2b7_e2_e217bg` | 102.7 | 1/h | as estimated | yes |
| `kcleh` | 5 | 1/h | as estimated | yes |
| `kfeces` | 0.01 | 1/h | as estimated | yes |
| `kiv` | 250 | 1/h | as estimated | yes |
| `km_abcg2_e13s_bile` | 1.7e+04 | nM | as estimated | yes |
| `km_abcg2_e217bg_bile` | 4.42e+04 | nM | as estimated | yes |
| `km_comt_oh2e1_me2e1` | 7400 | nM | as estimated | yes |
| `km_comt_oh2e2_me2e2` | 1.08e+05 | nM | as estimated | yes |
| `km_comt_oh4e1_me4e1` | 5.3e+04 | nM | as estimated | yes |
| `km_comt_oh4e2_me4e2` | 2.4e+04 | nM | as estimated | yes |
| `km_cyp1a2_e1_oh2e1` | 1.9e+04 | nM | as estimated | yes |
| `km_cyp1a2_e1_oh4e1` | 1.7e+04 | nM | as estimated | yes |
| `km_cyp1a2_e2_oh16ae2` | 5.8e+04 | nM | as estimated | yes |
| `km_cyp1a2_e2_oh2e2` | 2e+04 | nM | as estimated | yes |
| `km_cyp1a2_e2_oh4e2` | 2.8e+04 | nM | as estimated | yes |
| `km_cyp3a4_e1_oh16ae1` | 6.4e+04 | nM | as estimated | yes |
| `km_cyp3a4_e1_oh2e1` | 1.02e+05 | nM | as estimated | yes |
| `km_cyp3a4_e1_oh4e1` | 7.8e+04 | nM | as estimated | yes |
| `km_cyp3a4_e2_oh16ae2` | 7.5e+04 | nM | as estimated | yes |
| `km_cyp3a4_e2_oh2e2` | 5.4e+04 | nM | as estimated | yes |
| `km_cyp3a4_e2_oh4e2` | 1.11e+05 | nM | as estimated | yes |
| `km_hsd17b1_e1_e2` | 7e+04 | nM | as estimated | yes |
| `km_hsd17b1_e2_e1` | 2000 | nM | as estimated | yes |
| `km_hsd17b2_e2_e1` | 1.1e+05 | nM | as estimated | yes |
| `km_mdr1_e217bg_bile` | 6.2e+04 | nM | as estimated | yes |
| `km_mrp2_e217bg_bile` | 9.8e+04 | nM | as estimated | yes |
| `km_mrp3_e217bg_blood` | 2.6e+04 | nM | as estimated | yes |
| `km_mrp4_e217bg_blood` | 3e+04 | nM | as estimated | yes |
| `km_sult1e1_e1_e13s` | 6 | nM | as estimated | yes |
| `km_sult2a1_e2_e23s` | 14 | nM | as estimated | yes |
| `km_ugt1a1_e1_e13g` | 3.8e+04 | nM | as estimated | yes |
| `km_ugt1a1_e2_e217bg` | 3.5e+04 | nM | as estimated | yes |
| `km_ugt1a1_e2_e23g` | 2.3e+04 | nM | as estimated | yes |
| `km_ugt1a3_e1_e13g` | 7.7e+04 | nM | as estimated | yes |
| `km_ugt1a3_e2_e217bg` | 3.5e+04 | nM | as estimated | yes |
| `km_ugt1a3_e2_e23g` | 4.7e+04 | nM | as estimated | yes |
| `km_ugt2b7_e2_e217bg` | 1.1e+04 | nM | as estimated | yes |
| `koff_albumin` | 6.12e+07 | 1/h | as estimated | yes |
| `koff_er_gonads` | 900 | 1/h | as estimated | yes |
| `koff_er_liver` | 900 | 1/h | as estimated | yes |
| `koff_nsb` | 8.55e+04 | 1/h | as estimated | yes |
| `koff_shbg` | 5400 | 1/h | as estimated | yes |
| `kon_albumin` | 3600 |  | as estimated | yes |
| `kon_er_gonads` | 3600 |  | as estimated | yes |
| `kon_er_liver` | 3600 |  | as estimated | yes |
| `kon_nsb` | 3600 |  | as estimated | yes |
| `kon_shbg` | 3600 |  | as estimated | yes |
| `kperm_in_gonads` | 1000 | 1/h | as estimated | yes |
| `kperm_in_liver` | 150 | 1/h | as estimated | yes |
| `kperm_out_gonads` | 100 | 1/h | as estimated | yes |
| `kperm_out_liver` | 41.7 | 1/h | as estimated | yes |
| `ksyn_gonads` | 2 | nM/h | as estimated | yes |
| `lka` | 0.025 | 1/h | log (shown back-transformed) | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states depot_iv, venous, shbg_venous, complex_shbg_venous, albumin_venous, complex_albumin_venous, arterial, shbg_arterial …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Sier_2017_estradiol_liverode_pbpk (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bestradiol%5D%20Estradiol_Sier2017_nlmixr2lib_liverode_pbpk&amp;body=Drug%3A%20estradiol%0ARecord%3A%20Estradiol_Sier2017_nlmixr2lib_liverode_pbpk%0APaper%3A%20Sier_2017%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_estradiol%2FEstradiol_Sier2017_nlmixr2lib_liverode_pbpk%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
