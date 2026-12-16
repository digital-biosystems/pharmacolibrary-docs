<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L03A&quot;,&quot;href&quot;:&quot;atc/L03A.md&quot;},{&quot;label&quot;:&quot;interferon gamma&quot;,&quot;href&quot;:&quot;drugs/drug_interferon_gamma/&quot;},{&quot;label&quot;:&quot;BoivinChampeaux_2026 \u00b7 nlmixr2lib_hepatitisb_qsp&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# interferon gamma — `InterferonGamma_BoivinChampeaux2026_nlmixr2lib_hepatitisb_qs`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="interferon gamma" model-id="InterferonGamma_BoivinChampeaux2026_nlmixr2lib_hepatitisb_qs" status="needs_review" stale="false" population="" measured-compound="interferon gamma" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem BoivinChampeaux_2026)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`BoivinChampeaux_2026_hepatitisB_qsp`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/therapeuticArea/BoivinChampeaux_2026_hepatitisB_qsp.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Acute hepatitis B virus infection in immunocompetent adults, predominantly self-limiting. One subject in Webster et al. (Patient 5) and one in Kuhns et al. progressed to persistent infection; Patient 5 was treated as an outlier and excluded from the virtual-population comparison. · condition Acute hepatitis B virus infection in immunocompetent adults, predominantly self-limiting. One subject in Webster et al. (Patient 5) and one in Kuhns et al. progressed to persistent infection; Patient 5 was treated as an outlier and excluded from the virtual-population comparison. · n = 71.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 324 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `BoivinChampeaux_2026_hepatitisB_qsp` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale |
|---|---|---|---|
| `CD8_ratio` | 0.65 |  | as estimated |
| `Cyt_NKact` | 0.9997 |  | as estimated |
| `EC50_HBV_NKt` | 2.8e+09 | virion/mL | as estimated |
| `EC50_HBV_mDC` | 5e+07 | virion/mL | as estimated |
| `EC50_HBV_pDC` | 1e+06 | virion/mL | as estimated |
| `EC50_HBcAg_B` | 2.5e+04 | molecule/mL | as estimated |
| `EC50_HBeAg_B` | 4000 | IU/mL | as estimated |
| `EC50_HBsAg_B` | 1.3e+06 | molecule/mL | as estimated |
| `EC50_IFNg_DCact` | 4393 | pg/mL | as estimated |
| `EC50_IFNg_KCact` | 150 | pg/mL | as estimated |
| `EC50_IL12_CD8act` | 889 | pg/mL | as estimated |
| `EC50_IL12_CD8diff` | 889 | pg/mL | as estimated |
| `EC50_IL12_IFNg_NK` | 272 | pg/mL | as estimated |
| `EC50_IL12_IFNg_Th1` | 28.77 | pg/mL | as estimated |
| `EC50_IL12_Th1act` | 889 | pg/mL | as estimated |
| `EC50_IL12_Th1diff` | 889 | pg/mL | as estimated |
| `EC50_IL21_PBdiff` | 0.3 | pg/mL | as estimated |
| `EC50_IL21_TFHprol` | 0.35 | pg/mL | as estimated |
| `EC50_IL2_CD8prol` | 4743 | pg/mL | as estimated |
| `EC50_IL2_IFNg_mDC` | 6155 | pg/mL | as estimated |
| `EC50_IL2_TNFa` | 3125 | pg/mL | as estimated |
| `EC50_IL2_Th1prol` | 4743 | pg/mL | as estimated |
| `EC50_IL2_Th2prol` | 4743 | pg/mL | as estimated |
| `EC50_IL2_Tregprol` | 4743 | pg/mL | as estimated |
| `EC50_IL4_PBprol` | 20 | pg/mL | as estimated |
| `EC50_IL4_Th2act` | 1416 | pg/mL | as estimated |
| `EC50_IL4_Th2diff` | 1416 | pg/mL | as estimated |
| `EC50_IL6_TFHdiff` | 20 | pg/mL | as estimated |
| `EC50_Liver_Hep` | 0.1 | cell/mL | as estimated |
| `EC50_TFH_Bcell_act` | 8e+04 | cell/mL | as estimated |
| `EC50_TFH_Bcell_prol` | 5e+05 | cell/mL | as estimated |
| `EC50_TGFb_Tregact` | 550 | pg/mL | as estimated |
| `EC50_TGFb_Tregdiff` | 550 | pg/mL | as estimated |
| `EC50_TNFa_DCact` | 2028 | pg/mL | as estimated |
| `EC50_Th1_CD8` | 2e+04 | cell/mL | as estimated |
| `EC50_iHep1_CD8act` | 3.55e+07 | cell/mL | as estimated |
| `EC50_iHep1_KC` | 5e+08 | cell/mL | as estimated |
| `EC50_mDC_CD4act` | 858 | cell/mL | as estimated |
| `EC50_mDC_CD4diff` | 2040 | cell/mL | as estimated |
| `EC50_mDC_CD8diff` | 5000 | cell/mL | as estimated |
| `Emax_IFNg_DCact` | 15.62 |  | as estimated |
| `Emax_IL12_CD8act` | 4 |  | as estimated |
| `Emax_IL12_CD8diff` | 4 |  | as estimated |
| `Emax_IL12_IFNg_NK` | 7.16 |  | as estimated |
| `Emax_IL12_IFNg_Th1` | 8.479 |  | as estimated |
| `Emax_IL12_Th1act` | 4 |  | as estimated |
| `Emax_IL12_Th1diff` | 4 |  | as estimated |
| `Emax_IL21_PBdiff` | 1.5 |  | as estimated |
| `Emax_IL21_TFHprol` | 0.7 |  | as estimated |
| `Emax_IL2_CD8prol` | 2 |  | as estimated |
| `Emax_IL2_IFNg_mDC` | 0.4698 |  | as estimated |
| `Emax_IL2_TNFa` | 27.91 |  | as estimated |
| `Emax_IL2_Th1prol` | 2 |  | as estimated |
| `Emax_IL2_Th2prol` | 2 |  | as estimated |
| `Emax_IL2_Tregprol` | 2 |  | as estimated |
| `Emax_IL4_PBprol` | 1.8 |  | as estimated |
| `Emax_IL4_Th2act` | 3 |  | as estimated |
| `Emax_IL4_Th2diff` | 3 |  | as estimated |
| `Emax_IL6_TFHdiff` | 0.8 |  | as estimated |
| `Emax_TGFb_Tregact` | 4 |  | as estimated |
| `Emax_TGFb_Tregdiff` | 4 |  | as estimated |
| `Emax_TNFa_DCact` | 2.79 |  | as estimated |
| `HBV0` | 0.333 | virion/mL | as estimated |
| `HBsAg_per_HBV` | 96 |  | as estimated |
| `HBsAg_per_SVP` | 96 |  | as estimated |
| `Hep_0` | 1.6e+08 | cell/mL | as estimated |
| `IC50_HBsAg_IFNa_pDC` | 2.2e+11 | molecule/mL | as estimated |
| `IC50_IFNa_HBV` | 1000 | pg/mL | as estimated |
| `IC50_IFNg_HBV` | 100 | pg/mL | as estimated |
| `IC50_IL10_CD8act` | 4770 | pg/mL | as estimated |
| `IC50_IL10_CD8diff` | 4770 | pg/mL | as estimated |
| `IC50_IL10_IL12` | 448.6 | pg/mL | as estimated |
| `IC50_IL10_NKact` | 4770 | pg/mL | as estimated |
| `IC50_IL10_TNFa` | 69.5 | pg/mL | as estimated |
| `IC50_IL10_Th1act` | 4770 | pg/mL | as estimated |
| `IC50_IL10_Th1diff` | 4770 | pg/mL | as estimated |
| `IC50_IL10_Th2act` | 4770 | pg/mL | as estimated |
| `IC50_IL10_Th2diff` | 4770 | pg/mL | as estimated |
| `IC50_IL12_Th2act` | 889 | pg/mL | as estimated |
| `IC50_IL12_Th2diff` | 889 | pg/mL | as estimated |
| `IC50_IL12_Tregact` | 889 | pg/mL | as estimated |
| `IC50_IL12_Tregdiff` | 889 | pg/mL | as estimated |
| `IC50_IL4_CD8act` | 1416 | pg/mL | as estimated |
| `IC50_IL4_CD8diff` | 1416 | pg/mL | as estimated |
| `IC50_IL4_Th1act` | 1416 | pg/mL | as estimated |
| `IC50_IL4_Th1diff` | 1416 | pg/mL | as estimated |
| `IC50_IL4_Tregact` | 1416 | pg/mL | as estimated |
| `IC50_IL4_Tregdiff` | 1416 | pg/mL | as estimated |
| `IC50_IL6_Tregdiff` | 22 | pg/mL | as estimated |
| `IC50_TGFb_CD8prol` | 1050 | pg/mL | as estimated |
| `IC50_TGFb_IFNg` | 39.05 | pg/mL | as estimated |
| `IC50_TGFb_Th1prol` | 1050 | pg/mL | as estimated |
| `IC50_TGFb_Th2prol` | 1050 | pg/mL | as estimated |
| `IC50_TNFa_HBV` | 43 | pg/mL | as estimated |
| `IC50_TNFa_IL12` | 215.7 | pg/mL | as estimated |
| `IC50_Treg_CD8` | 2e+04 | cell/mL | as estimated |
| `Imax_IL10_CD8act` | 0.3 |  | as estimated |
| `Imax_IL10_CD8diff` | 0.3 |  | as estimated |
| `Imax_IL10_NKact` | 0.3 |  | as estimated |
| `Imax_IL10_TNFa` | 0.93 |  | as estimated |
| `Imax_IL10_Th1act` | 0.3 |  | as estimated |
| `Imax_IL10_Th1diff` | 0.3 |  | as estimated |
| `Imax_IL10_Th2act` | 0.3 |  | as estimated |
| `Imax_IL10_Th2diff` | 0.3 |  | as estimated |
| `Imax_IL12_Th2act` | 0.3 |  | as estimated |
| `Imax_IL12_Th2diff` | 0.3 |  | as estimated |
| `Imax_IL12_Tregact` | 0.3 |  | as estimated |
| `Imax_IL12_Tregdiff` | 0.3 |  | as estimated |
| `Imax_IL4_CD8act` | 0.3 |  | as estimated |
| `Imax_IL4_CD8diff` | 0.3 |  | as estimated |
| `Imax_IL4_Th1act` | 0.3 |  | as estimated |
| `Imax_IL4_Th1diff` | 0.3 |  | as estimated |
| `Imax_IL4_Tregact` | 0.3 |  | as estimated |
| `Imax_IL4_Tregdiff` | 0.3 |  | as estimated |
| `Imax_IL6_Tregdiff` | 0.5 |  | as estimated |
| `Imax_TGFb_CD8prol` | 0.41 |  | as estimated |
| `Imax_TGFb_IFNg` | 0.5438 |  | as estimated |
| `Imax_TGFb_Th1prol` | 0.41 |  | as estimated |
| `Imax_TGFb_Th2prol` | 0.41 |  | as estimated |
| `Imax_TNFa_IL12` | 0.9615 |  | as estimated |
| `KD_HBV` | 450 | nM | as estimated |
| `MAX_CD8_LN` | 1e+05 | cell/mL | as estimated |
| `MAX_CD8_LV` | 4e+05 | cell/mL | as estimated |
| `MAX_Hep_LV` | 1.6e+08 | cell/mL | as estimated |
| `MAX_KC_LV` | 6.42e+07 | cell/mL | as estimated |
| `MAX_PB_LN` | 1e+06 | cell/mL | as estimated |
| `MAX_TFH_LN` | 1e+06 | cell/mL | as estimated |
| `MAX_Th1_LN` | 1e+05 | cell/mL | as estimated |
| `MAX_Th1_LV` | 1e+04 | cell/mL | as estimated |
| `MAX_Th2_LN` | 2e+04 | cell/mL | as estimated |
| `MAX_Th2_LV` | 1e+04 | cell/mL | as estimated |
| `MAX_Treg_LN` | 3e+04 | cell/mL | as estimated |
| `MAX_Treg_LV` | 1e+04 | cell/mL | as estimated |
| `MTT_PB` | 9.5 | day | as estimated |
| `NAvo` | 6.022e+23 | molecule/mol | as estimated |
| `NK_TRAIL_ratio` | 0.05 |  | as estimated |
| `NTCP` | 225 | nM | as estimated |
| `SLP_IFNa_NKact` | 5.25 | mL/pg | as estimated |
| `SLP_IFNg_IL10` | -0.000165 | mL/pg | as estimated |
| `SLP_IFNg_IL12` | 0.00056 | mL/pg | as estimated |
| `SLP_IFNg_TNFa` | 0.0618 | mL/pg | as estimated |
| `SLP_IL10_IL6` | -3.51e-05 | mL/pg | as estimated |
| `SLP_IL12_TNFa` | 0.002 | mL/pg | as estimated |
| `SLP_IL4_IL10` | -6.11e-05 | mL/pg | as estimated |
| `SLP_IL4_IL12` | -5.25e-05 | mL/pg | as estimated |
| `SLP_IL4_IL6` | -4.82e-05 | mL/pg | as estimated |
| `SLP_IL4_TNFa` | -7.59e-05 | mL/pg | as estimated |
| `V_LN` | 730 | mL | as estimated |
| `V_LV` | 1500 | mL | as estimated |
| `V_PL` | 3000 | mL | as estimated |
| `f_SVP_HBV` | 100 |  | as estimated |
| `f_cccDNA` | 0.99 |  | as estimated |
| `f_liver_vasc` | 0.15 |  | as estimated |
| `kLN_PL_CD4` | 0.4 | 1/day | as estimated |
| `kLN_PL_CD8` | 0.5 | 1/day | as estimated |
| `kLV_LN_DC` | 0.9 | 1/day | as estimated |
| `kLV_PL_HBV` | 1 | 1/day | as estimated |
| `kLV_PL_IFNa` | 1 | 1/day | as estimated |
| `kLV_PL_IFNg` | 1 | 1/day | as estimated |
| `kLV_PL_IL10` | 1 | 1/day | as estimated |
| `kLV_PL_TNFa` | 1 | 1/day | as estimated |
| `kPL_LV_CD4` | 10 | 1/day | as estimated |
| `kPL_LV_CD8` | 10 | 1/day | as estimated |
| `kPL_LV_DC` | 0.092 | 1/day | as estimated |
| `kPL_LV_IFNa` | 1 | 1/day | as estimated |
| `kPL_LV_IFNg` | 1 | 1/day | as estimated |
| `kPL_LV_IL10` | 1.608 | 1/day | as estimated |
| `kPL_LV_NK` | 0.0265 | 1/day | as estimated |
| `kPL_LV_TNFa` | 1 | 1/day | as estimated |
| `k_HBV_intern` | 7.33 | 1/day | as estimated |
| `k_cccDNA_inc` | 0.0024 | 1/day | as estimated |
| `kact_Bcell` | 2 | 1/day | as estimated |
| `kact_KC` | 0.2 | 1/day | as estimated |
| `kact_NK_LV` | 0.096 | 1/day | as estimated |
| `kact_eff0` | 0.0959 | 1/day | as estimated |
| `kact_mDC_LV` | 0.2 | 1/day | as estimated |
| `kact_pCD8_LV` | 0.001 | 1/day | as estimated |
| `kact_pDC_PL` | 0.2 | 1/day | as estimated |
| `kact_pTh1_LV` | 0.00768 | 1/day | as estimated |
| `kact_pTh2_LV` | 0.00768 | 1/day | as estimated |
| `kact_pTreg_LV` | 0.0256 | 1/day | as estimated |
| `kdeath_Bnaive_LN` | 0.2 | 1/day | as estimated |
| `kdeath_CD4naive_LN` | 0.002 | 1/day | as estimated |
| `kdeath_CD8naive_LN` | 0.002 | 1/day | as estimated |
| `kdeath_Hep` | 0.0017 | 1/day | as estimated |
| `kdeath_KCact` | 0.07 | 1/day | as estimated |
| `kdeath_KCnaive` | 0.01 | 1/day | as estimated |
| `kdeath_Lplasmacells` | 0.0001 | 1/day | as estimated |
| `kdeath_NKact` | 0.111 | 1/day | as estimated |
| `kdeath_NKnaive` | 0.013 | 1/day | as estimated |
| `kdeath_Splasmacells` | 1.2 | 1/day | as estimated |
| `kdeath_TFH` | 0.18 | 1/day | as estimated |
| `kdeath_eCD8` | 0.03 | 1/day | as estimated |
| `kdeath_eTh1` | 0.3333 | 1/day | as estimated |
| `kdeath_eTh2` | 0.3333 | 1/day | as estimated |
| `kdeath_eTreg` | 0.3333 | 1/day | as estimated |
| `kdeath_iHep` | 0.062 | 1/day | as estimated |
| `kdeath_mDCact` | 0.02 | 1/day | as estimated |
| `kdeath_mDCnaive` | 0.23 | 1/day | as estimated |
| `kdeath_pCD8` | 0.12 | 1/day | as estimated |
| `kdeath_pDCact` | 0.69 | 1/day | as estimated |
| `kdeath_pDCnaive` | 0.23 | 1/day | as estimated |
| `kdeath_pTh1` | 0.012 | 1/day | as estimated |
| `kdeath_pTh2` | 0.012 | 1/day | as estimated |
| `kdeath_pTreg` | 0.012 | 1/day | as estimated |
| `kdeath_plasmablasts` | 0.2518 | 1/day | as estimated |
| `kdeg_ALT` | 0.1864 | 1/day | as estimated |
| `kdeg_HBV_LV` | 0.67 | 1/day | as estimated |
| `kdeg_HBV_PL` | 0.67 | 1/day | as estimated |
| `kdeg_HBcAg_PL` | 47.53 | 1/day | as estimated |
| `kdeg_HBeAg_PL` | 1.57 | 1/day | as estimated |
| `kdeg_IFNa` | 24 | 1/day | as estimated |
| `kdeg_IFNg` | 33.27 | 1/day | as estimated |
| `kdeg_IL10` | 3.818 | 1/day | as estimated |
| `kdeg_IL12` | 2.218 | 1/day | as estimated |
| `kdeg_IL2` | 166.3 | 1/day | as estimated |
| `kdeg_IL21` | 33 | 1/day | as estimated |
| `kdeg_IL4` | 7.073 | 1/day | as estimated |
| `kdeg_IL6` | 142.6 | 1/day | as estimated |
| `kdeg_SVP_PL` | 0.67 | 1/day | as estimated |
| `kdeg_TGFb` | 2.021 | 1/day | as estimated |
| `kdeg_TNFa` | 66.54 | 1/day | as estimated |
| `kdeg_antiHBc` | 0.033 | 1/day | as estimated |
| `kdeg_antiHBe` | 0.033 | 1/day | as estimated |
| `kdeg_antiHBs` | 0.033 | 1/day | as estimated |
| `kdeg_complexHBV` | 2.7 | 1/day | as estimated |
| `kdeg_complexHBcAg` | 0.9 | 1/day | as estimated |
| `kdeg_complexHBeAg` | 0.9 | 1/day | as estimated |
| `kdeg_complexHBsAg` | 2.7 | 1/day | as estimated |
| `kdiff_CD8_LN` | 0.0012 | 1/day | as estimated |
| `kdiff_TFH_LN` | 0.05 | 1/day | as estimated |
| `kdiff_Th1_LN` | 0.0003 | 1/day | as estimated |
| `kdiff_Th2_LN` | 0.0001 | 1/day | as estimated |
| `kdiff_Treg_LN` | 0.00029 | 1/day | as estimated |
| `kdrain_IL10` | 0.1618 | 1/day | as estimated |
| `kdrain_IL12` | 0 | 1/day | as estimated |
| `kdrain_IL2` | 0 | 1/day | as estimated |
| `kdrain_IL4` | 0 | 1/day | as estimated |
| `kdrain_IL6` | 214 | 1/day | as estimated |
| `kdrain_TGFb` | 0.2186 | 1/day | as estimated |
| `kel_IL10_IFNg` | 0.003142 | mL/pg | as estimated |
| `klytic_CD8` | 0.00021 | mL/cell/day | as estimated |
| `klytic_NK` | 2.3e-07 | mL/cell/day | as estimated |
| `kmature_NK_LV` | 0.25 | 1/day | as estimated |
| `koff_antiHBc` | 10 | 1/day | as estimated |
| `koff_antiHBe` | 10 | 1/day | as estimated |
| `koff_antiHBs` | 10 | 1/day | as estimated |
| `kon_antiHBc` | 1e-09 | mL/molecule/day | as estimated |
| `kon_antiHBe` | 50 | mL/IU/day | as estimated |
| `kon_antiHBs` | 1e-12 | mL/molecule/day | as estimated |
| `kprod_Ab_HBc` | 1.5e+06 | molecule/cell/day | as estimated |
| `kprod_Ab_HBe` | 1.5e+06 | molecule/cell/day | as estimated |
| `kprod_Ab_HBs` | 1.5e+06 | molecule/cell/day | as estimated |
| `kprod_IFNa_pDCact` | 0.085 | pg/cell/day | as estimated |
| `kprod_IFNg_CD8` | 0.0105 | pg/cell/day | as estimated |
| `kprod_IFNg_NKt` | 0.0013 | pg/cell/day | as estimated |
| `kprod_IFNg_Th1` | 0.163 | pg/cell/day | as estimated |
| `kprod_IFNg_mDCact` | 0.0186 | pg/cell/day | as estimated |
| `kprod_IL10_KCact` | 3.13e-05 | pg/cell/day | as estimated |
| `kprod_IL10_Th1` | 0.0015 | pg/cell/day | as estimated |
| `kprod_IL10_Th2` | 0.006 | pg/cell/day | as estimated |
| `kprod_IL10_Treg` | 0.006 | pg/cell/day | as estimated |
| `kprod_IL10_mDCact` | 5.7e-05 | pg/cell/day | as estimated |
| `kprod_IL10_mDCnaive` | 0.001 | pg/cell/day | as estimated |
| `kprod_IL12_KCact` | 0.000135 | pg/cell/day | as estimated |
| `kprod_IL12_mDCact` | 0.00581 | pg/cell/day | as estimated |
| `kprod_IL21_TFH` | 8.01e-05 | pg/cell/day | as estimated |
| `kprod_IL21_Th1` | 0.00214 | pg/cell/day | as estimated |
| `kprod_IL21_Th2` | 0.00444 | pg/cell/day | as estimated |
| `kprod_IL2_CD8` | 0.0091 | pg/cell/day | as estimated |
| `kprod_IL2_Th1` | 0.000893 | pg/cell/day | as estimated |
| `kprod_IL2_mDCact` | 0.00404 | pg/cell/day | as estimated |
| `kprod_IL4_CD8` | 0.0023 | pg/cell/day | as estimated |
| `kprod_IL4_Th2` | 0.0021 | pg/cell/day | as estimated |
| `kprod_IL6_KCnaive` | 4.82e-05 | pg/cell/day | as estimated |
| `kprod_IL6_Th2` | 0.0028 | pg/cell/day | as estimated |
| `kprod_IL6_mDCact` | 8.75e-05 | pg/cell/day | as estimated |
| `kprod_TGFb_Treg` | 0.0036 | pg/cell/day | as estimated |
| `kprod_TGFb_mDCnaive` | 0.00525 | pg/cell/day | as estimated |
| `kprod_TNFa_CD8` | 0.0078 | pg/cell/day | as estimated |
| `kprod_TNFa_KCact` | 1.5e-05 | pg/cell/day | as estimated |
| `kprod_TNFa_NKt` | 7.4e-05 | pg/cell/day | as estimated |
| `kprod_TNFa_Th1` | 0.013 | pg/cell/day | as estimated |
| `kprod_TNFa_mDCact` | 0.0026 | pg/cell/day | as estimated |
| `kprol_CD8_LN` | 0.55 | 1/day | as estimated |
| `kprol_CD8_LV` | 0.45 | 1/day | as estimated |
| `kprol_Hep` | 0.8 | 1/day | as estimated |
| `kprol_KC` | 0.0265 | 1/day | as estimated |
| `kprol_PB` | 0.3333 | 1/day | as estimated |
| `kprol_TFH` | 0.0014 | 1/day | as estimated |
| `kprol_Th1` | 0.4 | 1/day | as estimated |
| `kprol_Th2` | 0.4 | 1/day | as estimated |
| `kprol_Treg` | 0.7 | 1/day | as estimated |
| `kprol_iHep` | 0.001 | 1/day | as estimated |
| `krec_DC` | 0.1 | cell/cell/day | as estimated |
| `ksyn_ALT` | 4.111e-08 | IU/cell | as estimated |
| `ksyn_Bcell` | 3000 | cell/mL/day | as estimated |
| `ksyn_CD4` | 1.8e+05 | cell/mL/day | as estimated |
| `ksyn_CD8` | 1e+05 | cell/mL/day | as estimated |
| `ksyn_CD8m` | 0 | 1/day | as estimated |
| `ksyn_HBV_cccDNA` | 1000 | virion/cell/day | as estimated |
| `ksyn_HBcAg_cccDNA` | 617 | molecule/cell/day | as estimated |
| `ksyn_HBeAg_cccDNA` | 0.0001 | IU/cell/day | as estimated |
| `ksyn_NK` | 1.185e+04 | cell/mL/day | as estimated |
| `ksyn_SVP_cccDNA` | 1e+05 | count/cell/day | as estimated |
| `ksyn_SVP_iDNA` | 359 | count/cell/day | as estimated |
| `ksyn_mDC` | 7728 | cell/mL/day | as estimated |
| `ksyn_pDC` | 3036 | cell/mL/day | as estimated |
| `n_HBV_NKt` | 1.2 |  | as estimated |
| `n_HBV_mDC` | 1.2 |  | as estimated |
| `n_HBV_pDC` | 4 |  | as estimated |
| `n_PB` | 2 |  | as estimated |
| `n_TFH_Bcell_act` | 1.1 |  | as estimated |
| `n_TFH_Bcell_prol` | 1 |  | as estimated |
| `n_Th1_CD8` | 4 |  | as estimated |
| `n_Treg_CD8` | 1 |  | as estimated |
| `n_iHep1_CD8act` | 1.2 |  | as estimated |
| `n_iHep1_KC` | 1.1 |  | as estimated |
| `n_mDC_CD4act` | 1.1 |  | as estimated |
| `n_mDC_CD4diff` | 1 |  | as estimated |
| `n_mDC_CD8diff` | 1.1 |  | as estimated |
| `pct_bound_HBV` | 0.25 |  | as estimated |
| `ratio_IL10_LyL` | 0.0424 |  | as estimated |
| `ratio_TGFb_LyL` | 0.1081 |  | as estimated |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states Hep_LV, intHBV_LV, iHep1_LV, iHep2_LV, expHBV_LV, KCn_LV, KCa_LV, NKn_LV …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model BoivinChampeaux_2026_hepatitisB_qsp (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Binterferon_gamma%5D%20InterferonGamma_BoivinChampeaux2026_nlmixr2lib_hepatitisb_qs&amp;body=Drug%3A%20interferon_gamma%0ARecord%3A%20InterferonGamma_BoivinChampeaux2026_nlmixr2lib_hepatitisb_qs%0APaper%3A%20BoivinChampeaux_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_interferon_gamma%2FInterferonGamma_BoivinChampeaux2026_nlmixr2lib_hepatitisb_qs%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
