<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Plasminogen&quot;,&quot;href&quot;:&quot;drugs/drug_plasminogen/&quot;},{&quot;label&quot;:&quot;Collen_1972 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Plasminogen — `Plasminogen_Collen1972_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Plasminogen" model-id="Plasminogen_Collen1972_reference" status="rejected" stale="false" population="healthy men" measured-compound="plasminogen" parameterization="mechanistic" topology="1C"></div>

## Citation
Collen D, Tytgat G, Claeys H, Verstraete M, Wallén P. Metabolism of plasminogen in healthy subjects: effect of tranexamic acid. The Journal of clinical investigation 51(6):1310–1318 (1972).
  ·  DOI: [10.1172/JCI106927](https://doi.org/10.1172/JCI106927)

## Population and dosing

**Population:** healthy men · condition healthy · age group adult.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted, plus 1 covariate effect.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="a1_plasminogen a2_plasminogen k12_plasminogen auc_ratio_plasminogen theta_q59_category_plasminogen"></div>

| label | parameter | value | unit |
|---|---|---|---|
| a1 | A1 | 0.32 |  |
| a2 | A2 | 1.25 |  |
| Fractional transcapillary transfer rate constant (k12) | k12 | 0.29 | 1/day |
| Activity distribution ratio (EV/IV) | AUC ratio | 0.71 | EV/IV |
| theta_q59_category | theta_q59_category | 2.21 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_plasminogen/Plasminogen_Collen1972_reference/Plasminogen_Collen1972_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.5). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on `parameters[a2].value`: this record has 1.25, the second reading 1.39; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| a1 | `Q415` · A1 | 0.32 |  | 0.32 |  |  | exact (1) | Collen_1972_table_2:row0:col2, Collen_1972_table_2:row1:col2, Collen_1972_table_2:row2:col2, Collen_1972_table_2:row3:col2, Collen_1972_table_2:row4:col2, Collen_1972_table_2:row5:col2, Collen_1972_table_2:row6:col2, Collen_1972_table_2:row7:col2, Collen_1972_table_2:row8:col2, Collen_1972_table_2:row9:col2, Collen_1972_table_2:row10:col2, Collen_1972_table_2:row11:col2, Collen_1972_table_2:row12:col2 |
| a2 | `Q416` · A2 | 1.25 |  | 1.25 |  |  | exact (1) | Collen_1972_table_2:row0:col4, Collen_1972_table_2:row1:col4, Collen_1972_table_2:row2:col4, Collen_1972_table_2:row3:col4, Collen_1972_table_2:row4:col4, Collen_1972_table_2:row5:col4, Collen_1972_table_2:row6:col4, Collen_1972_table_2:row7:col4, Collen_1972_table_2:row8:col4, Collen_1972_table_2:row9:col4, Collen_1972_table_2:row10:col4, Collen_1972_table_2:row11:col4, Collen_1972_table_2:row12:col4 |
| Fractional transcapillary transfer rate constant (k12) | `Q301` · k12 | 0.29 | 1/day | 3.356e-06 | 1/s | 1/h | llm_corrected (0.6) | Collen_1972_table_2:row0:col9, Collen_1972_table_2:row1:col9, Collen_1972_table_2:row2:col9, Collen_1972_table_2:row3:col9, Collen_1972_table_2:row4:col9, Collen_1972_table_2:row5:col9, Collen_1972_table_2:row6:col9, Collen_1972_table_2:row7:col9, Collen_1972_table_2:row8:col9, Collen_1972_table_2:row9:col9, Collen_1972_table_2:row10:col9, Collen_1972_table_2:row11:col9, Collen_1972_table_2:row12:col9 |
| Activity distribution ratio (EV/IV) | `Q21` · AUC ratio | 0.71 | EV/IV |  |  | ev/iv | llm (0.6) | Collen_1972_table_2:row0:col10, Collen_1972_table_2:row1:col10, Collen_1972_table_2:row2:col10, Collen_1972_table_2:row3:col10, Collen_1972_table_2:row4:col10, Collen_1972_table_2:row5:col10, Collen_1972_table_2:row6:col10, Collen_1972_table_2:row7:col10, Collen_1972_table_2:row8:col10, Collen_1972_table_2:row9:col10, Collen_1972_table_2:row10:col10, Collen_1972_table_2:row11:col10, Collen_1972_table_2:row12:col10 |
| theta_q59_category | `Q900` · theta_q59_category | 2.21 |  |  |  |  |  | Collen_1972_table_2:row0:col5, Collen_1972_table_2:row1:col5, Collen_1972_table_2:row2:col5, Collen_1972_table_2:row3:col5, Collen_1972_table_2:row4:col5, Collen_1972_table_2:row5:col5, Collen_1972_table_2:row6:col5, Collen_1972_table_2:row7:col5, Collen_1972_table_2:row8:col5, Collen_1972_table_2:row9:col5, Collen_1972_table_2:row10:col5, Collen_1972_table_2:row11:col5, Collen_1972_table_2:row12:col5 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- 'C1': column 'sd' names a statistic — its '0.07' is not the estimate (kept '0.44')
- 'a1': column 'sd' names a statistic — its '0.04' is not the estimate (kept '0.32')
- 'C2': column 'sd' names a statistic — its '0.07' is not the estimate (kept '0.56')
- 'a2': column 'sd' names a statistic — its '0.29' is not the estimate (kept '1.25')
- 't½ for a1': column 'sd' names a statistic — its '0.29' is not the estimate (kept '2.21')
- '(k10,p)': column 'sd' names a statistic — its '0.09' is not the estimate (kept '0.55')
- '(k10,u)': column 'sd' names a statistic — its '0.10' is not the estimate (kept '0.52')
- 'Absolute catabolic rate': column 'sd' names a statistic — its '1.2' is not the estimate (kept '5.2')
- 'Fractional transcapillary transfer rate constant (k12)': column 'sd' names a statistic — its '0.11' is not the estimate (kept '0.29')
- 'Activity distribution ratio (EV/IV)': column 'sd' names a statistic — its '0.18' is not the estimate (kept '0.71')
- 'Intravascular fraction (IV)': column 'sd' names a statistic — its '0.06' is not the estimate (kept '0.59')
- 'Total body plasminogen': column 'sd' names a statistic — its '1.5' is not the estimate (kept '16.0')
- dropped unlinked row (NIL): 'C1' — extend the ontology if this is a real PK parameter (source ['Collen_1972_table_2:row0:col1', 'Collen_1972_table_2:row1:col1', 'Collen_1972_table_2:row2:col1', 'Collen_1972_table_2:row3:col1', 'Collen_1972_table_2:row4:col1', 'Collen_1972_table_2:row5:col1', 'Collen_1972_table_2:row6:col1', 'Collen_1972_table_2:row7:col1', 'Collen_1972_table_2:row8:col1', 'Collen_1972_table_2:row9:col1', 'Collen_1972_table_2:row10:col1', 'Collen_1972_table_2:row11:col1', 'Collen_1972_table_2:row12:col1'])
- dropped unlinked row (NIL): 'C2' — extend the ontology if this is a real PK parameter (source ['Collen_1972_table_2:row0:col3', 'Collen_1972_table_2:row1:col3', 'Collen_1972_table_2:row2:col3', 'Collen_1972_table_2:row3:col3', 'Collen_1972_table_2:row4:col3', 'Collen_1972_table_2:row5:col3', 'Collen_1972_table_2:row6:col3', 'Collen_1972_table_2:row7:col3', 'Collen_1972_table_2:row8:col3', 'Collen_1972_table_2:row9:col3', 'Collen_1972_table_2:row10:col3', 'Collen_1972_table_2:row11:col3', 'Collen_1972_table_2:row12:col3'])
- dropped unlinked row (NIL): '(k10,p)' — extend the ontology if this is a real PK parameter (source ['Collen_1972_table_2:row0:col6', 'Collen_1972_table_2:row1:col6', 'Collen_1972_table_2:row2:col6', 'Collen_1972_table_2:row3:col6', 'Collen_1972_table_2:row4:col6', 'Collen_1972_table_2:row5:col6', 'Collen_1972_table_2:row6:col6', 'Collen_1972_table_2:row7:col6', 'Collen_1972_table_2:row8:col6', 'Collen_1972_table_2:row9:col6', 'Collen_1972_table_2:row10:col6', 'Collen_1972_table_2:row11:col6', 'Collen_1972_table_2:row12:col6'])
- dropped unlinked row (NIL): '(k10,u)' — extend the ontology if this is a real PK parameter (source ['Collen_1972_table_2:row0:col7', 'Collen_1972_table_2:row1:col7', 'Collen_1972_table_2:row3:col7', 'Collen_1972_table_2:row4:col7', 'Collen_1972_table_2:row5:col7', 'Collen_1972_table_2:row7:col7', 'Collen_1972_table_2:row8:col7', 'Collen_1972_table_2:row9:col7', 'Collen_1972_table_2:row12:col7'])
- dropped unlinked row (NIL): 'Absolute catabolic rate' — extend the ontology if this is a real PK parameter (source ['Collen_1972_table_2:row0:col8', 'Collen_1972_table_2:row1:col8', 'Collen_1972_table_2:row2:col8', 'Collen_1972_table_2:row3:col8', 'Collen_1972_table_2:row4:col8', 'Collen_1972_table_2:row5:col8', 'Collen_1972_table_2:row6:col8', 'Collen_1972_table_2:row7:col8', 'Collen_1972_table_2:row8:col8', 'Collen_1972_table_2:row9:col8', 'Collen_1972_table_2:row10:col8', 'Collen_1972_table_2:row11:col8', 'Collen_1972_table_2:row12:col8'])
- unit_dimension_unknown: 'EV/IV' (AUC ratio)
- dropped unlinked row (NIL): 'Intravascular fraction (IV)' — extend the ontology if this is a real PK parameter (source ['Collen_1972_table_2:row0:col11', 'Collen_1972_table_2:row1:col11', 'Collen_1972_table_2:row2:col11', 'Collen_1972_table_2:row3:col11', 'Collen_1972_table_2:row4:col11', 'Collen_1972_table_2:row5:col11', 'Collen_1972_table_2:row6:col11', 'Collen_1972_table_2:row7:col11', 'Collen_1972_table_2:row8:col11', 'Collen_1972_table_2:row9:col11', 'Collen_1972_table_2:row10:col11', 'Collen_1972_table_2:row11:col11', 'Collen_1972_table_2:row12:col11'])
- dropped unlinked row (NIL): 'Total body plasminogen' — extend the ontology if this is a real PK parameter (source ['Collen_1972_table_2:row0:col12', 'Collen_1972_table_2:row1:col12', 'Collen_1972_table_2:row2:col12', 'Collen_1972_table_2:row3:col12', 'Collen_1972_table_2:row4:col12', 'Collen_1972_table_2:row5:col12', 'Collen_1972_table_2:row6:col12', 'Collen_1972_table_2:row7:col12', 'Collen_1972_table_2:row8:col12', 'Collen_1972_table_2:row9:col12', 'Collen_1972_table_2:row10:col12', 'Collen_1972_table_2:row11:col12', 'Collen_1972_table_2:row12:col12'])
- covariate effect for Q59 has no base parameter row (kept as unattached equation-variable)
- implicit units: 'Fractional transcapillary transfer rate constant (k12)' → 1/day (from the popPK convention: "The parameter is a first-order rate constant (k12). The paper reports the fractional catabolic rate as '0.55±0.09 of the")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=plasminogen
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted
- molar mass: none found for 'plasminogen' — its concentrations stay mass-only
- skipped review gap-fill of CL: primary's parameterization (rate-constant / ka-only) does not use it
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery (table i is not among the extracted tables)
- LLM selected parameter table(s) 2
- table Collen_1972_table_2: units_need_context
- transposed table Collen_1972_table_2: logical view retains original source coordinates

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.5 (6/12 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[a2].value` | 1.25 | 1.39 | mismatch |
| `gpt-oss-120b` | `parameters[absolute catabolic rate]` |  | 6.0 | only_one_extracted |
| `gpt-oss-120b` | `parameters[activity distribution ratio].parameter_id` | Q21 | Q43 | mismatch |
| `gpt-oss-120b` | `parameters[activity distribution ratio].value` | 0.71 | 1.04 | mismatch |
| `gpt-oss-120b` | `parameters[fractional transcapillary transfer rate constant].value` | 0.29 | 0.38 | mismatch |
| `gpt-oss-120b` | `parameters[total body plasminogen]` |  | 18.9 | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q301 | pass | 1 / [time] |  | ['Collen_1972_table_2:row0:col9', 'Collen_1972_table_2:row1:col9', 'Collen_1972_table_2:row2:col9', 'Collen_1972_table_2:row3:col9', 'Collen_1972_table_2:row4:col9', 'Collen_1972_table_2:row5:col9', 'Collen_1972_table_2:row6:col9', 'Collen_1972_table_2:row7:col9', 'Collen_1972_table_2:row8:col9', 'Collen_1972_table_2:row9:col9', 'Collen_1972_table_2:row10:col9', 'Collen_1972_table_2:row11:col9', 'Collen_1972_table_2:row12:col9'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bplasminogen%5D%20Plasminogen_Collen1972_reference&amp;body=Drug%3A%20plasminogen%0ARecord%3A%20Plasminogen_Collen1972_reference%0APaper%3A%20Collen_1972%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_plasminogen%2FPlasminogen_Collen1972_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-14 09:07 UTC</sub>
