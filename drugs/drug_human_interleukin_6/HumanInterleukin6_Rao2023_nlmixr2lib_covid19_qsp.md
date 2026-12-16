<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Human interleukin-6&quot;,&quot;href&quot;:&quot;drugs/drug_human_interleukin_6/&quot;},{&quot;label&quot;:&quot;Rao_2023 \u00b7 nlmixr2lib_covid19_qsp&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Human interleukin-6 — `HumanInterleukin6_Rao2023_nlmixr2lib_covid19_qsp`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="Human interleukin-6" model-id="HumanInterleukin6_Rao2023_nlmixr2lib_covid19_qsp" status="needs_review" stale="false" population="" measured-compound="human interleukin-6" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Rao_2023)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Rao_2023_covid19_qsp`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/therapeuticArea/Rao_2023_covid19_qsp.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at CP_EIDD_NGML = None, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Outpatients with recently diagnosed mild-to-moderate COVID-19 at high risk of hospitalization (SARS-CoV-2 clades prevalent 2019-2021, i.e. pre-Delta/pre-Omicron); the underlying plausible population is additionally constrained to observational data that is predominantly from hospitalized COVID-19 pa · condition Outpatients with recently diagnosed mild-to-moderate COVID-19 at high risk of hospitalization (SARS-CoV-2 clades prevalent 2019-2021, i.e. pre-Delta/pre-Omicron); the underlying plausible population is additionally constrained to observational data that is predominantly from hospitalized COVID-19 pa · n = 502.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 236 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Rao_2023_covid19_qsp` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale |
|---|---|---|---|
| `A_V` | 0.8 | virions/mL/cell/h | as estimated |
| `CL_Aba` | 0.01125 | L/h | as estimated |
| `CL_Abb` | 0.005333 | L/h | as estimated |
| `IC50_Igx` | 3 | ug/mL | as estimated |
| `IC50_av` | 1086 | ng/mL | as estimated |
| `IC50_bnAb1` | 0.3 | ug/mL | as estimated |
| `IC50_bnAb2` | 0.09 | ug/mL | as estimated |
| `Imax` | 0 |  | as estimated |
| `ImaxIgx` | 1 |  | as estimated |
| `Imaxbnab` | 0.3 |  | as estimated |
| `K_CTL_IFNg` | 931.4 | pmol | as estimated |
| `K_CTL_IL10` | 3.252e+04 | pmol | as estimated |
| `K_CTL_IL12` | 7.53 | pmol | as estimated |
| `K_CTL_IL12IL2` | 7.53 | pmol | as estimated |
| `K_CTL_IL6` | 5.352e+05 | pmol | as estimated |
| `K_CTL_TGFb` | 1.833e+06 | pmol | as estimated |
| `K_IFNg_Th1` | 931.4 | pmol | as estimated |
| `K_Th17_IFNg` | 6.834e+06 | pmol | as estimated |
| `K_Th17_IL10` | 1.359e+06 | pmol | as estimated |
| `K_Th17_IL2` | 7.033e+06 | pmol | as estimated |
| `K_Th17_TGFb` | 638.4 | pmol | as estimated |
| `K_Th1_IL10` | 3.252e+04 | pmol | as estimated |
| `K_Th1_IL12` | 0.502 | pmol | as estimated |
| `K_Th1_IL12IL2` | 7.53 | pmol | as estimated |
| `K_Th1_IL6` | 2.676e+05 | pmol | as estimated |
| `K_Th1_TGFb` | 1.833e+06 | pmol | as estimated |
| `K_Th1_Th17` | 0.03286 | pmol | as estimated |
| `K_Th1_Treg` | 20.93 | pmol | as estimated |
| `K_Treg_IL17` | 4.917e+05 | pmol | as estimated |
| `K_Treg_IL2` | 1.796 | pmol | as estimated |
| `K_Treg_IL6` | 5.352e+05 | pmol | as estimated |
| `K_Treg_TGFb` | 32.26 | pmol | as estimated |
| `Liver` | 1660 | mL | as estimated |
| `Qa` | 0.01562 | L/h | as estimated |
| `Qb` | 0.02142 | L/h | as estimated |
| `V_Ab1a` | 2.87 | L | as estimated |
| `V_Ab1b` | 2.38 | L | as estimated |
| `V_Ab2a` | 2.71 | L | as estimated |
| `V_Ab2b` | 1.98 | L | as estimated |
| `V_Ab_Igx` | 3.5 | L | as estimated |
| `a_CTL` | 0.002165 | 1/h | as estimated |
| `a_DC` | 6.9e+05 | cells/h | as estimated |
| `a_FER` | 7e-06 | pmol/cell/h | as estimated |
| `a_FER_c` | 0.02039 | pmol/mL/h | as estimated |
| `a_M1` | 2.5e+06 | cells/h | as estimated |
| `a_N` | 7.935e+10 | cells/h | as estimated |
| `a_SPD` | 5e-07 | pmol/cell/h | as estimated |
| `a_Th1` | 0.004 | 1/h | as estimated |
| `a_Th17` | 0.00692 | 1/h | as estimated |
| `a_Treg` | 0.004 | 1/h | as estimated |
| `a_gmcsf` | 1.552 |  | as estimated |
| `a_gmcsf_m1` | 1.27e-06 | pmol/cell/h | as estimated |
| `a_gmcsf_th1` | 4.29e-08 | pmol/cell/h | as estimated |
| `a_gmcsf_th17` | 1.15e-07 | pmol/cell/h | as estimated |
| `a_ifnb` | 0.06349 |  | as estimated |
| `a_ifnb_dc` | 0.0105 | pmol/cell/h | as estimated |
| `a_ifnb_i` | 7e-05 | pmol/cell/h | as estimated |
| `a_ifng` | 6.349 |  | as estimated |
| `a_ifng_ctl` | 2.928e-05 | pmol/cell/h | as estimated |
| `a_ifng_dc` | 1.085e-08 | pmol/cell/h | as estimated |
| `a_ifng_th1` | 6.15e-07 | pmol/cell/h | as estimated |
| `a_il10` | 1.363 |  | as estimated |
| `a_il10_treg` | 1.146e-05 | pmol/cell/h | as estimated |
| `a_il12` | 12.07 |  | as estimated |
| `a_il12_dc` | 2.49e-07 | pmol/cell/h | as estimated |
| `a_il12_m1` | 6.18e-08 | pmol/cell/h | as estimated |
| `a_il17` | 0.13 |  | as estimated |
| `a_il17_ctl` | 3.45e-09 | pmol/cell/h | as estimated |
| `a_il17_th17` | 1.05e-05 | pmol/cell/h | as estimated |
| `a_il1b` | 0.8467 |  | as estimated |
| `a_il1b_at2` | 2.585e-09 | pmol/cell/h | as estimated |
| `a_il1b_dc` | 1.035e-07 | pmol/cell/h | as estimated |
| `a_il1b_i` | 2.068e-09 | pmol/cell/h | as estimated |
| `a_il1b_m1` | 2.068e-08 | pmol/cell/h | as estimated |
| `a_il2` | 259.7 |  | as estimated |
| `a_il2_dc` | 2.8e-07 | pmol/cell/h | as estimated |
| `a_il2_th1` | 2e-08 | pmol/cell/h | as estimated |
| `a_il6` | 0.01693 |  | as estimated |
| `a_il6_at1` | 3.122e-06 | pmol/cell/h | as estimated |
| `a_il6_at2` | 3.122e-06 | pmol/cell/h | as estimated |
| `a_il6_i` | 6.244e-07 | pmol/cell/h | as estimated |
| `a_il6_m1` | 0.0002895 | pmol/cell/h | as estimated |
| `a_il6_neu` | 1.084e-08 | pmol/cell/h | as estimated |
| `a_il6_th17` | 0.0002498 | pmol/cell/h | as estimated |
| `a_tgfb` | 2.151 |  | as estimated |
| `a_tgfb_th17` | 7.42e-06 | pmol/cell/h | as estimated |
| `a_tgfb_treg` | 7.15e-06 | pmol/cell/h | as estimated |
| `a_tnf` | 0.06488 |  | as estimated |
| `a_tnf_at1` | 0.00014 | pmol/cell/h | as estimated |
| `a_tnf_at2` | 0.00014 | pmol/cell/h | as estimated |
| `a_tnf_i` | 1.4e-05 | pmol/cell/h | as estimated |
| `a_tnf_m1` | 0.00021 | pmol/cell/h | as estimated |
| `a_tnf_th1` | 1.128e-09 | pmol/cell/h | as estimated |
| `a_tnf_th17` | 1.128e-09 | pmol/cell/h | as estimated |
| `b_AT1` | 0.0001604 | 1/h | as estimated |
| `b_AT2` | 0.0001604 | 1/h | as estimated |
| `b_CTL` | 0.0196 | 1/h | as estimated |
| `b_DC` | 0.005208 | 1/h | as estimated |
| `b_FER` | 0.04077 | 1/h | as estimated |
| `b_I` | 0.015 | 1/h | as estimated |
| `b_M1` | 0.002792 | 1/h | as estimated |
| `b_N` | 0.1236 | 1/h | as estimated |
| `b_SPD` | 0.06932 | 1/h | as estimated |
| `b_Th1` | 0.01963 | 1/h | as estimated |
| `b_Th17` | 0.02161 | 1/h | as estimated |
| `b_Treg` | 0.01479 | 1/h | as estimated |
| `b_V` | 0.08325 | 1/h | as estimated |
| `b_dAT1` | 0.05 | 1/h | as estimated |
| `b_gmcsf` | 1 | 1/h | as estimated |
| `b_ifnb` | 1.795 | 1/h | as estimated |
| `b_ifng` | 3.59 | 1/h | as estimated |
| `b_il10` | 1.22 | 1/h | as estimated |
| `b_il12` | 2.73 | 1/h | as estimated |
| `b_il17` | 0.0825 | 1/h | as estimated |
| `b_il1b` | 0.088 | 1/h | as estimated |
| `b_il2` | 1.913 | 1/h | as estimated |
| `b_il6` | 1.32 | 1/h | as estimated |
| `b_tgfb` | 1.9 | 1/h | as estimated |
| `b_tnf` | 3.16 | 1/h | as estimated |
| `basal_tnfa` | 3600 | cells | as estimated |
| `basalgmcsf` | 4 | cells | as estimated |
| `basalifnb` | 1600 | cells | as estimated |
| `basalifng` | 4 | cells | as estimated |
| `basalil1` | 0.2857 | cells | as estimated |
| `basalil10` | 2 | cells | as estimated |
| `basalil12` | 0.4 | cells | as estimated |
| `basalil2` | 0.01 | cells | as estimated |
| `basalil6` | 40 | cells | as estimated |
| `basaltgfb` | 1 | cells | as estimated |
| `hAT1` | 2e+10 | cells | as estimated |
| `hAT2` | 3e+10 | cells | as estimated |
| `hVI` | 1 |  | as estimated |
| `kCRPSecretion` | 0.01979 | 1/h | as estimated |
| `kCRP_BloodtoLiver` | 0.03787 | 1/h | as estimated |
| `kCRP_LivertoBlood` | 0.03685 | 1/h | as estimated |
| `k_AT1_AT2` | 0.000107 | 1/h | as estimated |
| `k_CTL_IFNg` | 1 |  | as estimated |
| `k_CTL_IL12IL2` | 4 |  | as estimated |
| `k_CTL_IL2` | 3 |  | as estimated |
| `k_CTL_I_Fer` | 0.1 | 1/cell | as estimated |
| `k_CTL_I_SPD` | 0.1 | 1/cell | as estimated |
| `k_DC_IFNg` | 10 |  | as estimated |
| `k_DC_TNFa` | 10 |  | as estimated |
| `k_I` | 0.0003 |  | as estimated |
| `k_IFNb_kill` | 0.022 | 1/pmol | as estimated |
| `k_M1_GMCSF` | 10 |  | as estimated |
| `k_M1_IFNg` | 10 |  | as estimated |
| `k_M1_TNFa` | 10 |  | as estimated |
| `k_N_GMCSF` | 1 |  | as estimated |
| `k_N_IFNg` | 10 |  | as estimated |
| `k_N_IL17c` | 10 | cells/h | as estimated |
| `k_N_TNFa` | 0.1 |  | as estimated |
| `k_ROS_AT2` | 3.2e-07 | 1/h | as estimated |
| `k_Th17_IL1b` | 1 |  | as estimated |
| `k_Th17_IL6` | 1 |  | as estimated |
| `k_Th17_TGFb` | 4 |  | as estimated |
| `k_Th1_IFNg` | 1 |  | as estimated |
| `k_Th1_IL12IL2` | 2 |  | as estimated |
| `k_Th1_IL2` | 1.5 |  | as estimated |
| `k_Th1_Th17` | 0.01 | 1/h | as estimated |
| `k_Th1_Treg` | 0.005 | 1/h | as estimated |
| `k_Treg_IL2` | 1 |  | as estimated |
| `k_Treg_TGFb` | 1 |  | as estimated |
| `k_dAT` | 3e-05 |  | as estimated |
| `k_damage_IFNg` | 0.005 |  | as estimated |
| `k_damage_IL1b` | 0.01 |  | as estimated |
| `k_damage_IL6` | 0.01 |  | as estimated |
| `k_damage_TNFa` | 0.01 |  | as estimated |
| `k_damage_cyt` | 0.05 | 1/h | as estimated |
| `k_diff_AT1` | 30 |  | as estimated |
| `k_int` | 4.725e-12 | mL/virion/h | as estimated |
| `k_kill` | 1.842e-08 | 1/cell/h | as estimated |
| `k_livercrp` | 520 | pmol/mL/h | as estimated |
| `k_mu_AT2` | 30 |  | as estimated |
| `k_prod_igx` | 2 | mg/h | as estimated |
| `k_v` | 0.003 |  | as estimated |
| `kbasal_CRP` | 7.817 | pmol/mL/h | as estimated |
| `kbasal_DC` | 0 |  | as estimated |
| `kbasal_FER` | 0 | pmol/h | as estimated |
| `kbasal_M1` | 0 |  | as estimated |
| `kbasal_N` | 0 |  | as estimated |
| `kbasal_SPD` | 40 | pmol/h | as estimated |
| `kdeg_CRP` | 0.12 | 1/h | as estimated |
| `km_AT1_AT2` | 0.9 |  | as estimated |
| `km_DC_IFNg` | 1064 | pmol | as estimated |
| `km_DC_IL10` | 46.27 | pmol | as estimated |
| `km_DC_TNFa` | 3193 | pmol | as estimated |
| `km_M1_GMCSF` | 567.3 | pmol | as estimated |
| `km_M1_IFNg` | 800.1 | pmol | as estimated |
| `km_M1_IL10` | 167.4 | pmol | as estimated |
| `km_M1_TNFa` | 3201 | pmol | as estimated |
| `km_MHC1_IFNb` | 5 | pmol | as estimated |
| `km_N_GMCSF` | 725.8 | pmol | as estimated |
| `km_N_IFNg` | 5.322e+04 | pmol | as estimated |
| `km_N_IL17c` | 2238 | pmol/mL | as estimated |
| `km_N_TNFa` | 5262 | pmol | as estimated |
| `km_ROS_AT2` | 5e+10 | cells | as estimated |
| `km_Th17_IL1b` | 2.073e+04 | pmol | as estimated |
| `km_Th17_IL6` | 42.34 | pmol | as estimated |
| `km_damage_IFNg` | 5.322e+04 | pmol | as estimated |
| `km_damage_IL1b` | 1.727e+06 | pmol | as estimated |
| `km_damage_IL6` | 1.159e+04 | pmol | as estimated |
| `km_damage_TNFa` | 3.193e+05 | pmol | as estimated |
| `km_int_IFNb` | 180 | pmol | as estimated |
| `kmax_MHC1` | 1 |  | as estimated |
| `ktr_CTL` | 1 | 1/h | as estimated |
| `ktr_FER` | 0.1 | 1/h | as estimated |
| `ktr_GMCSF` | 0.1 | 1/h | as estimated |
| `ktr_IFNb` | 0.1 | 1/h | as estimated |
| `ktr_IFNg` | 0.1 | 1/h | as estimated |
| `ktr_IL10` | 0.1 | 1/h | as estimated |
| `ktr_IL12` | 0.1 | 1/h | as estimated |
| `ktr_IL17` | 0.1 | 1/h | as estimated |
| `ktr_IL1b` | 0.1 | 1/h | as estimated |
| `ktr_IL2` | 0.2 | 1/h | as estimated |
| `ktr_IL6` | 0.1 | 1/h | as estimated |
| `ktr_M1` | 1 | 1/h | as estimated |
| `ktr_N` | 1 | 1/h | as estimated |
| `ktr_SPD` | 0.1 | 1/h | as estimated |
| `ktr_TGFb` | 0.1 | 1/h | as estimated |
| `ktr_TNFa` | 0.1 | 1/h | as estimated |
| `ktr_Th1` | 1 | 1/h | as estimated |
| `ktr_Th17` | 1 | 1/h | as estimated |
| `ktr_Treg` | 1 | 1/h | as estimated |
| `ktr_pDC` | 1 | 1/h | as estimated |
| `lb_DC` | 2 |  | as estimated |
| `mtr` | 0.05 | 1/h | as estimated |
| `mu_AT1` | 0 | 1/h | as estimated |
| `mu_AT2` | 0.0002674 | 1/h | as estimated |
| `nhill` | 1 |  | as estimated |
| `nhillab` | 1 |  | as estimated |
| `pb_M1` | 4 |  | as estimated |
| `t_vpeak_arm` | 1 | h | as estimated |
| `tau_Ab_Igx` | 504 | h | as estimated |
| `thalf_Igx` | 51 | h | as estimated |
| `v_abort` | 1e+04 | copies/mL | as estimated |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states V, AT2, I, AT1, dAT1, dAT2, vpeaked, pDC …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no reference value for covariates CP_EIDD_NGML), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Rao_2023_covid19_qsp (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhuman_interleukin_6%5D%20HumanInterleukin6_Rao2023_nlmixr2lib_covid19_qsp&amp;body=Drug%3A%20human_interleukin_6%0ARecord%3A%20HumanInterleukin6_Rao2023_nlmixr2lib_covid19_qsp%0APaper%3A%20Rao_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_human_interleukin_6%2FHumanInterleukin6_Rao2023_nlmixr2lib_covid19_qsp%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
