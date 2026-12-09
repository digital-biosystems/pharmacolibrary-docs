<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01C&quot;,&quot;href&quot;:&quot;atc/L01C.md&quot;},{&quot;label&quot;:&quot;paclitaxel&quot;,&quot;href&quot;:&quot;drugs/drug_paclitaxel/&quot;},{&quot;label&quot;:&quot;Ibrahim_2026 \u00b7 nlmixr2lib_rodent&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Paclitaxel_He2022_nlmixr2lib&quot;,&quot;label&quot;:&quot;He_2022_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_paclitaxel/Paclitaxel_He2022_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Paclitaxel_Zhou2020_nlmixr2lib&quot;,&quot;label&quot;:&quot;Zhou_2020_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_paclitaxel/Paclitaxel_Zhou2020_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Paclitaxel_De2026_reference&quot;,&quot;label&quot;:&quot;De_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_paclitaxel/Paclitaxel_De2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Paclitaxel_He2022_reference&quot;,&quot;label&quot;:&quot;He_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_paclitaxel/Paclitaxel_He2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Sun_2025_CIPN8&quot;,&quot;label&quot;:&quot;Sun_2025 \u00b7 CIPN8&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_paclitaxel/pd_Sun_2025_CIPN8.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Molins_2018_ACoP_cell_growth_inhibition&quot;,&quot;label&quot;:&quot;Molins_2018_ACoP \u00b7 cell growth inhibition&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_paclitaxel/pd_Molins_2018_ACoP_cell_growth_inhibition.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# paclitaxel — `Paclitaxel_Ibrahim2026_nlmixr2lib_rodent`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="paclitaxel" model-id="Paclitaxel_Ibrahim2026_nlmixr2lib_rodent" status="needs_review" stale="false" population="" measured-compound="paclitaxel" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Ibrahim_2026)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Ibrahim_2026_paclitaxel_rodent`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Ibrahim_2026_paclitaxel_rodent.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at SPECIES_MOUSE = 0, WT = 0.3, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** healthy (paclitaxel-induced peripheral neurotoxicity models) · condition healthy (paclitaxel-induced peripheral neurotoxicity models) · n = 73.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 54 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Ibrahim_2026_paclitaxel_rodent` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `bl_nfl_brain` | 4.3e+05 | pg/mL | as estimated | yes |
| `bl_nfl_pns` | 5.387e+08 | pg/mL | as estimated | yes |
| `bslope_crel` | 4.46 | L/mL | as estimated | yes |
| `fcrel` | 0.5252 |  | as estimated |  |
| `fecf_brain` | 0.2 | mL/g | as estimated | yes |
| `fecf_drg` | 0.2 | mL/g | as estimated | yes |
| `fecf_pn` | 0.5 | mL/g | as estimated | yes |
| `ficf_brain` | 0.8 | mL/g | as estimated | yes |
| `ficf_drg` | 0.8 | mL/g | as estimated | yes |
| `ficf_pn` | 0.5 | mL/g | as estimated | yes |
| `fu` | 0.069 |  | as estimated | yes |
| `kd_brain` | 4.208 | ug/L | as estimated | yes |
| `kout_nfl_serum` | 10.1 | 1/day | as estimated | yes |
| `kpuu_brain` | 0.032 |  | as estimated | yes |
| `kpuu_drg` | 4.25 |  | as estimated | yes |
| `kpuu_pn` | 4.48 |  | as estimated | yes |
| `kpuucell_brain` | 11.2 |  | as estimated | yes |
| `kpuucell_drg` | 1.45 |  | as estimated | yes |
| `kpuucell_pn` | 0.55 |  | as estimated | yes |
| `lauc50` | 97.91 | mg*h/L | log (shown back-transformed) |  |
| `lbl_nfl_csf` | 222.5 | pg/mL | log (shown back-transformed) |  |
| `lbl_nfl_serum` | 17.64 | pg/mL | log (shown back-transformed) |  |
| `lbmax_brain` | 0.02591 | mg/L | log (shown back-transformed) |  |
| `lbmax_drg` | 0.2867 | mg/L | log (shown back-transformed) |  |
| `lbmax_max` | 14.94 |  | log (shown back-transformed) |  |
| `lbmax_pn` | 0.1443 | mg/L | log (shown back-transformed) |  |
| `lcl` | 1.073 | L/h | log (shown back-transformed) |  |
| `lclout_brain` | 23.69 | uL/h | log (shown back-transformed) |  |
| `lclout_drg` | 0.577 | uL/h | log (shown back-transformed) |  |
| `lclout_pn` | 772.5 | uL/h | log (shown back-transformed) |  |
| `lhill` | 2.755 |  | log (shown back-transformed) |  |
| `lkd` | 0.3527 | ug/L | log (shown back-transformed) |  |
| `lkm_crel` | 2.57 | mL/L | log (shown back-transformed) | yes |
| `lkmt` | 0.1009 | ug/L | log (shown back-transformed) |  |
| `lq` | 16.82 | L/h | log (shown back-transformed) |  |
| `lq2_crel` | 0.479 | L/h | log (shown back-transformed) | yes |
| `lq_brain` | 6.467 | uL/h | log (shown back-transformed) |  |
| `lq_crel` | 1.17 | L/h | log (shown back-transformed) | yes |
| `lslp_nfl` | 0.029 |  | log (shown back-transformed) |  |
| `ltmax` | 0.5473 | mg/h | log (shown back-transformed) |  |
| `lvc` | 0.559 | L | log (shown back-transformed) |  |
| `lvc_crel` | 4.54 | L | log (shown back-transformed) | yes |
| `lvmax_crel` | 0.175 | mL/h | log (shown back-transformed) |  |
| `lvp` | 7.492 | L | log (shown back-transformed) |  |
| `lvp2_crel` | 3.53 | L | log (shown back-transformed) | yes |
| `lvp_brain` | 3.226 | mL | log (shown back-transformed) |  |
| `lvp_crel` | 1.32 | L | log (shown back-transformed) | yes |
| `slp_bmax_pn` | 0.01937 |  | as estimated |  |
| `v_csf` | 0.25 | mL | as estimated | yes |
| `v_serum` | 5 | mL | as estimated | yes |
| `wt_brain_mouse` | 0.4 | g | as estimated | yes |
| `wt_brain_rat` | 1.8 | g | as estimated | yes |
| `wt_drg` | 40 | mg | as estimated | yes |
| `wt_pn` | 2781 | mg | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states crel_central, crel_peripheral1, crel_peripheral2, auc_central, ecf_drg, ecf_pn, brain_ecf, brain_ecf2 …), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Ibrahim_2026_paclitaxel_rodent (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpaclitaxel%5D%20Paclitaxel_Ibrahim2026_nlmixr2lib_rodent&amp;body=Drug%3A%20paclitaxel%0ARecord%3A%20Paclitaxel_Ibrahim2026_nlmixr2lib_rodent%0APaper%3A%20Ibrahim_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_paclitaxel%2FPaclitaxel_Ibrahim2026_nlmixr2lib_rodent%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
