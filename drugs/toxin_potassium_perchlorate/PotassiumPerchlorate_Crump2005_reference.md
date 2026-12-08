<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Food toxins&quot;,&quot;href&quot;:&quot;toxins/FOOD.md&quot;},{&quot;label&quot;:&quot;Potassium perchlorate&quot;,&quot;href&quot;:&quot;drugs/toxin_potassium_perchlorate/&quot;},{&quot;label&quot;:&quot;Crump_2005 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;PotassiumPerchlorate_Yu2002_reference&quot;,&quot;label&quot;:&quot;Yu_2002_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_potassium_perchlorate/PotassiumPerchlorate_Yu2002_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;PotassiumPerchlorate_Eder2020_reference&quot;,&quot;label&quot;:&quot;Eder_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_potassium_perchlorate/PotassiumPerchlorate_Eder2020_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Potassium perchlorate — `PotassiumPerchlorate_Crump2005_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> no kinetic quantity — no half-life, rate constant, volume or clearance (exposure/outcome paper); c5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q49 unit mg/day ([mass] / [time]) vs 1 / [time].

<div class="pk-model-meta" hidden drug="Potassium perchlorate" model-id="PotassiumPerchlorate_Crump2005_reference" status="rejected" stale="false" population="healthy adult volunteers and occupationally exposed adult workers" measured-compound="perchlorate (serum and urine perchlorate)" parameterization="mechanistic" topology="1C"></div>

## Citation
Crump KS, Gibbs JP. Benchmark calculations for perchlorate from three human cohorts. Environmental health perspectives 113(8):1001–1008 (2005).
  ·  DOI: [10.1289/ehp.7814](https://doi.org/10.1289/ehp.7814)

## Population and dosing

**Population:** healthy adult volunteers and occupationally exposed adult workers · condition healthy volunteers (short-term ingestion) and occupational exposure · age group adult.

**Dosing:** 0.1, 0.5 mg/kg-day, oral, multiple.

**Dosed compound ≠ measured compound:** dosed perchlorate (as potassium perchlorate), measured perchlorate (serum and urine perchlorate).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 2 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="equation_variable_perchlorate_serum_and_urine_perchlorate q_perchlorate_serum_and_urine_perchlorate kabs_perchlorate_serum_and_urine_perchlorate"></div>

| label | parameter | value | unit |
|---|---|---|---|
| P (0) | equation variable | 0.025 |  |
| Q | Q | 0.52 |  |
| BMDL Ka | kabs | 1.0 | mg/day |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_potassium_perchlorate/PotassiumPerchlorate_Crump2005_reference/PotassiumPerchlorate_Crump2005_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss:120b (not confirmed, agreement 0.25). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**no kinetic quantity — no half-life, rate constant, volume or clearance (exposure/outcome paper); c5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q49 unit mg/day ([mass] / [time]) vs 1 / [time].**

A reported unit could not be converted (kabs), so that value has no SI equivalent. None of the extracted parameters is potassium perchlorate's own; they describe perchlorate (serum and urine perchlorate). Extracted — perchlorate (serum and urine perchlorate): Q 0.52, kabs 1 mg/day.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on which compound was dosed: this record has perchlorate (as potassium perchlorate), the second reading potassium perchlorate; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|
| P (0) | `Q900` · equation variable | 0.025 |  | 0.025 |  | llm (0.6) | t1-ehp0113-001001:row2:col1, t1-ehp0113-001001:row3:col1, t1-ehp0113-001001:row4:col1, t1-ehp0113-001001:row5:col1, t1-ehp0113-001001:row6:col1, t1-ehp0113-001001:row9:col1, t1-ehp0113-001001:row10:col1, t1-ehp0113-001001:row12:col1, t1-ehp0113-001001:row13:col1, Crump_2005_table_2:row0:col1, Crump_2005_table_2:row1:col1, Crump_2005_table_2:row3:col1, Crump_2005_table_2:row4:col1 |
| Q | `Q30` · Q | 0.52 |  |  |  | exact (1) | t1-ehp0113-001001:row2:col3, t1-ehp0113-001001:row3:col3, t1-ehp0113-001001:row4:col3, t1-ehp0113-001001:row5:col3, t1-ehp0113-001001:row6:col3, t1-ehp0113-001001:row7:col3, t1-ehp0113-001001:row9:col3, t1-ehp0113-001001:row10:col3, t1-ehp0113-001001:row11:col3, t1-ehp0113-001001:row12:col3, t1-ehp0113-001001:row13:col3, t1-ehp0113-001001:row14:col3, Crump_2005_table_2:row0:col3, Crump_2005_table_2:row1:col3, Crump_2005_table_2:row2:col3, Crump_2005_table_2:row3:col3, Crump_2005_table_2:row4:col3, Crump_2005_table_2:row5:col3, t1-ehp0113-001001:footnote |
| BMDL Ka | `Q49` · kabs | 1.0 | mg/day |  | mg/d | llm_confirmed (0.6) | t1-ehp0113-001001:row2:col6, t1-ehp0113-001001:row3:col6, t1-ehp0113-001001:row4:col6, t1-ehp0113-001001:row5:col6, t1-ehp0113-001001:row6:col6, t1-ehp0113-001001:row7:col6, t1-ehp0113-001001:row9:col6, t1-ehp0113-001001:row10:col6, t1-ehp0113-001001:row11:col6, t1-ehp0113-001001:row12:col6, t1-ehp0113-001001:row13:col6, t1-ehp0113-001001:row14:col6, Crump_2005_table_2:row0:col6, Crump_2005_table_2:row1:col6, Crump_2005_table_2:row2:col6, Crump_2005_table_2:row3:col6, Crump_2005_table_2:row4:col6, Crump_2005_table_2:row5:col6 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'fti' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- table representations disagree for 'P (0)'; source reconciliation required
- table representations disagree for 'BMR'; source reconciliation required
- table representations disagree for 'Q'; source reconciliation required
- table representations disagree for 'BMD'; source reconciliation required
- table representations disagree for 'BMDL'; source reconciliation required
- table representations disagree for 'BMDL Ka'; source reconciliation required
- column 'tsh' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'ft4' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'BMR' — extend the ontology if this is a real PK parameter (source ['t1-ehp0113-001001:row2:col2', 't1-ehp0113-001001:row3:col2', 't1-ehp0113-001001:row5:col2', 't1-ehp0113-001001:row6:col2', 't1-ehp0113-001001:row9:col2', 't1-ehp0113-001001:row10:col2', 't1-ehp0113-001001:row12:col2', 't1-ehp0113-001001:row13:col2', 'Crump_2005_table_2:row0:col2', 'Crump_2005_table_2:row1:col2', 'Crump_2005_table_2:row3:col2', 'Crump_2005_table_2:row4:col2'])
- dropped unlinked row (NIL): 'BMD' — extend the ontology if this is a real PK parameter (source ['t1-ehp0113-001001:row2:col4', 't1-ehp0113-001001:row3:col4', 't1-ehp0113-001001:row4:col4', 't1-ehp0113-001001:row9:col4', 't1-ehp0113-001001:row10:col4', 't1-ehp0113-001001:row11:col4'])
- dropped unlinked row (NIL): 'BMDL' — extend the ontology if this is a real PK parameter (source ['t1-ehp0113-001001:row2:col5', 't1-ehp0113-001001:row3:col5', 't1-ehp0113-001001:row4:col5', 't1-ehp0113-001001:row5:col5', 't1-ehp0113-001001:row6:col5', 't1-ehp0113-001001:row7:col5', 't1-ehp0113-001001:row9:col5', 't1-ehp0113-001001:row10:col5', 't1-ehp0113-001001:row11:col5', 't1-ehp0113-001001:row12:col5', 't1-ehp0113-001001:row13:col5', 't1-ehp0113-001001:row14:col5', 'Crump_2005_table_2:row0:col5', 'Crump_2005_table_2:row1:col5', 'Crump_2005_table_2:row2:col5', 'Crump_2005_table_2:row3:col5', 'Crump_2005_table_2:row4:col5', 'Crump_2005_table_2:row5:col5'])
- unit_dimension_mismatch: 'BMDL Ka' → Q49 (unit '[mass] / [time]' vs ontology '1 / [time]') — route to review
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q30 (Q)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=perchlorate (serum and urine perchlorate)
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- molar mass: none found for 'perchlorate (serum and urine perchlorate)' — its concentrations stay mass-only

**Extraction notes:**
- transposed table t1-ehp0113-001001: logical view retains original source coordinates
- table t1-ehp0113-001001: representations disagree; selected evidence retained, not merged
- transposed table Crump_2005_table_2: logical view retains original source coordinates
- companion parameter table 2 transcribed (26 record(s))
- no LLM table selection; kept 2 deterministically-scored parameter table(s)

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | not confirmed | 0.25 (2/8 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `parameters[bmdl ka]` | 1.0 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[p]` | 0.025 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[q]` |  | 0.52 | only_one_extracted |
| `gpt-oss:120b` | `parameters[q]` | 0.52 |  | only_one_extracted |
| `gpt-oss:120b` | `screen.dose_compound` | perchlorate (as potassium perchlorate) | potassium perchlorate | mismatch |
| `gpt-oss:120b` | `screen.primary_analyte` | perchlorate (serum and urine perchlorate) | perchlorate | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 2 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q49 | fail | 1 / [time] | mg/day ([mass] / [time]) | ['t1-ehp0113-001001:row2:col6', 't1-ehp0113-001001:row3:col6', 't1-ehp0113-001001:row4:col6', 't1-ehp0113-001001:row5:col6', 't1-ehp0113-001001:row6:col6', 't1-ehp0113-001001:row7:col6', 't1-ehp0113-001001:row9:col6', 't1-ehp0113-001001:row10:col6', 't1-ehp0113-001001:row11:col6', 't1-ehp0113-001001:row12:col6', 't1-ehp0113-001001:row13:col6', 't1-ehp0113-001001:row14:col6', 'Crump_2005_table_2:row0:col6', 'Crump_2005_table_2:row1:col6', 'Crump_2005_table_2:row2:col6', 'Crump_2005_table_2:row3:col6', 'Crump_2005_table_2:row4:col6', 'Crump_2005_table_2:row5:col6'] |
| C5_unit_missing_Q30 | fail | [length] ** 3 / [time] |  | ['t1-ehp0113-001001:row2:col3', 't1-ehp0113-001001:row3:col3', 't1-ehp0113-001001:row4:col3', 't1-ehp0113-001001:row5:col3', 't1-ehp0113-001001:row6:col3', 't1-ehp0113-001001:row7:col3', 't1-ehp0113-001001:row9:col3', 't1-ehp0113-001001:row10:col3', 't1-ehp0113-001001:row11:col3', 't1-ehp0113-001001:row12:col3', 't1-ehp0113-001001:row13:col3', 't1-ehp0113-001001:row14:col3', 'Crump_2005_table_2:row0:col3', 'Crump_2005_table_2:row1:col3', 'Crump_2005_table_2:row2:col3', 'Crump_2005_table_2:row3:col3', 'Crump_2005_table_2:row4:col3', 'Crump_2005_table_2:row5:col3', 't1-ehp0113-001001:footnote'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpotassium_perchlorate%5D%20PotassiumPerchlorate_Crump2005_reference&amp;body=Drug%3A%20potassium_perchlorate%0ARecord%3A%20PotassiumPerchlorate_Crump2005_reference%0APaper%3A%20Crump_2005%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_potassium_perchlorate%2FPotassiumPerchlorate_Crump2005_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-14 17:55 UTC</sub>
