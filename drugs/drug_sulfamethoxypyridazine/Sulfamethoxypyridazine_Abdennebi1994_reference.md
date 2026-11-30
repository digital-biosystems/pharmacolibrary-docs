<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01E&quot;,&quot;href&quot;:&quot;atc/J01E.md&quot;},{&quot;label&quot;:&quot;sulfamethoxypyridazine&quot;,&quot;href&quot;:&quot;drugs/drug_sulfamethoxypyridazine/&quot;},{&quot;label&quot;:&quot;Abdennebi_1994 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# sulfamethoxypyridazine — `Sulfamethoxypyridazine_Abdennebi1994_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (camelid), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">camelid</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q67 unit h⁻¹ (1 / [time]) vs 1 / [time]; Q75 unit l/kg.h ([length] ** 3 * [time]) vs [mass] / [length] ** 3.

<div class="pk-model-meta" hidden drug="sulfamethoxypyridazine" model-id="Sulfamethoxypyridazine_Abdennebi1994_reference" status="rejected" stale="false" population="dromedary camels" measured-compound="sulfamethoxypyridazine" parameterization="mechanistic" topology="1C"></div>

## Citation
Abdennebi EH, Bousfiha A, Ben Goumi M, Oukessou M. [Pharmacokinetics and plasma protein binding of sulfamethoxypyridazine in camels (Camelus dromedarius)]. Revue d'elevage et de medecine veterinaire des pays tropicaux 47(1):97–102 (1994).

## Population and dosing

**Population:** dromedary camels · condition healthy · age group adult.

> **Species: camelid.** This record comes from an animal study (camelid), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 13 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="equation_variable_sulfamethoxypyridazine 1_sulfamethoxypyridazine t1_2z_sulfamethoxypyridazine kel_sulfamethoxypyridazine k12_sulfamethoxypyridazine k21_sulfamethoxypyridazine v_sulfamethoxypyridazine vss_sulfamethoxypyridazine ct_sulfamethoxypyridazine kabs_sulfamethoxypyridazine cmax_sulfamethoxypyridazine tmax_sulfamethoxypyridazine fab_sulfamethoxypyridazine t1_2_sulfamethoxypyridazine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| A (µg/ml) | equation variable | 216.59 | µg/ml |
| α (h⁻¹) | λ1 | 5.09 | h⁻¹ |
| t1/2(α) (h) | t1/2z | 0136 | h |
| β (h⁻¹) | kel | 0061 | h⁻¹ |
| K12 (h⁻¹) | k12 | 3445 | h⁻¹ |
| K21 (h⁻¹) | k21 | 1498 | h⁻¹ |
| Vd(c) (l/kg) | V | 0165 | l/kg |
| Vss (l/kg) | Vss | 0544 | l/kg |
| CT (l/kg.h) | Ct | 0035 | l/kg.h |
| Ka (h⁻¹) | kabs | 0098 | h⁻¹ |
| Cmax (µg/ml) | Cmax | 50.92 | µg/ml |
| Tmax (h) | tmax | 20.75 | h |
| F (p.100) | Fab | 53.9 | p.100 |
| TMA (h) | t1/2α | 8.9 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_sulfamethoxypyridazine/Sulfamethoxypyridazine_Abdennebi1994_reference/Sulfamethoxypyridazine_Abdennebi1994_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.385). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (camelid), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">camelid</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q67 unit h⁻¹ (1 / [time]) vs 1 / [time]; Q75 unit l/kg.h ([length] ** 3 * [time]) vs [mass] / [length] ** 3.**

