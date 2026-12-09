<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D11A&quot;,&quot;href&quot;:&quot;atc/D11A.md&quot;},{&quot;label&quot;:&quot;dupilumab&quot;,&quot;href&quot;:&quot;drugs/drug_dupilumab/&quot;},{&quot;label&quot;:&quot;Zhang_2021 \u00b7 nlmixr2lib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Dupilumab_Kovalenko2020_population_estimates&quot;,&quot;label&quot;:&quot;Kovalenko_2020_population_estimates&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_dupilumab/Dupilumab_Kovalenko2020_population_estimates.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Dupilumab_Zhang2019_reference&quot;,&quot;label&quot;:&quot;Zhang_2019_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_dupilumab/Dupilumab_Zhang2019_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Zhang_2025_FEV1&quot;,&quot;label&quot;:&quot;Zhang_2025 \u00b7 FEV1&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_dupilumab/pd_Zhang_2025_FEV1.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Zhang_2017_ACoP_6_TARC&quot;,&quot;label&quot;:&quot;Zhang_2017_ACoP_6 \u00b7 TARC&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_dupilumab/pd_Zhang_2017_ACoP_6_TARC.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Zhang_2017_ACoP_7_FEV1&quot;,&quot;label&quot;:&quot;Zhang_2017_ACoP_7 \u00b7 FEV1&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_dupilumab/pd_Zhang_2017_ACoP_7_FEV1.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Zhang_2018_ACoP_FEV1&quot;,&quot;label&quot;:&quot;Zhang_2018_ACoP \u00b7 FEV1&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_dupilumab/pd_Zhang_2018_ACoP_FEV1.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# dupilumab — `Dupilumab_Zhang2021_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: Michaelis-Menten elimination.

<div class="pk-model-meta" hidden drug="dupilumab" model-id="Dupilumab_Zhang2021_nlmixr2lib" status="needs_review" stale="false" population="adults and adolescents with asthma" measured-compound="dupilumab" parameterization="apparent" topology="manual_model_class"></div>

## Citation
Zhang L, Gao Y, Li M, Xu C, Davis JD, Kanamaluru V et al. Population pharmacokinetic analysis of dupilumab in adult and adolescent patients with asthma. CPT: pharmacometrics & systems pharmacology 10(8):941–952 (2021).
  ·  DOI: [10.1002/psp4.12667](https://doi.org/10.1002/psp4.12667)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Zhang_2021_dupilumab`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Zhang_2021_dupilumab.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at ADA_POS = 0, ALB = 44, CRCL = 111, WT = 78, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve.

## Population and dosing

**Population:** Pooled cohort of 202 healthy adults and 1912 patients with moderate-to-severe asthma (1844 adults + 68 adolescents aged 12 to &lt;18 years). · condition Pooled cohort of 202 healthy adults and 1912 patients with moderate-to-severe asthma (1844 adults + 68 adolescents aged 12 to &lt;18 years). · n = 2114.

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

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.448). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: Michaelis-Menten elimination.**

No clearance, volume or rate constant of the model is reported in it. No model template covers this structure. No parameter values were extracted.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of theta_kel_ada: this record has 0.191, the second reading none; it also differs on 15 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Zhang_2021_dupilumab (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

**Extraction notes:**
- unparsed cell psp412667-tbl-0003:row1:col2 = '2.77%'
- unparsed cell psp412667-tbl-0003:row1:col3 = '[0.0395; 0.0442]'
- unparsed cell psp412667-tbl-0003:row1:col5 = '[0.0389; 0.0448]'
- unparsed cell psp412667-tbl-0003:row2:col2 = '2.43%'
- unparsed cell psp412667-tbl-0003:row2:col3 = '[2.63; 2.90]'
- unparsed cell psp412667-tbl-0003:row2:col5 = '[2.63; 2.91]'
- unparsed cell psp412667-tbl-0003:row3:col2 = '6.97%'
- unparsed cell psp412667-tbl-0003:row3:col3 = '[0.0819; 0.108]'
- unparsed cell psp412667-tbl-0003:row3:col5 = '[0.074; 0.119]'
- unparsed cell psp412667-tbl-0003:row4:col2 = '4.36%'
- unparsed cell psp412667-tbl-0003:row4:col3 = '[0.148; 0.177]'
- unparsed cell psp412667-tbl-0003:row4:col5 = '[0.142; 0.189]'
- unparsed cell psp412667-tbl-0003:row5:col2 = '3.80%'
- unparsed cell psp412667-tbl-0003:row5:col3 = '[1.28; 1.49]'
- unparsed cell psp412667-tbl-0003:row5:col5 = '[1.23; 1.56]'
- unparsed cell psp412667-tbl-0003:row6:col2 = '13.6%'
- unparsed cell psp412667-tbl-0003:row6:col3 = '[1.52; 2.65]'
- unparsed cell psp412667-tbl-0003:row6:col5 = '[1.49; 2.93]'
- unparsed cell psp412667-tbl-0003:row7:col2 = '3.80%'
- unparsed cell psp412667-tbl-0003:row7:col3 = '[0.243; 0.283]'
- unparsed cell psp412667-tbl-0003:row7:col5 = '[0.230; 0.287]'
- unparsed cell psp412667-tbl-0003:row8:col2 = '3.27%'
- unparsed cell psp412667-tbl-0003:row8:col3 = '[0.569; 0.649]'
- unparsed cell psp412667-tbl-0003:row8:col5 = '[0.567; 0.650]'
- unparsed cell psp412667-tbl-0003:row9:col2 = '22.5%'
- unparsed cell psp412667-tbl-0003:row9:col3 = '[0.122; 0.321]'
- unparsed cell psp412667-tbl-0003:row9:col5 = '[0.149; 0.273]'
- unparsed cell psp412667-tbl-0003:row10:col2 = '13.6%'
- unparsed cell psp412667-tbl-0003:row10:col3 = '[0.139; 0.243]'
- unparsed cell psp412667-tbl-0003:row10:col5 = '[0.112; 0.276]'
- unparsed cell psp412667-tbl-0003:row11:col2 = '12.1%'
- unparsed cell psp412667-tbl-0003:row11:col3 = '[0.164; 0.269]'
- unparsed cell psp412667-tbl-0003:row11:col5 = '[0.118; 0.354]'
- unparsed cell psp412667-tbl-0003:row12:col2 = '3.89%'
- unparsed cell psp412667-tbl-0003:row12:col3 = '[0.615; 0.719]'
- unparsed cell psp412667-tbl-0003:row12:col5 = '[0.606; 0.725]'
- unparsed cell psp412667-tbl-0003:row13:col2 = '12.3%'
- unparsed cell psp412667-tbl-0003:row13:col3 = '[−0.604; −0.365]'
- unparsed cell psp412667-tbl-0003:row13:col5 = '[−0.605; −0.352]'
- unparsed cell psp412667-tbl-0003:row14:col2 = '24.0%'
- unparsed cell psp412667-tbl-0003:row14:col3 = '[0.117; 0.332]'
- unparsed cell psp412667-tbl-0003:row14:col5 = '[0.075; 0.364]'
- LLM selected parameter table(s) 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.448 (13/29 fields) | 16 |

<details><summary>16 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[theta_kel_ada]` | 0.191 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_kel_weight_power]` |  | 0.217 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q319_weight_power].rse_percent` | 0.214 | 22.5 | mismatch |
| `gpt-oss-120b` | `parameters[theta_q335_ada]` |  | 0.191 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_q335_weight_power]` | 0.217 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_v2_albumin_power].rse_percent` | -0.482 | 12.3 | mismatch |
| `gpt-oss-120b` | `parameters[typical value of f sc]` | 0.609 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[typical value of k 23].parameter_id` | Q304 | Q48 | mismatch |
| `gpt-oss-120b` | `parameters[typical value of k 23].rse_percent` | 0.0955 | 6.97 | mismatch |
| `gpt-oss-120b` | `parameters[typical value of k a].parameter_id` | Q95 | Q49 | mismatch |
| `gpt-oss-120b` | `parameters[typical value of k a].rse_percent` | 0.263 | 3.80 | mismatch |
| `gpt-oss-120b` | `parameters[typical value of k e].covariate_forms` | ['linear_fractional'] | ['power'] | mismatch |
| `gpt-oss-120b` | `parameters[typical value of k e].rse_percent` | 0.0419 | 2.77 | mismatch |
| `gpt-oss-120b` | `parameters[typical value of k m].rse_percent` | 2.07 | 13.6 | mismatch |
| `gpt-oss-120b` | `parameters[typical value of v 2].rse_percent` | 2.76 | 2.43 | mismatch |
| `gpt-oss-120b` | `parameters[typical value of vmax].rse_percent` | 1.39 | 3.80 | mismatch |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdupilumab%5D%20Dupilumab_Zhang2021_nlmixr2lib&amp;body=Drug%3A%20dupilumab%0ARecord%3A%20Dupilumab_Zhang2021_nlmixr2lib%0APaper%3A%20Zhang_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_dupilumab%2FDupilumab_Zhang2021_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 08:14 UTC</sub>
