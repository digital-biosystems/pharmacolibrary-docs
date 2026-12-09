<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;R03D&quot;,&quot;href&quot;:&quot;atc/R03D.md&quot;},{&quot;label&quot;:&quot;theophylline&quot;,&quot;href&quot;:&quot;drugs/drug_theophylline/&quot;},{&quot;label&quot;:&quot;Navid_2016 \u00b7 nlmixr2lib_pbpk&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Theophylline_Rohleff2025_nlmixr2lib&quot;,&quot;label&quot;:&quot;Rohleff_2025_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_theophylline/Theophylline_Rohleff2025_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Theophylline_Rovei1982_nlmixr2lib&quot;,&quot;label&quot;:&quot;Rovei_1982_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_theophylline/Theophylline_Rovei1982_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Theophylline_Suda2008_nlmixr2lib&quot;,&quot;label&quot;:&quot;Suda_2008_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_theophylline/Theophylline_Suda2008_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Theophylline_elDesoky1997_nlmixr2lib_pediatric_asthma&quot;,&quot;label&quot;:&quot;elDesoky_1997_nlmixr2lib_pediatric_asthma&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_theophylline/Theophylline_elDesoky1997_nlmixr2lib_pediatric_asthma.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Theophylline_Kim2011_reference&quot;,&quot;label&quot;:&quot;Kim_2011_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_theophylline/Theophylline_Kim2011_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# theophylline — `Theophylline_Navid2016_nlmixr2lib_pbpk`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="theophylline" model-id="Theophylline_Navid2016_nlmixr2lib_pbpk" status="needs_review" stale="false" population="" measured-compound="theophylline" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Navid_2016)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Navid_2016_theophylline_pbpk`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Navid_2016_theophylline_pbpk.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at BODYFAT_PCT = None, HEPFUNC_REL = None, RENALFUNC_REL = None, SEXF = 0, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** healthy adults; theophylline is indicated for obstructive airway disease · condition healthy adults; theophylline is indicated for obstructive airway disease.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 148 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Navid_2016_theophylline_pbpk` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `bodyfat_ref_female` | 37.5 | % | as estimated | yes |
| `bodyfat_ref_male` | 24.93 | % | as estimated | yes |
| `bp_caf` | 1 |  | as estimated | yes |
| `bp_cip` | 1 |  | as estimated | yes |
| `bp_px` | 1 |  | as estimated | yes |
| `bp_thp` | 1 |  | as estimated | yes |
| `eren_caf` | 0.008 |  | as estimated | yes |
| `eren_cip` | 0.39 |  | as estimated | yes |
| `eren_px` | 0.008 |  | as estimated | yes |
| `eren_thp` | 0.004 |  | as estimated | yes |
| `fabs_cip` | 0.7 |  | as estimated | yes |
| `ka_limit_mult` | 100 |  | as estimated | yes |
| `km_caf_px_1a2` | 0.00019 | mmol/mL | as estimated | yes |
| `km_caf_ta_1a2` | 0.00027 | mmol/mL | as estimated | yes |
| `km_caf_ta_2e1` | 0.001 | mmol/mL | as estimated | yes |
| `km_caf_ta_3a4` | 0.046 | mmol/mL | as estimated | yes |
| `km_caf_tb_1a2` | 0.00016 | mmol/mL | as estimated | yes |
| `km_caf_tb_2e1` | 0.0014 | mmol/mL | as estimated | yes |
| `km_caf_thp_1a2` | 0.00025 | mmol/mL | as estimated | yes |
| `km_caf_thp_2e1` | 0.00084 | mmol/mL | as estimated | yes |
| `km_cip_1a2` | 4.6e-06 | mmol/mL | as estimated | yes |
| `km_cip_3a4_inhib` | 5.1e-05 | mmol/mL | as estimated | yes |
| `km_px_1a2` | 0.00017 | mmol/mL | as estimated | yes |
| `km_thp_13u_1a2` | 0.00062 | mmol/mL | as estimated | yes |
| `km_thp_13u_2e1` | 0.015 | mmol/mL | as estimated | yes |
| `km_thp_1mx_1a2` | 2.8e-05 | mmol/mL | as estimated | yes |
| `km_thp_3mx_1a2` | 1.3e-05 | mmol/mL | as estimated | yes |
| `lkp_adipose_caf` | 0.13 |  | log (shown back-transformed) | yes |
| `lkp_adipose_cip` | 0.25 |  | log (shown back-transformed) | yes |
| `lkp_adipose_px` | 0.22 |  | log (shown back-transformed) | yes |
| `lkp_adipose_thp` | 0.088 |  | log (shown back-transformed) | yes |
| `lkp_bone_caf` | 0.29 |  | log (shown back-transformed) | yes |
| `lkp_bone_cip` | 0.36 |  | log (shown back-transformed) | yes |
| `lkp_bone_px` | 0.47 |  | log (shown back-transformed) | yes |
| `lkp_bone_thp` | 0.33 |  | log (shown back-transformed) | yes |
| `lkp_brain_caf` | 0.49 |  | log (shown back-transformed) | yes |
| `lkp_brain_cip` | 0.64 |  | log (shown back-transformed) | yes |
| `lkp_brain_px` | 0.83 |  | log (shown back-transformed) | yes |
| `lkp_brain_thp` | 0.59 |  | log (shown back-transformed) | yes |
| `lkp_gut_caf` | 0.44 |  | log (shown back-transformed) | yes |
| `lkp_gut_cip` | 0.59 |  | log (shown back-transformed) | yes |
| `lkp_gut_px` | 0.74 |  | log (shown back-transformed) | yes |
| `lkp_gut_thp` | 0.52 |  | log (shown back-transformed) | yes |
| `lkp_heart_caf` | 0.44 |  | log (shown back-transformed) | yes |
| `lkp_heart_cip` | 0.62 |  | log (shown back-transformed) | yes |
| `lkp_heart_px` | 0.76 |  | log (shown back-transformed) | yes |
| `lkp_heart_thp` | 0.52 |  | log (shown back-transformed) | yes |
| `lkp_kidney_caf` | 0.46 |  | log (shown back-transformed) | yes |
| `lkp_kidney_cip` | 0.64 |  | log (shown back-transformed) | yes |
| `lkp_kidney_px` | 0.79 |  | log (shown back-transformed) | yes |
| `lkp_kidney_thp` | 0.55 |  | log (shown back-transformed) | yes |
| `lkp_liver_caf` | 0.46 |  | log (shown back-transformed) | yes |
| `lkp_liver_cip` | 0.62 |  | log (shown back-transformed) | yes |
| `lkp_liver_px` | 0.77 |  | log (shown back-transformed) | yes |
| `lkp_liver_thp` | 0.53 |  | log (shown back-transformed) | yes |
| `lkp_lung_caf` | 0.47 |  | log (shown back-transformed) | yes |
| `lkp_lung_cip` | 0.66 |  | log (shown back-transformed) | yes |
| `lkp_lung_px` | 0.8 |  | log (shown back-transformed) | yes |
| `lkp_lung_thp` | 0.55 |  | log (shown back-transformed) | yes |
| `lkp_muscle_caf` | 0.45 |  | log (shown back-transformed) | yes |
| `lkp_muscle_cip` | 0.61 |  | log (shown back-transformed) | yes |
| `lkp_muscle_px` | 0.76 |  | log (shown back-transformed) | yes |
| `lkp_muscle_thp` | 0.53 |  | log (shown back-transformed) | yes |
| `lkp_other_caf` | 0.6 |  | log (shown back-transformed) | yes |
| `lkp_other_cip` | 1 |  | log (shown back-transformed) | yes |
| `lkp_other_px` | 1 |  | log (shown back-transformed) | yes |
| `lkp_other_thp` | 0.8 |  | log (shown back-transformed) | yes |
| `lkp_skin_caf` | 0.43 |  | log (shown back-transformed) | yes |
| `lkp_skin_cip` | 0.58 |  | log (shown back-transformed) | yes |
| `lkp_skin_px` | 0.73 |  | log (shown back-transformed) | yes |
| `lkp_skin_thp` | 0.51 |  | log (shown back-transformed) | yes |
| `lkp_spleen_caf` | 0.47 |  | log (shown back-transformed) | yes |
| `lkp_spleen_cip` | 0.64 |  | log (shown back-transformed) | yes |
| `lkp_spleen_px` | 0.8 |  | log (shown back-transformed) | yes |
| `lkp_spleen_thp` | 0.55 |  | log (shown back-transformed) | yes |
| `mw_caf` | 194.2 | g/mol | as estimated | yes |
| `mw_cip` | 331.3 | g/mol | as estimated | yes |
| `mw_px` | 180.2 | g/mol | as estimated | yes |
| `mw_thp` | 180.2 | g/mol | as estimated | yes |
| `nsi` | 7 | count | as estimated | yes |
| `q_adipose_female` | 501.5 | mL/min | as estimated | yes |
| `q_adipose_male` | 325 | mL/min | as estimated | yes |
| `q_bone_female` | 295 | mL/min | as estimated | yes |
| `q_bone_male` | 325 | mL/min | as estimated | yes |
| `q_brain_female` | 708 | mL/min | as estimated | yes |
| `q_brain_male` | 780 | mL/min | as estimated | yes |
| `q_gut_female` | 1003 | mL/min | as estimated | yes |
| `q_gut_male` | 975 | mL/min | as estimated | yes |
| `q_heart_female` | 295 | mL/min | as estimated | yes |
| `q_heart_male` | 260 | mL/min | as estimated | yes |
| `q_kidney_female` | 1003 | mL/min | as estimated | yes |
| `q_kidney_male` | 1235 | mL/min | as estimated | yes |
| `q_liver_female` | 1593 | mL/min | as estimated | yes |
| `q_liver_male` | 1658 | mL/min | as estimated | yes |
| `q_lung_female` | 5900 | mL/min | as estimated | yes |
| `q_lung_male` | 6500 | mL/min | as estimated | yes |
| `q_muscle_female` | 708 | mL/min | as estimated | yes |
| `q_muscle_male` | 1105 | mL/min | as estimated | yes |
| `q_other_female` | 501.5 | mL/min | as estimated | yes |
| `q_other_male` | 487.5 | mL/min | as estimated | yes |
| `q_skin_female` | 295 | mL/min | as estimated | yes |
| `q_skin_male` | 325 | mL/min | as estimated | yes |
| `q_spleen_female` | 177 | mL/min | as estimated | yes |
| `q_spleen_male` | 195 | mL/min | as estimated | yes |
| `tge` | 30 | min | as estimated | yes |
| `tsi` | 199 | min | as estimated | yes |
| `v_adipose_female` | 2.25e+04 | mL | as estimated | yes |
| `v_adipose_male` | 1.82e+04 | mL | as estimated | yes |
| `v_arterial_female` | 1367 | mL | as estimated | yes |
| `v_arterial_male` | 1867 | mL | as estimated | yes |
| `v_bone_female` | 4000 | mL | as estimated | yes |
| `v_bone_male` | 5500 | mL | as estimated | yes |
| `v_brain_female` | 1300 | mL | as estimated | yes |
| `v_brain_male` | 1450 | mL | as estimated | yes |
| `v_gut_female` | 1930 | mL | as estimated | yes |
| `v_gut_male` | 2070 | mL | as estimated | yes |
| `v_heart_female` | 250 | mL | as estimated | yes |
| `v_heart_male` | 330 | mL | as estimated | yes |
| `v_kidney_female` | 275 | mL | as estimated | yes |
| `v_kidney_male` | 310 | mL | as estimated | yes |
| `v_liver_female` | 1400 | mL | as estimated | yes |
| `v_liver_male` | 1800 | mL | as estimated | yes |
| `v_lung_female` | 420 | mL | as estimated | yes |
| `v_lung_male` | 500 | mL | as estimated | yes |
| `v_muscle_female` | 1.75e+04 | mL | as estimated | yes |
| `v_muscle_male` | 2.9e+04 | mL | as estimated | yes |
| `v_other_female` | 3895 | mL | as estimated | yes |
| `v_other_male` | 4790 | mL | as estimated | yes |
| `v_skin_female` | 2300 | mL | as estimated | yes |
| `v_skin_male` | 3300 | mL | as estimated | yes |
| `v_spleen_female` | 130 | mL | as estimated | yes |
| `v_spleen_male` | 150 | mL | as estimated | yes |
| `v_venous_female` | 2733 | mL | as estimated | yes |
| `v_venous_male` | 3733 | mL | as estimated | yes |
| `vmax_caf_px_1a2` | 8.4e-06 | M/min | as estimated | yes |
| `vmax_caf_ta_1a2` | 5.4e-07 | M/min | as estimated | yes |
| `vmax_caf_ta_2e1` | 4.3e-07 | M/min | as estimated | yes |
| `vmax_caf_ta_3a4` | 1.7e-05 | M/min | as estimated | yes |
| `vmax_caf_tb_1a2` | 8.3e-07 | M/min | as estimated | yes |
| `vmax_caf_tb_2e1` | 7e-08 | M/min | as estimated | yes |
| `vmax_caf_thp_1a2` | 3.1e-07 | M/min | as estimated | yes |
| `vmax_caf_thp_2e1` | 5.2e-08 | M/min | as estimated | yes |
| `vmax_cip_1a2` | 8e-07 | M/min | as estimated | yes |
| `vmax_px_1a2` | 1.3e-05 | M/min | as estimated | yes |
| `vmax_thp_13u_1a2` | 5e-06 | M/min | as estimated | yes |
| `vmax_thp_13u_2e1` | 6e-05 | M/min | as estimated | yes |
| `vmax_thp_1mx_1a2` | 3.4e-07 | M/min | as estimated | yes |
| `vmax_thp_3mx_1a2` | 1.6e-07 | M/min | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states stomach_thp, transit1_thp, transit2_thp, transit3_thp, transit4_thp, transit5_thp, transit6_thp, transit7_thp …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no reference value for covariates BODYFAT_PCT, HEPFUNC_REL, RENALFUNC_REL), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Navid_2016_theophylline_pbpk (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btheophylline%5D%20Theophylline_Navid2016_nlmixr2lib_pbpk&amp;body=Drug%3A%20theophylline%0ARecord%3A%20Theophylline_Navid2016_nlmixr2lib_pbpk%0APaper%3A%20Navid_2016%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_theophylline%2FTheophylline_Navid2016_nlmixr2lib_pbpk%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
