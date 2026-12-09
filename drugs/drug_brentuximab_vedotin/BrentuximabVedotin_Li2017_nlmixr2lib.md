<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01F&quot;,&quot;href&quot;:&quot;atc/L01F.md&quot;},{&quot;label&quot;:&quot;brentuximab vedotin&quot;,&quot;href&quot;:&quot;drugs/drug_brentuximab_vedotin/&quot;},{&quot;label&quot;:&quot;Li_2017 \u00b7 nlmixr2lib&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# brentuximab vedotin — `BrentuximabVedotin_Li2017_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: states central_mmae, peripheral1_mmae, pathway_proteolytic, pathway_deconjugation (+1 more).

<div class="pk-model-meta" hidden drug="brentuximab vedotin" model-id="BrentuximabVedotin_Li2017_nlmixr2lib" status="needs_review" stale="false" population="patients with relapsed/refractory CD30-expressing hematologic malignancies" measured-compound="brentuximab vedotin" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
Li H, Han TH, Hunder NN, Jang G, Zhao B. Population Pharmacokinetics of Brentuximab Vedotin in Patients With CD30-Expressing Hematologic Malignancies. Journal of clinical pharmacology 57(9):1148–1158 (2017).
  ·  DOI: [10.1002/jcph.920](https://doi.org/10.1002/jcph.920)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Li_2017_brentuximab`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Li_2017_brentuximab.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at CYCLE = None, SEXF = 0, WT = 75, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve.

## Population and dosing

**Population:** Relapsed/refractory CD30-expressing hematologic malignancies: Hodgkin lymphoma (HL, 77%), systemic anaplastic large cell lymphoma (sALCL, 21%), other (2%). · condition Relapsed/refractory CD30-expressing hematologic malignancies: Hodgkin lymphoma (HL, 77%), systemic anaplastic large cell lymphoma (sALCL, 21%), other (2%). · n = 314.

**Dosing:** iv.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 0 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

_No resolved parameters._

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.03), qwen3.8-27b (not confirmed, agreement 0.0). Primary extraction retained.">cross-check: disputed 0/2</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The paper reports none of the model's key parameters; nlmixr2lib_structure_unsupported: states central_mmae, peripheral1_mmae, pathway_proteolytic, pathway_deconjugation (+1 more).**

No clearance, volume or rate constant of the model is reported in it. No model template covers this structure. No parameter values were extracted.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has brentuximab vedotin, the second reading brentuximab_vedotin; it also differs on 31 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Li_2017_brentuximab (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

**Extraction notes:**
- companion parameter table 3 transcribed (18 record(s), model stage 'final')
- LLM selected parameter table(s) 3, 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  ·  0 of 2 readers agree  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.03 (1/33 fields) | 32 |
| `qwen3.8-27b` | not confirmed | 0.0 (0/30 fields) | 30 |

<details><summary>62 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['brentuximab vedotin (adc)', 'mmae', 'metabolism']] | [['brentuximab_vedotin', 'monomethyl auristatin e (mmae)', 'metabolism']] | mismatch |
| `gpt-oss-120b` | `parameters[cl]` |  | 1.56 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl]` | 1.56 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clm]` | 55.7 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clm]` |  | 55.7 | only_one_extracted |
| `gpt-oss-120b` | `parameters[fm by cycle]` | -0.261 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[fm by cycle]` |  | -0.261 | only_one_extracted |
| `gpt-oss-120b` | `parameters[q2]` |  | 2.83 | only_one_extracted |
| `gpt-oss-120b` | `parameters[q2]` | 2.83 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[q3]` |  | 0.708 | only_one_extracted |
| `gpt-oss-120b` | `parameters[q3]` | 0.708 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[q5]` | 65.0 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[q5]` |  | 65.0 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v1]` |  | 4.29 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v1]` | 4.29 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v2]` |  | 3.83 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v2]` | 3.83 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v3]` |  | 9.52 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v3]` | 9.52 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v4]` | 79.8 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v4]` |  | 79.8 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v5]` | 28.1 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v5]` |  | 28.1 | only_one_extracted |
| `gpt-oss-120b` | `parameters[α]` |  | 0.25 | only_one_extracted |
| `gpt-oss-120b` | `parameters[α]` | 0.25 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[β]` |  | 0.0785 | only_one_extracted |
| `gpt-oss-120b` | `parameters[β]` | 0.0785 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[θbw,cl,q2,q3 b]` | 0.698 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[θbw,clm,q5 b]` | 0.75 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[θsex,v1]` | 0.873 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | brentuximab vedotin | brentuximab_vedotin | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | brentuximab vedotin ADC and unconjugated MMAE | brentuximab_vedotin | mismatch |
| `qwen3.8-27b` | `model.links` | [['brentuximab vedotin (adc)', 'mmae', 'metabolism']] | [] | mismatch |
| `qwen3.8-27b` | `model.parameterization` | mechanistic | apparent | mismatch |
| `qwen3.8-27b` | `parameters[cl]` |  | 1.56 | only_one_extracted |
| `qwen3.8-27b` | `parameters[cl]` | 1.56 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[clm]` |  | 55.7 | only_one_extracted |
| `qwen3.8-27b` | `parameters[clm]` | 55.7 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[fm by cycle]` |  | -0.261 | only_one_extracted |
| `qwen3.8-27b` | `parameters[fm by cycle]` | -0.261 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[q2]` |  | 2.83 | only_one_extracted |
| `qwen3.8-27b` | `parameters[q2]` | 2.83 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[q3]` |  | 0.708 | only_one_extracted |
| `qwen3.8-27b` | `parameters[q3]` | 0.708 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[q5]` | 65.0 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[v1]` |  | 4.29 | only_one_extracted |
| `qwen3.8-27b` | `parameters[v1]` | 4.29 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[v2]` |  | 3.83 | only_one_extracted |
| `qwen3.8-27b` | `parameters[v2]` | 3.83 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[v3]` | 9.52 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[v4]` |  | 79.8 | only_one_extracted |
| `qwen3.8-27b` | `parameters[v4]` | 79.8 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[v5]` | 28.1 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[α]` |  | 0.25 | only_one_extracted |
| `qwen3.8-27b` | `parameters[α]` | 0.25 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[β]` |  | 0.0785 | only_one_extracted |
| `qwen3.8-27b` | `parameters[β]` | 0.0785 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[θbw,cl,q2,q3 b]` | 0.698 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[θbw,clm,q5 b]` | 0.75 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[θsex,v1]` | 0.873 |  | only_one_extracted |
| `qwen3.8-27b` | `screen.dose_compound` | brentuximab vedotin | brentuximab_vedotin | mismatch |
| `qwen3.8-27b` | `screen.primary_analyte` | brentuximab vedotin ADC and unconjugated MMAE | brentuximab_vedotin, MMAE | mismatch |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbrentuximab_vedotin%5D%20BrentuximabVedotin_Li2017_nlmixr2lib&amp;body=Drug%3A%20brentuximab_vedotin%0ARecord%3A%20BrentuximabVedotin_Li2017_nlmixr2lib%0APaper%3A%20Li_2017%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_brentuximab_vedotin%2FBrentuximabVedotin_Li2017_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 10:33 UTC</sub>
