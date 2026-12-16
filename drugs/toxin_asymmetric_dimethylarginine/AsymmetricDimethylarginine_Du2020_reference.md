<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Uremic toxins&quot;,&quot;href&quot;:&quot;toxins/UREM.md&quot;},{&quot;label&quot;:&quot;Asymmetric dimethylarginine&quot;,&quot;href&quot;:&quot;drugs/toxin_asymmetric_dimethylarginine/&quot;},{&quot;label&quot;:&quot;Du_2020 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Asymmetric dimethylarginine — `AsymmetricDimethylarginine_Du2020_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The record for asymmetric dimethylarginine was rejected because it contains only concentration and dialysis rate parameters, lacking any true kinetic quantities like clearance or volume.

<div class="pk-model-meta" hidden drug="Asymmetric dimethylarginine" model-id="AsymmetricDimethylarginine_Du2020_reference" status="rejected" stale="false" population="HD patients without residual renal function" measured-compound="Asymmetric dimethylarginine" parameterization="mechanistic" topology="1C"></div>

## Citation
Du Q, Gao J, Lu R, Jin Y, Zou Y, Yu C et al. Asymmetric dimethylarginine compartmental behavior during high-flux hemodialysis. Renal failure 42(1):760–766 (2020).
  ·  DOI: [10.1080/0886022X.2020.1797790](https://doi.org/10.1080/0886022X.2020.1797790)

## Population and dosing

**Population:** HD patients without residual renal function · condition end-stage renal disease · age group adult · n = 8.

**Dosed compound ≠ measured compound:** dosed unknown, measured Asymmetric dimethylarginine.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="ct_asymmetric_dimethylarginine q_asymmetric_dimethylarginine e_hd_asymmetric_dimethylarginine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| 60 min Inlet | Ct | 495 | mg/l |
| Ultrafiltration Rate (ml/h) | Q | 753.50 | ml/h |
| spKt/V | E_HD | 1.54 | M/F |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_asymmetric_dimethylarginine/AsymmetricDimethylarginine_Du2020_reference/AsymmetricDimethylarginine_Du2020_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.444). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record for asymmetric dimethylarginine was rejected because it contains only concentration and dialysis rate parameters, lacking any true kinetic quantities like clearance or volume.**

The recorded values are dialysis concentrations (495 mg/l) and ultrafiltration rate (753.50 ml/h), which describe treatment conditions rather than drug elimination kinetics. No half-life, rate constant, or standard clearance is present to define the pharmacokinetic behavior. Additionally, a BMI value of 22.21 kg/m2 was flagged as having an invalid unit for its classification. Extracted — asymmetric dimethylarginine: Ct 495 mg/l, Q 754 ml/h, E_HD 1.54 M/F.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has unknown, the second reading Asymmetric dimethylarginine; it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| 60 min Inlet | `Q75` · Ct | 495 | mg/l | 0.495 | kg/m3 | mg/l | llm (0.6) | Du_2020_table_2:row4:col1, Du_2020_table_2:row4:col2, Du_2020_table_2:row4:col3, Du_2020_table_2:row4:col4, Du_2020_table_2:row4:col5 |
| Ultrafiltration Rate (ml/h) | `Q30` · Q | 753.50 | ml/h | 2.093e-07 | m3/s | ml/h | llm (0.6) | Du_2020_table_1:row8:col1 |
| spKt/V | `Q359` · E_HD | 1.54 | M/F |  |  | (m·ol)/(l·f) | llm (0.6) | Du_2020_table_1:row9:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'result' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): '0 min' — extend the ontology if this is a real PK parameter (source ['Du_2020_table_2:row1:col1', 'Du_2020_table_2:row1:col2', 'Du_2020_table_2:row1:col3', 'Du_2020_table_2:row1:col4', 'Du_2020_table_2:row1:col5'])
- dropped unlinked row (NIL): '30 min Inlet' — extend the ontology if this is a real PK parameter (source ['Du_2020_table_2:row2:col1', 'Du_2020_table_2:row2:col2', 'Du_2020_table_2:row2:col3', 'Du_2020_table_2:row2:col4', 'Du_2020_table_2:row2:col5'])
- dropped unlinked row (NIL): 'Outlet' — extend the ontology if this is a real PK parameter (source ['Du_2020_table_2:row3:col1', 'Du_2020_table_2:row3:col2', 'Du_2020_table_2:row3:col3', 'Du_2020_table_2:row3:col4', 'Du_2020_table_2:row3:col5', 'Du_2020_table_2:row5:col1', 'Du_2020_table_2:row5:col2', 'Du_2020_table_2:row5:col3', 'Du_2020_table_2:row5:col4', 'Du_2020_table_2:row5:col5', 'Du_2020_table_2:row7:col1', 'Du_2020_table_2:row7:col2', 'Du_2020_table_2:row7:col3', 'Du_2020_table_2:row7:col4', 'Du_2020_table_2:row7:col5', 'Du_2020_table_2:row9:col1', 'Du_2020_table_2:row9:col2', 'Du_2020_table_2:row9:col3', 'Du_2020_table_2:row9:col4', 'Du_2020_table_2:row9:col5'])
- dropped unlinked row (NIL): '120 min Inlet' — extend the ontology if this is a real PK parameter (source ['Du_2020_table_2:row6:col1', 'Du_2020_table_2:row6:col2', 'Du_2020_table_2:row6:col3', 'Du_2020_table_2:row6:col4', 'Du_2020_table_2:row6:col5'])
- dropped unlinked row (NIL): '240 min Inlet' — extend the ontology if this is a real PK parameter (source ['Du_2020_table_2:row8:col1', 'Du_2020_table_2:row8:col2', 'Du_2020_table_2:row8:col3', 'Du_2020_table_2:row8:col4', 'Du_2020_table_2:row8:col5'])
- dropped unlinked row (NIL): 'Postdialysis 1 h' — extend the ontology if this is a real PK parameter (source ['Du_2020_table_2:row10:col1', 'Du_2020_table_2:row10:col2', 'Du_2020_table_2:row10:col3', 'Du_2020_table_2:row10:col4', 'Du_2020_table_2:row10:col5'])
- dropped duplicate Q75 ('Postdialysis 48 h', value '729') — already have one for this compound
- dropped unlinked row (NIL): 'Age (years)' — extend the ontology if this is a real PK parameter (source ['Du_2020_table_1:row0:col1'])
- unit_dimension_mismatch: 'BMI (kg/m2)' → Q374 (unit '[mass]' vs ontology '[mass] / [substance]') — route to review
- 'BMI (kg/m2)' left out of the parameters: its unit 'kg/m2' cannot be Q374 (MW) — see dimension_conflicts
- dropped unlinked row (NIL): 'Hemoglobin (g/l)' — extend the ontology if this is a real PK parameter (source ['Du_2020_table_1:row3:col1'])
- dropped unlinked row (NIL): 'Hematocrit (%)' — extend the ontology if this is a real PK parameter (source ['Du_2020_table_1:row4:col1'])
- dropped unlinked row (NIL): 'Albumin (g/l)' — extend the ontology if this is a real PK parameter (source ['Du_2020_table_1:row5:col1'])
- dropped unlinked row (NIL): 'HD vintage (months)' — extend the ontology if this is a real PK parameter (source ['Du_2020_table_1:row6:col1'])
- dropped unlinked row (NIL): 'Body weight postdialysis (kg)' — extend the ontology if this is a real PK parameter (source ['Du_2020_table_1:row7:col1'])
- unit_dimension_unknown: 'M/F' (E_HD)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Asymmetric dimethylarginine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- no LLM table selection; kept 2 deterministically-scored parameter table(s)
- table Du_2020_table_1: unparsed_numeric_cell

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.444 (4/9 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[30 min inlet]` |  | 594 | only_one_extracted |
| `gpt-oss-120b` | `parameters[60 min inlet]` | 495 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[hd vintage]` |  | 128.86 | only_one_extracted |
| `gpt-oss-120b` | `parameters[spkt/v]` | 1.54 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | unknown | Asymmetric dimethylarginine | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Du_2020_table_1:row8:col1'] |
| C5_dimension_Q75 | pass | [mass] / [length] ** 3 |  | ['Du_2020_table_2:row4:col1', 'Du_2020_table_2:row4:col2', 'Du_2020_table_2:row4:col3', 'Du_2020_table_2:row4:col4', 'Du_2020_table_2:row4:col5'] |
| C8_topology | pass |  |  |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Basymmetric_dimethylarginine%5D%20AsymmetricDimethylarginine_Du2020_reference&amp;body=Drug%3A%20asymmetric_dimethylarginine%0ARecord%3A%20AsymmetricDimethylarginine_Du2020_reference%0APaper%3A%20Du_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_asymmetric_dimethylarginine%2FAsymmetricDimethylarginine_Du2020_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-08 01:55 UTC</sub>
