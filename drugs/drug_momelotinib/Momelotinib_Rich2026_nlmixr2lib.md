<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;momelotinib&quot;,&quot;href&quot;:&quot;drugs/drug_momelotinib/&quot;},{&quot;label&quot;:&quot;Rich_2026 \u00b7 nlmixr2lib&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# momelotinib — `Momelotinib_Rich2026_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: states transit1, transit2, transit3, transit4, transit5, transit6, central_m21, peripheral1_m21 (+1 more).

<div class="pk-model-meta" hidden drug="momelotinib" model-id="Momelotinib_Rich2026_nlmixr2lib" status="needs_review" stale="false" population="patients with myelofibrosis and healthy or special-population participants" measured-compound="momelotinib" parameterization="apparent" topology="manual_model_class"></div>

## Citation
Rich B, Srinivasan M, Ho YL, Visser SAG, Ferron-Brady G, Vlasakakis G. Population Pharmacokinetics and Exposure-Response Analyses of Momelotinib, Its Active Metabolite (M21), and Total Active Moiety in Myelofibrosis. Clinical pharmacology and therapeutics 119(3):629–640 (2026).
  ·  DOI: [10.1002/cpt.70076](https://doi.org/10.1002/cpt.70076)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Rich_2026_momelotinib`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Rich_2026_momelotinib.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at CONMED_CYP3A4_IND_MOD = 0, CONMED_CYP3A4_IND_STRONG = 0, CONMED_OATP1B_INH = 0, CRCL_BASE = None, HEPIMP_MILD = 0, HEPIMP_MOD = 0, HEPIMP_SEV = 0, STUDY_PHASE3 = 0, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve.

## Population and dosing

**Population:** 547 patients with intermediate- or high-risk myelofibrosis (primary, post-essential-thrombocythemia or post-polycythemia-vera) from the phase II study GS-US-352-1672 and the phase III studies SIMPLIFY-1 (JAK-inhibitor-naive), SIMPLIFY-2 and MOMENTUM (both JAK-inhibitor-experienced; MOMENTUM also sym · condition 547 patients with intermediate- or high-risk myelofibrosis (primary, post-essential-thrombocythemia or post-polycythemia-vera) from the phase II study GS-US-352-1672 and the phase III studies SIMPLIFY-1 (JAK-inhibitor-naive), SIMPLIFY-2 and MOMENTUM (both JAK-inhibitor-experienced; MOMENTUM also sym · n = 661.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameterization:** apparent.  
**Parameters:** 0 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

_No resolved parameters._

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by qwen3.8-27b (partly confirmed, agreement 0.676). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: states transit1, transit2, transit3, transit4, transit5, transit6, central_m21, peripheral1_m21 (+1 more).**

No clearance, volume or rate constant of the model is reported in it. No model template covers this structure. No parameter values were extracted.

A second, independent reading of the paper (`qwen3.8-27b`) disagrees on the value of median a: this record has none, the second reading none; it also differs on 11 more fields. That field does not shape the model.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Rich_2026_momelotinib (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

**Extraction notes:**
- unparsed cell cpt70076-tbl-0001:row4:col3 = '60.3 to 69.2'
- unparsed cell cpt70076-tbl-0001:row4:col5 = '60.2 to 69.5'
- unparsed cell cpt70076-tbl-0001:row5:col3 = '30.7 to 41.4'
- unparsed cell cpt70076-tbl-0001:row5:col5 = '28.3 to 43.3'
- unparsed cell cpt70076-tbl-0001:row6:col3 = '339 to 427'
- unparsed cell cpt70076-tbl-0001:row6:col5 = '325 to 507'
- unparsed cell cpt70076-tbl-0001:row7:col3 = '0.234 to 0.343'
- unparsed cell cpt70076-tbl-0001:row7:col5 = '0.182 to 0.538'
- unparsed cell cpt70076-tbl-0001:row8:col3 = '7.46 to 9.79'
- unparsed cell cpt70076-tbl-0001:row8:col5 = '7.09 to 10.0'
- unparsed cell cpt70076-tbl-0001:row9:col3 = '0.253 to 0.354'
- unparsed cell cpt70076-tbl-0001:row9:col5 = '0.235 to 0.665'
- unparsed cell cpt70076-tbl-0001:row11:col3 = '0.798 to 1.05'
- unparsed cell cpt70076-tbl-0001:row11:col5 = '0.807 to 1.05'
- unparsed cell cpt70076-tbl-0001:row12:col3 = '0.600 to 1.01'
- unparsed cell cpt70076-tbl-0001:row12:col5 = '0.587 to 1.03'
- unparsed cell cpt70076-tbl-0001:row13:col3 = '0.311 to 0.731'
- unparsed cell cpt70076-tbl-0001:row13:col5 = '0.310 to 0.805'
- unparsed cell cpt70076-tbl-0001:row14:col3 = '1.86 to 2.17'
- unparsed cell cpt70076-tbl-0001:row14:col5 = '1.69 to 2.32'
- unparsed cell cpt70076-tbl-0001:row15:col3 = '1.09 to 1.78'
- unparsed cell cpt70076-tbl-0001:row15:col5 = '1.25 to 2.56'
- unparsed cell cpt70076-tbl-0001:row16:col3 = '1.51 to 1.78'
- unparsed cell cpt70076-tbl-0001:row16:col5 = '1.26 to 2.11'
- unparsed cell cpt70076-tbl-0001:row18:col3 = '0.605 to 0.694'
- unparsed cell cpt70076-tbl-0001:row18:col5 = '0.592 to 0.703'
- unparsed cell cpt70076-tbl-0001:row18:col6 = '9.02%'
- unparsed cell cpt70076-tbl-0001:row19:col3 = '0.384 to 0.567'
- unparsed cell cpt70076-tbl-0001:row19:col5 = '0.357 to 0.662'
- unparsed cell cpt70076-tbl-0001:row19:col6 = '48.1%'
- unparsed cell cpt70076-tbl-0001:row20:col3 = '0.802 to 1.02'
- unparsed cell cpt70076-tbl-0001:row20:col5 = '0.771 to 1.04'
- unparsed cell cpt70076-tbl-0001:row20:col6 = '52.5%'
- unparsed cell cpt70076-tbl-0001:row21:col3 = '0.445 to 0.618'
- unparsed cell cpt70076-tbl-0001:row21:col5 = '0.441 to 0.793'
- unparsed cell cpt70076-tbl-0001:row21:col6 = '49.6%'
- unparsed cell cpt70076-tbl-0001:row23:col3 = '56.0 to 60.9'
- unparsed cell cpt70076-tbl-0001:row23:col5 = '55.2 to 61.3'
- unparsed cell cpt70076-tbl-0001:row24:col3 = '33.0 to 35.6'
- unparsed cell cpt70076-tbl-0001:row24:col5 = '32.0 to 35.9'
- unparsed cell cpt70076-tbl-0001:row25:col3 = '1.15 to 1.79'
- unparsed cell cpt70076-tbl-0001:row25:col5 = '0.869 to 2.05'
- unparsed cell cpt70076-tbl-0001:row28:col3 = '23.7 to 26.2'
- unparsed cell cpt70076-tbl-0001:row28:col5 = '24.0 to 26.1'
- unparsed cell cpt70076-tbl-0001:row29:col3 = '1.76 to 3.78'
- unparsed cell cpt70076-tbl-0001:row29:col5 = '1.69 to 3.78'
- unparsed cell cpt70076-tbl-0001:row30:col3 = '38.7 to 52.8'
- unparsed cell cpt70076-tbl-0001:row30:col5 = '42.1 to 50.0'
- unparsed cell cpt70076-tbl-0001:row31:col3 = '7.12 to 10.6'
- unparsed cell cpt70076-tbl-0001:row31:col5 = '7.73 to 9.95'
- unparsed cell cpt70076-tbl-0001:row33:col3 = '0.409 to 0.554'
- unparsed cell cpt70076-tbl-0001:row33:col5 = '0.431 to 0.527'
- unparsed cell cpt70076-tbl-0001:row34:col3 = '0.302 to 0.533'
- unparsed cell cpt70076-tbl-0001:row34:col5 = '0.322 to 0.504'
- unparsed cell cpt70076-tbl-0001:row35:col3 = '−0.627 to −0.0917'
- unparsed cell cpt70076-tbl-0001:row35:col5 = '−0.553 to −0.135'
- unparsed cell cpt70076-tbl-0001:row36:col3 = '−1.33 to −0.0244'
- unparsed cell cpt70076-tbl-0001:row36:col5 = '−0.975 to −0.270'
- unparsed cell cpt70076-tbl-0001:row37:col3 = '−2.21 to −1.47'
- unparsed cell cpt70076-tbl-0001:row37:col5 = '−2.13 to −1.48'
- unparsed cell cpt70076-tbl-0001:row39:col3 = '0.344 to 0.398'
- unparsed cell cpt70076-tbl-0001:row39:col5 = '0.347 to 0.401'
- unparsed cell cpt70076-tbl-0001:row39:col6 = '13.7%'
- unparsed cell cpt70076-tbl-0001:row40:col3 = '2.06 to 2.73'
- unparsed cell cpt70076-tbl-0001:row40:col5 = '2.08 to 2.87'
- unparsed cell cpt70076-tbl-0001:row40:col6 = '52.8%'
- unparsed cell cpt70076-tbl-0001:row42:col3 = '48.6 to 54.8'
- unparsed cell cpt70076-tbl-0001:row42:col5 = '49.8 to 53.9'
- unparsed cell cpt70076-tbl-0001:row43:col3 = '31.1 to 36.3'
- unparsed cell cpt70076-tbl-0001:row43:col5 = '32.5 to 35.0'
- unparsed cell cpt70076-tbl-0001:row44:col3 = '0.397 to 3.33'
- unparsed cell cpt70076-tbl-0001:row44:col5 = '1.49 to 2.49'
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `gpt-6-luna`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `qwen3.8-27b` | partly confirmed | 0.676 (25/37 fields) | 12 |

<details><summary>12 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `qwen3.8-27b` | `parameters[cl/f of momelotinib on clm/f]` | 0.481 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[median a]` |  |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[mild_hepatic_dysfunction_nci_on_cl_f]` |  | 0.914 | only_one_extracted |
| `qwen3.8-27b` | `parameters[moderate_hepatic_dysfunction_nci_on_cl_f]` |  | 0.779 | only_one_extracted |
| `qwen3.8-27b` | `parameters[strong_cyp3a4_inducer_on_cl_f]` |  | 2.01 | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_cl_f_cyp3a4].rse_percent` | 3.90 | 12.6 | mismatch |
| `qwen3.8-27b` | `parameters[theta_cl_f_cyp3a4].value` | 2.01 | 1.39 | mismatch |
| `qwen3.8-27b` | `parameters[theta_cl_f_hepatic].rse_percent` | 6.93 | 21.8 | mismatch |
| `qwen3.8-27b` | `parameters[theta_cl_f_hepatic].value` | 0.914 | 0.477 | mismatch |
| `qwen3.8-27b` | `parameters[theta_q351_crcl]` |  | 0.418 | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_q45_hepatic]` | -0.359 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_q900_crcl]` | 0.418 |  | only_one_extracted |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmomelotinib%5D%20Momelotinib_Rich2026_nlmixr2lib&amp;body=Drug%3A%20momelotinib%0ARecord%3A%20Momelotinib_Rich2026_nlmixr2lib%0APaper%3A%20Rich_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_momelotinib%2FMomelotinib_Rich2026_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 03:02 UTC</sub>