A reported unit could not be converted (equation variable, λ1, Ct and Cmax), so that value has no SI equivalent. Extracted — sulfamethoxypyridazine: λ1 5.09 h⁻¹, t1/2z 136 h, kel 61 h⁻¹, k12 3.44e+03 h⁻¹, k21 1.5e+03 h⁻¹, V 165 l/kg, Vss 544 l/kg, Ct 35 l/kg.h, … (+5).

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on `parameters[a].parameter_id`: this record has Q900, the second reading Q71; it also differs on 15 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| A (µg/ml) | `Q900` · equation variable | 216.59 | µg/ml |  |  | µg/ml | llm (0.6) | Abdennebi_1994_table_2:row0:col1, Abdennebi_1994_table_2:row0:col2, Abdennebi_1994_table_2:row0:col3, Abdennebi_1994_table_2:row0:col4, Abdennebi_1994_table_2:row0:col5 |
| α (h⁻¹) | `Q67` · λ1 | 5.09 | h⁻¹ |  |  | 1/h | exact (1) | Abdennebi_1994_table_2:row1:col1, Abdennebi_1994_table_2:row1:col2, Abdennebi_1994_table_2:row1:col3, Abdennebi_1994_table_2:row1:col4, Abdennebi_1994_table_2:row1:col5 |
| t1/2(α) (h) | `Q57` · t1/2z | 0136 | h | 4.896e+05 | s | h | space_fold (0.95) | Abdennebi_1994_table_2:row2:col1, Abdennebi_1994_table_2:row2:col2, Abdennebi_1994_table_2:row2:col3, Abdennebi_1994_table_2:row2:col4, Abdennebi_1994_table_2:row2:col5 |
| β (h⁻¹) | `Q47` · kel | 0061 | h⁻¹ | 0.01694 | 1/s | 1/h | exact (1) | Abdennebi_1994_table_2:row4:col1, Abdennebi_1994_table_2:row4:col2, Abdennebi_1994_table_2:row4:col3, Abdennebi_1994_table_2:row4:col4, Abdennebi_1994_table_2:row4:col5 |
| K12 (h⁻¹) | `Q301` · k12 | 3445 | h⁻¹ | 0.9569 | 1/s | 1/h | exact (1) | Abdennebi_1994_table_2:row7:col1, Abdennebi_1994_table_2:row7:col2, Abdennebi_1994_table_2:row7:col3, Abdennebi_1994_table_2:row7:col4, Abdennebi_1994_table_2:row7:col5 |
| K21 (h⁻¹) | `Q302` · k21 | 1498 | h⁻¹ | 0.4161 | 1/s | 1/h | exact (1) | Abdennebi_1994_table_2:row8:col1, Abdennebi_1994_table_2:row8:col2, Abdennebi_1994_table_2:row8:col3, Abdennebi_1994_table_2:row8:col4, Abdennebi_1994_table_2:row8:col5 |
| Vd(c) (l/kg) | `Q61` · V | 0165 | l/kg | 11.55 | m3 | l/kg | space_fold (0.95) | Abdennebi_1994_table_2:row10:col1, Abdennebi_1994_table_2:row10:col2, Abdennebi_1994_table_2:row10:col3, Abdennebi_1994_table_2:row10:col4, Abdennebi_1994_table_2:row10:col5 |
| Vss (l/kg) | `Q65` · Vss | 0544 | l/kg | 38.08 | m3 | l/kg | exact (1) | Abdennebi_1994_table_2:row12:col1, Abdennebi_1994_table_2:row12:col2, Abdennebi_1994_table_2:row12:col3, Abdennebi_1994_table_2:row12:col4, Abdennebi_1994_table_2:row12:col5 |
| CT (l/kg.h) | `Q75` · Ct | 0035 | l/kg.h |  |  | l/(h·kg) | exact (1) | Abdennebi_1994_table_2:row13:col1, Abdennebi_1994_table_2:row13:col2, Abdennebi_1994_table_2:row13:col3, Abdennebi_1994_table_2:row13:col4, Abdennebi_1994_table_2:row13:col5 |
| Ka (h⁻¹) | `Q49` · kabs | 0098 | h⁻¹ | 0.02722 | 1/s | 1/h | exact (1) | Abdennebi_1994_table_3:row0:col1, Abdennebi_1994_table_3:row0:col2, Abdennebi_1994_table_3:row0:col3, Abdennebi_1994_table_3:row0:col4, Abdennebi_1994_table_3:row0:col5 |
| Cmax (µg/ml) | `Q32` · Cmax | 50.92 | µg/ml |  |  | µg/ml | exact (1) | Abdennebi_1994_table_3:row4:col1, Abdennebi_1994_table_3:row4:col2, Abdennebi_1994_table_3:row4:col3, Abdennebi_1994_table_3:row4:col4, Abdennebi_1994_table_3:row4:col5 |
| Tmax (h) | `Q56` · tmax | 20.75 | h | 7.47e+04 | s | h | exact (1) | Abdennebi_1994_table_3:row5:col1, Abdennebi_1994_table_3:row5:col2, Abdennebi_1994_table_3:row5:col3, Abdennebi_1994_table_3:row5:col4, Abdennebi_1994_table_3:row5:col5 |
| F (p.100) | `Q40` · Fab | 53.9 | p.100 |  |  |  | exact (1) | Abdennebi_1994_table_3:row7:col1, Abdennebi_1994_table_3:row7:col2, Abdennebi_1994_table_3:row7:col3, Abdennebi_1994_table_3:row7:col4, Abdennebi_1994_table_3:row7:col5 |
| TMA (h) | `Q59` · t1/2α | 8.9 | h | 3.204e+04 | s | h | llm (0.6) | Abdennebi_1994_table_3:row8:col1, Abdennebi_1994_table_3:row8:col2, Abdennebi_1994_table_3:row8:col3, Abdennebi_1994_table_3:row8:col4, Abdennebi_1994_table_3:row8:col5 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'a' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'b' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'c' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'd' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- unit_dimension_mismatch: 'α (h⁻¹)' → Q67 (unit '1 / [time]' vs ontology '[mass] / [time]') — route to review
- dropped duplicate Q900 ('B(µg/ml)', value '86.65') — already have one for this compound
- dropped duplicate Q57 ('t1/2(β) (h)', value '11.34') — already have one for this compound
- dropped duplicate Q57 ('TMR (h)', value '9.69') — already have one for this compound
- dropped duplicate Q47 ('K10 (h⁻¹)', value '0207') — already have one for this compound
- dropped duplicate Q61 ('Vd(β) (l/kg)', value '0560') — already have one for this compound
- unit_dimension_mismatch: 'CT (l/kg.h)' → Q75 (unit '[length] ** 3 * [time]' vs ontology '[mass] / [length] ** 3') — route to review
- dropped duplicate Q57 ('t1/2(Ka) (h)', value '7.02') — already have one for this compound
- dropped duplicate Q57 ('t1/2(K10) (h)', value '36.83') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=sulfamethoxypyridazine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery
- LLM selected parameter table(s) 2, 3
- LLM region Abdennebi_1994:other_prose: Error code: 429 - {'error': {'message': 'Rate limit exceeded for api_key: 8d79104cac3d0b5a8019d9c3dd60ff02e7a84591fb3552ddb3bbcabd52b31d23. Limit type: max_parallel_requests. Current limit: 4, Remaining: 0. Limit resets at: 2026-10-07 11:41:39 UTC', 'type': 'throttling_error', 'param': None, 'code': '429'}}

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.385 (10/26 fields) | 16 |

