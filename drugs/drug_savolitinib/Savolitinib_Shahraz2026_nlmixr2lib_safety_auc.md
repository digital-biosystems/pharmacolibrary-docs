<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;savolitinib&quot;,&quot;href&quot;:&quot;drugs/drug_savolitinib/&quot;},{&quot;label&quot;:&quot;Shahraz_2026 \u00b7 nlmixr2lib_safety_auc&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Savolitinib_Li2026_reference&quot;,&quot;label&quot;:&quot;Li_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_savolitinib/Savolitinib_Li2026_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Savolitinib_Jones2023_reference&quot;,&quot;label&quot;:&quot;Jones_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_savolitinib/Savolitinib_Jones2023_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# savolitinib — `Savolitinib_Shahraz2026_nlmixr2lib_safety_auc`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.

<div class="pk-model-meta" hidden drug="savolitinib" model-id="Savolitinib_Shahraz2026_nlmixr2lib_safety_auc" status="needs_review" stale="false" population="" measured-compound="savolitinib" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
not matched (stem Shahraz_2026)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Shahraz_2026_savolitinib_safety_auc`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Shahraz_2026_savolitinib_safety_auc.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at AUC_SAVOLITINIB = None, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve. [All nlmixr2lib models](/nlmixr2lib/)

## Population and dosing

**Population:** Locally advanced or metastatic solid tumours (EGFR-mutated MET-altered NSCLC, papillary renal cell carcinoma, NSCLC with MET exon 14 alterations, other advanced solid tumours) · condition Locally advanced or metastatic solid tumours (EGFR-mutated MET-altered NSCLC, papillary renal cell carcinoma, NSCLC with MET exon 14 alterations, other advanced solid tumours) · n = 998.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameters:** 0 mapped to a Modelica template; the nlmixr2lib model has 46 estimated parameters (listed under Parameters).  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as imported from the nlmixr2lib model, **not verified** against a Modelica simulation. Any model or simulator on the other tabs runs on these numbers.

_No parameter of the nlmixr2lib model was mapped to a Modelica template (see the structure above); the model's own estimates follow._

### Parameters of the nlmixr2lib model

Every fixed effect of `Shahraz_2026_savolitinib_safety_auc` as the library estimates it, under the library's own names. These are the model's values, not this pipeline's reading of the paper; a parameter mapped to a Modelica template is also in the table above.

| parameter | value | unit | scale |
|---|---|---|---|
| `e_auc_alp` | 1.15e-05 |  | as estimated |
| `e_auc_alt` | 1.14e-05 |  | as estimated |
| `e_auc_alt_g3` | -6.51e-08 |  | as estimated |
| `e_auc_ast` | 1.11e-05 |  | as estimated |
| `e_auc_ast_g3` | 1.3e-05 |  | as estimated |
| `e_auc_bili` | 1.75e-05 |  | as estimated |
| `e_auc_diarrhea` | -1.5e-06 |  | as estimated |
| `e_auc_discont` | 1.98e-05 |  | as estimated |
| `e_auc_dose_int` | 4.2e-07 |  | as estimated |
| `e_auc_dose_red` | -3.51e-05 |  | as estimated |
| `e_auc_dosemod` | -1.24e-05 |  | as estimated |
| `e_auc_edema` | -1.92e-05 |  | as estimated |
| `e_auc_heptox` | 2.57e-05 |  | as estimated |
| `e_auc_heptox_g3` | 2.49e-05 |  | as estimated |
| `e_auc_hypoalb` | 5.54e-06 |  | as estimated |
| `e_auc_hypsen` | -1.04e-05 |  | as estimated |
| `e_auc_hypsen_g3` | -2.83e-06 |  | as estimated |
| `e_auc_pyrexia` | 6.07e-06 |  | as estimated |
| `e_auc_pyrexia_g3` | 1.65e-05 |  | as estimated |
| `e_auc_teae_rel` | 1.063e-05 |  | as estimated |
| `e_auc_teae_rel_g3` | 1.675e-05 |  | as estimated |
| `e_auc_vte` | 2.21e-05 |  | as estimated |
| `e_logauc_edema_g3` | -0.5231 |  | as estimated |
| `logit_ref_alp` | 0.02043 |  | logit (shown back-transformed) |
| `logit_ref_alt` | 0.07799 |  | logit (shown back-transformed) |
| `logit_ref_alt_g3` | 0.03697 |  | logit (shown back-transformed) |
| `logit_ref_ast` | 0.07243 |  | logit (shown back-transformed) |
| `logit_ref_ast_g3` | 0.02298 |  | logit (shown back-transformed) |
| `logit_ref_bili` | 0.01015 |  | logit (shown back-transformed) |
| `logit_ref_diarrhea` | 0.1182 |  | logit (shown back-transformed) |
| `logit_ref_discont` | 0.1007 |  | logit (shown back-transformed) |
| `logit_ref_dose_int` | 0.1824 |  | logit (shown back-transformed) |
| `logit_ref_dose_red` | 0.2279 |  | logit (shown back-transformed) |
| `logit_ref_dosemod` | 0.3007 |  | logit (shown back-transformed) |
| `logit_ref_edema` | 0.3633 |  | logit (shown back-transformed) |
| `logit_ref_edema_g3` | 0.8141 |  | logit (shown back-transformed) |
| `logit_ref_heptox` | 0.2369 |  | logit (shown back-transformed) |
| `logit_ref_heptox_g3` | 0.08017 |  | logit (shown back-transformed) |
| `logit_ref_hypoalb` | 0.04653 |  | logit (shown back-transformed) |
| `logit_ref_hypsen` | 0.05069 |  | logit (shown back-transformed) |
| `logit_ref_hypsen_g3` | 0.02847 |  | logit (shown back-transformed) |
| `logit_ref_pyrexia` | 0.1506 |  | logit (shown back-transformed) |
| `logit_ref_pyrexia_g3` | 0.006693 |  | logit (shown back-transformed) |
| `logit_ref_teae_rel` | 0.727 |  | logit (shown back-transformed) |
| `logit_ref_teae_rel_g3` | 0.1932 |  | logit (shown back-transformed) |
| `logit_ref_vte` | 0.009285 |  | logit (shown back-transformed) |


<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No parameter of the nlmixr2lib model was mapped to a template; the nlmixr2lib model's structure fits no Modelica template.**

The values come from the nlmixr2lib model, not from reading the paper; none of them could be placed in a Modelica template. The importer maps one- to three-compartment models; this one does not fit (no central compartment), so no Modelica model was built. Its own parameter values are listed from the library. The importer maps one- to three-compartment models; this one does not fit (no reference value for covariates AUC_SAVOLITINIB), so no Modelica model was built. Its own parameter values are listed from the library. No model template covers this structure.

<sub>reviewed by rule template (no LLM)</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Shahraz_2026_savolitinib_safety_auc (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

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
<sub>Research data imported by software from the nlmixr2lib model library; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsavolitinib%5D%20Savolitinib_Shahraz2026_nlmixr2lib_safety_auc&amp;body=Drug%3A%20savolitinib%0ARecord%3A%20Savolitinib_Shahraz2026_nlmixr2lib_safety_auc%0APaper%3A%20Shahraz_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_savolitinib%2FSavolitinib_Shahraz2026_nlmixr2lib_safety_auc%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · imported from nlmixr2lib commit 2a61de6bd8</sub>
