<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Evorpacept&quot;,&quot;href&quot;:&quot;drugs/drug_evorpacept/&quot;},{&quot;label&quot;:&quot;Wang_2024 \u00b7 nlmixr2lib_qsp&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Evorpacept — `Evorpacept_Wang2024_nlmixr2lib_qsp`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="Evorpacept" model-id="Evorpacept_Wang2024_nlmixr2lib_qsp" status="needs_review" stale="false" population="" measured-compound="evorpacept" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Wang_2024)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Wang_2024_evorpacept_qsp`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Wang_2024_evorpacept_qsp.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** advanced / metastatic non-small cell lung cancer · condition advanced / metastatic non-small cell lung cancer · n = 629.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 251 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Wang_2024_evorpacept_qsp` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `APC0_LN` | 1.993e-06 | nmol/L | as estimated | yes |
| `APC0_T` | 6.642e-07 | nmol/L | as estimated | yes |
| `APC_CD80_total` | 1.328e-10 | nmol | as estimated | yes |
| `APC_CD86_total` | 1.428e-09 | nmol | as estimated | yes |
| `APC_PDL1_base` | 3.72e-10 | nmol | as estimated | yes |
| `A_APC` | 9e-08 | dm^2 | as estimated | yes |
| `A_Mcell` | 1.385e-07 | dm^2 | as estimated | yes |
| `A_Tcell` | 1.513e-08 | dm^2 | as estimated | yes |
| `A_cell` | 8.973e-08 | dm^2 | as estimated | yes |
| `A_syn` | 3.78e-09 | dm^2 | as estimated | yes |
| `ArgI_50_Teff` | 6.17e+10 | not stated | as estimated | yes |
| `ArgI_50_Treg` | 2.21e+10 | not stated | as estimated | yes |
| `C1_CD80_total` | 1.328e-10 | nmol | as estimated | yes |
| `C1_CD86_total` | 1.428e-09 | nmol | as estimated | yes |
| `C1_PDL1_base` | 3.72e-10 | nmol | as estimated | yes |
| `CCL2_50` | 0.23 | nM | as estimated | yes |
| `CD28_CD8X_50` | 0.003321 | nmol/dm^2 | as estimated | yes |
| `C_CD47` | 0.001661 | nmol/dm^2 | as estimated | yes |
| `C_max` | 0.0002491 | nmol | as estimated | yes |
| `Chi_CD47_aCD47_3D` | 100 |  | as estimated | yes |
| `Chi_CTLA4_aCTLA4` | 3.333e+09 | 1/dm | as estimated | yes |
| `Chi_PD1_aPD1` | 3.333e+09 | 1/dm | as estimated | yes |
| `Chi_PDL1_aPDL1` | 3.333e+09 | 1/dm | as estimated | yes |
| `IFNg_50` | 0.0029 | nM | as estimated | yes |
| `IFNg_50_ind` | 0.00296 | nM | as estimated | yes |
| `IL10_50` | 0.008 | nM | as estimated | yes |
| `IL10_50_phago` | 0.27 | nM | as estimated | yes |
| `IL12_50` | 0.00014 | nM | as estimated | yes |
| `IL2_50` | 0.32 | nM | as estimated | yes |
| `IL2_50_Treg` | 0.32 | nM | as estimated | yes |
| `K_Mac_C` | 2 |  | as estimated | yes |
| `K_T_C` | 1.2 |  | as estimated | yes |
| `K_T_Treg` | 11 |  | as estimated | yes |
| `K_nT0_pro` | 1.661e-06 | nmol | as estimated | yes |
| `K_nT1_pro` | 1.661e-06 | nmol | as estimated | yes |
| `Kc_aPDL1` | 1.69 | nmol/L | as estimated | yes |
| `Kc_rec` | 5.57e-23 | nmol^2 | as estimated | yes |
| `M_PD1_total` | 2.076e-11 | nmol | as estimated | yes |
| `M_SIRPa` | 0.001661 | nmol/dm^2 | as estimated | yes |
| `N0` | 2 |  | as estimated | yes |
| `NO_50_Teff` | 0.75 | nM | as estimated | yes |
| `N_IL2_CD4` | 8 |  | as estimated | yes |
| `N_IL2_CD8` | 11 |  | as estimated | yes |
| `N_M1p0_TCR` | 10 |  | as estimated | yes |
| `N_M1p1_TCR` | 10 |  | as estimated | yes |
| `N_costim` | 3 |  | as estimated | yes |
| `P0_C1` | 3.252e+11 | nmol/nmol | as estimated | yes |
| `P1_C1` | 3.252e+11 | nmol/nmol | as estimated | yes |
| `PD1_50` | 9.963e-05 | nmol/dm^2 | as estimated | yes |
| `Q_nT0_thym` | 1.162e-07 | nmol/day | as estimated | yes |
| `Q_nT1_thym` | 5.812e-08 | nmol/day | as estimated | yes |
| `RBC_CD47` | 1474 | nmol | as estimated | yes |
| `SIRPa_50` | 0.0006144 | nmol/dm^2 | as estimated | yes |
| `TCR_p0_tot` | 0.001724 | nmol/dm^2 | as estimated | yes |
| `TCR_p1_tot` | 0.001724 | nmol/dm^2 | as estimated | yes |
| `TGFb_50` | 0.07 | nM | as estimated | yes |
| `TGFb_50_Teff` | 0.14 | nM | as estimated | yes |
| `TGFbase` | 0.016 | nM | as estimated | yes |
| `T_CD28_total` | 3.055e-10 | nmol | as estimated | yes |
| `T_CTLA4_syn` | 1.328e-11 | nmol | as estimated | yes |
| `T_PD1_total` | 4.427e-11 | nmol | as estimated | yes |
| `T_PDL1_total` | 1.328e-10 | nmol | as estimated | yes |
| `Ve_T` | 0.75 |  | as estimated | yes |
| `cell` | 1.661e-15 | nmol | as estimated | yes |
| `d_syn` | 3e-08 | dm | as estimated | yes |
| `day` | 1 | day | as estimated | yes |
| `div_T0` | 1.16e+06 |  | as estimated | yes |
| `div_T1` | 1.11e+06 |  | as estimated | yes |
| `gamma_C_aCD47` | 0.58 |  | as estimated | yes |
| `gamma_C_aCTLA4` | 0.794 |  | as estimated | yes |
| `gamma_C_aPD1` | 0.698 |  | as estimated | yes |
| `gamma_C_aPDL1` | 0.7 |  | as estimated | yes |
| `gamma_LN_aCD47` | 0.2 |  | as estimated | yes |
| `gamma_LN_aCTLA4` | 0.2 |  | as estimated | yes |
| `gamma_LN_aPD1` | 0.2 |  | as estimated | yes |
| `gamma_LN_aPDL1` | 0.2 |  | as estimated | yes |
| `gamma_P_aCD47` | 0.074 |  | as estimated | yes |
| `gamma_P_aCTLA4` | 0.062 |  | as estimated | yes |
| `gamma_P_aPD1` | 0.0789 |  | as estimated | yes |
| `gamma_P_aPDL1` | 0.057 |  | as estimated | yes |
| `gamma_T_aCD47` | 0.2 |  | as estimated | yes |
| `gamma_T_aCTLA4` | 0.522 |  | as estimated | yes |
| `gamma_T_aPD1` | 0.522 |  | as estimated | yes |
| `gamma_T_aPDL1` | 0.522 |  | as estimated | yes |
| `k_APC_death` | 0.01 | 1/day | as estimated | yes |
| `k_APC_mat` | 1.5 | 1/day | as estimated | yes |
| `k_APC_mig` | 4 | 1/day | as estimated | yes |
| `k_ArgI_deg` | 0.173 | 1/day | as estimated | yes |
| `k_ArgI_sec` | 8.431e+15 | not stated | as estimated | yes |
| `k_C1_death` | 0.0001 | 1/day | as estimated | yes |
| `k_C1_growth` | 0.007 | 1/day | as estimated | yes |
| `k_CCL2_deg` | 1.44 | 1/day | as estimated | yes |
| `k_CCL2_sec` | 1024 | nmol/nmol/day | as estimated | yes |
| `k_C_T1` | 0.9 | 1/day | as estimated | yes |
| `k_IFNg_Thsec` | 80.3 | 1/day | as estimated | yes |
| `k_IFNg_Tsec` | 240.9 | nmol/nmol/day | as estimated | yes |
| `k_IFNg_deg` | 7.68 | 1/day | as estimated | yes |
| `k_IL10_deg` | 4 | 1/day | as estimated | yes |
| `k_IL10_sec` | 1807 | nmol/nmol/day | as estimated | yes |
| `k_IL12_Msec` | 301.1 | nmol/nmol/day | as estimated | yes |
| `k_IL12_deg` | 0.5544 | 1/day | as estimated | yes |
| `k_IL12_sec` | 5119 | nmol/nmol/day | as estimated | yes |
| `k_IL2_cons` | 8.672e+10 | nmol/nmol/day | as estimated | yes |
| `k_IL2_deg` | 288 | 1/day | as estimated | yes |
| `k_IL2_sec` | 4.336e+11 | nmol/nmol/day | as estimated | yes |
| `k_M1_phago` | 0.33 | 1/day | as estimated | yes |
| `k_M1_pol` | 0.02 | 1/day | as estimated | yes |
| `k_M1p0_TCR_off` | 8.64e+04 | 1/day | as estimated | yes |
| `k_M1p0_TCR_on` | 5.203e+09 |  | as estimated | yes |
| `k_M1p0_TCR_p` | 8.64e+04 | 1/day | as estimated | yes |
| `k_M1p1_TCR_off` | 8.64e+04 | 1/day | as estimated | yes |
| `k_M1p1_TCR_on` | 5.203e+09 |  | as estimated | yes |
| `k_M1p1_TCR_p` | 8.64e+04 | 1/day | as estimated | yes |
| `k_M2_pol` | 0.25 | 1/day | as estimated | yes |
| `k_MDSC_death` | 0.015 | 1/day | as estimated | yes |
| `k_MDSC_rec` | 3.321e-09 |  | as estimated | yes |
| `k_Mac_death` | 0.02 | 1/day | as estimated | yes |
| `k_Mac_rec` | 3.321e-07 |  | as estimated | yes |
| `k_NO_deg` | 135 | 1/day | as estimated | yes |
| `k_NO_sec` | 2.891e+08 | nmol/nmol/day | as estimated | yes |
| `k_P0_d1` | 100 | nM | as estimated | yes |
| `k_P0_deg` | 17.28 | 1/day | as estimated | yes |
| `k_P0_on` | 0.000144 | 1/day/nM | as estimated | yes |
| `k_P0_up` | 8.672e+15 | 1/day/nmol | as estimated | yes |
| `k_P1_d1` | 10 | nM | as estimated | yes |
| `k_P1_deg` | 17.28 | 1/day | as estimated | yes |
| `k_P1_on` | 0.000144 | 1/day/nM | as estimated | yes |
| `k_P1_up` | 8.672e+15 | 1/day/nmol | as estimated | yes |
| `k_T0_act` | 5 | 1/day | as estimated | yes |
| `k_T0_death` | 0.01 | 1/day | as estimated | yes |
| `k_T0_pro` | 1 | 1/day | as estimated | yes |
| `k_T1` | 0.1 | 1/day | as estimated | yes |
| `k_T1_act` | 23 | 1/day | as estimated | yes |
| `k_T1_death` | 0.01 | 1/day | as estimated | yes |
| `k_T1_pro` | 1 | 1/day | as estimated | yes |
| `k_TGFb_Msec` | 1.204e+04 | nmol/nmol/day | as estimated | yes |
| `k_TGFb_Tsec` | 7.227e+04 | nmol/nmol/day | as estimated | yes |
| `k_TGFb_deg` | 14.3 | 1/day | as estimated | yes |
| `k_Th_Treg` | 0.022 | 1/day | as estimated | yes |
| `k_Th_act` | 10 | 1/day | as estimated | yes |
| `k_Treg` | 0.1 | 1/day | as estimated | yes |
| `k_cell_clear` | 0.1 | 1/day | as estimated | yes |
| `k_cl_aCD47` | 0.679 | L/day | as estimated | yes |
| `k_cl_aCTLA4` | 0.3276 | L/day | as estimated | yes |
| `k_cl_aPD1` | 0.315 | L/day | as estimated | yes |
| `k_cl_aPDL1` | 0.33 | L/day | as estimated | yes |
| `k_cln_aPDL1` | 5.6 | nmol/day | as estimated | yes |
| `k_in_PDL1` | 1 | 1/day | as estimated | yes |
| `k_mAPC_death` | 0.02 | 1/day | as estimated | yes |
| `k_nT0_death` | 0.002 | 1/day | as estimated | yes |
| `k_nT0_pro` | 5.314e-07 | nmol/day | as estimated | yes |
| `k_nT1_death` | 0.002 | 1/day | as estimated | yes |
| `k_nT1_pro` | 5.314e-07 | nmol/day | as estimated | yes |
| `k_out_PDL1` | 8.303e-11 | nmol/day | as estimated | yes |
| `k_p0_deg` | 144 | 1/day | as estimated | yes |
| `k_p1_deg` | 144 | 1/day | as estimated | yes |
| `k_xP0_deg` | 2 | 1/day | as estimated | yes |
| `k_xP1_deg` | 2 | 1/day | as estimated | yes |
| `kd_FcRn_aCD47` | 1000 | nM | as estimated | yes |
| `kdeg_CD47` | 0.125 | 1/day | as estimated | yes |
| `kdeg_aCD47` | 3 | 1/day | as estimated | yes |
| `kin` | 14.4 | 1/day | as estimated | yes |
| `kint_CD47` | 9.9 | 1/day | as estimated | yes |
| `kint_aCD47` | 0.18 | 1/day | as estimated | yes |
| `koff_CD28_CD80` | 1.382e+05 | 1/day | as estimated | yes |
| `koff_CD28_CD86` | 2.419e+06 | 1/day | as estimated | yes |
| `koff_CD47_SIRPa` | 432 | 1/day | as estimated | yes |
| `koff_CD47_aCD47` | 1.584 | 1/day | as estimated | yes |
| `koff_CD80_CD80` | 866.6 | 1/day | as estimated | yes |
| `koff_CD80_PDL1` | 5.198e+05 | 1/day | as estimated | yes |
| `koff_CTLA4_CD80` | 3.629e+04 | 1/day | as estimated | yes |
| `koff_CTLA4_CD86` | 4.493e+05 | 1/day | as estimated | yes |
| `koff_CTLA4_aCTLA4` | 602.3 | 1/day | as estimated | yes |
| `koff_FcRn_aCD47` | 43.2 | 1/day | as estimated | yes |
| `koff_PD1_PDL1` | 1.275e+05 | 1/day | as estimated | yes |
| `koff_PD1_PDL2` | 4.769e+04 | 1/day | as estimated | yes |
| `koff_PD1_aPD1` | 231.6 | 1/day | as estimated | yes |
| `koff_PDL1_aPDL1` | 14.86 | 1/day | as estimated | yes |
| `kon_CD28_CD80` | 1.152e+09 |  | as estimated | yes |
| `kon_CD28_CD86` | 4.032e+09 |  | as estimated | yes |
| `kon_CD47_SIRPa` | 9e+06 |  | as estimated | yes |
| `kon_CD47_aCD47` | 0.792 | 1/day/nM | as estimated | yes |
| `kon_CD80_CD80` | 1.699e+06 |  | as estimated | yes |
| `kon_CD80_PDL1` | 9.216e+08 |  | as estimated | yes |
| `kon_CTLA4_CD80` | 2.88e+09 |  | as estimated | yes |
| `kon_CTLA4_CD86` | 5.76e+09 |  | as estimated | yes |
| `kon_CTLA4_aCTLA4` | 33.09 |  | as estimated | yes |
| `kon_PD1_PDL1` | 5.184e+08 |  | as estimated | yes |
| `kon_PD1_PDL2` | 6.912e+08 |  | as estimated | yes |
| `kon_PD1_aPD1` | 57.89 |  | as estimated | yes |
| `kon_PDL1_aPDL1` | 37.15 |  | as estimated | yes |
| `kout` | 28.8 | 1/day | as estimated | yes |
| `krec_aCD47` | 5 | 1/day | as estimated | yes |
| `n_CD28_CD8X` | 2 |  | as estimated | yes |
| `n_PD1` | 2 |  | as estimated | yes |
| `n_SIRPa` | 2 |  | as estimated | yes |
| `n_T0_clones` | 100 |  | as estimated | yes |
| `n_T1_clones` | 92 |  | as estimated | yes |
| `n_sites_APC` | 10 |  | as estimated | yes |
| `p0_50` | 4.393e-10 | nmol/dm^2 | as estimated | yes |
| `p1_50` | 4.393e-10 | nmol/dm^2 | as estimated | yes |
| `phi_M1p0_TCR` | 7776 | 1/day | as estimated | yes |
| `phi_M1p1_TCR` | 7776 | 1/day | as estimated | yes |
| `q_LD_aCD47` | 2.16 | 1/day | as estimated | yes |
| `q_LD_aCTLA4` | 2.16 | 1/day | as estimated | yes |
| `q_LD_aPD1` | 2.16 | 1/day | as estimated | yes |
| `q_LD_aPDL1` | 2.16 | 1/day | as estimated | yes |
| `q_LN_aCD47` | 0.0002808 | L/day | as estimated | yes |
| `q_LN_aCTLA4` | 0.0002808 | L/day | as estimated | yes |
| `q_LN_aPD1` | 0.0002808 | L/day | as estimated | yes |
| `q_LN_aPDL1` | 0.0002808 | L/day | as estimated | yes |
| `q_P_aCD47` | 2.039 | L/day | as estimated | yes |
| `q_P_aCTLA4` | 0.4606 | L/day | as estimated | yes |
| `q_P_aPD1` | 0.7914 | L/day | as estimated | yes |
| `q_P_aPDL1` | 0.4804 | L/day | as estimated | yes |
| `q_T0_LN_out` | 24 | 1/day | as estimated | yes |
| `q_T0_P_in` | 3508 | 1/day | as estimated | yes |
| `q_T0_P_out` | 24 | 1/day | as estimated | yes |
| `q_T0_T_in` | 208.8 |  | as estimated | yes |
| `q_T1_LN_out` | 24 | 1/day | as estimated | yes |
| `q_T1_P_in` | 3508 | 1/day | as estimated | yes |
| `q_T1_P_out` | 24 | 1/day | as estimated | yes |
| `q_T1_T_in` | 208.8 |  | as estimated | yes |
| `q_T_aCD47` | 0.01305 | L/day | as estimated | yes |
| `q_T_aCTLA4` | 0.007361 | L/day | as estimated | yes |
| `q_T_aPD1` | 0.007361 | L/day | as estimated | yes |
| `q_T_aPDL1` | 0.007361 | L/day | as estimated | yes |
| `q_nT0_LN_in` | 0.1 | 1/day | as estimated | yes |
| `q_nT0_LN_out` | 2.88 | 1/day | as estimated | yes |
| `q_nT0_P_in` | 254 | 1/day | as estimated | yes |
| `q_nT0_P_out` | 5.1 | 1/day | as estimated | yes |
| `q_nT1_LN_in` | 0.076 | 1/day | as estimated | yes |
| `q_nT1_LN_out` | 1.8 | 1/day | as estimated | yes |
| `q_nT1_P_in` | 254 | 1/day | as estimated | yes |
| `q_nT1_P_out` | 5.1 | 1/day | as estimated | yes |
| `r_PDL1_IFNg` | 6 |  | as estimated | yes |
| `r_PDL2APC` | 0.07 |  | as estimated | yes |
| `r_PDL2C1` | 0.07 |  | as estimated | yes |
| `vol_A_e` | 1.5e-09 | dm^2 | as estimated | yes |
| `vol_A_s` | 9e-08 | dm^2 | as estimated | yes |
| `vol_Mcell` | 2920 | L/nmol | as estimated | yes |
| `vol_Tcell` | 105.4 | L/nmol | as estimated | yes |
| `vol_V_C` | 5 | L | as estimated | yes |
| `vol_V_LN` | 0.001374 | L | as estimated | yes |
| `vol_V_P` | 60 | L | as estimated | yes |
| `vol_V_e` | 4e-16 | L | as estimated | yes |
| `vol_V_endo` | 0.34 | L | as estimated | yes |
| `vol_cell` | 1522 | L/nmol | as estimated | yes |
| `vol_syn_M_C` | 3.78e-09 | dm^2 | as estimated | yes |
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

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states q_V_C_nT0, q_V_C_T0, q_V_C_nT1, q_V_C_T1, q_V_C_aPD1, q_V_C_aPDL1, q_V_C_aCTLA4, q_V_C_Th …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Wang_2024_evorpacept_qsp (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bevorpacept%5D%20Evorpacept_Wang2024_nlmixr2lib_qsp&amp;body=Drug%3A%20evorpacept%0ARecord%3A%20Evorpacept_Wang2024_nlmixr2lib_qsp%0APaper%3A%20Wang_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_evorpacept%2FEvorpacept_Wang2024_nlmixr2lib_qsp%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
