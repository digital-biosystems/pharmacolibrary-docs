<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N04B&quot;,&quot;href&quot;:&quot;atc/N04B.md&quot;},{&quot;label&quot;:&quot;levodopa&quot;,&quot;href&quot;:&quot;drugs/drug_levodopa/&quot;},{&quot;label&quot;:&quot;Senek_2018 \u00b7 nlmixr2lib_carbidopa&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Levodopa_Simon2012_reference&quot;,&quot;label&quot;:&quot;Simon_2012_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_levodopa/Levodopa_Simon2012_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Levodopa_Senek2018_reference&quot;,&quot;label&quot;:&quot;Senek_2018_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_levodopa/Levodopa_Senek2018_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Suksai_2026_TRS&quot;,&quot;label&quot;:&quot;Suksai_2026 \u00b7 TRS&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_levodopa/pd_Suksai_2026_TRS.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Karlsson_1996_PAGE_UPDRS&quot;,&quot;label&quot;:&quot;Karlsson_1996_PAGE \u00b7 UPDRS&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_levodopa/pd_Karlsson_1996_PAGE_UPDRS.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Nelson_1989_global_assessment_of_motor_function&quot;,&quot;label&quot;:&quot;Nelson_1989 \u00b7 global assessment of motor function&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_levodopa/pd_Nelson_1989_global_assessment_of_motor_function.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Nelson_1989_tapping_score&quot;,&quot;label&quot;:&quot;Nelson_1989 \u00b7 tapping score&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_levodopa/pd_Nelson_1989_tapping_score.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Westin_2011_motor_ratings&quot;,&quot;label&quot;:&quot;Westin_2011 \u00b7 motor ratings&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_levodopa/pd_Westin_2011_motor_ratings.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# levodopa — `Levodopa_Senek2018_nlmixr2lib_carbidopa`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: states transit_fast1, transit_fast2, transit_fast3, transit_fast4, transit_fast5, depot2, transit_slow1, transit_slow2 … (+1 more).

<div class="pk-model-meta" hidden drug="levodopa" model-id="Levodopa_Senek2018_nlmixr2lib_carbidopa" status="needs_review" stale="false" population="healthy subjects and Parkinson&#39;s disease patients" measured-compound="levodopa" parameterization="apparent" topology="manual_model_class"></div>

## Citation
Senek M, Nyholm D, Nielsen EI. Population pharmacokinetics of levodopa/carbidopa microtablets in healthy subjects and Parkinson's disease patients. European journal of clinical pharmacology 74(10):1299–1307 (2018).
  ·  DOI: [10.1007/s00228-018-2497-2](https://doi.org/10.1007/s00228-018-2497-2)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Senek_2018_levodopa_carbidopa`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Senek_2018_levodopa_carbidopa.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at AGE = 48.7, DIS_HEALTHY = 0, DIS_PD_HY = 1.53, DOSE_CARBIDOPA_MG = None, SEXF = 0.389, WT = 70, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve.

## Population and dosing

**Population:** 18 healthy adult volunteers (Study 1) and 18 patients with Parkinson's disease experiencing motor fluctuations (Study 2; Hoehn and Yahr stage 2-5, mean 3.2; 9.6 years since diagnosis, 9.5 years on levodopa) · condition 18 healthy adult volunteers (Study 1) and 18 patients with Parkinson's disease experiencing motor fluctuations (Study 2; Hoehn and Yahr stage 2-5, mean 3.2; 9.6 years since diagnosis, 9.5 years on levodopa) · n = 36.

**Dosing:** oral.

**Dosed compound ≠ measured compound:** dosed levodopa/carbidopa, measured levodopa.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameterization:** apparent.  
**Parameters:** 0 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

_No resolved parameters._

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.273). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: states transit_fast1, transit_fast2, transit_fast3, transit_fast4, transit_fast5, depot2, transit_slow1, transit_slow2 … (+1 more).**

No clearance, volume or rate constant of the model is reported in it. No model template covers this structure. No parameter values were extracted.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has levodopa/carbidopa, the second reading unknown; it also differs on 7 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Senek_2018_levodopa_carbidopa (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

**Extraction notes:**
- unparsed cell Tab2:row1:col3 = '1.31† (10.6) [1.08–1.63]'
- unparsed cell Tab2:row1:col4 = '1.05 (8.57) [0.881–1.23]'
- unparsed cell Tab2:row2:col3 = '46.0 (9.17) [38.6–55.2]'
- unparsed cell Tab2:row2:col4 = '167 (8.13) [142–195]'
- unparsed cell Tab2:row3:col3 = '0.667 (11.2) [0.548–0.837]'
- unparsed cell Tab2:row4:col3 = '44.8 (6.01) [40.0–50.3]'
- unparsed cell Tab2:row5:col3 = '16.1 (6.05) [14.3–18.2]'
- unparsed cell Tab2:row5:col4 = '34.7 (5.73) [30.9–38.7]'
- unparsed cell Tab2:row6:col3 = '85.9 (4.69) [78.1–94.4]'
- unparsed cell Tab2:row6:col4 = '121 (5.27) [109–134]'
- unparsed cell Tab2:row8:col3 = '0.749 (4.67) [0.678–0.816]'
- unparsed cell Tab2:row8:col4 = '0.570 (6.61) [0.50–0.65]'
- unparsed cell Tab2:row9:col3 = '0.129 (45.9) [0.0542–0.268]'
- unparsed cell Tab2:row9:col4 = '0.0256 (32.5) [0.01–0.04]'
- unparsed cell Tab2:row10:col3 = '94.6 (32.8) [52.0–161.5]'
- unparsed cell Tab2:row12:col1 = '− 0.0616 FIX'
- unparsed cell Tab2:row12:col3 = '− 0.0616 FIX'
- unparsed cell Tab2:row12:col5 = '− 0.0967 (27.0)'
- unparsed cell Tab2:row23:col3 = '15.0 (6.14) [13.5–17.1]'
- unparsed cell Tab2:row23:col4 = '7.70 (11.4) [6.08–9.49]'
- unparsed cell Tab2:row24:col3 = '7.07 (6.51) [6.22–8.04]'
- unparsed cell Tab2:row24:col4 = '3.86 (20.2) [2.21–5.27]'
- unparsed cell Tab2:row26:col3 = '0.00406 (9.15) [0.00343–0.00491]'
- unparsed cell Tab2:row26:col4 = '0.00418 (5.85) [0.00372–0.00468]'
- unparsed cell Tab2:row27:col4 = '0.00693 (13.5) [0.00526–0.00880]'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `glm-5.3-flash`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.273 (3/11 fields) | 8 |

<details><summary>8 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['levodopa', 'dopamine', 'metabolism']] | [['levodopa', '3-o-methyldopa', 'metabolism']] | mismatch |
| `gpt-oss-120b` | `parameters[cl/f]` |  | 63 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka]` | 1.2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ld cl/f]` | 48.5 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc/f]` | 168 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc/f]` |  | 168 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | levodopa/carbidopa | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | levodopa | unknown | mismatch |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blevodopa%5D%20Levodopa_Senek2018_nlmixr2lib_carbidopa&amp;body=Drug%3A%20levodopa%0ARecord%3A%20Levodopa_Senek2018_nlmixr2lib_carbidopa%0APaper%3A%20Senek_2018%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_levodopa%2FLevodopa_Senek2018_nlmixr2lib_carbidopa%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-06 13:32 UTC</sub>
