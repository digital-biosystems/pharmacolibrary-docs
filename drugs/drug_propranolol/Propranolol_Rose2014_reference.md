<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C07A&quot;,&quot;href&quot;:&quot;atc/C07A.md&quot;},{&quot;label&quot;:&quot;propranolol&quot;,&quot;href&quot;:&quot;drugs/drug_propranolol/&quot;},{&quot;label&quot;:&quot;Rose_2014_ACoP \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Propranolol_DelFrari2018_nlmixr2lib&quot;,&quot;label&quot;:&quot;DelFrari_2018_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_propranolol/Propranolol_DelFrari2018_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Propranolol_Takechi2018_nlmixr2lib&quot;,&quot;label&quot;:&quot;Takechi_2018_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_propranolol/Propranolol_Takechi2018_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Propranolol_Takechi2018_reference&quot;,&quot;label&quot;:&quot;Takechi_2018_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_propranolol/Propranolol_Takechi2018_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# propranolol — `Propranolol_Rose2014_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The paper reports none of the model's key parameters.

<div class="pk-model-meta" hidden drug="propranolol" model-id="Propranolol_Rose2014_reference" status="rejected" stale="false" population="healthy Caucasian volunteer" measured-compound="propranolol" parameterization="mechanistic" topology="1C"></div>

## Citation
Rachel H. Rose, David B. Turner, Sibylle Neuhoff, Amin Rostami-Hodjegan, Masoud Jamei. Incorporation of the Time-Dependent Postprandial Increase in Splanchnic Blood Flow into a PBPK Model to Predict the Effect of Food on Oral Propranolol Pharmacokinetics (2014).

## Population and dosing

**Population:** healthy Caucasian volunteer · condition healthy · age group adult · n = 1.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 0 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="equation_variable_propranolol"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Olanoff [7] n | equation variable | 6 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_propranolol/Propranolol_Rose2014_reference/Propranolol_Rose2014_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.25). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The paper reports none of the model's key parameters.**

