<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;G02C&quot;,&quot;href&quot;:&quot;atc/G02C.md&quot;},{&quot;label&quot;:&quot;elinzanetant&quot;,&quot;href&quot;:&quot;drugs/drug_elinzanetant/&quot;},{&quot;label&quot;:&quot;Willmann_2024 \u00b7 nlmixr2lib&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# elinzanetant — `Elinzanetant_Willmann2024_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: states central_c13, peripheral1_c13, central_m3034, peripheral1_m3034, central_m27, peripheral1_m27, central_m1821 (+1 more).

<div class="pk-model-meta" hidden drug="elinzanetant" model-id="Elinzanetant_Willmann2024_nlmixr2lib" status="needs_review" stale="false" population="healthy adults and women with vasomotor symptoms" measured-compound="elinzanetant" parameterization="apparent" topology="manual_model_class"></div>

## Citation
Willmann S, Lloyd A, Austin R, Joseph S, Solms A, Zhang Y et al. Population pharmacokinetic-pharmacodynamic model of elinzanetant based on integrated clinical phase I and II data. CPT: pharmacometrics & systems pharmacology 13(12):2137–2149 (2024).
  ·  DOI: [10.1002/psp4.13226](https://doi.org/10.1002/psp4.13226)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Willmann_2024_elinzanetant`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Willmann_2024_elinzanetant.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at FED_HIGHFAT = 0, FORM_ELZ_HARDGEL = 0, T_FIRSTDOSE = None, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve.

## Population and dosing

**Population:** 70.3% healthy volunteers, 29.7% women with moderate-to-severe vasomotor symptoms associated with menopause · condition 70.3% healthy volunteers, 29.7% women with moderate-to-severe vasomotor symptoms associated with menopause · n = 195.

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

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.227). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: states central_c13, peripheral1_c13, central_m3034, peripheral1_m3034, central_m27, peripheral1_m27, central_m1821 (+1 more).**

No clearance, volume or rate constant of the model is reported in it. No model template covers this structure. No parameter values were extracted.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has elinzanetant → m27 (metabolism); elinzanetant → m30/34 (metabolism); m27 → m18/21 (metabolism) …, the second reading none; it also differs on 33 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Willmann_2024_elinzanetant (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

**Extraction notes:**
- unparsed cell psp413226-tbl-0002:row6:col1 = 'h−1'
- unparsed cell psp413226-tbl-0002:row20:col6 = 'M27 clearance in typical subject at mid‐point of circadian variation'
- unparsed cell psp413226-tbl-0002:row21:col6 = 'M27 volume of central compartment'
- unparsed cell psp413226-tbl-0002:row22:col6 = 'M27 volume of peripheral compartment'
- unparsed cell psp413226-tbl-0002:row23:col6 = 'M27 inter‐compartmental clearance'
- unparsed cell psp413226-tbl-0002:row24:col6 = 'M27 Vmax at mid‐point of circadian variation'
- unparsed cell psp413226-tbl-0002:row25:col6 = 'M27 Km'
- unparsed cell psp413226-tbl-0002:row38:col6 = 'Variance of exponential IIV on metabolite clearances (CL27, CL3034, and CL1821)'
- unparsed cell psp413226-tbl-0002:row56:col6 = 'Variance of additive residual error for log‐transformed [13C5]‐elinzanetant observations'
- unparsed cell psp413226-tbl-0002:row60:col6 = 'Variance of additive residual error for log‐transformed M27 observations'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.227 (10/44 fields) | 34 |

<details><summary>34 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['elinzanetant', 'm27', 'metabolism'], ['elinzanetant', 'm30/34', 'metabolism'], ['m27', 'm18/21', 'metabolism'], ['m30/34', 'm18/21', 'metabolism']] | [] | mismatch |
| `gpt-oss-120b` | `model.parameterization` | mechanistic | apparent | mismatch |
| `gpt-oss-120b` | `parameters[alagref d].covariate_forms` | [] | ['additive_shift'] | mismatch |
| `gpt-oss-120b` | `parameters[alagref d].rse_percent` | 0.163 |  | mismatch |
| `gpt-oss-120b` | `parameters[alfed2]` | 0.545 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ampmet]` |  | 0.225 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl1821pop]` | 9.10 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl27pop]` | 4.11 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl3034pop]` | 4.14 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clpop].rse_percent` | 4.94 |  | mismatch |
| `gpt-oss-120b` | `parameters[fref e].parameter_id` | Q44 | Q87 | mismatch |
| `gpt-oss-120b` | `parameters[fref e].rse_percent` | 1.78 |  | mismatch |
| `gpt-oss-120b` | `parameters[karef d].rse_percent` | 7.22 |  | mismatch |
| `gpt-oss-120b` | `parameters[km18/21]` | 45.8 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[km27]` | 17.7 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[km3034]` |  | 7.87 | only_one_extracted |
| `gpt-oss-120b` | `parameters[q27]` |  | 4.45 | only_one_extracted |
| `gpt-oss-120b` | `parameters[q27]` | 4.45 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[q3034]` | 3.65 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[q].rse_percent` | 2.56 |  | mismatch |
| `gpt-oss-120b` | `parameters[theta_tlag_category]` |  | 8.05 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc1821]` | 0.636 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc27]` | 1.85 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc3034]` | 3.58 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vcpop].parameter_id` | Q61 | Q63 | mismatch |
| `gpt-oss-120b` | `parameters[vcpop].rse_percent` | 4.64 |  | mismatch |
| `gpt-oss-120b` | `parameters[vmax27]` | 42.6 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vmax3034]` |  | 24.1 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vmax3034]` | 24.1 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vp27]` | 40.4 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vp3034]` | 15.6 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vp].rse_percent` | 2.00 |  | mismatch |
| `gpt-oss-120b` | `parameters[θshift]` | 8.05 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[λ].rse_percent` | 9.51 |  | mismatch |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Belinzanetant%5D%20Elinzanetant_Willmann2024_nlmixr2lib&amp;body=Drug%3A%20elinzanetant%0ARecord%3A%20Elinzanetant_Willmann2024_nlmixr2lib%0APaper%3A%20Willmann_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_elinzanetant%2FElinzanetant_Willmann2024_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 08:15 UTC</sub>
