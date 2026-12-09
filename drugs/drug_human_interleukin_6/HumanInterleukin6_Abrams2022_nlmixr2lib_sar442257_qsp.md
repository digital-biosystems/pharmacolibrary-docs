<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Human interleukin-6&quot;,&quot;href&quot;:&quot;drugs/drug_human_interleukin_6/&quot;},{&quot;label&quot;:&quot;Abrams_2022 \u00b7 nlmixr2lib_sar442257_qsp&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Human interleukin-6 — `HumanInterleukin6_Abrams2022_nlmixr2lib_sar442257_qsp`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="Human interleukin-6" model-id="HumanInterleukin6_Abrams2022_nlmixr2lib_sar442257_qsp" status="needs_review" stale="false" population="" measured-compound="human interleukin-6" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Abrams_2022)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Abrams_2022_sar442257_qsp`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Abrams_2022_sar442257_qsp.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Relapsed and refractory multiple myeloma (in vitro representation) · condition Relapsed and refractory multiple myeloma (in vitro representation) · n = Not applicable: the model was calibrated.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 96 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Abrams_2022_sar442257_qsp` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed |
|---|---|---|---|---|
| `Br_perS` | 14.2 |  | as estimated | yes |
| `CD28per_CD4` | 1.9e+04 | molecules/cell | as estimated | yes |
| `CD28per_CD8` | 1.25e+04 | molecules/cell | as estimated | yes |
| `CD28per_MM` | 5e+04 | molecules/cell | as estimated | yes |
| `CD28per_TRGT` | 0 | molecules/cell | as estimated | yes |
| `CD38per_MM` | 2.3e+04 | molecules/cell | as estimated | yes |
| `CD38per_TRGT` | 3320 | molecules/cell | as estimated | yes |
| `CD3per_CD4` | 1.24e+05 | molecules/cell | as estimated | yes |
| `CD3per_CD8` | 1.24e+05 | molecules/cell | as estimated | yes |
| `CD4_A_0` | 1.049e+04 | cells | as estimated | yes |
| `CD4_EM_0` | 1.049e+04 | cells | as estimated | yes |
| `CD4_N_0` | 1.049e+04 | cells | as estimated | yes |
| `CD8_A_0` | 2.027e+04 | cells | as estimated | yes |
| `CD8_EM_0` | 2.027e+04 | cells | as estimated | yes |
| `CD8_N_0` | 2.027e+04 | cells | as estimated | yes |
| `C_M_MM` | 1e+06 | cells | as estimated | yes |
| `E` | 1 | molecules | as estimated | yes |
| `EC50_CD28` | 0.0137 |  | as estimated | yes |
| `EC50_CD3` | 0.0169 |  | as estimated | yes |
| `MM_0` | 2.541e+06 | cells | as estimated | yes |
| `TRGT_0` | 4.96e+06 | cells | as estimated | yes |
| `Vol` | 0.0002 | L | as estimated | yes |
| `bl_CD4_A` | 211 | cells | as estimated | yes |
| `bl_CD4_EM` | 3110 | cells | as estimated | yes |
| `bl_CD4_N` | 1.2e+04 | cells | as estimated | yes |
| `bl_CD8_A` | 236 | cells | as estimated | yes |
| `bl_CD8_EM` | 8120 | cells | as estimated | yes |
| `bl_CD8_N` | 1.55e+04 | cells | as estimated | yes |
| `bl_MM` | 3920 | cells | as estimated | yes |
| `bl_TRGT` | 2.9e+04 | cells | as estimated | yes |
| `bl_sCD38` | 4.96e+06 | molecules | as estimated | yes |
| `kDis` | 0.000268 | 1/h | as estimated | yes |
| `kact_EM` | 2.14 | 1/h | as estimated | yes |
| `kact_N` | 101 | 1/h | as estimated | yes |
| `kcoll` | 82.7 |  | as estimated | yes |
| `kdeg_CD4_A` | 0.01 | 1/h | as estimated | yes |
| `kdeg_CD4_EM` | 0.0076 | 1/h | as estimated | yes |
| `kdeg_CD4_N` | 0.0085 | 1/h | as estimated | yes |
| `kdeg_CD8_A` | 0.051 | 1/h | as estimated | yes |
| `kdeg_CD8_EM` | 0.0076 | 1/h | as estimated | yes |
| `kdeg_CD8_N` | 0.0064 | 1/h | as estimated | yes |
| `kdeg_IFNg` | 0 | 1/h | as estimated | yes |
| `kdeg_IL10` | 0 | 1/h | as estimated | yes |
| `kdeg_IL6` | 0 | 1/h | as estimated | yes |
| `kdeg_MM` | 0.0025 | 1/h | as estimated | yes |
| `kdeg_TNFa` | 0 | 1/h | as estimated | yes |
| `kdeg_TRGT` | 0.0036 | 1/h | as estimated | yes |
| `kdeg_sCD38` | 0 | 1/h | as estimated | yes |
| `kkillMM_CD4` | 6.427 | 1/h | as estimated | yes |
| `kkillMM_CD8` | 64.27 | 1/h | as estimated | yes |
| `kkillTRGT_CD4` | 3.71e-06 | 1/h | as estimated | yes |
| `kkillTRGT_CD8` | 0.000117 | 1/h | as estimated | yes |
| `kmut_SYN` | 14.27 | 1/h | as estimated | yes |
| `koff_CD28` | 0.7344 | 1/h | as estimated | yes |
| `koff_CD3` | 1.652 | 1/h | as estimated | yes |
| `koff_CD38` | 7.2 | 1/h | as estimated | yes |
| `kon_CD28` | 2.8e-12 |  | as estimated | yes |
| `kon_CD3` | 6.7e-13 |  | as estimated | yes |
| `kon_CD38` | 1.36e-11 |  | as estimated | yes |
| `kpr_CD4` | 0.0099 | 1/h | as estimated | yes |
| `kpr_CD8` | 0.0452 | 1/h | as estimated | yes |
| `kpr_MM` | 0.0001 | 1/h | as estimated | yes |
| `kprod_CD4_A_IFNg` | 1.32e+04 | molecules/cell/h | as estimated | yes |
| `kprod_CD4_A_IL10` | 0 | molecules/cell/h | as estimated | yes |
| `kprod_CD4_A_IL6` | 566.4 | molecules/cell/h | as estimated | yes |
| `kprod_CD4_A_TNFa` | 1940 | molecules/cell/h | as estimated | yes |
| `kprod_CD4_EM_IFNg` | 0 | molecules/cell/h | as estimated | yes |
| `kprod_CD4_EM_IL10` | 0 | molecules/cell/h | as estimated | yes |
| `kprod_CD4_EM_IL6` | 0 | molecules/cell/h | as estimated | yes |
| `kprod_CD4_EM_TNFa` | 0 | molecules/cell/h | as estimated | yes |
| `kprod_CD4_N_IFNg` | 0 | molecules/cell/h | as estimated | yes |
| `kprod_CD4_N_IL10` | 0 | molecules/cell/h | as estimated | yes |
| `kprod_CD4_N_IL6` | 0 | molecules/cell/h | as estimated | yes |
| `kprod_CD4_N_TNFa` | 0 | molecules/cell/h | as estimated | yes |
| `kprod_CD8_A_IFNg` | 1560 | molecules/cell/h | as estimated | yes |
| `kprod_CD8_A_IL10` | 0 | molecules/cell/h | as estimated | yes |
| `kprod_CD8_A_IL6` | 896.2 | molecules/cell/h | as estimated | yes |
| `kprod_CD8_A_TNFa` | 147.4 | molecules/cell/h | as estimated | yes |
| `kprod_CD8_EM_IFNg` | 0 | molecules/cell/h | as estimated | yes |
| `kprod_CD8_EM_IL10` | 0 | molecules/cell/h | as estimated | yes |
| `kprod_CD8_EM_IL6` | 0 | molecules/cell/h | as estimated | yes |
| `kprod_CD8_EM_TNFa` | 0 | molecules/cell/h | as estimated | yes |
| `kprod_CD8_N_IFNg` | 0 | molecules/cell/h | as estimated | yes |
| `kprod_CD8_N_IL10` | 0 | molecules/cell/h | as estimated | yes |
| `kprod_CD8_N_IL6` | 0 | molecules/cell/h | as estimated | yes |
| `kprod_CD8_N_TNFa` | 0 | molecules/cell/h | as estimated | yes |
| `kprod_TRGT_IFNg` | 0 | molecules/cell/h | as estimated | yes |
| `kprod_TRGT_IL10` | 4.42e+04 | molecules/cell/h | as estimated | yes |
| `kprod_TRGT_IL6` | 3.07e+04 | molecules/cell/h | as estimated | yes |
| `kprod_TRGT_TNFa` | 0 | molecules/cell/h | as estimated | yes |
| `kshedMM_s38` | 0.005 | 1/h | as estimated | yes |
| `kshedTRGT_s38` | 0 | 1/h | as estimated | yes |
| `ksyn_CD4_EM` | 0 | cells/h | as estimated | yes |
| `ksyn_CD4_N` | 0 | cells/h | as estimated | yes |
| `ksyn_CD8_EM` | 0 | cells/h | as estimated | yes |
| `ksyn_CD8_N` | 0 | cells/h | as estimated | yes |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states tsAb, CD8_N, CD8_EM, CD8_A, CD4_N, CD4_EM, CD4_A, MM …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Abrams_2022_sar442257_qsp (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhuman_interleukin_6%5D%20HumanInterleukin6_Abrams2022_nlmixr2lib_sar442257_qsp&amp;body=Drug%3A%20human_interleukin_6%0ARecord%3A%20HumanInterleukin6_Abrams2022_nlmixr2lib_sar442257_qsp%0APaper%3A%20Abrams_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_human_interleukin_6%2FHumanInterleukin6_Abrams2022_nlmixr2lib_sar442257_qsp%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
