<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;selumetinib&quot;,&quot;href&quot;:&quot;drugs/drug_selumetinib/&quot;},{&quot;label&quot;:&quot;Patel_2017 \u00b7 nlmixr2lib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Selumetinib_Patel2018_reference&quot;,&quot;label&quot;:&quot;Patel_2018_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_selumetinib/Selumetinib_Patel2018_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Selumetinib_Tong2017_reference&quot;,&quot;label&quot;:&quot;Tong_2017_ACoP_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_selumetinib/Selumetinib_Tong2017_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Selumetinib_Tong2019_reference&quot;,&quot;label&quot;:&quot;Tong_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_selumetinib/Selumetinib_Tong2019_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# selumetinib — `Selumetinib_Patel2017_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: states central_ndmsel, peripheral1_ndmsel (+1 more).

<div class="pk-model-meta" hidden drug="selumetinib" model-id="Selumetinib_Patel2017_nlmixr2lib" status="needs_review" stale="false" population="adults with advanced solid tumors and children with recurrent low-grade gliomas" measured-compound="selumetinib" parameterization="apparent" topology="manual_model_class"></div>

## Citation
Patel YT, Daryani VM, Patel P, Zhou D, Fangusaro J, Carlile DJ et al. Population Pharmacokinetics of Selumetinib and Its Metabolite N-desmethyl-selumetinib in Adult Patients With Advanced Solid Tumors and Children With Low-Grade Gliomas. CPT: pharmacometrics & systems pharmacology 6(5):305–314 (2017).
  ·  DOI: [10.1002/psp4.12175](https://doi.org/10.1002/psp4.12175)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Patel_2017_selumetinib`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Patel_2017_selumetinib.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at AGE = 53, ALT = 25, BSA = 1.81, FED = 0, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve.

## Population and dosing

**Population:** Pooled adults with advanced solid tumors (Study 16: non-small-cell lung cancer, n=42; Study 20: advanced solid malignancies, n=30) and children with recurrent or refractory low-grade glioma (Study 29, n=33). External validation in 44 additional pediatric LGG patients (Study 29B, NCT01089101). · condition Pooled adults with advanced solid tumors (Study 16: non-small-cell lung cancer, n=42; Study 20: advanced solid malignancies, n=30) and children with recurrent or refractory low-grade glioma (Study 29, n=33). External validation in 44 additional pediatric LGG patients (Study 29B, NCT01089101). · n = 105.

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

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by qwen3.8-27b (not confirmed, agreement 0.138). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: states central_ndmsel, peripheral1_ndmsel (+1 more).**

No clearance, volume or rate constant of the model is reported in it. No model template covers this structure. No parameter values were extracted.

A second, independent reading of the paper (`qwen3.8-27b`) disagrees on which compound was dosed: this record has selumetinib, the second reading unknown; it also differs on 24 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Patel_2017_selumetinib (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

**Extraction notes:**
- unparsed cell psp412175-tbl-0002:row2:col1 = 'Duration of zero‐order drug input in the gut (D1)'
- unparsed cell psp412175-tbl-0002:row2:col4 = '0.612 (0.493–0.756)'
- unparsed cell psp412175-tbl-0002:row3:col1 = 'Lag‐time for drug appearance in the gut (ALAG1)'
- unparsed cell psp412175-tbl-0002:row3:col4 = '0.331 (0.293–0.376)'
- unparsed cell psp412175-tbl-0002:row4:col4 = '13.6 (12.7–14.7)'
- unparsed cell psp412175-tbl-0002:row5:col4 = '31.7 (16.9–37.9)'
- unparsed cell psp412175-tbl-0002:row6:col4 = '53.8 (43.7–67.0)'
- unparsed cell psp412175-tbl-0002:row7:col4 = '8.1 (6.3–10.4)'
- unparsed cell psp412175-tbl-0002:row8:col4 = '3.7 (1.1–5.1)'
- unparsed cell psp412175-tbl-0002:row9:col4 = '0.119 (0.024–0.209)'
- unparsed cell psp412175-tbl-0002:row10:col4 = '4.05 (2.46–4.57)'
- unparsed cell psp412175-tbl-0002:row11:col4 = '0.349 (0.303–0.475)'
- unparsed cell psp412175-tbl-0002:row12:col4 = '0.892 (0.615–1.251)'
- unparsed cell psp412175-tbl-0002:row13:col4 = '1.04 (0.22–2.08)'
- unparsed cell psp412175-tbl-0002:row14:col4 = '0.357 (0.137–0.596)'
- unparsed cell psp412175-tbl-0002:row15:col4 = '0.212 (0.110–0.316)'
- unparsed cell psp412175-tbl-0002:row17:col1 = 'Interindividual variance for D1'
- unparsed cell psp412175-tbl-0002:row17:col4 = '0.217 (0.084–0.495)'
- unparsed cell psp412175-tbl-0002:row18:col1 = 'Interindividual variance for ALAG1'
- unparsed cell psp412175-tbl-0002:row18:col4 = '0.168 (0.084–0.285)'
- unparsed cell psp412175-tbl-0002:row19:col4 = '0.076 (0.042–0.118)'
- unparsed cell psp412175-tbl-0002:row20:col1 = 'Interindividual variance for V2'
- unparsed cell psp412175-tbl-0002:row20:col4 = '0.173 (0.074–0.478)'
- unparsed cell psp412175-tbl-0002:row21:col1 = 'Interindividual variance for V3'
- unparsed cell psp412175-tbl-0002:row21:col4 = '0.340 (0.193–0.552)'
- unparsed cell psp412175-tbl-0002:row22:col4 = '0.279 (0.116–0.619)'
- unparsed cell psp412175-tbl-0002:row23:col1 = 'Correlation between ηD1 and ηALAG1'
- unparsed cell psp412175-tbl-0002:row24:col1 = 'Correlation between ηD1 and ηV2'
- unparsed cell psp412175-tbl-0002:row25:col1 = 'Correlation between ηALAG1 and ηV2'
- unparsed cell psp412175-tbl-0002:row26:col1 = 'Correlation between ηCL and ηV2'
- unparsed cell psp412175-tbl-0002:row27:col1 = 'Correlation between ηV3 and ηQ'
- unparsed cell psp412175-tbl-0002:row29:col1 = 'Inter‐occasion variance for D1'
- unparsed cell psp412175-tbl-0002:row29:col4 = '0.257 (0.109–0.566)'
- unparsed cell psp412175-tbl-0002:row30:col1 = 'Inter‐occasion variance for ALAG1'
- unparsed cell psp412175-tbl-0002:row30:col4 = '0.297 (0.196–0.409)'
- unparsed cell psp412175-tbl-0002:row31:col4 = '0.027 (0.013–0.042)'
- unparsed cell psp412175-tbl-0002:row32:col1 = 'Inter‐occasion variance for V2'
- unparsed cell psp412175-tbl-0002:row32:col4 = '0.235 (0.115–0.655)'
- unparsed cell psp412175-tbl-0002:row34:col4 = '0.119 (0.102–0.137)'
- unparsed cell psp412175-tbl-0002:row37:col4 = '1.37 (1.28–1.44)'
- unparsed cell psp412175-tbl-0002:row38:col4 = '246 (232–275)'
- unparsed cell psp412175-tbl-0002:row39:col4 = '50.0 (43.7–58.9)'
- unparsed cell psp412175-tbl-0002:row40:col4 = '413 (349–505)'
- unparsed cell psp412175-tbl-0002:row41:col4 = '0.274 (0.244–0.318)'
- unparsed cell psp412175-tbl-0002:row42:col4 = '0.909 (0.792–1.095)'
- unparsed cell psp412175-tbl-0002:row44:col4 = '0.215 (0.121–1.542)'
- unparsed cell psp412175-tbl-0002:row45:col4 = '0.226 (0.109–1.326)'
- unparsed cell psp412175-tbl-0002:row48:col4 = '0.138 (0.089–0.747)'
- unparsed cell psp412175-tbl-0002:row50:col4 = '0.294 (0.278–0.322)'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `gpt-6-luna`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `qwen3.8-27b` | not confirmed | 0.138 (4/29 fields) | 25 |

<details><summary>25 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `qwen3.8-27b` | `parameters[θ10]` |  | 0.348 | only_one_extracted |
| `qwen3.8-27b` | `parameters[θ11]` |  | 0.923 | only_one_extracted |
| `qwen3.8-27b` | `parameters[θ12]` |  | 1.24 | only_one_extracted |
| `qwen3.8-27b` | `parameters[θ15].parameter_id` | Q63 | Q305 | mismatch |
| `qwen3.8-27b` | `parameters[θ16]` | 240 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[θ17]` | 49.5 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[θ18]` | 413 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[θ19]` | 0.274 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[θ1]` | 0.622 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[θ1]` |  | 0.622 | only_one_extracted |
| `qwen3.8-27b` | `parameters[θ20]` | 0.908 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[θ2]` | 0.319 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[θ2]` |  | 0.319 | only_one_extracted |
| `qwen3.8-27b` | `parameters[θ3]` | 13.5 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[θ3]` |  | 13.5 | only_one_extracted |
| `qwen3.8-27b` | `parameters[θ4]` | 32.6 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[θ4]` |  | 32.6 | only_one_extracted |
| `qwen3.8-27b` | `parameters[θ5]` | 55 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[θ5]` |  | 55 | only_one_extracted |
| `qwen3.8-27b` | `parameters[θ6]` | 8.2 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[θ6]` |  | 8.2 | only_one_extracted |
| `qwen3.8-27b` | `parameters[θ8]` | 0.117 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[θ9]` |  | 4.09 | only_one_extracted |
| `qwen3.8-27b` | `screen.dose_compound` | selumetinib | unknown | mismatch |
| `qwen3.8-27b` | `screen.primary_analyte` | selumetinib | unknown | mismatch |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bselumetinib%5D%20Selumetinib_Patel2017_nlmixr2lib&amp;body=Drug%3A%20selumetinib%0ARecord%3A%20Selumetinib_Patel2017_nlmixr2lib%0APaper%3A%20Patel_2017%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_selumetinib%2FSelumetinib_Patel2017_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 06:49 UTC</sub>