<details><summary>16 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[a].parameter_id` | Q900 | Q71 | mismatch |
| `gpt-oss-120b` | `parameters[b]` |  | 86.65 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ct].value` | 0035 | 0.035 | mismatch |
| `gpt-oss-120b` | `parameters[k12].value` | 3445 | 0.746 | mismatch |
| `gpt-oss-120b` | `parameters[k21].value` | 1498 | 0.801 | mismatch |
| `gpt-oss-120b` | `parameters[ka].value` | 0098 | 0.098 | mismatch |
| `gpt-oss-120b` | `parameters[t1/2(k10)]` |  | 36.83 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2(ka)]` |  | 7.02 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2(α)].parameter_id` | Q57 | Q59 | mismatch |
| `gpt-oss-120b` | `parameters[t1/2(α)].value` | 0136 | 0.136 | mismatch |
| `gpt-oss-120b` | `parameters[t1/2(β)]` |  | 11.34 | only_one_extracted |
| `gpt-oss-120b` | `parameters[tma]` | 8.9 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[tmr]` |  | 9.69 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vd(c)].value` | 0165 | 0.165 | mismatch |
| `gpt-oss-120b` | `parameters[vss].value` | 0544 | 0.544 | mismatch |
| `gpt-oss-120b` | `parameters[β].value` | 0061 | 0.061 | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 13 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q301 | pass | 1 / [time] |  | ['Abdennebi_1994_table_2:row7:col1', 'Abdennebi_1994_table_2:row7:col2', 'Abdennebi_1994_table_2:row7:col3', 'Abdennebi_1994_table_2:row7:col4', 'Abdennebi_1994_table_2:row7:col5'] |
| C5_dimension_Q302 | pass | 1 / [time] |  | ['Abdennebi_1994_table_2:row8:col1', 'Abdennebi_1994_table_2:row8:col2', 'Abdennebi_1994_table_2:row8:col3', 'Abdennebi_1994_table_2:row8:col4', 'Abdennebi_1994_table_2:row8:col5'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Abdennebi_1994_table_3:row4:col1', 'Abdennebi_1994_table_3:row4:col2', 'Abdennebi_1994_table_3:row4:col3', 'Abdennebi_1994_table_3:row4:col4', 'Abdennebi_1994_table_3:row4:col5'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Abdennebi_1994_table_2:row4:col1', 'Abdennebi_1994_table_2:row4:col2', 'Abdennebi_1994_table_2:row4:col3', 'Abdennebi_1994_table_2:row4:col4', 'Abdennebi_1994_table_2:row4:col5'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Abdennebi_1994_table_3:row0:col1', 'Abdennebi_1994_table_3:row0:col2', 'Abdennebi_1994_table_3:row0:col3', 'Abdennebi_1994_table_3:row0:col4', 'Abdennebi_1994_table_3:row0:col5'] |
| C5_dimension_Q56 | pass | [time] |  | ['Abdennebi_1994_table_3:row5:col1', 'Abdennebi_1994_table_3:row5:col2', 'Abdennebi_1994_table_3:row5:col3', 'Abdennebi_1994_table_3:row5:col4', 'Abdennebi_1994_table_3:row5:col5'] |
| C5_dimension_Q57 | pass | [time] |  | ['Abdennebi_1994_table_2:row2:col1', 'Abdennebi_1994_table_2:row2:col2', 'Abdennebi_1994_table_2:row2:col3', 'Abdennebi_1994_table_2:row2:col4', 'Abdennebi_1994_table_2:row2:col5'] |
| C5_dimension_Q59 | pass | [time] |  | ['Abdennebi_1994_table_3:row8:col1', 'Abdennebi_1994_table_3:row8:col2', 'Abdennebi_1994_table_3:row8:col3', 'Abdennebi_1994_table_3:row8:col4', 'Abdennebi_1994_table_3:row8:col5'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Abdennebi_1994_table_2:row10:col1', 'Abdennebi_1994_table_2:row10:col2', 'Abdennebi_1994_table_2:row10:col3', 'Abdennebi_1994_table_2:row10:col4', 'Abdennebi_1994_table_2:row10:col5'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Abdennebi_1994_table_2:row12:col1', 'Abdennebi_1994_table_2:row12:col2', 'Abdennebi_1994_table_2:row12:col3', 'Abdennebi_1994_table_2:row12:col4', 'Abdennebi_1994_table_2:row12:col5'] |
| C5_dimension_Q67 | fail | 1 / [time] | h⁻¹ (1 / [time]) | ['Abdennebi_1994_table_2:row1:col1', 'Abdennebi_1994_table_2:row1:col2', 'Abdennebi_1994_table_2:row1:col3', 'Abdennebi_1994_table_2:row1:col4', 'Abdennebi_1994_table_2:row1:col5'] |
| C5_dimension_Q75 | fail | [mass] / [length] ** 3 | l/kg.h ([length] ** 3 * [time]) | ['Abdennebi_1994_table_2:row13:col1', 'Abdennebi_1994_table_2:row13:col2', 'Abdennebi_1994_table_2:row13:col3', 'Abdennebi_1994_table_2:row13:col4', 'Abdennebi_1994_table_2:row13:col5'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 1.16e+04 L | ['Abdennebi_1994_table_2:row10:col1', 'Abdennebi_1994_table_2:row10:col2', 'Abdennebi_1994_table_2:row10:col3', 'Abdennebi_1994_table_2:row10:col4', 'Abdennebi_1994_table_2:row10:col5'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 3.81e+04 L | ['Abdennebi_1994_table_2:row12:col1', 'Abdennebi_1994_table_2:row12:col2', 'Abdennebi_1994_table_2:row12:col3', 'Abdennebi_1994_table_2:row12:col4', 'Abdennebi_1994_table_2:row12:col5'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. [Report a problem with this record](https://github.com/pharmacolibrary/pharmacolibrary.github.io/issues/new?title=%5Bsulfamethoxypyridazine%5D%20Sulfamethoxypyridazine_Abdennebi1994_reference&body=Drug%3A%20sulfamethoxypyridazine%0ARecord%3A%20Sulfamethoxypyridazine_Abdennebi1994_reference%0APaper%3A%20Abdennebi_1994%0APage%3A%20https%3A//pharmacolibrary.github.io/%23/drugs/drug_sulfamethoxypyridazine/Sulfamethoxypyridazine_Abdennebi1994_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A)</sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 11:11 UTC</sub>
