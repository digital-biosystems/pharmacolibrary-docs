<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C03D&quot;,&quot;href&quot;:&quot;atc/C03D.md&quot;},{&quot;label&quot;:&quot;spironolactone&quot;,&quot;href&quot;:&quot;drugs/drug_spironolactone/&quot;},{&quot;label&quot;:&quot;Meid_2024 \u00b7 nlmixr2lib_qsp&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# spironolactone — `Spironolactone_Meid2024_nlmixr2lib_qsp`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="spironolactone" model-id="Spironolactone_Meid2024_nlmixr2lib_qsp" status="needs_review" stale="false" population="" measured-compound="spironolactone" parameterization="apparent" topology="manual_model_class"></div>

## Citation
not matched (stem Meid_2024)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Meid_2024_spironolactone_qsp`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Meid_2024_spironolactone_qsp.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at CRCL = 100, SOD = None, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Hospitalised adults newly initiating spironolactone at a German tertiary-care hospital (Heidelberg University Hospital, 2500 beds, 17 wards), admitted 1 January - 31 March 2023. Median length of stay 10.2 days. Comorbidities (Elixhauser): congestive heart failure 67%, cardiac arrhythmias 56%, uncomp · condition Hospitalised adults newly initiating spironolactone at a German tertiary-care hospital (Heidelberg University Hospital, 2500 beds, 17 wards), admitted 1 January - 31 March 2023. Median length of stay 10.2 days. Comorbidities (Elixhauser): congestive heart failure 67%, cardiac arrhythmias 56%, uncomp · n = 9.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 57 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Meid_2024_spironolactone_qsp` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `aldo_ksec_scale` | 103.5 | not stated | as estimated | yes |  |
| `baseline_k_luminal_permeability` | 2.494e-05 | cm/min | as estimated | yes |  |
| `basolateral_potential_difference` | -78.2 | mV | as estimated | yes |  |
| `ccd_diameter` | 0.0025 | cm | as estimated | yes |  |
| `ccd_length` | 0.2 | cm | as estimated | yes |  |
| `ccd_volume` | 9.817e-07 | mL | as estimated | yes |  |
| `ccd_water_reabs_fraction` | 0.75 |  | as estimated | yes |  |
| `cl_spiro` | 8.076 | L/min | as estimated | yes |  |
| `cnt_diameter` | 0.0024 | cm | as estimated | yes |  |
| `cnt_length` | 0.4 | cm | as estimated | yes |  |
| `cnt_volume` | 1.81e-06 | mL | as estimated | yes |  |
| `cnt_water_reabs_fraction` | 0.7 |  | as estimated | yes |  |
| `dct_diameter` | 0.0015 | cm | as estimated | yes |  |
| `dct_length` | 0.5 | cm | as estimated | yes |  |
| `dct_volume` | 8.836e-07 | mL | as estimated | yes |  |
| `ec50_spiro` | 1.83 | ng/mL | as estimated | yes |  |
| `emax_spiro` | 0.9978 |  | as estimated | yes |  |
| `faraday` | 97 | not stated | as estimated | yes |  |
| `gfr_ref` | 125 | mL/min | as estimated | yes |  |
| `hyperaldo` | 0 | not stated | as estimated | yes |  |
| `j_na_active_max` | 0.0001466 |  | as estimated | yes |  |
| `k_basolateral_permeability` | 3.43e-05 | cm/min | as estimated | yes |  |
| `k_reabsorption_mcd_rate0` | 7.293e-09 | mEq/min | as estimated | yes |  |
| `ka_spiro` | 0.01524 | 1/min | as estimated | yes |  |
| `kinfusion` | 0 | mEq/min | as estimated | yes |  |
| `koff_mra` | 3.404 | 1/min | as estimated | yes |  |
| `lcl_canrenone` | 0.2225 | L/min | log (shown back-transformed) | yes |  |
| `lkin` | 0.08 | mEq/min | log (shown back-transformed) |  | 80 |
| `lmr` | 1 |  | log (shown back-transformed) |  | 80 |
| `lnain` | 0.06944 | mEq/min | log (shown back-transformed) |  | 5.2 |
| `lq_canrenone` | 0.1103 | L/min | log (shown back-transformed) | yes |  |
| `luminal_potential_difference` | -18.4 | mV | as estimated | yes |  |
| `lv_ecf` | 1.5e+04 | mL | log (shown back-transformed) |  | 18 |
| `m_k_aldo` | 951.2 | mL/mEq | as estimated | yes |  |
| `m_na_aldo` | 15.57 | min/mEq | as estimated | yes |  |
| `m_na_mcd` | 0.6977 |  | as estimated | yes |  |
| `m_plasmak_mcd` | 8.83e-07 |  | as estimated | yes |  |
| `nephrons_ref` | 2e+06 | count | as estimated | yes |  |
| `nom_intracellular_k_conc` | 150 | mEq/L | as estimated | yes |  |
| `norm_aldo` | 0.49 | not stated | as estimated | yes |  |
| `norm_na_intake` | 0.06944 | mEq/min | as estimated | yes |  |
| `norm_na_reabsorption_mcd` | 0.625 | mEq/min | as estimated | yes |  |
| `norm_plasma_k` | 0.0042 | mEq/mL | as estimated | yes |  |
| `principal_cell_intracellular_na` | 0.008 | mEq/mL | as estimated | yes |  |
| `principal_fraction_ccd` | 0.75 |  | as estimated | yes |  |
| `principal_fraction_cnt` | 0.6 |  | as estimated | yes |  |
| `q_k_intracellular` | 465.9 | mL/min | as estimated | yes |  |
| `rgas` | 8.315 |  | as estimated | yes |  |
| `spiro_fmetabolized` | 0.1931 |  | as estimated | yes |  |
| `sv_ccd` | 0.004 | 1/cm | as estimated | yes |  |
| `sv_cnt` | 0.006 | 1/cm | as estimated | yes |  |
| `sv_dct` | 0.0075 | 1/cm | as estimated | yes |  |
| `tkelvin` | 310.6 | K | as estimated | yes |  |
| `v1_spiro` | 7.157 | L | as estimated | yes |  |
| `v2_canrenone` | 8.021 | L | as estimated | yes |  |
| `v_canrenone` | 70.47 | L | as estimated | yes |  |
| `v_ic` | 2.5e+04 | mL | as estimated | yes |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states transit1, transit2, k_ecf, intracellular_k, dct_luminal_k_amount, cnt_luminal_k_amount, ccd_luminal_k_amount, dct_cell_k_conc …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no reference value for covariates SOD), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Meid_2024_spironolactone_qsp (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bspironolactone%5D%20Spironolactone_Meid2024_nlmixr2lib_qsp&amp;body=Drug%3A%20spironolactone%0ARecord%3A%20Spironolactone_Meid2024_nlmixr2lib_qsp%0APaper%3A%20Meid_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_spironolactone%2FSpironolactone_Meid2024_nlmixr2lib_qsp%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
