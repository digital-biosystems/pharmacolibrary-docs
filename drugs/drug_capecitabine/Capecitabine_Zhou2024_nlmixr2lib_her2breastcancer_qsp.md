<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01B&quot;,&quot;href&quot;:&quot;atc/L01B.md&quot;},{&quot;label&quot;:&quot;capecitabine&quot;,&quot;href&quot;:&quot;drugs/drug_capecitabine/&quot;},{&quot;label&quot;:&quot;Zhou_2024 \u00b7 nlmixr2lib_her2breastcancer_qsp&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Capecitabine_Schmulenson2022_reference&quot;,&quot;label&quot;:&quot;Schmulenson_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_capecitabine/Capecitabine_Schmulenson2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# capecitabine — `Capecitabine_Zhou2024_nlmixr2lib_her2breastcancer_qsp`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="capecitabine" model-id="Capecitabine_Zhou2024_nlmixr2lib_her2breastcancer_qsp" status="needs_review" stale="false" population="" measured-compound="capecitabine" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Zhou_2024)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Zhou_2024_HER2breastCancer_qsp`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/therapeuticArea/Zhou_2024_HER2breastCancer_qsp.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** HER2-positive breast cancer. Cell-level calibration used SKBR3 (HER2 IHC 3+, 1.5e6 HER2 receptors per cell); generality was shown in BT-474 (IHC 3+), NCI-N87 (IHC 2+, 0.5e6 receptors) and ZR-75-1 (IHC 1+, 0.1e6 receptors). In vivo translation used SKBR3, KPL4 and BT-474 mouse xenografts plus a HER2- · condition HER2-positive breast cancer. Cell-level calibration used SKBR3 (HER2 IHC 3+, 1.5e6 HER2 receptors per cell); generality was shown in BT-474 (IHC 3+), NCI-N87 (IHC 2+, 0.5e6 receptors) and ZR-75-1 (IHC 1+, 0.1e6 receptors). In vivo translation used SKBR3, KPL4 and BT-474 mouse xenografts plus a HER2-.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 190 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Zhou_2024_HER2breastCancer_qsp` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `AKT_0` | 0.9777 | nmol/L | as estimated | yes |
| `AKTp_0` | 0.0223 | nmol/L | as estimated | yes |
| `BTK_0` | 1 | nmol/L | as estimated | yes |
| `CL10` | 1 | L/day | as estimated | yes |
| `CL12` | 15 | L/day | as estimated | yes |
| `CLD_ADC` | 0.00236 | L/day | as estimated | yes |
| `CLD_PL` | 3.1 | L/day | as estimated | yes |
| `CLD_lap` | 50 | L/day | as estimated | yes |
| `CLD_pyr` | 50 | L/day | as estimated | yes |
| `CL_ADC` | 0.000186 | L/day | as estimated | yes |
| `CL_PL` | 0.2258 | L/day | as estimated | yes |
| `CL_lap` | 1.6 | L/day | as estimated | yes |
| `CL_pyr` | 2.25 | L/day | as estimated | yes |
| `Cell` | 1e-12 | L | as estimated | yes |
| `Cellsmax` | 2000 | mm^3 | as estimated | yes |
| `E1_0` | 249 | nmol/L | as estimated | yes |
| `E2_0` | 500.4 | nmol/L | as estimated | yes |
| `E2_E2_0` | 385.1 | nmol/L | as estimated | yes |
| `E2_E2p_0` | 600.2 | nmol/L | as estimated | yes |
| `E2_E3_0` | 17.25 | nmol/L | as estimated | yes |
| `E2_E3p_0` | 4.011 | nmol/L | as estimated | yes |
| `E3_0` | 44.83 | nmol/L | as estimated | yes |
| `E4_0` | 3 | nmol/L | as estimated | yes |
| `ERK_0` | 0.947 | nmol/L | as estimated | yes |
| `ERKp_0` | 0.053 | nmol/L | as estimated | yes |
| `PI3K_0` | 0.7366 | nmol/L | as estimated | yes |
| `PI3Kp_0` | 0.2634 | nmol/L | as estimated | yes |
| `PTEN` | 1 | nmol/L | as estimated | yes |
| `Raf_0` | 0.9328 | nmol/L | as estimated | yes |
| `Rafp_0` | 0.0672 | nmol/L | as estimated | yes |
| `Rx` | 1 |  | as estimated | yes |
| `V_cap` | 0.04 | L | as estimated | yes |
| `V_met` | 0.03 | L | as estimated | yes |
| `Vc` | 0.00086 | L | as estimated | yes |
| `Vc_PL` | 0.066 | L | as estimated | yes |
| `Vp_ADC` | 0.001896 | L | as estimated | yes |
| `Vp_PL` | 0.0402 | L | as estimated | yes |
| `Vp_lap` | 0.0139 | L | as estimated | yes |
| `Vp_pyr` | 0.06 | L | as estimated | yes |
| `cells0` | 80 | mm^3 | as estimated | yes |
| `dar0` | 3.5 |  | as estimated | yes |
| `dmax` | 0.012 | 1/day | as estimated | yes |
| `fb_0` | 22.3 | nmol/L | as estimated | yes |
| `k10off` | 43.2 | 1/day | as estimated | yes |
| `k10on` | 3312 | 1/day | as estimated | yes |
| `k11off` | 34.56 | 1/day | as estimated | yes |
| `k11on` | 216 | L/nmol/day | as estimated | yes |
| `k12off` | 1728 | 1/day | as estimated | yes |
| `k12on` | 864 | L/nmol/day | as estimated | yes |
| `k13off` | 432 | 1/day | as estimated | yes |
| `k13on` | 1382 | 1/day | as estimated | yes |
| `k1off` | 489.6 | 1/day | as estimated | yes |
| `k1on` | 88.99 | L/nmol/day | as estimated | yes |
| `k23_cap` | 70 | 1/day | as estimated | yes |
| `k2off` | 1728 | 1/day | as estimated | yes |
| `k2on` | 864 | L/nmol/day | as estimated | yes |
| `k34_cap` | 200 | 1/day | as estimated | yes |
| `k3off` | 28.8 | 1/day | as estimated | yes |
| `k3on` | 100.8 | 1/day | as estimated | yes |
| `k40_cap` | 3000 | 1/day | as estimated | yes |
| `k4off` | 1.872e+05 | 1/day | as estimated | yes |
| `k4on` | 288 | L/nmol/day | as estimated | yes |
| `k5off` | 432 | 1/day | as estimated | yes |
| `k5on` | 691.2 | 1/day | as estimated | yes |
| `k6off` | 1.872e+05 | 1/day | as estimated | yes |
| `k6on` | 144 | L/nmol/day | as estimated | yes |
| `k7off` | 3456 | 1/day | as estimated | yes |
| `k7on` | 806.4 | 1/day | as estimated | yes |
| `k8off` | 777.6 | 1/day | as estimated | yes |
| `k8on` | 509.8 | L/nmol/day | as estimated | yes |
| `k9off` | 288 | 1/day | as estimated | yes |
| `k9on` | 864 | L/nmol/day | as estimated | yes |
| `kE3` | 1 |  | as estimated | yes |
| `ka_cap` | 50 | 1/day | as estimated | yes |
| `ka_lap` | 5.688 | 1/day | as estimated | yes |
| `ka_pyr` | 7.938 | 1/day | as estimated | yes |
| `kcl_ADC_2` | 0.2163 | 1/day/molecule | as estimated | yes |
| `kd1` | 2.592 | 1/day | as estimated | yes |
| `kd12` | 1440 | 1/day | as estimated | yes |
| `kd12p` | 14.4 | 1/day | as estimated | yes |
| `kd2` | 1.872 | 1/day | as estimated | yes |
| `kd22` | 1440 | 1/day | as estimated | yes |
| `kd22p` | 11.52 | 1/day | as estimated | yes |
| `kd23_1` | 1440 | 1/day | as estimated | yes |
| `kd23_2` | 180 | 1/day | as estimated | yes |
| `kd23p_1` | 0.432 | 1/day | as estimated | yes |
| `kd23p_2` | 12.96 | 1/day | as estimated | yes |
| `kd24` | 1440 | 1/day | as estimated | yes |
| `kd24p` | 11.52 | 1/day | as estimated | yes |
| `kd3` | 446.4 | 1/day | as estimated | yes |
| `kd4` | 3.024 | 1/day | as estimated | yes |
| `kdec_ADC_1` | 0.241 | 1/day | as estimated | yes |
| `kdec_ADC_2` | 0.241 | 1/day/molecule | as estimated | yes |
| `kdec_ADC_3` | 0.5357 | 1/day | as estimated | yes |
| `kdec_ADC_4` | 0.5357 | 1/day/molecule | as estimated | yes |
| `kdeg_ADC_1` | 0.9072 | 1/day | as estimated | yes |
| `kdeg_ADC_2` | 0.9072 | 1/day/molecule | as estimated | yes |
| `kfb1` | 1440 | 1/day | as estimated | yes |
| `kfb2` | 1.44 | 1/day | as estimated | yes |
| `kint_ADC` | 2.16 | 1/day | as estimated | yes |
| `km1` | 1000 |  | as estimated | yes |
| `km10` | 4e+04 |  | as estimated | yes |
| `km11` | 10 |  | as estimated | yes |
| `km12` | 1 |  | as estimated | yes |
| `km13` | 1 |  | as estimated | yes |
| `km14` | 0.07 |  | as estimated | yes |
| `km15` | 11 |  | as estimated | yes |
| `km16` | 217 |  | as estimated | yes |
| `km17` | 1 |  | as estimated | yes |
| `km18` | 2 |  | as estimated | yes |
| `km19` | 19 |  | as estimated | yes |
| `km2` | 1000 |  | as estimated | yes |
| `km20` | 2272 |  | as estimated | yes |
| `km21` | 80 |  | as estimated | yes |
| `km22` | 2e+04 |  | as estimated | yes |
| `km23` | 430 |  | as estimated | yes |
| `km24` | 24 |  | as estimated | yes |
| `km25` | 6.199e+04 |  | as estimated | yes |
| `km3` | 5000 |  | as estimated | yes |
| `km4` | 500 |  | as estimated | yes |
| `km5` | 2500 |  | as estimated | yes |
| `km6` | 500 |  | as estimated | yes |
| `km7` | 1.5e+05 |  | as estimated | yes |
| `km8` | 1e+05 |  | as estimated | yes |
| `km9` | 0.5 |  | as estimated | yes |
| `kmE3` | 10 |  | as estimated | yes |
| `koff_ADC` | 0.3312 | 1/day | as estimated | yes |
| `koff_AKT` | 576 | 1/day | as estimated | yes |
| `koff_BTK` | 0.72 | 1/day | as estimated | yes |
| `koff_ERK` | 1.152e+04 | 1/day | as estimated | yes |
| `koff_PI3K` | 4.032e+04 | 1/day | as estimated | yes |
| `koff_Raf` | 1.44e+05 | 1/day | as estimated | yes |
| `kon_ADC` | 8.842 | L/nmol/day | as estimated | yes |
| `kon_AKT` | 1.44e+04 | 1/day | as estimated | yes |
| `kon_BTK` | 1440 | 1/day | as estimated | yes |
| `kon_ERK` | 7.2e+04 | 1/day | as estimated | yes |
| `kon_PI3K` | 1440 | L/nmol/day | as estimated | yes |
| `kon_Raf` | 1440 | L/nmol/day | as estimated | yes |
| `kout_PL` | 0.36 | 1/day | as estimated | yes |
| `kper_PL` | 0 | 1/day | as estimated | yes |
| `ks2` | 1.482e+04 | nmol/L/day | as estimated | yes |
| `ks3` | 6.48e+04 | nmol/L/day | as estimated | yes |
| `n1` | 1 |  | as estimated | yes |
| `n10` | 1 |  | as estimated | yes |
| `n11` | 3 |  | as estimated | yes |
| `n12` | 3 |  | as estimated | yes |
| `n13` | 0.1 |  | as estimated | yes |
| `n14` | 2 |  | as estimated | yes |
| `n15` | 1 |  | as estimated | yes |
| `n16` | 3 |  | as estimated | yes |
| `n17` | 3 |  | as estimated | yes |
| `n18` | 1 |  | as estimated | yes |
| `n19` | 1 |  | as estimated | yes |
| `n2` | 1 |  | as estimated | yes |
| `n20` | 1 |  | as estimated | yes |
| `n21` | 3 |  | as estimated | yes |
| `n22` | 1 |  | as estimated | yes |
| `n23` | 1 |  | as estimated | yes |
| `n24` | 1 |  | as estimated | yes |
| `n25` | 1 |  | as estimated | yes |
| `n3` | 2 |  | as estimated | yes |
| `n4` | 1 |  | as estimated | yes |
| `n5` | 2 |  | as estimated | yes |
| `n6` | 1 |  | as estimated | yes |
| `n7` | 2 |  | as estimated | yes |
| `n8` | 2 |  | as estimated | yes |
| `n9` | 2 |  | as estimated | yes |
| `p1` | 0.04 |  | as estimated | yes |
| `p2` | 0.5 |  | as estimated | yes |
| `p3` | 3.5e-13 | 1/day | as estimated | yes |
| `p4` | 35 |  | as estimated | yes |
| `s0` | 1 | nmol/L | as estimated | yes |
| `umax` | 0.36 | 1/day | as estimated | yes |
| `w1` | 30 |  | as estimated | yes |
| `w10` | 40 |  | as estimated | yes |
| `w11` | 0.5 |  | as estimated | yes |
| `w12` | 8 |  | as estimated | yes |
| `w13` | 1 |  | as estimated | yes |
| `w14` | 50 | not stated | as estimated | yes |
| `w15` | 120 | not stated | as estimated | yes |
| `w16` | 9 |  | as estimated | yes |
| `w17` | 0.001 |  | as estimated | yes |
| `w2` | 0.01 |  | as estimated | yes |
| `w3` | 1 |  | as estimated | yes |
| `w4` | 8 |  | as estimated | yes |
| `w5` | 100 |  | as estimated | yes |
| `w6` | 30 |  | as estimated | yes |
| `w7` | 0.01 |  | as estimated | yes |
| `w8` | 0.3 |  | as estimated | yes |
| `w9` | 2 |  | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states adc_central, mab_central, adc_peripheral, mab_peripheral, pl_central, pl_peripheral, dar, cap_depot …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Zhou_2024_HER2breastCancer_qsp (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcapecitabine%5D%20Capecitabine_Zhou2024_nlmixr2lib_her2breastcancer_qsp&amp;body=Drug%3A%20capecitabine%0ARecord%3A%20Capecitabine_Zhou2024_nlmixr2lib_her2breastcancer_qsp%0APaper%3A%20Zhou_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_capecitabine%2FCapecitabine_Zhou2024_nlmixr2lib_her2breastcancer_qsp%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
