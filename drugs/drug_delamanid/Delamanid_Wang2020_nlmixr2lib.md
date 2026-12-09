<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J04A&quot;,&quot;href&quot;:&quot;atc/J04A.md&quot;},{&quot;label&quot;:&quot;delamanid&quot;,&quot;href&quot;:&quot;drugs/drug_delamanid/&quot;},{&quot;label&quot;:&quot;Wang_2020 \u00b7 nlmixr2lib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Delamanid_Sawe2026_reference&quot;,&quot;label&quot;:&quot;Sawe_2026_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_delamanid/Delamanid_Sawe2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# delamanid — `Delamanid_Wang2020_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: states depot2 (+1 more).

<div class="pk-model-meta" hidden drug="delamanid" model-id="Delamanid_Wang2020_nlmixr2lib" status="needs_review" stale="false" population="patients with pulmonary multidrug-resistant tuberculosis" measured-compound="delamanid" parameterization="apparent" topology="manual_model_class"></div>

## Citation
Wang X, Mallikaarjun S, Gibiansky E. Population Pharmacokinetic Analysis of Delamanid in Patients with Pulmonary Multidrug-Resistant Tuberculosis. Antimicrobial agents and chemotherapy 65(1) (2020).
  ·  DOI: [10.1128/AAC.01202-20](https://doi.org/10.1128/AAC.01202-20)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Wang_2020_delamanid`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Wang_2020_delamanid.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at ALB = 10, CONMED_EFV = 0, DOSE_DELAMANID_MG = None, OUTPATIENT = 0, REGION_EASTASIA = 0, REGION_SOUTHEASTASIA = 0, SEXF = 0, STUDY_242_07_208 = 0, STUDY_242_09_213 = 0, WT = 55, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve.

## Population and dosing

**Population:** Pulmonary multidrug-resistant tuberculosis (70.4% MDR-TB, 16.8% pre-XDR-TB, 12.8% XDR-TB); 4.2% HIV-coinfected · condition Pulmonary multidrug-resistant tuberculosis (70.4% MDR-TB, 16.8% pre-XDR-TB, 12.8% XDR-TB); 4.2% HIV-coinfected · n = 744.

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

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.211). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: states depot2 (+1 more).**

No clearance, volume or rate constant of the model is reported in it. No model template covers this structure. No parameter values were extracted.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of c max: this record has none, the second reading 333; it also differs on 14 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Wang_2020_delamanid (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

**Extraction notes:**
- unparsed cell tab_3:row2:col2 = '37.1 (35.8-38.4)'
- unparsed cell tab_3:row2:col4 = '37.2 (35.2-39.5)'
- unparsed cell tab_3:row3:col2 = '655 (604-707)'
- unparsed cell tab_3:row3:col4 = '660 (609-780)'
- unparsed cell tab_3:row4:col2 = '104 (90.1-117)'
- unparsed cell tab_3:row4:col4 = '105 (92.9-137)'
- unparsed cell tab_3:row5:col2 = '870 (792-948)'
- unparsed cell tab_3:row5:col4 = '869 (785-982)'
- unparsed cell tab_3:row6:col2 = '0.397 (0.348-0.447)'
- unparsed cell tab_3:row6:col4 = '0.409 (0.364-0.89)'
- unparsed cell tab_3:row7:col2 = '0.825 (0.814-0.837)'
- unparsed cell tab_3:row7:col4 = '0.826 (0.791-1.58)'
- unparsed cell tab_3:row8:col3 = '0.760 (0.749-0.772)'
- unparsed cell tab_3:row8:col5 = '0.761 (0.734-0.791)'
- unparsed cell tab_3:row9:col2 = '0.580 (0.483-0.676)'
- unparsed cell tab_3:row9:col4 = '0.578 (0.498-0.675)'
- unparsed cell tab_3:row10:col2 = '0.248 (0.215-0.281)'
- unparsed cell tab_3:row10:col4 = '0.251 (0.232-0.293)'
- unparsed cell tab_3:row11:col2 = '1.38 (1.3-1.45)'
- unparsed cell tab_3:row11:col4 = '1.38 (1.31-1.44)'
- unparsed cell tab_3:row12:col4 = '1.26 (1.22-1.29)'
- unparsed cell tab_3:row12:col6 = '1.26 (1.19-1.34)'
- unparsed cell tab_3:row13:col4 = '1.09 (1.08-1.10)'
- unparsed cell tab_3:row13:col6 = '1.09 (1.05-1.13)'
- unparsed cell tab_3:row14:col3 = '0.316 (0.162-0.47)'
- unparsed cell tab_3:row14:col5 = '0.318 (0.0742-0.489)'
- unparsed cell tab_3:row15:col4 = '1.65 (1.45-1.85)'
- unparsed cell tab_3:row15:col6 = '1.66 (1.43-1.86)'
- unparsed cell tab_3:row16:col3 = '1.53 (1.43-1.63)'
- unparsed cell tab_3:row16:col5 = '1.53 (1.44-1.63)'
- unparsed cell tab_3:row17:col4 = '1.40 (1.32-1.48)'
- unparsed cell tab_3:row17:col6 = '1.40 (1.34-1.47)'
- unparsed cell tab_3:row18:col3 = 'Ϫ0.892 (Ϫ1.03 to Ϫ0.756)'
- unparsed cell tab_3:row18:col5 = 'Ϫ0.899 (Ϫ1.22 to Ϫ0.583)'
- unparsed cell tab_3:row20:col3 = '⌺(1,1)'
- unparsed cell tab_3:row20:col4 = '0.0715 (0.0706-0.0724)'
- unparsed cell tab_3:row20:col6 = '0.0709 (0.0652-0.0762)'
- unparsed cell tab_3:row21:col3 = '⌺(2,2)'
- unparsed cell tab_3:row21:col4 = '0.174 (0.163-0.186)'
- unparsed cell tab_3:row21:col6 = '0.176 (0.15-0.204)'
- unparsed cell tab_3:row22:col2 = '⌺(3,3)'
- unparsed cell tab_3:row22:col3 = '1,950 (1880-2020)'
- unparsed cell tab_3:row22:col5 = '1,950 (1650-2290)'
- unparsed cell tab_3:row23:col1 = '⌺(4,4)'
- unparsed cell tab_3:row23:col2 = '2.39 (2.05-2.73)'
- unparsed cell tab_3:row23:col4 = '2.38 (0.399-6.86)'
- LLM selected parameter table(s) 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.211 (4/19 fields) | 15 |

<details><summary>15 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[c max]` |  | 333 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl albͻ3.4]` | 17 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl/f].covariate_forms` | ['linear_fractional'] | [] | mismatch |
| `gpt-oss-120b` | `parameters[cl/f].value` | 1 | 23.7 | mismatch |
| `gpt-oss-120b` | `parameters[f 1,neasian]` | 15 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[f_1_pm]` | 11 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k a,am]` | 5 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[lag am]` | 6 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[q/f].value` | 3 | 71.9 | mismatch |
| `gpt-oss-120b` | `parameters[theta_q49_pm]` | 9 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_tlag_pm]` | 10 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v 2 , v 3,wt]` | 13 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v 2 /f]` | 2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v 3 /f]` | 4 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v 3,sex]` | 14 |  | only_one_extracted |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdelamanid%5D%20Delamanid_Wang2020_nlmixr2lib&amp;body=Drug%3A%20delamanid%0ARecord%3A%20Delamanid_Wang2020_nlmixr2lib%0APaper%3A%20Wang_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_delamanid%2FDelamanid_Wang2020_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 12:43 UTC</sub>