No clearance, volume or rate constant of the model is reported in it. Only the abstract was available, so reported summary statistics stand in for a fitted model. No parameter values were extracted.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has propranolol, the second reading unknown; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | link | source |
|---|---|---|---|---|---|---|
| Olanoff [7] n | `Q900` · equation variable | 6 |  | 6 | llm (0.6) | Rose_2014_ACoP:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Simulated n' — extend the ontology if this is a real PK parameter (source ['Rose_2014_ACoP:abstract'])
- unit_dimension_mismatch: 'Simulated AUC' → Q88 (unit 'dimensionless' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- 'Simulated AUC' left out of the parameters: its unit '1.28' cannot be Q88 (AUC) — see dimension_conflicts
- unit_dimension_mismatch: 'Simulated Cmax' → Q32 (unit 'dimensionless' vs ontology '[mass] / [length] ** 3') — route to review
- 'Simulated Cmax' left out of the parameters: its unit '1.32' cannot be Q32 (Cmax) — see dimension_conflicts
- dropped unlinked row (NIL): 'Liedholm [3] n' — extend the ontology if this is a real PK parameter (source ['Rose_2014_ACoP:abstract'])
- unit_dimension_mismatch: 'Liedholm [3] AUC' → Q88 (unit 'dimensionless' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- 'Liedholm [3] AUC' left out of the parameters: its unit '1.24' cannot be Q88 (AUC) — see dimension_conflicts
- unit_dimension_mismatch: 'Liedholm [3] Cmax' → Q32 (unit 'dimensionless' vs ontology '[mass] / [length] ** 3') — route to review
- 'Liedholm [3] Cmax' left out of the parameters: its unit '1.40' cannot be Q32 (Cmax) — see dimension_conflicts
- dropped unlinked row (NIL): 'McLean [4]a n' — extend the ontology if this is a real PK parameter (source ['Rose_2014_ACoP:abstract'])
- unit_dimension_mismatch: 'McLean [4]a AUC' → Q88 (unit 'dimensionless' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- 'McLean [4]a AUC' left out of the parameters: its unit '1.97' cannot be Q88 (AUC) — see dimension_conflicts
- unit_dimension_mismatch: 'McLean [4]a Cmax' → Q32 (unit 'dimensionless' vs ontology '[mass] / [length] ** 3') — route to review
- 'McLean [4]a Cmax' left out of the parameters: its unit '2.29' cannot be Q32 (Cmax) — see dimension_conflicts
- dropped unlinked row (NIL): 'McLean [4]b n' — extend the ontology if this is a real PK parameter (source ['Rose_2014_ACoP:abstract'])
- unit_dimension_mismatch: 'McLean [4]b AUC' → Q88 (unit 'dimensionless' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- 'McLean [4]b AUC' left out of the parameters: its unit '1.68' cannot be Q88 (AUC) — see dimension_conflicts
- unit_dimension_mismatch: 'McLean [4]b Cmax' → Q32 (unit 'dimensionless' vs ontology '[mass] / [length] ** 3') — route to review
- 'McLean [4]b Cmax' left out of the parameters: its unit '1.48' cannot be Q32 (Cmax) — see dimension_conflicts
- dropped unlinked row (NIL): 'Walle [5] n' — extend the ontology if this is a real PK parameter (source ['Rose_2014_ACoP:abstract'])
- unit_dimension_mismatch: 'Walle [5] AUC' → Q88 (unit 'dimensionless' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- 'Walle [5] AUC' left out of the parameters: its unit '1.50' cannot be Q88 (AUC) — see dimension_conflicts
- unit_dimension_mismatch: 'Walle [5] Cmax' → Q32 (unit 'dimensionless' vs ontology '[mass] / [length] ** 3') — route to review
- 'Walle [5] Cmax' left out of the parameters: its unit '1.70' cannot be Q32 (Cmax) — see dimension_conflicts
- dropped unlinked row (NIL): 'Meleander [6] n' — extend the ontology if this is a real PK parameter (source ['Rose_2014_ACoP:abstract'])
- unit_dimension_mismatch: 'Meleander [6] AUC' → Q88 (unit 'dimensionless' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- 'Meleander [6] AUC' left out of the parameters: its unit '1.47' cannot be Q88 (AUC) — see dimension_conflicts
- unit_dimension_mismatch: 'Meleander [6] Cmax' → Q32 (unit 'dimensionless' vs ontology '[mass] / [length] ** 3') — route to review
- 'Meleander [6] Cmax' left out of the parameters: its unit '1.55' cannot be Q32 (Cmax) — see dimension_conflicts
- unit_dimension_mismatch: 'Olanoff [7] AUC' → Q88 (unit 'dimensionless' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- 'Olanoff [7] AUC' left out of the parameters: its unit '1.21' cannot be Q88 (AUC) — see dimension_conflicts
- unit_dimension_mismatch: 'Olanoff [7] Cmax' → Q32 (unit 'dimensionless' vs ontology '[mass] / [length] ** 3') — route to review
- 'Olanoff [7] Cmax' left out of the parameters: its unit '1.42' cannot be Q32 (Cmax) — see dimension_conflicts
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=propranolol
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Rose_2014_ACoP_metadata.yaml (21 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.25 (2/8 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[fed/fasted ratio (geometric mean [range]) - auc]` |  | 1.28 | only_one_extracted |
| `gpt-oss-120b` | `parameters[fed/fasted ratio (geometric mean [range]) - cmax]` |  | 1.32 | only_one_extracted |
| `gpt-oss-120b` | `parameters[n]` |  | 11 | only_one_extracted |
| `gpt-oss-120b` | `parameters[olanoff [7] n]` | 6 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | propranolol | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | propranolol | unknown | mismatch |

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
| C8_topology | pass |  |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Models

<p>Downloads unavailable: the record is <b>rejected</b>. Previously generated model archives are removed.</p>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpropranolol%5D%20Propranolol_Rose2014_reference&amp;body=Drug%3A%20propranolol%0ARecord%3A%20Propranolol_Rose2014_reference%0APaper%3A%20Rose_2014_ACoP%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_propranolol%2FPropranolol_Rose2014_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 19:59 UTC</sub>
