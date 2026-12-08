<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01F&quot;,&quot;href&quot;:&quot;atc/L01F.md&quot;},{&quot;label&quot;:&quot;avelumab&quot;,&quot;href&quot;:&quot;drugs/drug_avelumab/&quot;},{&quot;label&quot;:&quot;Wilkins_2019 \u00b7 nlmixr2lib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Avelumab_Masters2022_reference&quot;,&quot;label&quot;:&quot;Masters_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avelumab/Avelumab_Masters2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Avelumab_Wilkins2019_reference&quot;,&quot;label&quot;:&quot;Wilkins_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avelumab/Avelumab_Wilkins2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Masters_2022_Any_grade_IRRs&quot;,&quot;label&quot;:&quot;Masters_2022 \u00b7 Any-grade IRRs&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_avelumab/pd_Masters_2022_Any_grade_IRRs.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Masters_2022_Any_grade_irAEs&quot;,&quot;label&quot;:&quot;Masters_2022 \u00b7 Any-grade irAEs&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_avelumab/pd_Masters_2022_Any_grade_irAEs.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Masters_2022_Grade_3_TEAEs&quot;,&quot;label&quot;:&quot;Masters_2022 \u00b7 Grade \u22653 TEAEs&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_avelumab/pd_Masters_2022_Grade_3_TEAEs.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_van_2025_01&quot;,&quot;label&quot;:&quot;van_2025 \u00b7 \u03bb01&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_avelumab/pd_van_2025_01.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# avelumab — `Avelumab_Wilkins2019_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: no reference value for covariates TUMSZ.

<div class="pk-model-meta" hidden drug="avelumab" model-id="Avelumab_Wilkins2019_nlmixr2lib" status="needs_review" stale="false" population="patients with Merkel cell carcinoma and urothelial carcinoma" measured-compound="avelumab" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
Wilkins JJ, Brockhaus B, Dai H, Vugmeyster Y, White JT, Brar S et al. Time-Varying Clearance and Impact of Disease State on the Pharmacokinetics of Avelumab in Merkel Cell Carcinoma and Urothelial Carcinoma. CPT: pharmacometrics & systems pharmacology 8(6):415–427 (2019).
  ·  DOI: [10.1002/psp4.12406](https://doi.org/10.1002/psp4.12406)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Wilkins_2019_avelumab`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Wilkins_2019_avelumab.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at ADA_POS = 0, AGE = 63, ALB = 4.2, AST = 25, CONMED_OPIOID = 0, CRCL = 100, CRP = 5, PLT = 250, PRIOR_BIO = 0, RACE_BLACK = 0, SEXF = 0, TUMSZ = None, TUMTP_MCC = 0, TUMTP_SCCHN = 0, WT = 70, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve.

## Population and dosing

**Population:** Metastatic or locally advanced solid tumors, 14 tumor types: NSCLC 18.6%, gastric / GEJ cancer 15.7%, urothelial carcinoma 13.6%, ovarian cancer 12.5%, metastatic breast cancer 9.2%, SCCHN 8.4%, Merkel cell carcinoma 4.8%, solid tumors (dose escalation) 3.8%, mesothelioma 2.9%, renal cell carcinoma · condition Metastatic or locally advanced solid tumors, 14 tumor types: NSCLC 18.6%, gastric / GEJ cancer 15.7%, urothelial carcinoma 13.6%, ovarian cancer 12.5%, metastatic breast cancer 9.2%, SCCHN 8.4%, Merkel cell carcinoma 4.8%, solid tumors (dose escalation) 3.8%, mesothelioma 2.9%, renal cell carcinoma · n = 1827.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 0 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

_No resolved parameters._

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.694), qwen3.8-27b (not confirmed, agreement 0.568). Primary extraction retained.">cross-check: disputed 0/2</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: no reference value for covariates TUMSZ.**

No clearance, volume or rate constant of the model is reported in it. No model template covers this structure. No parameter values were extracted.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of age_on_cl_cl_age_1: this record has -0.12, the second reading none; it also differs on 10 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Wilkins_2019_avelumab (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

**Extraction notes:**
- table psp412406-tbl-0002: unparsed_numeric_cell
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  ·  0 of 2 readers agree  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.694 (25/36 fields) | 11 |
| `qwen3.8-27b` | not confirmed | 0.568 (25/44 fields) | 19 |

<details><summary>30 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[age_on_cl_cl_age_1]` | -0.12 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[albumin_on_cl_cl_alb_1]` | -0.438 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[central volume].covariate_forms` | ['linear_fractional', 'linear_fractional'] | ['linear_fractional', 'linear_fractional', 'linear_fractional'] | mismatch |
| `gpt-oss-120b` | `parameters[cl].covariate_forms` | ['additive_shift', 'additive_shift', 'linear_fractional', 'linear_fractional', 'linear_fractional', 'linear_fractional', 'linear_fractional'] | ['additive_shift', 'additive_shift', 'linear_fractional', 'linear_fractional', 'linear_fractional', 'linear_fractional', 'linear_fractional', 'linear_fractional'] | mismatch |
| `gpt-oss-120b` | `parameters[egfr_on_cl_cl_egfr_1]` | 0.0579 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_age]` |  | -0.12 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_albumin]` |  | -0.438 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_body_weight]` |  | 0.324 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_egfr]` |  | 0.0579 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q319_body_weight]` | 0.324 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v1_body_weight]` |  | 0.362 | only_one_extracted |
| `qwen3.8-27b` | `parameters[age_on_cl_cl_age_1]` |  | -0.12 | only_one_extracted |
| `qwen3.8-27b` | `parameters[albumin_on_cl_cl_alb_1]` | -0.438 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[crp on cl (θcl,crp)1]` | 0.0677 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[intercompartmental cl]` | 0.0313 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[t_50_for_all_other_tumor_types].covariate_forms` | ['linear_fractional', 'linear_fractional'] | [] | mismatch |
| `qwen3.8-27b` | `parameters[theta_cl_ada].covariate_forms` | ['linear_fractional', 'linear_fractional'] | [] | mismatch |
| `qwen3.8-27b` | `parameters[theta_cl_race].covariate_forms` | ['linear_fractional', 'linear_fractional'] | [] | mismatch |
| `qwen3.8-27b` | `parameters[theta_cl_sex].covariate_forms` | ['linear_fractional', 'linear_fractional'] | [] | mismatch |
| `qwen3.8-27b` | `parameters[theta_equation_variable_age]` | -0.12 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_equation_variable_egfr]` | 0.0579 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_q1_body_weight]` |  | 0.324 | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_q319_body_weight].covariate_forms` | ['linear_fractional', 'linear_fractional'] | [] | mismatch |
| `qwen3.8-27b` | `parameters[theta_q319_body_weight].rse_percent` | 10.1 | 8.50 | mismatch |
| `qwen3.8-27b` | `parameters[theta_q319_body_weight].value` | 0.324 | 0.362 | mismatch |
| `qwen3.8-27b` | `parameters[theta_q31_egfr]` |  | 0.0579 | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_q323_category].covariate_forms` | ['linear_fractional', 'linear_fractional'] | [] | mismatch |
| `qwen3.8-27b` | `parameters[theta_q900_albumin]` |  | -0.438 | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_v1_albumin].covariate_forms` | ['linear_fractional', 'linear_fractional'] | [] | mismatch |
| `qwen3.8-27b` | `parameters[theta_v1_sex].covariate_forms` | ['linear_fractional', 'linear_fractional'] | [] | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bavelumab%5D%20Avelumab_Wilkins2019_nlmixr2lib&amp;body=Drug%3A%20avelumab%0ARecord%3A%20Avelumab_Wilkins2019_nlmixr2lib%0APaper%3A%20Wilkins_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_avelumab%2FAvelumab_Wilkins2019_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-23 11:26 UTC</sub>
