<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;zanubrutinib&quot;,&quot;href&quot;:&quot;drugs/drug_zanubrutinib/&quot;},{&quot;label&quot;:&quot;Demin_2025 \u00b7 nlmixr2lib_acalabrutinib_ibrutinib_qsp&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Zanubrutinib_Ou2021_reference&quot;,&quot;label&quot;:&quot;Ou_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_zanubrutinib/Zanubrutinib_Ou2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# zanubrutinib — `Zanubrutinib_Demin2025_nlmixr2lib_acalabrutinib_ibrutinib_qs`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="zanubrutinib" model-id="Zanubrutinib_Demin2025_nlmixr2lib_acalabrutinib_ibrutinib_qs" status="needs_review" stale="false" population="" measured-compound="zanubrutinib" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Demin_2025)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Demin_2025_zanubrutinib_acalabrutinib_ibrutinib_qsp`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Demin_2025_zanubrutinib_acalabrutinib_ibrutinib_qsp.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** B-cell malignancies (chronic lymphocytic leukaemia / small lymphocytic lymphoma, mantle cell lymphoma and Waldenstrom macroglobulinaemia); the BTK-binding module is parameterised for primary CLL cells. · condition B-cell malignancies (chronic lymphocytic leukaemia / small lymphocytic lymphoma, mantle cell lymphoma and Waldenstrom macroglobulinaemia); the BTK-binding module is parameterised for primary CLL cells. · n = 1000.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 80 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Demin_2025_zanubrutinib_acalabrutinib_ibrutinib_qsp` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale | fixed | IIV (CV%) |
|---|---|---|---|---|---|
| `alag_ibr` | 0.009917 | day | as estimated | yes |  |
| `bl_btk` | 561.3 | nmol/L | as estimated | yes |  |
| `bp_aca` | 0.79 |  | as estimated | yes |  |
| `bp_acp` | 0.66 |  | as estimated | yes |  |
| `bp_ibr` | 0.7 |  | as estimated | yes |  |
| `bp_pci` | 1.1 |  | as estimated | yes |  |
| `bp_zan` | 0.804 |  | as estimated | yes |  |
| `c_adj_pbmc` | 7.219 |  | as estimated | yes |  |
| `coef_kdeg_bm` | 0.4276 |  | as estimated | yes |  |
| `coef_kdeg_ln` | 0.7724 |  | as estimated | yes |  |
| `f1_ibr` | 1 |  | as estimated | yes |  |
| `f1_zan` | 1 |  | as estimated | yes |  |
| `fm_aca` | 0.4 |  | as estimated | yes |  |
| `fup_aca` | 0.025 |  | as estimated | yes |  |
| `fup_acp` | 0.014 |  | as estimated | yes |  |
| `fup_ibr` | 0.027 |  | as estimated | yes |  |
| `fup_pci` | 0.09 |  | as estimated | yes |  |
| `fup_zan` | 0.055 |  | as estimated | yes |  |
| `hct_ref` | 0.43 |  | as estimated | yes |  |
| `kabs_aca` | 60 | 1/day | as estimated | yes |  |
| `kabs_ibr` | 37.44 | 1/day | as estimated | yes |  |
| `kabs_zan` | 11.39 | 1/day | as estimated | yes |  |
| `kd_aca` | 0.816 | nmol/L | as estimated | yes |  |
| `kd_acp` | 0.8 | nmol/L | as estimated | yes |  |
| `kd_atp` | 2.6e+04 | nmol/L | as estimated | yes |  |
| `kd_ibr` | 0.24 | nmol/L | as estimated | yes |  |
| `kd_pci` | 3.6 | nmol/L | as estimated | yes |  |
| `kd_zan` | 0.264 | nmol/L | as estimated | yes |  |
| `kinact_aca` | 483 | 1/day | as estimated | yes |  |
| `kinact_acp` | 267.8 | 1/day | as estimated | yes |  |
| `kinact_ibr` | 2298 | 1/day | as estimated | yes |  |
| `kinact_pci` | 2298 | 1/day | as estimated | yes |  |
| `kinact_zan` | 2877 | 1/day | as estimated | yes |  |
| `koff_aca` | 7.92 | 1/day | as estimated | yes |  |
| `koff_acp` | 7.92 | 1/day | as estimated | yes |  |
| `koff_atp` | 1.21e+04 | 1/day | as estimated | yes |  |
| `koff_ibr` | 11.17 | 1/day | as estimated | yes |  |
| `koff_pci` | 11.17 | 1/day | as estimated | yes |  |
| `koff_zan` | 8.122 | 1/day | as estimated | yes |  |
| `kp_isf_aca` | 1 |  | as estimated | yes |  |
| `kp_isf_acp` | 1 |  | as estimated | yes |  |
| `kp_isf_ibr` | 1 |  | as estimated | yes |  |
| `kp_isf_pci` | 1 |  | as estimated | yes |  |
| `kp_isf_zan` | 1 |  | as estimated | yes |  |
| `latp` | 2.271e+06 | nmol/L | log (shown back-transformed) | yes | 40 |
| `lcl_aca` | 2450 | L/day | log (shown back-transformed) | yes | 23.8 |
| `lcl_acp` | 523.2 | L/day | log (shown back-transformed) | yes | 31.4 |
| `lcl_ibr` | 5808 | L/day | log (shown back-transformed) | yes | 66.5 |
| `lcl_pci` | 4344 | L/day | log (shown back-transformed) | yes | 50.7 |
| `lcl_zan` | 2143 | L/day | log (shown back-transformed) | yes | 37.6 |
| `lclmet_ibr` | 3600 | L/day | log (shown back-transformed) | yes | 64.4 |
| `ld1_ibr` | 0.04121 | day | log (shown back-transformed) | yes | 115.2 |
| `ld1_zan` | 0.05134 | day | log (shown back-transformed) | yes | 51.9 |
| `lf1_aca` | 1 |  | log (shown back-transformed) | yes | 56.1 |
| `lkabs_pci` | 29.04 | 1/day | log (shown back-transformed) | yes | 64.2 |
| `lkdeg_btk` | 1.04 | 1/day | log (shown back-transformed) | yes | 30 |
| `lmtt_aca` | 0.01042 | day | log (shown back-transformed) | yes | 118 |
| `lq_aca` | 350.4 | L/day | log (shown back-transformed) | yes |  |
| `lq_acp` | 146.4 | L/day | log (shown back-transformed) | yes | 40.7 |
| `lq_ibr` | 4104 | L/day | log (shown back-transformed) | yes |  |
| `lq_pci` | 1200 | L/day | log (shown back-transformed) | yes |  |
| `lq_zan` | 318.3 | L/day | log (shown back-transformed) | yes | 118.7 |
| `lvc_aca` | 31 | L | log (shown back-transformed) | yes | 270 |
| `lvc_acp` | 38.5 | L | log (shown back-transformed) | yes | 77.1 |
| `lvc_ibr` | 1010 | L | log (shown back-transformed) | yes | 81.8 |
| `lvc_zan` | 74 | L | log (shown back-transformed) | yes | 65 |
| `lvp_aca` | 213 | L | log (shown back-transformed) | yes |  |
| `lvp_acp` | 38.4 | L | log (shown back-transformed) | yes | 19.2 |
| `lvp_ibr` | 1480 | L | log (shown back-transformed) | yes | 76.9 |
| `lvp_zan` | 489.3 | L | log (shown back-transformed) | yes | 72.8 |
| `mr_aca` | 465.5 | g/mol | as estimated | yes |  |
| `mr_acp` | 481.5 | g/mol | as estimated | yes |  |
| `mr_ibr` | 440.5 | g/mol | as estimated | yes |  |
| `mr_pci` | 474.5 | g/mol | as estimated | yes |  |
| `mr_zan` | 471.6 | g/mol | as estimated | yes |  |
| `ntr_aca` | 5 |  | as estimated | yes |  |
| `q_bm` | 267.8 | L/day | as estimated | yes |  |
| `q_ln` | 151.8 | L/day | as estimated | yes |  |
| `v_isf_bm` | 0.2 | L | as estimated | yes |  |
| `v_isf_ln` | 0.051 | L | as estimated | yes |  |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states gut_zan, depot_zan, central_zan, peripheral1_zan, gut_aca, transit1_aca, transit2_aca, transit3_aca …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Demin_2025_zanubrutinib_acalabrutinib_ibrutinib_qsp (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bzanubrutinib%5D%20Zanubrutinib_Demin2025_nlmixr2lib_acalabrutinib_ibrutinib_qs&amp;body=Drug%3A%20zanubrutinib%0ARecord%3A%20Zanubrutinib_Demin2025_nlmixr2lib_acalabrutinib_ibrutinib_qs%0APaper%3A%20Demin_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_zanubrutinib%2FZanubrutinib_Demin2025_nlmixr2lib_acalabrutinib_ibrutinib_qs%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
