<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;repotrectinib&quot;,&quot;href&quot;:&quot;drugs/drug_repotrectinib/&quot;},{&quot;label&quot;:&quot;Du_2025 \u00b7 nlmixr2lib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Repotrectinib_Du2025_reference&quot;,&quot;label&quot;:&quot;Du_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_repotrectinib/Repotrectinib_Du2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# repotrectinib — `Repotrectinib_Du2025_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: states ctroughHold.

<div class="pk-model-meta" hidden drug="repotrectinib" model-id="Repotrectinib_Du2025_nlmixr2lib" status="needs_review" stale="false" population="healthy volunteers and patients with advanced solid tumors harboring ALK, ROS1, or NTRK1-3 rearrangements" measured-compound="repotrectinib" parameterization="apparent" topology="manual_model_class"></div>

## Citation
Du S, Hu Z, Shen J, Hamuro L, Lam J, Lu M et al. A Novel Empirical Autoinduction Model to Characterize the Population Pharmacokinetics and Recommend Dose for Repotrectinib in Adult and Adolescents With Advanced Solid Tumors Harboring ALK, ROS1, or NTRK1-3 Rearrangements. CPT: pharmacometrics & systems pharmacology 14(7):1179–1190 (2025).
  ·  DOI: [10.1002/psp4.70036](https://doi.org/10.1002/psp4.70036)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Du_2025_repotrectinib`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Du_2025_repotrectinib.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at AGE = 51.5, DIS_HEALTHY = 0, FASTED_STRICT = 0, FED = 0, FED_MISSING = 0, WT = 70, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve.

## Population and dosing

**Population:** Advanced or metastatic solid tumors harboring ALK, ROS1 or NTRK1-3 rearrangements (363 ROS1, 65 NTRK3, 54 NTRK1, 35 ALK, 9 NTRK2), plus 118 healthy volunteers · condition Advanced or metastatic solid tumors harboring ALK, ROS1 or NTRK1-3 rearrangements (363 ROS1, 65 NTRK3, 54 NTRK1, 35 ALK, 9 NTRK2), plus 118 healthy volunteers · n = 644.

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

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by qwen3.8-27b (partly confirmed, agreement 0.765). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: states ctroughHold.**

No clearance, volume or rate constant of the model is reported in it. No model template covers this structure. No parameter values were extracted.

A second, independent reading of the paper (`qwen3.8-27b`) disagrees on the value of clmaxage_age_effect_on_clmax: this record has none, the second reading -0.292; it also differs on 7 more fields. That field does not shape the model.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Du_2025_repotrectinib (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

**Extraction notes:**
- unparsed cell psp470036-tbl-0002:row2:col5 = '[6.471, 7.729]'
- unparsed cell psp470036-tbl-0002:row3:col5 = '[16.12, 23.48]'
- unparsed cell psp470036-tbl-0002:row4:col5 = '[203.7, 238.3]'
- unparsed cell psp470036-tbl-0002:row5:col5 = '[4.347, 5.613]'
- unparsed cell psp470036-tbl-0002:row6:col5 = '[0.0501, 0.0581]'
- unparsed cell psp470036-tbl-0002:row7:col5 = '[0.1148, 0.1332]'
- unparsed cell psp470036-tbl-0002:row8:col5 = '[0.125, 0.157]'
- unparsed cell psp470036-tbl-0002:row9:col5 = '[0.1794, 0.2066]'
- unparsed cell psp470036-tbl-0002:row10:col5 = '[0.4665, 0.5735]'
- unparsed cell psp470036-tbl-0002:row11:col5 = '[0.6877, 0.8323]'
- unparsed cell psp470036-tbl-0002:row12:col5 = '[0.5628, 0.7152]'
- unparsed cell psp470036-tbl-0002:row13:col5 = '[0.4742, 0.5918]'
- unparsed cell psp470036-tbl-0002:row14:col5 = '[0.4073, 0.4347]'
- unparsed cell psp470036-tbl-0002:row15:col5 = '[0.3437, 0.6123]'
- unparsed cell psp470036-tbl-0002:row16:col5 = '[0.8601, 1.062]'
- unparsed cell psp470036-tbl-0002:row17:col5 = '[−0.8969, −0.8111]'
- unparsed cell psp470036-tbl-0002:row18:col5 = '[1.464, 1.716]'
- unparsed cell psp470036-tbl-0002:row19:col5 = '[62.93, 91.07]'
- unparsed cell psp470036-tbl-0002:row21:col5 = '[26.23, 68.17]'
- unparsed cell psp470036-tbl-0002:row22:col5 = '[−0.3445, −0.2395]'
- unparsed cell psp470036-tbl-0002:row24:col5 = '[0.0233, 0.0549]'
- unparsed cell psp470036-tbl-0002:row25:col5 = '[0.6161, 0.9199]'
- unparsed cell psp470036-tbl-0002:row26:col5 = '[0.3416, 0.5744]'
- unparsed cell psp470036-tbl-0002:row27:col5 = '[0.07121, 0.121]'
- unparsed cell psp470036-tbl-0002:row28:col5 = '[0.2413, 0.4687]'
- unparsed cell psp470036-tbl-0002:row29:col5 = '[0.2394, 0.3386]'
- unparsed cell psp470036-tbl-0002:row31:col5 = '[0.3261, 0.3439]'
- unparsed cell psp470036-tbl-0002:row33:col5 = '[0.4131, 0.4349]'
- unparsed cell psp470036-tbl-0002:row34:col5 = '[9.497, 11.7]'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `gpt-6-luna`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `qwen3.8-27b` | partly confirmed | 0.765 (26/34 fields) | 8 |

<details><summary>8 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `qwen3.8-27b` | `parameters[clmaxage_age_effect_on_clmax]` |  | -0.292 | only_one_extracted |
| `qwen3.8-27b` | `parameters[clqwt_body_weight_on_cl_and_q]` | 0.477 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[f1unknown; bioavailability at unknown food status]` | 0.533 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[tc50 (h); time to achieve half of clmax]` | 47.2 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_cl_age]` | -0.292 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_q319_body_weight]` | 0.962 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_q31_body_weight]` |  | 0.477 | only_one_extracted |
| `qwen3.8-27b` | `parameters[vcvpwt_body_weight_effect_on_v2_and_v3]` |  | 0.962 | only_one_extracted |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brepotrectinib%5D%20Repotrectinib_Du2025_nlmixr2lib&amp;body=Drug%3A%20repotrectinib%0ARecord%3A%20Repotrectinib_Du2025_nlmixr2lib%0APaper%3A%20Du_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_repotrectinib%2FRepotrectinib_Du2025_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 05:57 UTC</sub>
