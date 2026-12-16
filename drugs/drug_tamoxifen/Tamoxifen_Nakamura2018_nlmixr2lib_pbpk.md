<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L02B&quot;,&quot;href&quot;:&quot;atc/L02B.md&quot;},{&quot;label&quot;:&quot;tamoxifen&quot;,&quot;href&quot;:&quot;drugs/drug_tamoxifen/&quot;},{&quot;label&quot;:&quot;Nakamura_2018 \u00b7 nlmixr2lib_pbpk&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Tamoxifen_MuellerSchoell2020_reference&quot;,&quot;label&quot;:&quot;Mueller-Schoell_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tamoxifen/Tamoxifen_MuellerSchoell2020_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# tamoxifen — `Tamoxifen_Nakamura2018_nlmixr2lib_pbpk`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="tamoxifen" model-id="Tamoxifen_Nakamura2018_nlmixr2lib_pbpk" status="needs_review" stale="false" population="" measured-compound="tamoxifen" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Nakamura_2018)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Nakamura_2018_tamoxifen_pbpk`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Nakamura_2018_tamoxifen_pbpk.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at CYP2C9 = 0, CYP2D6 = 0, CYP3A4 = 0, WT = 70, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** hormone receptor-positive metastatic or recurrent breast cancer (virtual target population); healthy postmenopausal women (PK calibration cohort) · condition hormone receptor-positive metastatic or recurrent breast cancer (virtual target population); healthy postmenopausal women (PK calibration cohort) · n = The compound-specific kinetic and metabo.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 112 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Nakamura_2018_tamoxifen_pbpk` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `ar` | 20 |  | as estimated | yes |  |
| `fgut` | 0.00214 |  | as estimated | yes |  |
| `fgut_endox` | 0.0376 |  | as estimated | yes |  |
| `fgut_ndmtam` | 0.00476 |  | as estimated | yes |  |
| `fgut_ohtam` | 0.00224 |  | as estimated | yes |  |
| `fgut_ohtamg` | 0.39 |  | as estimated | yes |  |
| `fp` | 0.0157 |  | as estimated | yes |  |
| `fp_endox` | 0.02 |  | as estimated | yes |  |
| `fp_ndmtam` | 0.0198 |  | as estimated | yes |  |
| `fp_ohtam` | 0.0135 |  | as estimated | yes |  |
| `fp_ohtamg` | 0.0365 |  | as estimated | yes |  |
| `lcl_4oht_2c9_hep` | 0.174 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_4oht_2d6_hep` | 0.233 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_4oht_other_hep` | 0.0335 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_4ohtg_ugt_ent_ohtam` | 0.469 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_4ohtg_ugt_hep_ohtam` | 0.489 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_bile` | 7.02 | L/h/kg | log (shown back-transformed) |  | 25.8 |
| `lcl_bile_endox` | 4.2 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_bile_ndmtam` | 0.0457 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_bile_ohtam` | 5.68 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_bile_ohtamg` | 36.4 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_end_2d6_hep_ndmtam` | 0.263 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_end_3a4_ent_ohtam` | 1.78 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_end_3a4_hep_ohtam` | 12.1 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_ndmt_ent` | 0.0281 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_ndmt_hep` | 1.59 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_other_3a4_ent_ndmtam` | 0.199 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_other_3a4_ent_ohtam` | 0.833 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_other_3a4_hep_ndmtam` | 0.242 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_other_3a4_hep_ohtam` | 1.07 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_other_ent_endox` | 31.4 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_other_hep` | 0.966 | L/h/kg | log (shown back-transformed) |  | 30 |
| `lcl_other_hep_endox` | 0.134 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_other_hep_ohtam` | 0.219 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_renal` | 0.00583 | L/h/kg | log (shown back-transformed) |  | 34.2 |
| `lcl_renal_endox` | 0.0011 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_renal_ohtam` | 0.000132 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_renal_ohtamg` | 0.00701 | L/h/kg | log (shown back-transformed) |  |  |
| `lka` | 3.7 | 1/h | log (shown back-transformed) |  | 30 |
| `lka_endox` | 0.427 | 1/h | log (shown back-transformed) |  |  |
| `lka_ndmtam` | 1.5 | 1/h | log (shown back-transformed) |  |  |
| `lka_ohtam` | 0.651 | 1/h | log (shown back-transformed) |  |  |
| `lka_ohtamg` | 3.28 | 1/h | log (shown back-transformed) |  |  |
| `lkbile` | 1.49 | 1/h | log (shown back-transformed) |  | 30 |
| `lkbile_endox` | 4.13 | 1/h | log (shown back-transformed) |  |  |
| `lkbile_ndmtam` | 0.655 | 1/h | log (shown back-transformed) |  |  |
| `lkbile_ohtam` | 0.105 | 1/h | log (shown back-transformed) |  |  |
| `lkbile_ohtamg` | 2.62 | 1/h | log (shown back-transformed) |  |  |
| `lkdeg_ohtamg` | 0.769 | 1/h | log (shown back-transformed) |  |  |
| `lkfeces` | 0.0224 | 1/h | log (shown back-transformed) |  | 30 |
| `lkfeces_endox` | 0.246 | 1/h | log (shown back-transformed) |  |  |
| `lkfeces_ndmtam` | 0.0681 | 1/h | log (shown back-transformed) |  |  |
| `lkfeces_ohtam` | 0.187 | 1/h | log (shown back-transformed) |  |  |
| `lkp_adipose` | 36.2 |  | log (shown back-transformed) | yes |  |
| `lkp_adipose_endox` | 2.06 |  | log (shown back-transformed) | yes |  |
| `lkp_adipose_ndmtam` | 4.44 |  | log (shown back-transformed) | yes |  |
| `lkp_adipose_ohtam` | 7.45 |  | log (shown back-transformed) | yes |  |
| `lkp_adipose_ohtamg` | 0.132 |  | log (shown back-transformed) | yes |  |
| `lkp_gut` | 10 |  | log (shown back-transformed) | yes |  |
| `lkp_gut_endox` | 6.74 |  | log (shown back-transformed) | yes |  |
| `lkp_gut_ndmtam` | 5.82 |  | log (shown back-transformed) | yes |  |
| `lkp_gut_ohtam` | 7.45 |  | log (shown back-transformed) | yes |  |
| `lkp_gut_ohtamg` | 0.316 |  | log (shown back-transformed) | yes |  |
| `lkp_liver` | 5.23 |  | log (shown back-transformed) | yes |  |
| `lkp_liver_endox` | 12.3 |  | log (shown back-transformed) | yes |  |
| `lkp_liver_ndmtam` | 9.52 |  | log (shown back-transformed) | yes |  |
| `lkp_liver_ohtam` | 11.2 |  | log (shown back-transformed) | yes |  |
| `lkp_liver_ohtamg` | 0.185 |  | log (shown back-transformed) | yes |  |
| `lkp_muscle` | 3.03 |  | log (shown back-transformed) | yes |  |
| `lkp_muscle_endox` | 4.18 |  | log (shown back-transformed) | yes |  |
| `lkp_muscle_ndmtam` | 3.36 |  | log (shown back-transformed) | yes |  |
| `lkp_muscle_ohtam` | 4.03 |  | log (shown back-transformed) | yes |  |
| `lkp_muscle_ohtamg` | 0.148 |  | log (shown back-transformed) | yes |  |
| `lkp_skin` | 14.8 |  | log (shown back-transformed) | yes |  |
| `lkp_skin_endox` | 4.02 |  | log (shown back-transformed) | yes |  |
| `lkp_skin_ndmtam` | 4.19 |  | log (shown back-transformed) | yes |  |
| `lkp_skin_ohtam` | 6.06 |  | log (shown back-transformed) | yes |  |
| `lkp_skin_ohtamg` | 0.507 |  | log (shown back-transformed) | yes |  |
| `lps_act_ent_endox` | 1.1 | L/h/kg | log (shown back-transformed) |  |  |
| `lps_dif` | 0.527 | L/h/kg | log (shown back-transformed) |  | 10 |
| `lps_dif_endox` | 0.057 | L/h/kg | log (shown back-transformed) |  |  |
| `lps_dif_ndmtam` | 1.06 | L/h/kg | log (shown back-transformed) |  |  |
| `lps_dif_ohtam` | 0.759 | L/h/kg | log (shown back-transformed) |  |  |
| `lps_dif_ohtamg` | 1.12 | L/h/kg | log (shown back-transformed) |  |  |
| `lq_adipose` | 0.223 | L/h/kg | log (shown back-transformed) | yes | 12.25 |
| `lq_liver` | 1.243 | L/h/kg | log (shown back-transformed) | yes | 12.25 |
| `lq_mucosa` | 0.257 | L/h/kg | log (shown back-transformed) | yes | 12.25 |
| `lq_muscle` | 0.643 | L/h/kg | log (shown back-transformed) | yes | 12.25 |
| `lq_serosa` | 0.274 | L/h/kg | log (shown back-transformed) | yes | 12.25 |
| `lq_skin` | 0.257 | L/h/kg | log (shown back-transformed) | yes | 12.25 |
| `lsfkp` | 5.92 |  | log (shown back-transformed) |  |  |
| `lsfkp_endox` | 1.04 |  | log (shown back-transformed) |  |  |
| `lsfkp_ndmtam` | 1.01 |  | log (shown back-transformed) |  |  |
| `lsfkp_ohtam` | 1.01 |  | log (shown back-transformed) |  |  |
| `lsfkp_ohtamg` | 1.45 |  | log (shown back-transformed) |  |  |
| `lv_adipose` | 0.143 | L/kg | log (shown back-transformed) | yes | 11.44 |
| `lv_central` | 0.41 | L/kg | log (shown back-transformed) |  | 30 |
| `lv_central_endox` | 0.0779 | L/kg | log (shown back-transformed) |  |  |
| `lv_central_ndmtam` | 0.129 | L/kg | log (shown back-transformed) |  |  |
| `lv_central_ohtam` | 0.0876 | L/kg | log (shown back-transformed) |  |  |
| `lv_central_ohtamg` | 0.0812 | L/kg | log (shown back-transformed) |  |  |
| `lv_ent` | 0.00739 | L/kg | log (shown back-transformed) | yes | 11.44 |
| `lv_liver` | 0.0241 | L/kg | log (shown back-transformed) | yes | 11.44 |
| `lv_mucb` | 0.00099 | L/kg | log (shown back-transformed) | yes | 11.44 |
| `lv_muscle` | 0.429 | L/kg | log (shown back-transformed) | yes | 11.44 |
| `lv_serosa` | 0.00893 | L/kg | log (shown back-transformed) | yes | 11.44 |
| `lv_skin` | 0.111 | L/kg | log (shown back-transformed) | yes | 11.44 |
| `rb` | 0.803 |  | as estimated | yes |  |
| `rb_endox` | 0.897 |  | as estimated | yes |  |
| `rb_ndmtam` | 0.815 |  | as estimated | yes |  |
| `rb_ohtam` | 0.88 |  | as estimated | yes |  |
| `rb_ohtamg` | 0.648 |  | as estimated | yes |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states muscle, skin, adipose, serosa, liver1, liver2, liver3, liver4 …), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Nakamura_2018_tamoxifen_pbpk (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btamoxifen%5D%20Tamoxifen_Nakamura2018_nlmixr2lib_pbpk&amp;body=Drug%3A%20tamoxifen%0ARecord%3A%20Tamoxifen_Nakamura2018_nlmixr2lib_pbpk%0APaper%3A%20Nakamura_2018%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tamoxifen%2FTamoxifen_Nakamura2018_nlmixr2lib_pbpk%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
