<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01C&quot;,&quot;href&quot;:&quot;atc/L01C.md&quot;},{&quot;label&quot;:&quot;irinotecan&quot;,&quot;href&quot;:&quot;drugs/drug_irinotecan/&quot;},{&quot;label&quot;:&quot;Toshimoto_2017 \u00b7 nlmixr2lib_pbpk&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Irinotecan_Mercier2001_reference&quot;,&quot;label&quot;:&quot;Mercier_2001_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_irinotecan/Irinotecan_Mercier2001_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Minichmayr_2019_PAGE_ANC&quot;,&quot;label&quot;:&quot;Minichmayr_2019_PAGE \u00b7 ANC&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_irinotecan/pd_Minichmayr_2019_PAGE_ANC.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Zhu_2023_PDTO_volume&quot;,&quot;label&quot;:&quot;Zhu_2023 \u00b7 PDTO volume&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_irinotecan/pd_Zhu_2023_PDTO_volume.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# irinotecan — `Irinotecan_Toshimoto2017_nlmixr2lib_pbpk`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="irinotecan" model-id="Irinotecan_Toshimoto2017_nlmixr2lib_pbpk" status="needs_review" stale="false" population="" measured-compound="irinotecan" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Toshimoto_2017)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Toshimoto_2017_irinotecan_pbpk`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Toshimoto_2017_irinotecan_pbpk.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at ABCB1_C3435T_HET = 0, ABCB1_C3435T_MUT = 0, SNP_ABCC2_RS717620_HET = 0, SNP_ABCC2_RS717620_HOM = 0, SNP_ABCG2_RS2231142_HET = 0, SNP_ABCG2_RS2231142_HOM = 0, SNP_SLCO1B1_RS2306283_HET = 0, SNP_SLCO1B1_RS2306283_HOM = 0, SNP_SLCO1B1_RS4149056_HET = 0, SNP_SLCO1B1_RS4149056_HOM = 0, SNP_UGT1A1_RS8175347_HET = 0, SNP_UGT1A1_RS8175347_HOM = 0, WT = 70, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** advanced or metastatic solid tumours treated with irinotecan-based chemotherapy · condition advanced or metastatic solid tumours treated with irinotecan-based chemotherapy · n = The pharmacokinetic parameters were fitt.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 121 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Toshimoto_2017_irinotecan_pbpk` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `ar` | 20 |  | as estimated | yes |  |
| `cl_others_ent` | 0 | L/h/kg | as estimated | yes |  |
| `cl_renal_npc` | 0 | L/h/kg | as estimated | yes |  |
| `e_abcb1_het_efflux` | 0.666 |  | as estimated | yes |  |
| `e_abcb1_hom_efflux` | 0.333 |  | as estimated | yes |  |
| `e_abcc2_het_efflux` | 0.666 |  | as estimated | yes |  |
| `e_abcc2_hom_efflux` | 0.333 |  | as estimated | yes |  |
| `e_abcg2_het_efflux` | 0.875 |  | as estimated | yes |  |
| `e_abcg2_hom_efflux` | 0.513 |  | as estimated | yes |  |
| `e_slco1b1_388_het_psact` | 1.61 |  | as estimated | yes |  |
| `e_slco1b1_388_hom_psact` | 2.21 |  | as estimated | yes |  |
| `e_slco1b1_521_het_psact` | 0.634 |  | as estimated | yes |  |
| `e_slco1b1_521_hom_psact` | 0.268 |  | as estimated | yes |  |
| `e_ugt1a1_het_clglu` | 0.602 |  | as estimated | yes |  |
| `e_ugt1a1_hom_clglu` | 0.322 |  | as estimated | yes |  |
| `fb` | 0.307 |  | as estimated | yes |  |
| `fb_apc` | 0.331 |  | as estimated | yes |  |
| `fb_npc` | 0.4 |  | as estimated | yes |  |
| `fb_sn38` | 0.022 |  | as estimated | yes |  |
| `fb_sn38g` | 1.26 |  | as estimated | yes |  |
| `fgut` | 0.0563 |  | as estimated | yes |  |
| `fgut_apc` | 0.072 |  | as estimated | yes |  |
| `fgut_npc` | 0.0614 |  | as estimated | yes |  |
| `fgut_sn38` | 0.123 |  | as estimated | yes |  |
| `fgut_sn38g` | 1 |  | as estimated | yes |  |
| `fh` | 0.0356 |  | as estimated | yes |  |
| `fh_apc` | 0.042 |  | as estimated | yes |  |
| `fh_npc` | 0.0352 |  | as estimated | yes |  |
| `fh_sn38` | 0.227 |  | as estimated | yes |  |
| `fh_sn38g` | 1 |  | as estimated | yes |  |
| `frac_abcb1_iri` | 0.5 |  | as estimated | yes |  |
| `frac_abcb1_sn38` | 0.33 |  | as estimated | yes |  |
| `frac_abcc2_iri` | 0.5 |  | as estimated | yes |  |
| `frac_abcc2_sn38` | 0.33 |  | as estimated | yes |  |
| `frac_abcc2_sn38g` | 1 |  | as estimated | yes |  |
| `frac_abcg2_sn38` | 0.33 |  | as estimated | yes |  |
| `frac_liver_ex` | 0.278 |  | as estimated | yes |  |
| `frac_mucosa_ex` | 0.118 |  | as estimated | yes |  |
| `inv_beta_apc` | 16.93 |  | as estimated |  |  |
| `inv_beta_npc` | 3.631 |  | as estimated |  |  |
| `inv_beta_sn38` | 1.388 |  | as estimated |  |  |
| `inv_beta_sn38g` | 9.95 |  | as estimated |  |  |
| `inv_fbile_npc` | 1.441 |  | as estimated |  |  |
| `inv_fglu_sn38` | 1.319 |  | as estimated |  |  |
| `lcl_apc_h` | 8.957 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_bile` | 0.038 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_npc_h` | 5.726 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_others_h` | 0.149 | L/h/kg | log (shown back-transformed) |  |  |
| `lcl_renal` | 0.0977 | L/h/kg | log (shown back-transformed) | yes |  |
| `lcl_renal_apc` | 0.0621 | L/h/kg | log (shown back-transformed) | yes |  |
| `lcl_renal_sn38` | 0.0475 | L/h/kg | log (shown back-transformed) | yes |  |
| `lcl_renal_sn38g` | 0.129 | L/h/kg | log (shown back-transformed) | yes |  |
| `lcl_sn38_h` | 0.197 | L/h/kg | log (shown back-transformed) |  |  |
| `lclint_all_apc` | 1.428 | L/h/kg | log (shown back-transformed) |  |  |
| `lclint_all_npc` | 13.65 | L/h/kg | log (shown back-transformed) |  |  |
| `lclint_all_sn38` | 12.08 | L/h/kg | log (shown back-transformed) |  |  |
| `lclint_all_sn38g` | 0.156 | L/h/kg | log (shown back-transformed) |  |  |
| `lka` | 0.512 | 1/h | log (shown back-transformed) |  | 30 |
| `lka_apc` | 0.253 | 1/h | log (shown back-transformed) |  |  |
| `lka_npc` | 2.147 | 1/h | log (shown back-transformed) |  |  |
| `lka_sn38` | 6.454 | 1/h | log (shown back-transformed) |  |  |
| `lka_sn38g` | 1.527 | 1/h | log (shown back-transformed) |  |  |
| `lkbile` | 0.098 | 1/h | log (shown back-transformed) |  | 30 |
| `lkbile_apc` | 4.031 | 1/h | log (shown back-transformed) |  |  |
| `lkbile_npc` | 0.169 | 1/h | log (shown back-transformed) |  |  |
| `lkbile_sn38` | 0.053 | 1/h | log (shown back-transformed) |  |  |
| `lkbile_sn38g` | 0.156 | 1/h | log (shown back-transformed) |  |  |
| `lkdec_sn38g` | 0.083 | 1/h | log (shown back-transformed) |  |  |
| `lkfeces` | 3.047 | 1/h | log (shown back-transformed) |  | 30 |
| `lkfeces_apc` | 2.236 | 1/h | log (shown back-transformed) |  |  |
| `lkfeces_npc` | 0.045 | 1/h | log (shown back-transformed) |  |  |
| `lkfeces_sn38` | 1.053 | 1/h | log (shown back-transformed) |  |  |
| `lkfeces_sn38g` | 0.224 | 1/h | log (shown back-transformed) |  |  |
| `lkp_adipose` | 2.831 |  | log (shown back-transformed) | yes |  |
| `lkp_adipose_apc` | 0.371 |  | log (shown back-transformed) | yes |  |
| `lkp_adipose_npc` | 1.23 |  | log (shown back-transformed) | yes |  |
| `lkp_adipose_sn38` | 0.16 |  | log (shown back-transformed) | yes |  |
| `lkp_adipose_sn38g` | 0.129 |  | log (shown back-transformed) | yes |  |
| `lkp_gut` | 6.291 |  | log (shown back-transformed) | yes |  |
| `lkp_gut_apc` | 2.19 |  | log (shown back-transformed) | yes |  |
| `lkp_gut_npc` | 7.54 |  | log (shown back-transformed) | yes |  |
| `lkp_gut_sn38` | 0.19 |  | log (shown back-transformed) | yes |  |
| `lkp_gut_sn38g` | 0.671 |  | log (shown back-transformed) | yes |  |
| `lkp_muscle` | 3.953 |  | log (shown back-transformed) | yes |  |
| `lkp_muscle_apc` | 1.48 |  | log (shown back-transformed) | yes |  |
| `lkp_muscle_npc` | 5.08 |  | log (shown back-transformed) | yes |  |
| `lkp_muscle_sn38` | 0.0799 |  | log (shown back-transformed) | yes |  |
| `lkp_muscle_sn38g` | 0.488 |  | log (shown back-transformed) | yes |  |
| `lkp_skin` | 4.277 |  | log (shown back-transformed) | yes |  |
| `lkp_skin_apc` | 1.29 |  | log (shown back-transformed) | yes |  |
| `lkp_skin_npc` | 4.25 |  | log (shown back-transformed) | yes |  |
| `lkp_skin_sn38` | 0.19 |  | log (shown back-transformed) | yes |  |
| `lkp_skin_sn38g` | 0.774 |  | log (shown back-transformed) | yes |  |
| `lps_dif_eff_ent` | 0.085 | L/h/kg | log (shown back-transformed) |  |  |
| `lps_dif_inf_h` | 1.045 | L/h/kg | log (shown back-transformed) |  |  |
| `lq_adipose` | 0.223 | L/h/kg | log (shown back-transformed) | yes |  |
| `lq_liver` | 1.242 | L/h/kg | log (shown back-transformed) | yes |  |
| `lq_mucosa` | 0.257 | L/h/kg | log (shown back-transformed) | yes |  |
| `lq_muscle` | 0.642 | L/h/kg | log (shown back-transformed) | yes |  |
| `lq_serosa` | 0.274 | L/h/kg | log (shown back-transformed) | yes |  |
| `lq_skin` | 0.257 | L/h/kg | log (shown back-transformed) | yes |  |
| `lr_met_ces` | 1.379 |  | log (shown back-transformed) |  |  |
| `lr_met_cyp3a` | 1.106 |  | log (shown back-transformed) |  |  |
| `lr_ugt_h_ent_sn38` | 1.852 |  | log (shown back-transformed) |  |  |
| `lv_adipose` | 0.143 | L/kg | log (shown back-transformed) | yes |  |
| `lv_central` | 0.119 | L/kg | log (shown back-transformed) |  |  |
| `lv_central_apc` | 0.087 | L/kg | log (shown back-transformed) |  |  |
| `lv_central_npc` | 0.147 | L/kg | log (shown back-transformed) |  |  |
| `lv_central_sn38` | 0.078 | L/kg | log (shown back-transformed) |  |  |
| `lv_central_sn38g` | 0.289 | L/kg | log (shown back-transformed) |  |  |
| `lv_liver` | 0.0241 | L/kg | log (shown back-transformed) | yes |  |
| `lv_mucosa` | 0.0075 | L/kg | log (shown back-transformed) | yes |  |
| `lv_muscle` | 0.429 | L/kg | log (shown back-transformed) | yes |  |
| `lv_serosa` | 0.0089 | L/kg | log (shown back-transformed) | yes |  |
| `lv_skin` | 0.111 | L/kg | log (shown back-transformed) | yes |  |
| `rdif_ent` | 0.399 |  | as estimated |  |  |
| `rdif_ent_sn38` | 7.277 |  | as estimated |  |  |
| `rdif_ent_sn38g` | 3.103 |  | as estimated |  |  |
| `rdif_h_sn38` | 0.188 |  | as estimated |  |  |
| `rdif_h_sn38g` | 0.924 |  | as estimated |  |  |
| `tinf` | 1.5 | h | as estimated | yes |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states muscle, skin, adipose, serosa, is_liver1, is_liver2, is_liver3, is_liver4 …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (modelled infusion duration or rate), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Toshimoto_2017_irinotecan_pbpk (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Birinotecan%5D%20Irinotecan_Toshimoto2017_nlmixr2lib_pbpk&amp;body=Drug%3A%20irinotecan%0ARecord%3A%20Irinotecan_Toshimoto2017_nlmixr2lib_pbpk%0APaper%3A%20Toshimoto_2017%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_irinotecan%2FIrinotecan_Toshimoto2017_nlmixr2lib_pbpk%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
