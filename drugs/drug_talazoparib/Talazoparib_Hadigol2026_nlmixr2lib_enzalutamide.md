<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01X&quot;,&quot;href&quot;:&quot;atc/L01X.md&quot;},{&quot;label&quot;:&quot;talazoparib&quot;,&quot;href&quot;:&quot;drugs/drug_talazoparib/&quot;},{&quot;label&quot;:&quot;Hadigol_2026 \u00b7 nlmixr2lib_enzalutamide&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Talazoparib_Guo2022_estimate&quot;,&quot;label&quot;:&quot;Guo_2022_estimate&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_talazoparib/Talazoparib_Guo2022_estimate.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# talazoparib — `Talazoparib_Hadigol2026_nlmixr2lib_enzalutamide`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: states depot_enz, central_enz, peripheral1_enz, central_ndmenz, peripheral1_ndmenz.

<div class="pk-model-meta" hidden drug="talazoparib" model-id="Talazoparib_Hadigol2026_nlmixr2lib_enzalutamide" status="needs_review" stale="false" population="patients with metastatic castration-resistant prostate cancer" measured-compound="talazoparib" parameterization="apparent" topology="manual_model_class"></div>

## Citation
Hadigol M, Williams JH, Shi H, Yang DZ, Hoffman J, Wang DD. Population Pharmacokinetics Analysis of Talazoparib and Enzalutamide Combination Therapy for Patients With Metastatic Castration-Resistant Prostate Cancer. Journal of clinical pharmacology 66(2):e70125 (2026).
  ·  DOI: [10.1002/jcph.70125](https://doi.org/10.1002/jcph.70125)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Hadigol_2026_talazoparib_enzalutamide`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Hadigol_2026_talazoparib_enzalutamide.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at AGE = 71, CRCL = 86.85, WT = 80.1, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve.

## Population and dosing

**Population:** Metastatic castration-resistant prostate cancer (mCRPC). All patients are men. 792 patients came from TALAPRO-2 Part 2 Cohort 1, which enrolled patients UNSELECTED for homologous recombination repair (HRR) gene deficiencies; the HRR-deficient Cohort 2 was NOT pooled into this analysis. The remaining · condition Metastatic castration-resistant prostate cancer (mCRPC). All patients are men. 792 patients came from TALAPRO-2 Part 2 Cohort 1, which enrolled patients UNSELECTED for homologous recombination repair (HRR) gene deficiencies; the HRR-deficient Cohort 2 was NOT pooled into this analysis. The remaining · n = 811.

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

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.48). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: states depot_enz, central_enz, peripheral1_enz, central_ndmenz, peripheral1_ndmenz.**

No clearance, volume or rate constant of the model is reported in it. No model template covers this structure. No parameter values were extracted.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has talazoparib, the second reading unknown; it also differs on 25 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Hadigol_2026_talazoparib_enzalutamide (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

**Extraction notes:**
- unparsed cell jcph70125-tbl-0003:row1:col6 = '5.072 [4.821, 5.344]'
- unparsed cell jcph70125-tbl-0003:row2:col6 = '14.382 [14.067, 14.735]'
- unparsed cell jcph70125-tbl-0003:row3:col6 = '382.208 [364.472, 399.944]'
- unparsed cell jcph70125-tbl-0003:row4:col6 = '15.568 [15.536, 15.598]'
- unparsed cell jcph70125-tbl-0003:row6:col2 = '1.11 × 10−4'
- unparsed cell jcph70125-tbl-0003:row6:col6 = '0.157 [0.156, 0.157]'
- unparsed cell jcph70125-tbl-0003:row7:col1 = '6.58 × 10−6'
- unparsed cell jcph70125-tbl-0003:row7:col2 = '1.22 × 10−6'
- unparsed cell jcph70125-tbl-0003:row7:col6 = '6.56 × 10−6 [4.98 × 10−6, 8.21 × 10−6]'
- unparsed cell jcph70125-tbl-0003:row8:col6 = '0.354 [0.344, 0.365]'
- unparsed cell jcph70125-tbl-0003:row9:col6 = '0.452 [0.38, 0.523]'
- unparsed cell jcph70125-tbl-0003:row10:col6 = '0.074 [0.062, 0.087]'
- unparsed cell jcph70125-tbl-0003:row11:col6 = '2.55 [2.023, 3.325]'
- unparsed cell Hadigol_2026_table_1:row0:col6 = '0.425 [0.419, 0.431]'
- unparsed cell Hadigol_2026_table_1:row1:col6 = '25.155 [21.773, 28.655]'
- unparsed cell Hadigol_2026_table_1:row2:col6 = '20.655 [18.274, 23.322]'
- unparsed cell Hadigol_2026_table_1:row3:col6 = '46.001 [43.1, 48.806]'
- unparsed cell Hadigol_2026_table_1:row4:col6 = '3.423 [2.79, 4.552]'
- unparsed cell Hadigol_2026_table_1:row6:col6 = '0.146 [0.143, 0.149]'
- unparsed cell Hadigol_2026_table_1:row7:col6 = '−0.003 [−0.005, −0.002]'
- unparsed cell Hadigol_2026_table_1:row8:col6 = '0.55 [0.485, 0.619]'
- unparsed cell Hadigol_2026_table_1:row9:col6 = '1.238 [0.647, 1.842]'
- unparsed cell Hadigol_2026_table_1:row10:col6 = '3.505 [3.105, 3.904]'
- unparsed cell Hadigol_2026_table_1:row11:col6 = '0.037 [0.034, 0.041]'
- unparsed cell Hadigol_2026_table_1:row12:col6 = '−0.015 [−0.029, −0.002]'
- unparsed cell Hadigol_2026_table_1:row13:col6 = '0.354 [0.283, 0.453]'
- companion parameter table 1 transcribed (47 record(s), model stage 'final')
- unparsed cell Hadigol_2026_table_2:row0:col6 = '0.286 [0.281, 0.291]'
- unparsed cell Hadigol_2026_table_2:row1:col6 = '45.032 [41.657, 48.433]'
- unparsed cell Hadigol_2026_table_2:row2:col6 = '9.433 [8.157, 10.909'
- unparsed cell Hadigol_2026_table_2:row3:col6 = '52.341 [49.486, 54.751]'
- unparsed cell Hadigol_2026_table_2:row5:col6 = '0.006 [0.005, 0.007]'
- unparsed cell Hadigol_2026_table_2:row6:col6 = '0.027 [0.026, 0.028]'
- unparsed cell Hadigol_2026_table_2:row7:col6 = '0.126 [0.123, 0.128]'
- unparsed cell Hadigol_2026_table_2:row8:col6 = '0.057 [0.051, 0.063]'
- unparsed cell Hadigol_2026_table_2:row9:col6 = '0.006 [−0.005, 0.017]'
- unparsed cell Hadigol_2026_table_2:row10:col6 = '0.341 [0.292, 0.395]'
- companion parameter table 2 transcribed (38 record(s), model stage 'final')
- LLM selected parameter table(s) 1, 2, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.48 (24/50 fields) | 26 |

<details><summary>26 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[1‐normal]` |  | 5.16 | only_one_extracted |
| `gpt-oss-120b` | `parameters[2‐mild]` |  | 4.75 | only_one_extracted |
| `gpt-oss-120b` | `parameters[]` | 5.078 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[]` |  | 5.078 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_f_body_weight]` | 0.549 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q1_body_weight]` | 0.027 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q22_body_weight]` |  | 0.549 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q319_body_weight]` | 3.495 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q61_body_weight]` |  | 3.495 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v1_body_weight]` |  | 0.027 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v_f_age]` |  | 1.223 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ cle/fe].covariate_forms` | ['linear_fractional', 'linear_fractional'] | ['linear_fractional'] | mismatch |
| `gpt-oss-120b` | `parameters[θ ft]` |  | 1.000 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ kat]` | 0.157 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ kat]` |  | 0.157 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ qt/ft]` | 15.568 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ qt/ft]` |  | 15.568 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ vce/fe].covariate_forms` | [] | ['linear_fractional'] | mismatch |
| `gpt-oss-120b` | `parameters[θ vcn].covariate_forms` | [] | ['linear_fractional'] | mismatch |
| `gpt-oss-120b` | `parameters[θ vct/ft]` | 14.389 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ vct/ft]` |  | 14.389 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ vpe/fe]` |  | 45.928 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ vpt/ft]` | 382.135 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ vpt/ft]` |  | 382.135 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | talazoparib | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | talazoparib | unknown | mismatch |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btalazoparib%5D%20Talazoparib_Hadigol2026_nlmixr2lib_enzalutamide&amp;body=Drug%3A%20talazoparib%0ARecord%3A%20Talazoparib_Hadigol2026_nlmixr2lib_enzalutamide%0APaper%3A%20Hadigol_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_talazoparib%2FTalazoparib_Hadigol2026_nlmixr2lib_enzalutamide%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-06 21:44 UTC</sub>
