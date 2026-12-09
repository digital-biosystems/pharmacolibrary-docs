<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;hepatitis B surface antigen&quot;,&quot;href&quot;:&quot;drugs/drug_hepatitis_b_surface_antigen/&quot;},{&quot;label&quot;:&quot;AsinPrieto_2021 \u00b7 nlmixr2lib_hepatitisb_qsp&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# hepatitis B surface antigen — `HepatitisBSurfaceAntigen_AsinPrieto2021_nlmixr2lib_hepatitis`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="hepatitis B surface antigen" model-id="HepatitisBSurfaceAntigen_AsinPrieto2021_nlmixr2lib_hepatitis" status="needs_review" stale="false" population="" measured-compound="hepatitis b surface antigen" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem AsinPrieto_2021)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`AsinPrieto_2021_hepatitisB_qsp`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/therapeuticArea/AsinPrieto_2021_hepatitisB_qsp.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Acute, self-resolving hepatitis B virus infection in immunocompetent adults (horizontal transmission). · condition Acute, self-resolving hepatitis B virus infection in immunocompetent adults (horizontal transmission). · n = 49.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 82 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `AsinPrieto_2021_hepatitisB_qsp` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale |
|---|---|---|---|
| `CTL50_Treg_prol` | 1e+06 | cell/mL | as estimated |
| `CTLa_max_LN` | 1e+05 | cell/mL | as estimated |
| `CTLa_max_LV` | 2e+06 | cell/mL | as estimated |
| `CTLa_ratio` | 0.65 |  | as estimated |
| `DC50_Bcell_prol` | 1 | cell/mL | as estimated |
| `DC50_CTL_prol` | 1 | cell/mL | as estimated |
| `HBV0` | 0.67 | virion/mL | as estimated |
| `HBV50_CTL_prol` | 10 | virion/mL | as estimated |
| `HBV50_DC` | 10 | virion/mL | as estimated |
| `HBsAg50_IFNa` | 2.2e+11 | molecule/mL | as estimated |
| `Hep_tot` | 1.33e+08 | cell/mL | as estimated |
| `IFNa50_HBV` | 100 | pg/mL | as estimated |
| `IFNg50_HBV` | 531.7 | pg/mL | as estimated |
| `MTT_PB` | 50 | day | as estimated |
| `NK_ratio` | 0.5 |  | as estimated |
| `N_PB` | 5 |  | as estimated |
| `SLP_IFNa_NK` | 5.25 | mL/pg | as estimated |
| `Treg50_CTL_exh` | 1e+06 | cell/mL | as estimated |
| `Treg_max_LV` | 2e+06 | cell/mL | as estimated |
| `V_LN` | 730 | mL | as estimated |
| `V_LV` | 1500 | mL | as estimated |
| `V_PL` | 3000 | mL | as estimated |
| `gamma_CTL` | 4 |  | as estimated |
| `kLN_PL_CTLa` | 0.9 | 1/day | as estimated |
| `kLN_PL_PC` | 0.9 | 1/day | as estimated |
| `kLV_LN_DCa` | 0.9 | 1/day | as estimated |
| `kLV_PL_ALT` | 0.09 | 1/day | as estimated |
| `kLV_PL_HBV` | 1 | 1/day | as estimated |
| `kLV_PL_HBsAg` | 1 | 1/day | as estimated |
| `kPL_LV_CTLa` | 0.9 | 1/day | as estimated |
| `kPL_LV_DC` | 0.0599 | 1/day | as estimated |
| `kPL_LV_HBV` | 1 | 1/day | as estimated |
| `kPL_LV_HBsAg` | 1 | 1/day | as estimated |
| `kPL_LV_NK` | 0.575 | 1/day | as estimated |
| `kact_Bcell` | 1 | 1/day | as estimated |
| `kact_CTL` | 0.0001 | mL/cell/day | as estimated |
| `kact_DC` | 0.2 | 1/day | as estimated |
| `kact_NK` | 1.82e-05 | 1/day | as estimated |
| `kact_Treg` | 0.0256 | mL/cell/day | as estimated |
| `kdeath_Bcell` | 0.2 | 1/day | as estimated |
| `kdeath_CTL` | 0.102 | 1/day | as estimated |
| `kdeath_CTLa` | 0.33 | 1/day | as estimated |
| `kdeath_CTLexh` | 0.033 | 1/day | as estimated |
| `kdeath_DC` | 0.231 | 1/day | as estimated |
| `kdeath_Hep` | 0.0039 | 1/day | as estimated |
| `kdeath_NK` | 0.069 | 1/day | as estimated |
| `kdeath_PB` | 0.1 | 1/day | as estimated |
| `kdeath_PC` | 0.1 | 1/day | as estimated |
| `kdeath_Treg` | 0.1 | 1/day | as estimated |
| `kdeath_dHep` | 13 | 1/day | as estimated |
| `kdeg_ALT` | 0.09 | 1/day | as estimated |
| `kdeg_HBV` | 0.7 | 1/day | as estimated |
| `kdeg_HBsAg` | 0.0835 | 1/day | as estimated |
| `kdeg_IFNa` | 5.74 | 1/day | as estimated |
| `kdeg_IFNg` | 33.4 | 1/day | as estimated |
| `kdeg_antiHBc` | 0.033 | 1/day | as estimated |
| `kdeg_antiHBs` | 0.033 | 1/day | as estimated |
| `kdeg_cpxHBV` | 2.7 | 1/day | as estimated |
| `kdeg_cpxHBsAg` | 2.7 | 1/day | as estimated |
| `kexh_CTLa` | 0.403 | 1/day | as estimated |
| `kinf` | 3e-10 | mL/virion/day | as estimated |
| `klytic_CTL` | 3.7e-05 | mL/cell/day | as estimated |
| `klytic_NK` | 7.536e-07 | mL/cell/day | as estimated |
| `koff_antiHBs` | 10 | 1/day | as estimated |
| `kon_antiHBs` | 1e-12 | mL/molecule/day | as estimated |
| `kprod_antiHBc` | 1.2e+09 | molecule/cell/day | as estimated |
| `kprod_antiHBs` | 1.2e+09 | molecule/cell/day | as estimated |
| `kprol_CTL` | 0.57 | 1/day | as estimated |
| `kprol_Treg` | 0.7 | 1/day | as estimated |
| `krec_CTL` | 0.1 | cell/cell/day | as estimated |
| `ksyn_ALT` | 8.1e-08 | IU/cell/day | as estimated |
| `ksyn_Bcell` | 200 | cell/mL/day | as estimated |
| `ksyn_CTL` | 1000 | cell/mL/day | as estimated |
| `ksyn_DC` | 1.076e+04 | cell/mL/day | as estimated |
| `ksyn_HBV` | 315 | virion/cell/day | as estimated |
| `ksyn_HBsAg` | 4.516e+04 | molecule/cell/day | as estimated |
| `ksyn_IFNa` | 459.2 | pg/mL/day | as estimated |
| `ksyn_IFNa_DC` | 0.1 | pg/cell/day | as estimated |
| `ksyn_IFNg_CTL` | 0.0034 | pg/cell/day | as estimated |
| `ksyn_IFNg_NK` | 0.00334 | pg/cell/day | as estimated |
| `ksyn_NK` | 1.185e+05 | cell/mL/day | as estimated |
| `pDC_ratio` | 0.36 |  | as estimated |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (it has the states iHep_LV, dHep_LV, HBV_LV, HBsAg_LV, DC_LV, DCa_LV, IFNa_LV, NK_LV …), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model AsinPrieto_2021_hepatitisB_qsp (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhepatitis_b_surface_antigen%5D%20HepatitisBSurfaceAntigen_AsinPrieto2021_nlmixr2lib_hepatitis&amp;body=Drug%3A%20hepatitis_b_surface_antigen%0ARecord%3A%20HepatitisBSurfaceAntigen_AsinPrieto2021_nlmixr2lib_hepatitis%0APaper%3A%20AsinPrieto_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_hepatitis_b_surface_antigen%2FHepatitisBSurfaceAntigen_AsinPrieto2021_nlmixr2lib_hepatitis%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
