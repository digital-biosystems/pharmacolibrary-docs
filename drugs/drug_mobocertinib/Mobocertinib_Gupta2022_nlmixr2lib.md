<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;mobocertinib&quot;,&quot;href&quot;:&quot;drugs/drug_mobocertinib/&quot;},{&quot;label&quot;:&quot;Gupta_2022 \u00b7 nlmixr2lib&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# mobocertinib — `Mobocertinib_Gupta2022_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: states transit1, transit2, transit3, central_ap32960, peripheral1_ap32960, central_ap32914, enzyme.

<div class="pk-model-meta" hidden drug="mobocertinib" model-id="Mobocertinib_Gupta2022_nlmixr2lib" status="needs_review" stale="false" population="healthy volunteers and patients with mNSCLC" measured-compound="mobocertinib" parameterization="apparent" topology="manual_model_class"></div>

## Citation
Gupta N, Pierrillas PB, Hanley MJ, Zhang S, Diderichsen PM. Population pharmacokinetics of mobocertinib in healthy volunteers and patients with non-small cell lung cancer. CPT: pharmacometrics & systems pharmacology 11(6):731–744 (2022).
  ·  DOI: [10.1002/psp4.12785](https://doi.org/10.1002/psp4.12785)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Gupta_2022_mobocertinib`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Gupta_2022_mobocertinib.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at DIS_HEALTHY = 0, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve.

## Population and dosing

**Population:** 317 adults with metastatic non-small cell lung cancer (EGFR or HER2 mutations; 289 with at least one prior treatment) and 110 healthy adult volunteers (Table 2). · condition 317 adults with metastatic non-small cell lung cancer (EGFR or HER2 mutations; 289 with at least one prior treatment) and 110 healthy adult volunteers (Table 2). · n = 427.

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

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by qwen3.8-27b (not confirmed, agreement 0.846). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: states transit1, transit2, transit3, central_ap32960, peripheral1_ap32960, central_ap32914, enzyme.**

No clearance, volume or rate constant of the model is reported in it. No model template covers this structure. No parameter values were extracted.

A second, independent reading of the paper (`qwen3.8-27b`) disagrees on `parameters[cl_mobo/f].parameter_id`: this record has Q351, the second reading Q27; it also differs on 3 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Gupta_2022_mobocertinib (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery
- unparsed cell Gupta_2022_table_p8_1:row1:col1 = '0.752ᵃ'
- unparsed cell Gupta_2022_table_p8_1:row1:col4 = '2.12 h⁻¹'
- unparsed cell Gupta_2022_table_p8_1:row2:col1 = '7.76ᵃ'
- unparsed cell Gupta_2022_table_p8_1:row2:col4 = '2340 L'
- unparsed cell Gupta_2022_table_p8_1:row3:col1 = '4.68ᵃ'
- unparsed cell Gupta_2022_table_p8_1:row4:col1 = '2.46ᵃ'
- unparsed cell Gupta_2022_table_p8_1:row5:col4 = '1110 L'
- unparsed cell Gupta_2022_table_p8_1:row6:col1 = '4.76ᵃ'
- unparsed cell Gupta_2022_table_p8_1:row7:col1 = '2.55ᵃ'
- unparsed cell Gupta_2022_table_p8_1:row7:col4 = '12.8 L'
- unparsed cell Gupta_2022_table_p8_1:row8:col1 = '3.28ᵃ'
- unparsed cell Gupta_2022_table_p8_1:row9:col4 = '1090 L'
- unparsed cell Gupta_2022_table_p8_1:row10:col1 = '4.82ᵃ'
- unparsed cell Gupta_2022_table_p8_1:row11:col1 = '3.42ᵃ'
- unparsed cell Gupta_2022_table_p8_1:row11:col4 = '30.6 L'
- unparsed cell Gupta_2022_table_p8_1:row16:col1 = '−5.54ᵃ'
- unparsed cell Gupta_2022_table_p8_1:row16:col4 = '0.00392 h⁻¹'
- unparsed cell Gupta_2022_table_p8_1:row17:col1 = '−1.55ᵃ'
- unparsed cell Gupta_2022_table_p8_1:row17:col4 = '213 nM'
- unparsed cell Gupta_2022_table_p8_1:row20:col4 = '45.7%'
- unparsed cell Gupta_2022_table_p8_1:row21:col4 = '48.7%'
- unparsed cell Gupta_2022_table_p8_1:row22:col4 = '49.6%'
- unparsed cell Gupta_2022_table_p8_1:row24:col4 = '39.6%'
- unparsed cell Gupta_2022_table_p8_1:row27:col4 = '54.3%'
- unparsed cell Gupta_2022_table_p8_1:row32:col4 = '41.4%'
- unparsed cell Gupta_2022_table_p8_1:row33:col4 = '37.3%'
- unparsed cell Gupta_2022_table_p8_1:row34:col4 = '40.5%'

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `gpt-6-luna`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `qwen3.8-27b` | not confirmed | 0.846 (22/26 fields) | 4 |

<details><summary>4 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `qwen3.8-27b` | `parameters[cl_mobo/f].parameter_id` | Q351 | Q27 | mismatch |
| `qwen3.8-27b` | `parameters[f]` |  |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[hv on cl_mobo/f].parameter_id` | Q27 | Q351 | mismatch |
| `qwen3.8-27b` | `parameters[hv on vc_mobo/f].parameter_id` | Q290 | Q354 | mismatch |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmobocertinib%5D%20Mobocertinib_Gupta2022_nlmixr2lib&amp;body=Drug%3A%20mobocertinib%0ARecord%3A%20Mobocertinib_Gupta2022_nlmixr2lib%0APaper%3A%20Gupta_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_mobocertinib%2FMobocertinib_Gupta2022_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 02:58 UTC</sub>
