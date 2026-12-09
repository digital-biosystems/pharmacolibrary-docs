<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;brigatinib&quot;,&quot;href&quot;:&quot;drugs/drug_brigatinib/&quot;},{&quot;label&quot;:&quot;Gupta_2021 \u00b7 nlmixr2lib&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Brigatinib_Hanley2024_nlmixr2lib&quot;,&quot;label&quot;:&quot;Hanley_2024_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_brigatinib/Brigatinib_Hanley2024_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# brigatinib — `Brigatinib_Gupta2021_nlmixr2lib`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> nonlinear topology; nlmixr2lib_structure_unsupported: depot without a first-order ka.

<div class="pk-model-meta" hidden drug="brigatinib" model-id="Brigatinib_Gupta2021_nlmixr2lib" status="needs_review" stale="false" population="healthy volunteers and patients with cancer" measured-compound="brigatinib" parameterization="apparent" topology="manual_model_class"></div>

## Citation
Gupta N, Wang X, Offman E, Prohn M, Narasimhan N, Kerstein D et al. Population Pharmacokinetics of Brigatinib in Healthy Volunteers and Patients With Cancer. Clinical pharmacokinetics 60(2):235–247 (2021).
  ·  DOI: [10.1007/s40262-020-00929-4](https://doi.org/10.1007/s40262-020-00929-4)

> **Source: nlmixr2lib.** Parameter values taken from the nlmixr2lib model [`Gupta_2021_brigatinib`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Gupta_2021_brigatinib.R) (commit `2a61de6bd8`); that model is licensed GPL-2.0-or-later, and its code is not included here. The values are the model's typical subject, at ALB = 38, read from its rxode2 solve, and the published paper cited above; they were not extracted from the paper by this pipeline. The reviewer compares the Modelica model with that solve.

## Population and dosing

**Population:** 105 healthy volunteers and 337 patients with cancer (201 with ALK-positive NSCLC from the phase II ALTA trial; 136 from a phase I/II dose-escalation study in advanced malignancies, mostly NSCLC) · condition 105 healthy volunteers and 337 patients with cancer (201 with ALK-positive NSCLC from the phase II ALTA trial; 136 from a phase I/II dose-escalation study in advanced malignancies, mostly NSCLC) · n = 442.

**Dosing:** oral.

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameterization:** CL/F, Q/F, Q2/F, V1/F, V2/F, V3/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_brigatinib v1_f_brigatinib q_f_brigatinib v2_f_brigatinib q2_f_brigatinib v3_f_brigatinib"></div>

| label | parameter | value | unit |
|---|---|---|---|
| cl | CL/F | 10.6 | L/h |
| vc | V1/F | 207 | L |
| q | Q/F | 12.6 | L/h |
| vp | V2/F | 114 | L |
| q2 | Q2/F | 2.7 | L/h |
| vp2 | V3/F | 78.5 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_brigatinib/Brigatinib_Gupta2021_nlmixr2lib/Brigatinib_Gupta2021_nlmixr2lib_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by qwen3.8-27b (not confirmed, agreement 0.85). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**nonlinear topology; nlmixr2lib_structure_unsupported: depot without a first-order ka.**

Extracted — brigatinib: CL/F 10.6 L/h, V1/F 207 L, Q/F 12.6 L/h, V2/F 114 L, Q2/F 2.7 L/h, V3/F 78.5 L.

A second, independent reading of the paper (`qwen3.8-27b`) disagrees on `parameters[cl/f].covariate_forms`: this record has none, the second reading ['linear_fractional']; it also differs on 2 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| cl | `Q27` · CL/F | 10.6 | L/h | 2.944e-06 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:cl |
| vc | `Q290` · V1/F | 207 | L | 0.207 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vc |
| q | `Q69` · Q/F | 12.6 | L/h | 3.5e-06 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:q |
| vp | `Q82` · V2/F | 114 | L | 0.114 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vp |
| q2 | `Q80` · Q2/F | 2.7 | L/h | 7.5e-07 | m3/s | l/h | nlmixr2lib_name (1) | nlmixr2lib:model:q2 |
| vp2 | `Q78` · V3/F | 78.5 | L | 0.0785 | m3 | l | nlmixr2lib_name (1) | nlmixr2lib:model:vp2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- imported from nlmixr2lib model Gupta_2021_brigatinib (commit 2a61de6bd); values are the typical subject's at the covariates in nlmixr2lib.typical_covariates

**Extraction notes:**
- unparsed cell Tab3:row1:col4 = '10.6 (10.2–11.1)'
- unparsed cell Tab3:row2:col4 = '208 (193–219)'
- unparsed cell Tab3:row3:col4 = '12.8 (10.5–16.2)'
- unparsed cell Tab3:row4:col4 = '118 (83.6–147)'
- unparsed cell Tab3:row5:col4 = '2.46 (1.09–4.76)'
- unparsed cell Tab3:row6:col4 = '82.3 (57.6–112)'
- unparsed cell Tab3:row7:col4 = '2.35 (–)'
- unparsed cell Tab3:row8:col4 = '0.9 (0.8–1.0)'
- unparsed cell Tab3:row9:col4 = '0.656 (0.474–0.849)'
- unparsed cell Tab3:row10:col4 = '0.269 (0.256–0.283)'
- unparsed cell Tab3:row11:col4 = '0.226 (0.191–0.270)'
- LLM selected parameter table(s) 3
- LLM region Gupta_2021:other_prose: no JSON records returned

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `gpt-6-luna`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `qwen3.8-27b` | not confirmed | 0.85 (17/20 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `qwen3.8-27b` | `parameters[cl/f].covariate_forms` | [] | ['linear_fractional'] | mismatch |
| `qwen3.8-27b` | `parameters[theta_cl_f_albumin]` |  |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[theta_q900_albumin]` |  |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:cl'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vc'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:q'] |
| C5_dimension_Q78 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vp2'] |
| C5_dimension_Q80 | pass | [length] ** 3 / [time] |  | ['nlmixr2lib:model:q2'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['nlmixr2lib:model:vp'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | fail |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 10.6 L/h | ['nlmixr2lib:model:cl'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 207 L | ['nlmixr2lib:model:vc'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 114 L | ['nlmixr2lib:model:vp'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbrigatinib%5D%20Brigatinib_Gupta2021_nlmixr2lib&amp;body=Drug%3A%20brigatinib%0ARecord%3A%20Brigatinib_Gupta2021_nlmixr2lib%0APaper%3A%20Gupta_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_brigatinib%2FBrigatinib_Gupta2021_nlmixr2lib%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-06 21:54 UTC</sub>
