<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01F&quot;,&quot;href&quot;:&quot;atc/L01F.md&quot;},{&quot;label&quot;:&quot;nivolumab&quot;,&quot;href&quot;:&quot;drugs/drug_nivolumab/&quot;},{&quot;label&quot;:&quot;RuizMartinez_2022 \u00b7 nlmixr2lib_qsp&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Nivolumab_Feng2013_reference&quot;,&quot;label&quot;:&quot;Feng_2013_ACoP_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_nivolumab/Nivolumab_Feng2013_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Nivolumab_Puszkiel2024_reference&quot;,&quot;label&quot;:&quot;Puszkiel_2024_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_nivolumab/Nivolumab_Puszkiel2024_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Nivolumab_van2019_reference&quot;,&quot;label&quot;:&quot;van_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_nivolumab/Nivolumab_van2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# nivolumab — `Nivolumab_RuizMartinez2022_nlmixr2lib_qsp`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="nivolumab" model-id="Nivolumab_RuizMartinez2022_nlmixr2lib_qsp" status="needs_review" stale="false" population="" measured-compound="nivolumab" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem RuizMartinez_2022)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`RuizMartinez_2022_nivolumab_qsp`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/RuizMartinez_2022_nivolumab_qsp.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Triple-negative breast cancer (TNBC) · condition Triple-negative breast cancer (TNBC) · n = 100.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 196 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `RuizMartinez_2022_nivolumab_qsp` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `APC0_LN` | 1.2e+09 | count/L | as estimated | yes |
| `APC0_T` | 4e+08 | count/L | as estimated | yes |
| `APC_CD80_total` | 4e+04 | count | as estimated | yes |
| `APC_CD86_total` | 8.6e+05 | count | as estimated | yes |
| `APC_PDL1_total` | 1.6e+06 | count | as estimated | yes |
| `APC_PDL2_total` | 2000 | count | as estimated | yes |
| `A_APC` | 9e-08 | dm^2 | as estimated | yes |
| `A_Tcell` | 1.513e-08 | dm^2 | as estimated | yes |
| `A_cell` | 9.079e-08 | dm^2 | as estimated | yes |
| `A_syn` | 3.78e-09 | dm^2 | as estimated | yes |
| `C1_CD80_total` | 4e+04 | count | as estimated | yes |
| `C1_CD86_total` | 8.6e+05 | count | as estimated | yes |
| `C1_PDL1_total` | 3.872e+05 | count | as estimated | yes |
| `C1_PDL2_total` | 4e+04 | count | as estimated | yes |
| `CD28_CD8X_50` | 1.7e+13 | count/dm^2 | as estimated | yes |
| `C_max` | 8.629e+11 | count | as estimated | yes |
| `Chi_CTLA4_ipi` | 3.333e+08 | 1/dm | as estimated | yes |
| `Chi_PD1_nivo` | 3.333e+08 | 1/dm | as estimated | yes |
| `Chi_PDL1_durv` | 3.333e+09 | 1/dm | as estimated | yes |
| `DAMPs` | 8.07e+09 |  | as estimated | yes |
| `EC50_ArgI_Treg` | 2.853e+25 | count/L | as estimated | yes |
| `EC50_CCL2_rec` | 3.011e+14 | count/L | as estimated | yes |
| `F_ENT_buccal` | 0.324 |  | as estimated | yes |
| `IC50_ArgI_CTL` | 2.055e+26 | count/L | as estimated | yes |
| `IC50_ENT_ArgI` | 2.252e+17 | count/L | as estimated | yes |
| `IC50_ENT_C` | 4.343e+16 | count/L | as estimated | yes |
| `IC50_ENT_CCL2` | 9.815e+14 | count/L | as estimated | yes |
| `IC50_ENT_NO` | 1.131e+15 | count/L | as estimated | yes |
| `IC50_NO_CTL` | 1.619e+15 | count/L | as estimated | yes |
| `IL2_50` | 1.927e+14 | count/L | as estimated | yes |
| `IL2_50_Treg` | 1.927e+12 | count/L | as estimated | yes |
| `Kc_ENT` | 5.648e+18 | count/L | as estimated | yes |
| `MDSC_max` | 1.664e+08 | count/L | as estimated | yes |
| `N0` | 5 |  | as estimated | yes |
| `N_IL2` | 14 |  | as estimated | yes |
| `N_M1p1_TCR` | 10 |  | as estimated | yes |
| `N_costim` | 6 |  | as estimated | yes |
| `P0_C1` | 6.022e+15 | 1/L | as estimated | yes |
| `P1_C1` | 6.022e+15 | 1/L | as estimated | yes |
| `PD1_50` | 6e+10 | count/dm^2 | as estimated | yes |
| `Q_T0_in` | 346.5 | count/day | as estimated | yes |
| `Q_T0_out` | 1.13 | 1/day | as estimated | yes |
| `Q_T1_in` | 212.6 | count/day | as estimated | yes |
| `Q_T1_out` | 1.13 | 1/day | as estimated | yes |
| `TCR_p0_tot` | 1.038e+12 | count/dm^2 | as estimated | yes |
| `TCR_p1_tot` | 1.038e+12 | count/dm^2 | as estimated | yes |
| `T_CD28_total` | 1.84e+05 | count | as estimated | yes |
| `T_CTLA4_syn` | 400 | count | as estimated | yes |
| `T_PD1_total` | 6e+04 | count | as estimated | yes |
| `T_PDL1_total` | 1.6e+06 | count | as estimated | yes |
| `Treg_CTLA4_50` | 617.1 | count | as estimated | yes |
| `Treg_CTLA4_tot` | 5000 | count | as estimated | yes |
| `Treg_max` | 9e+08 | count/L | as estimated | yes |
| `V_Tmin` | 1e-09 | L | as estimated | yes |
| `c0` | 6.022e+14 | count/L | as estimated | yes |
| `c50` | 6.022e+14 | count/L | as estimated | yes |
| `durP` | 0.007488 | day | as estimated | yes |
| `gamma_C_ENT` | 0.55 |  | as estimated | yes |
| `gamma_C_durv` | 0.58 |  | as estimated | yes |
| `gamma_C_ipi` | 0.686 |  | as estimated | yes |
| `gamma_C_nivo` | 0.61 |  | as estimated | yes |
| `gamma_LN_ENT` | 0.2 |  | as estimated | yes |
| `gamma_LN_durv` | 0.2 |  | as estimated | yes |
| `gamma_LN_ipi` | 0.2 |  | as estimated | yes |
| `gamma_LN_nivo` | 0.2 |  | as estimated | yes |
| `gamma_P_ENT` | 0.062 |  | as estimated | yes |
| `gamma_P_durv` | 0.056 |  | as estimated | yes |
| `gamma_P_ipi` | 0.0496 |  | as estimated | yes |
| `gamma_P_nivo` | 0.0452 |  | as estimated | yes |
| `gamma_T_ENT` | 0.611 |  | as estimated | yes |
| `gamma_T_durv` | 0.522 |  | as estimated | yes |
| `gamma_T_ipi` | 0.522 |  | as estimated | yes |
| `gamma_T_nivo` | 0.522 |  | as estimated | yes |
| `k_APC_death` | 0.01 | 1/day | as estimated | yes |
| `k_APC_mat` | 1.5 | 1/day | as estimated | yes |
| `k_APC_mig` | 4 | 1/day | as estimated | yes |
| `k_C1_death` | 3e-05 | 1/day | as estimated | yes |
| `k_C1_growth` | 0.005 | 1/day | as estimated | yes |
| `k_C1_therapy` | 0 | 1/day | as estimated | yes |
| `k_CTLA4_ADCC` | 0.289 | 1/day | as estimated | yes |
| `k_C_T1` | 0.736 | 1/day | as estimated | yes |
| `k_IL2_cons` | 8.672e+10 | 1/day | as estimated | yes |
| `k_IL2_deg` | 288 | 1/day | as estimated | yes |
| `k_IL2_sec` | 4.336e+11 | 1/day | as estimated | yes |
| `k_M1p0_TCR_off` | 8.64e+04 | 1/day | as estimated | yes |
| `k_M1p0_TCR_on` | 8.64e-06 |  | as estimated | yes |
| `k_M1p1_TCR_off` | 8.64e+04 | 1/day | as estimated | yes |
| `k_M1p1_TCR_on` | 8.64e-06 |  | as estimated | yes |
| `k_M1p1_TCR_p` | 8.64e+04 | 1/day | as estimated | yes |
| `k_P0_d1` | 6.022e+16 | count/L | as estimated | yes |
| `k_P0_deg` | 17.28 | 1/day | as estimated | yes |
| `k_P0_on` | 2.391e-19 |  | as estimated | yes |
| `k_P0_up` | 14.4 |  | as estimated | yes |
| `k_P1_d1` | 3.342e+16 | count/L | as estimated | yes |
| `k_P1_deg` | 17.28 | 1/day | as estimated | yes |
| `k_P1_on` | 2.391e-19 |  | as estimated | yes |
| `k_P1_up` | 14.4 |  | as estimated | yes |
| `k_T0_act` | 20 | 1/day | as estimated | yes |
| `k_T0_death` | 0.01 | 1/day | as estimated | yes |
| `k_T0_pro` | 1 | 1/day | as estimated | yes |
| `k_T1` | 0.134 | 1/day | as estimated | yes |
| `k_T1_act` | 20 | 1/day | as estimated | yes |
| `k_T1_death` | 0.01 | 1/day | as estimated | yes |
| `k_T1_pro` | 1 | 1/day | as estimated | yes |
| `k_Treg` | 0.244 | 1/day | as estimated | yes |
| `k_a1_ENT` | 50.33 | 1/day | as estimated | yes |
| `k_a2_ENT` | 123 | 1/day | as estimated | yes |
| `k_brec_MDSC` | 0.0021 | 1/day | as estimated | yes |
| `k_c` | 2 | 1/day | as estimated | yes |
| `k_cell_clear` | 0.1 | 1/day | as estimated | yes |
| `k_cl_ENT` | 14.5 | 1/day | as estimated | yes |
| `k_cl_durv` | 0.4 | L/day | as estimated | yes |
| `k_cl_ipi` | 0.524 | L/day | as estimated | yes |
| `k_cl_nivo` | 0.37 | L/day | as estimated | yes |
| `k_cln_ENT` | 1.337e+21 |  | as estimated | yes |
| `k_deg_ArgI` | 0.173 | 1/day | as estimated | yes |
| `k_deg_CCL2` | 1.44 | 1/day | as estimated | yes |
| `k_deg_NO` | 135 | 1/day | as estimated | yes |
| `k_dose2` | 0.3312 | 1/day | as estimated | yes |
| `k_mAPC_death` | 0.02 | 1/day | as estimated | yes |
| `k_p0_deg` | 144 | 1/day | as estimated | yes |
| `k_p1_deg` | 144 | 1/day | as estimated | yes |
| `k_rec_MDSC` | 1.2 | 1/day | as estimated | yes |
| `k_sec_ArgI` | 7.904e+15 | 1/day | as estimated | yes |
| `k_sec_CCL2` | 8.144e+04 | 1/day | as estimated | yes |
| `k_sec_NO` | 2.405e+08 | 1/day | as estimated | yes |
| `k_xP0_deg` | 2 | 1/day | as estimated | yes |
| `k_xP1_deg` | 2 | 1/day | as estimated | yes |
| `kd_MDSC` | 0.015 | 1/day | as estimated | yes |
| `ki_Treg` | 1.402 | 1/day | as estimated | yes |
| `kin` | 14.4 | 1/day | as estimated | yes |
| `koff_CD28_CD80` | 1.382e+05 | 1/day | as estimated | yes |
| `koff_CD28_CD86` | 2.419e+06 | 1/day | as estimated | yes |
| `koff_CD80_PDL1` | 5.187e+05 | 1/day | as estimated | yes |
| `koff_CTLA4_CD80` | 3.802e+04 | 1/day | as estimated | yes |
| `koff_CTLA4_CD86` | 4.493e+05 | 1/day | as estimated | yes |
| `koff_CTLA4_ipi` | 602.3 | 1/day | as estimated | yes |
| `koff_PD1_PDL1` | 1.24e+05 | 1/day | as estimated | yes |
| `koff_PD1_PDL2` | 4.571e+04 | 1/day | as estimated | yes |
| `koff_PD1_nivo` | 292 | 1/day | as estimated | yes |
| `koff_PDL1_durv` | 2471 | 1/day | as estimated | yes |
| `kon_CD28_CD80` | 1.913e-06 |  | as estimated | yes |
| `kon_CD28_CD86` | 6.695e-06 |  | as estimated | yes |
| `kon_CD80_PDL1` | 1.511e-05 |  | as estimated | yes |
| `kon_CTLA4_CD80` | 1.052e-05 |  | as estimated | yes |
| `kon_CTLA4_CD86` | 9.565e-06 |  | as estimated | yes |
| `kon_CTLA4_ipi` | 5.495e-14 |  | as estimated | yes |
| `kon_PD1_PDL1` | 8.369e-07 |  | as estimated | yes |
| `kon_PD1_PDL2` | 1.1e-06 |  | as estimated | yes |
| `kon_PD1_nivo` | 1.865e-13 |  | as estimated | yes |
| `kon_PDL1_durv` | 6.169e-14 |  | as estimated | yes |
| `kout` | 28.8 | 1/day | as estimated | yes |
| `lagP` | 0.152 | day | as estimated | yes |
| `n_CD28_CD8X` | 2 |  | as estimated | yes |
| `n_PD1` | 2 |  | as estimated | yes |
| `n_T0_clones` | 100 |  | as estimated | yes |
| `n_T1_clones` | 61.36 |  | as estimated | yes |
| `n_Treg_CTLA4` | 2 |  | as estimated | yes |
| `n_sites_APC` | 10 |  | as estimated | yes |
| `p0_50` | 2.646e+05 | count/dm^2 | as estimated | yes |
| `p1_50` | 2.646e+05 | count/dm^2 | as estimated | yes |
| `phi_M1p1_TCR` | 7776 | 1/day | as estimated | yes |
| `q_LD_ENT` | 2.16 | 1/day | as estimated | yes |
| `q_LD_durv` | 2.16 | 1/day | as estimated | yes |
| `q_LD_ipi` | 2.16 | 1/day | as estimated | yes |
| `q_LD_nivo` | 2.16 | 1/day | as estimated | yes |
| `q_LN_ENT` | 2.765e+04 | L/day | as estimated | yes |
| `q_LN_durv` | 0.0002808 | L/day | as estimated | yes |
| `q_LN_ipi` | 0.0002808 | L/day | as estimated | yes |
| `q_LN_nivo` | 0.0002808 | L/day | as estimated | yes |
| `q_P_ENT` | 2.765e+04 | L/day | as estimated | yes |
| `q_P_durv` | 0.7603 | 1/day | as estimated | yes |
| `q_P_ipi` | 0.9936 | L/day | as estimated | yes |
| `q_P_nivo` | 0.7603 | L/day | as estimated | yes |
| `q_T0_LN_out` | 24 | 1/day | as estimated | yes |
| `q_T0_P_in` | 295.8 | 1/day | as estimated | yes |
| `q_T0_P_out` | 24 | 1/day | as estimated | yes |
| `q_T0_T_in` | 14.4 |  | as estimated | yes |
| `q_T1_LN_out` | 24 | 1/day | as estimated | yes |
| `q_T1_P_in` | 295.8 | 1/day | as estimated | yes |
| `q_T1_P_out` | 24 | 1/day | as estimated | yes |
| `q_T1_T_in` | 14.4 |  | as estimated | yes |
| `q_T_ENT` | 2.861e+05 | L/day | as estimated | yes |
| `q_T_durv` | 0.007361 | L/day | as estimated | yes |
| `q_T_ipi` | 0.007361 | L/day | as estimated | yes |
| `q_T_nivo` | 0.007361 | L/day | as estimated | yes |
| `vol_A_e` | 1.5e-09 | dm^2 | as estimated | yes |
| `vol_A_s` | 9e-08 | dm^2 | as estimated | yes |
| `vol_Tcell` | 1.75e-13 | L/count | as estimated | yes |
| `vol_V_C` | 6 | L | as estimated | yes |
| `vol_V_LN` | 0.001113 | L | as estimated | yes |
| `vol_V_P` | 61.32 | L | as estimated | yes |
| `vol_V_e` | 4e-16 | L | as estimated | yes |
| `vol_cell` | 2.572e-12 | L/count | as estimated | yes |
| `vol_syn_T_APC` | 3.78e-09 | dm^2 | as estimated | yes |
| `vol_syn_T_C1` | 3.78e-09 | dm^2 | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states q_V_C_T0, q_V_C_T1, q_V_C_nivo, q_V_C_durv, q_V_C_ipi, q_V_C_ENT, q_V_C_ENT_Buccal, q_V_C_ENT_GI …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (modelled infusion duration or rate), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model RuizMartinez_2022_nivolumab_qsp (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnivolumab%5D%20Nivolumab_RuizMartinez2022_nlmixr2lib_qsp&amp;body=Drug%3A%20nivolumab%0ARecord%3A%20Nivolumab_RuizMartinez2022_nlmixr2lib_qsp%0APaper%3A%20RuizMartinez_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_nivolumab%2FNivolumab_RuizMartinez2022_nlmixr2lib_qsp%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
