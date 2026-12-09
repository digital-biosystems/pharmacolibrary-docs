<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A02B&quot;,&quot;href&quot;:&quot;atc/A02B.md&quot;},{&quot;label&quot;:&quot;rifabutin&quot;,&quot;href&quot;:&quot;drugs/drug_rifabutin/&quot;},{&quot;label&quot;:&quot;Semere_2024 \u00b7 nlmixr2lib&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# rifabutin — `Rifabutin_Semere2024_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: states central_desacetylrbn, peripheral1_desacetylrbn (+1 more).

<div class="pk-model-meta" hidden drug="rifabutin" model-id="Rifabutin_Semere2024_nlmixr2lib" status="needs_review" stale="false" population="HIV/TB co-infected children" measured-compound="rifabutin" parameterization="apparent" topology="manual_model_class"></div>

## Citation
Semere Gebreyesus M, Wasmann RE, McIlleron H, Oladokun R, Okonkwo P, Wiesner L et al. Population pharmacokinetics of rifabutin among HIV/TB co-infected children on lopinavir/ritonavir-based antiretroviral therapy. Antimicrobial agents and chemotherapy 68(8):e0035424 (2024).
  ·  DOI: [10.1128/aac.00354-24](https://doi.org/10.1128/aac.00354-24)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`SemereGebreyesus_2024_rifabutin`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/SemereGebreyesus_2024_rifabutin.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at AGE = 10, CONMED_LPV = 0, OCC = 0, WAZ = None, WT = 10, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve.

## Population and dosing

**Population:** HIV/tuberculosis co-infected children requiring protease-inhibitor-based antiretroviral therapy. Approximately 60 percent were severely underweight (weight-for-age z-score &lt; -3; overall median -3.33, range -5.15 to -1.32). In the 3-to-15-year cohort 4 of 15 were WHO HIV stage 4 and the remainder sta · condition HIV/tuberculosis co-infected children requiring protease-inhibitor-based antiretroviral therapy. Approximately 60 percent were severely underweight (weight-for-age z-score &lt; -3; overall median -3.33, range -5.15 to -1.32). In the 3-to-15-year cohort 4 of 15 were WHO HIV stage 4 and the remainder sta · n = 28.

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

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.158). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: states central_desacetylrbn, peripheral1_desacetylrbn (+1 more).**

No clearance, volume or rate constant of the model is reported in it. No model template covers this structure. No parameter values were extracted.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has rifabutin → des-rifabutin (metabolism), the second reading none; it also differs on 15 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model SemereGebreyesus_2024_rifabutin (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

**Extraction notes:**
- unparsed cell T2:row2:col1 = '13.6 (8.77–18.8)'
- unparsed cell T2:row2:col3 = 'BSV: 20.7 (15.6–26.0)'
- unparsed cell T2:row3:col1 = '16.2 (12.8–20.7)'
- unparsed cell T2:row4:col1 = '185 (135–251)'
- unparsed cell T2:row5:col1 = '232 (171–313)'
- unparsed cell T2:row6:col1 = '25.1 (17.3–33.1)'
- unparsed cell T2:row7:col3 = 'BOV: 71.9 (59.5–85.1)'
- unparsed cell T2:row8:col1 = '1.27 (0.810–2.14)'
- unparsed cell T2:row8:col3 = 'BOV: 118 (84–175)'
- unparsed cell T2:row9:col1 = '0.544 (0.338–0.805)'
- unparsed cell T2:row9:col3 = 'BOV: 74.8 (44.4–105.0)'
- unparsed cell T2:row11:col1 = '106 (82.1–142.0)'
- unparsed cell T2:row11:col3 = 'BSV: 30.8 (23.2–39.2)'
- unparsed cell T2:row12:col1 = '43.0 (25.9–64.4)'
- unparsed cell T2:row13:col1 = '241 (169–322)'
- unparsed cell T2:row14:col1 = '44.4 (31.5–63.3)'
- unparsed cell T2:row16:col1 = '+158 (+105 to +239)'
- unparsed cell T2:row18:col1 = '−76.6 (−79.8 to −73.1)'
- unparsed cell T2:row19:col1 = '−26.0 (−34.1 to −18.1)'
- unparsed cell T2:row20:col1 = '−72.3 (−83.3 to −57.1)'
- unparsed cell T2:row22:col1 = '18.8 (16.3–21.7)'
- unparsed cell T2:row23:col1 = '10.1 (5.24–15.9)'
- unparsed cell T2:row24:col1 = '10.8 (8.41–13.6)'
- unparsed cell T2:row25:col1 = '11.6 (9.75–14.1)'
- unparsed cell T2:row26:col1 = '28.2 (14.6–42.1)'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.158 (3/19 fields) | 16 |

<details><summary>16 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.bioavailability.theta` |  | 1 | only_one_extracted |
| `gpt-oss-120b` | `model.links` | [['rifabutin', 'des-rifabutin', 'metabolism']] | [] | mismatch |
| `gpt-oss-120b` | `parameters[absorption lag time, lag]` |  | 0.544 | only_one_extracted |
| `gpt-oss-120b` | `parameters[absorption rate constant, ka]` |  | 1.27 | only_one_extracted |
| `gpt-oss-120b` | `parameters[bioavailability, f].rse_percent` | 15.4 |  | mismatch |
| `gpt-oss-120b` | `parameters[bioavailability, f].value` |  | 1 | mismatch |
| `gpt-oss-120b` | `parameters[central volume of distribution, vc,p (l)c]` |  | 185 | only_one_extracted |
| `gpt-oss-120b` | `parameters[clearance conversion (aadac pathway) (l/h)c]` |  | 16.2 | only_one_extracted |
| `gpt-oss-120b` | `parameters[clearance conversion]` | 16.2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[intercompartmental clearance, qp (l/h)c]` |  | 25.1 | only_one_extracted |
| `gpt-oss-120b` | `parameters[lpv/r effect on des-rifabutin clearance]` |  | -76.6 | only_one_extracted |
| `gpt-oss-120b` | `parameters[peripheral volume of distribution, vp,p (l)c]` |  | 232 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_cyp3a4]` |  | 13.6 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_cl_ratio_cyp3a4]` |  | -100 | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_kabs_age]` |  | -72.3 | only_one_extracted |
| `gpt-oss-120b` | `parameters[zwfa effect (each point below -3) on bioavailabilityd]` |  | -26.0 | only_one_extracted |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brifabutin%5D%20Rifabutin_Semere2024_nlmixr2lib&amp;body=Drug%3A%20rifabutin%0ARecord%3A%20Rifabutin_Semere2024_nlmixr2lib%0APaper%3A%20Semere_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_rifabutin%2FRifabutin_Semere2024_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-04 11:47 UTC</sub>
