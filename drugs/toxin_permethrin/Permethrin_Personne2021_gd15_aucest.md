<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Permethrin&quot;,&quot;href&quot;:&quot;drugs/toxin_permethrin/&quot;},{&quot;label&quot;:&quot;Personne_2021 \u00b7 gd15_aucest&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Permethrin_Personne2021_gd15_aucest&quot;,&quot;label&quot;:&quot;Personne_2021_gd15_aucest&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_permethrin/Permethrin_Personne2021_gd15_aucest.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Permethrin_Personne2021_gd1_aucobs&quot;,&quot;label&quot;:&quot;Personne_2021_gd1_aucobs&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_permethrin/Permethrin_Personne2021_gd1_aucobs.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Permethrin_Personne2021_reference&quot;,&quot;label&quot;:&quot;Personne_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_permethrin/Permethrin_Personne2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Permethrin — `Permethrin_Personne2021_gd15_aucest`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> The model does not reproduce the paper's terminal half-life.

<div class="pk-model-meta" hidden drug="Permethrin" model-id="Permethrin_Personne2021_gd15_aucest" status="needs_review" stale="false" population="Pregnant Sprague-Dawley rats" measured-compound="cis-" parameterization="mechanistic" topology="retention"></div>

## Citation
Personne S, Brochot C, Marcelo P, Corona A, Desmots S, Robidel F et al. Evaluation of Placental Transfer and Tissue Distribution of cis- and Trans-Permethrin in Pregnant Rats and Fetuses Using a Physiological-Based Pharmacokinetic Model. Frontiers in pediatrics 9:730383 (2021).
  ·  DOI: [10.3389/fped.2021.730383](https://doi.org/10.3389/fped.2021.730383)

## Population and dosing

**Population:** Pregnant Sprague-Dawley rats · condition experimental exposure · age group adult.

**Dosing:** 3500 mg, oral, multiple, every 24 h.

**Dosed compound ≠ measured compound:** dosed Permethrin, measured cis-.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** whole-body retention function, 1 exponential pool (burden and retained fraction; no volume) — template `TK_Retention`.  
**Parameterization:** mechanistic.  
**Parameters:** 2 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="tmax_cis t1_2z_cis"></div>

| label | parameter | value | unit |
|---|---|---|---|
| cis-Permethrin / GD1 / Tmax | tmax | 6 | h |
| cis-Permethrin / GD1 / T1/2 | t1/2z | 3.7 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_permethrin/Permethrin_Personne2021_gd15_aucest/Permethrin_Personne2021_gd15_aucest_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.214). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's terminal half-life.**

Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. None of the extracted parameters is permethrin's own; they describe cis-. Extracted — cis-: tmax 6 h, t1/2z 3.7 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which molecule was measured: this record has cis-, the second reading Permethrin; it also differs on 10 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| cis-Permethrin / GD1 / Tmax | `Q56` · tmax | 6 | h | 2.16e+04 | s | h | llm_confirmed (0.6) | Personne_2021_table_4:row2:col1, Personne_2021_table_4:row3:col1, Personne_2021_table_4:row4:col1, Personne_2021_table_4:row5:col1, Personne_2021_table_4:row6:col1, Personne_2021_table_4:row7:col1 |
| cis-Permethrin / GD1 / T1/2 | `Q57` · t1/2z | 3.7 | h | 1.332e+04 | s | h | llm_confirmed (0.6) | Personne_2021_table_4:row2:col2, Personne_2021_table_4:row3:col2, Personne_2021_table_4:row4:col2, Personne_2021_table_4:row5:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `retention_function`: 1 pool(s); shares: one pool, A = 1; half-times: pool 1 from ln2 / cis-Permethrin / GD1 / T1/2 (Q57)

**Interpretation flags:**
- column 'blood' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'liver' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'brain' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'kidney' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'fat' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'mammary gland' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'placenta' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped duplicate Q56 ('cis-Permethrin / GD15 / Tmax', value '4') — already have one for this compound
- dropped duplicate Q57 ('cis-Permethrin / GD15 / T1/2', value '2.6') — already have one for this compound
- dropped duplicate Q56 ('cis-Permethrin / GD20 / Tmax', value '6') — already have one for this compound
- dropped duplicate Q57 ('cis-Permethrin / GD20 / T1/2', value '3.6') — already have one for this compound
- dropped duplicate Q56 ('trans-Permethrin / GD15 / Tmax', value '4') — already have one for this compound
- dropped duplicate Q57 ('trans-Permethrin / GD15 / T1/2', value '3.2') — already have one for this compound
- dropped duplicate Q56 ('trans-Permethrin / GD20 / Tmax', value '4') — already have one for this compound
- dropped duplicate Q56 ('trans-Permethrin / GD1 / Tmax', value '10') — already have one for this compound
- dropped unlinked row (NIL): 'Blood' — extend the ontology if this is a real PK parameter (source ['Personne_2021_table_5:row1:col1', 'Personne_2021_table_5:row1:col2', 'Personne_2021_table_5:row1:col3', 'Personne_2021_table_5:row1:col4', 'Personne_2021_table_5:row1:col5', 'Personne_2021_table_5:row1:col6', 'Personne_2021_table_6:row1:col2', 'Personne_2021_table_6:row1:col4', 'Personne_2021_table_6:row1:col6'])
- dropped unlinked row (NIL): 'Liver' — extend the ontology if this is a real PK parameter (source ['Personne_2021_table_5:row2:col1', 'Personne_2021_table_5:row2:col2', 'Personne_2021_table_5:row2:col3', 'Personne_2021_table_5:row2:col4', 'Personne_2021_table_5:row2:col5', 'Personne_2021_table_5:row2:col6', 'Personne_2021_table_6:row2:col4', 'Personne_2021_table_6:row2:col6'])
- dropped unlinked row (NIL): 'Brain' — extend the ontology if this is a real PK parameter (source ['Personne_2021_table_5:row3:col1', 'Personne_2021_table_5:row3:col2', 'Personne_2021_table_5:row3:col3', 'Personne_2021_table_5:row3:col4', 'Personne_2021_table_5:row3:col5', 'Personne_2021_table_5:row3:col6', 'Personne_2021_table_6:row3:col2', 'Personne_2021_table_6:row3:col4', 'Personne_2021_table_6:row3:col6'])
- dropped unlinked row (NIL): 'Kidney' — extend the ontology if this is a real PK parameter (source ['Personne_2021_table_5:row4:col1', 'Personne_2021_table_5:row4:col2', 'Personne_2021_table_5:row4:col3', 'Personne_2021_table_5:row4:col4', 'Personne_2021_table_5:row4:col6'])
- dropped unlinked row (NIL): 'Fat' — extend the ontology if this is a real PK parameter (source ['Personne_2021_table_5:row5:col1', 'Personne_2021_table_5:row5:col2', 'Personne_2021_table_5:row5:col3', 'Personne_2021_table_5:row5:col4', 'Personne_2021_table_5:row5:col5', 'Personne_2021_table_5:row5:col6', 'Personne_2021_table_6:row5:col2', 'Personne_2021_table_6:row5:col3', 'Personne_2021_table_6:row5:col4', 'Personne_2021_table_6:row5:col5', 'Personne_2021_table_6:row5:col6'])
- dropped unlinked row (NIL): 'Mammary gland' — extend the ontology if this is a real PK parameter (source ['Personne_2021_table_5:row6:col1', 'Personne_2021_table_5:row6:col2', 'Personne_2021_table_5:row6:col3', 'Personne_2021_table_5:row6:col4', 'Personne_2021_table_5:row6:col5', 'Personne_2021_table_5:row6:col6', 'Personne_2021_table_6:row6:col2', 'Personne_2021_table_6:row6:col3', 'Personne_2021_table_6:row6:col4', 'Personne_2021_table_6:row6:col5', 'Personne_2021_table_6:row6:col6'])
- dropped unlinked row (NIL): 'Placenta' — extend the ontology if this is a real PK parameter (source ['Personne_2021_table_5:row7:col3', 'Personne_2021_table_5:row7:col4', 'Personne_2021_table_5:row7:col5', 'Personne_2021_table_5:row7:col6', 'Personne_2021_table_6:row7:col4', 'Personne_2021_table_6:row7:col6'])
- implicit units: 'cis-Permethrin / GD1 / Tmax' → h (from the paper text: 'TABLE 3 caption states: "Maximum time concentration (Tmax, h)"')
- implicit units: 'cis-Permethrin / GD1 / T1/2' → h (from the paper text: 'TABLE 3 caption states: "half-lives (T1/2, h)"')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=cis-
- toxin: 2 screen link(s) set aside — the record holds only half-lives / rate constants, a retention function
- topology: phase rates/half-lives with no volume or clearance — a retention function (TK_Retention)
- base model from table(s) without population columns (Personne_2021:discussion_prose, Personne_2021:other_prose, Personne_2021_table_4, Personne_2021_table_5, Personne_2021_table_6); populations posterior distribution / cis-permethrin, posterior distribution / trans-permethrin kept as separate records
- review gap-fill skipped: this record measures 'cis-', not permethrin — the review values are the parent's

**Extraction notes:**
- table T2: missing_label
- table T2: unbound_uncertainty
- table T2: unparsed_numeric_cell
- table Personne_2021_table_4: units_need_context
- transposed table Personne_2021_table_4: logical view retains original source coordinates
- companion parameter table 4 transcribed (48 record(s))
- table Personne_2021_table_5: units_need_context
- companion parameter table 5 transcribed (39 record(s))
- table Personne_2021_table_6: units_need_context
- table Personne_2021_table_6: unparsed_numeric_cell
- companion parameter table 6 transcribed (20 record(s))
- LLM selected parameter table(s) 3, 4, 5, 6

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.214 (3/14 fields) | 11 |

<details><summary>11 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[brain]` |  | 0.03 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cis-permethrin / gd1 / t1/2].value` | 3.7 | 6.5 | mismatch |
| `gpt-oss-120b` | `parameters[cis-permethrin / gd1 / tmax].value` | 6 | 24 | mismatch |
| `gpt-oss-120b` | `parameters[dam to fetus]` |  | 1.91 | only_one_extracted |
| `gpt-oss-120b` | `parameters[fecal excretion]` |  | 0.09 | only_one_extracted |
| `gpt-oss-120b` | `parameters[liver metabolism]` |  | 19.4 | only_one_extracted |
| `gpt-oss-120b` | `parameters[liver: blood]` |  | 2.33 | only_one_extracted |
| `gpt-oss-120b` | `parameters[liver]` |  | 0.95 | only_one_extracted |
| `gpt-oss-120b` | `parameters[rest of the body]` |  | 0.05 | only_one_extracted |
| `gpt-oss-120b` | `parameters[stomach-intestine transfer]` |  | 0.058 | only_one_extracted |
| `gpt-oss-120b` | `screen.primary_analyte` | cis- | Permethrin | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 2 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q56 | pass | [time] |  | ['Personne_2021_table_4:row2:col1', 'Personne_2021_table_4:row3:col1', 'Personne_2021_table_4:row4:col1', 'Personne_2021_table_4:row5:col1', 'Personne_2021_table_4:row6:col1', 'Personne_2021_table_4:row7:col1'] |
| C5_dimension_Q57 | pass | [time] |  | ['Personne_2021_table_4:row2:col2', 'Personne_2021_table_4:row3:col2', 'Personne_2021_table_4:row4:col2', 'Personne_2021_table_4:row5:col2'] |
| C8_topology | pass |  |  |  |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | retainedFraction (measured=cis-) | retainedFraction |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 1 pool(s) with their shares and half-times | nPool, A and Tb match the record |  | retention pools emitted as read (nPool, A, Tb) |
| T3_topology_template |  | pass | retention → TK_Retention* | TK_Retention |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_cmax | reference | skipped |  | 0.9971 |  | the transcribed record carries no number for this value |
| T1_cmax | reference | skipped | 260 | 0.9971 |  | unresolved concentration unit (exp 'nM', sim 'kg/m3') |
| T1_t_half_terminal | reference | skipped |  | 3.7 |  | the transcribed record carries no number for this value |
| T1_t_half_terminal | reference | fail | 7.9 | 3.7 | 0.4683 | reported 7.9 h→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_permethrin/Permethrin_Personne2021_gd15_aucest/Permethrin_Personne2021_gd15_aucest_modelica.zip" download>Permethrin_Personne2021_gd15_aucest_modelica.zip</a> <span class="pk-size">(4.6 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_permethrin/Permethrin_Personne2021_gd15_aucest/Permethrin_Personne2021_gd15_aucest_fmi.zip" download>Permethrin_Personne2021_gd15_aucest_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/TK_Retention_1.fmu" download>TK_Retention_1.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_permethrin/Permethrin_Personne2021_gd15_aucest/Permethrin_Personne2021_gd15_aucest_matlab.zip" download>Permethrin_Personne2021_gd15_aucest_matlab.zip</a> <span class="pk-size">(3.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_permethrin/Permethrin_Personne2021_gd15_aucest/Permethrin_Personne2021_gd15_aucest_sbml.zip" download>Permethrin_Personne2021_gd15_aucest_sbml.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_permethrin/Permethrin_Personne2021_gd15_aucest/Permethrin_Personne2021_gd15_aucest_cellml.zip" download>Permethrin_Personne2021_gd15_aucest_cellml.zip</a> <span class="pk-size">(3.8 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>TK_Retention_1.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.3913 | kg/mol |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0035 | kg |
| input | model | `A[1]` | 1 |  |
| input | model | `Tb[1]` | 1.332e+04 |  |
| output | concentration | `retainedFraction` |  | kg/m3 |

## Tested with

- Template `TK_Retention_1`, compiled by OpenModelica Compiler OpenModelica 1.26.3.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Personne S, Brochot C, Marcelo P, Corona A, Desmots S, Robidel F et al. Evaluation of Placental Transfer and Tissue Distribution of cis- and Trans-Permethrin in Pregnant Rats and Fetuses Using a Physiological-Based Pharmacokinetic Model. Frontiers in pediatrics 9:730383 (2021). [doi:10.3389/fped.2021.730383](https://doi.org/10.3389/fped.2021.730383)

**This record:** Pharmacolibrary, model `Permethrin_Personne2021_gd15_aucest`. <https://pharmacolibrary.github.io/#/drugs/toxin_permethrin/Permethrin_Personne2021_gd15_aucest>

```bibtex
@misc{pharmacolibrary_PermethrinPersonne2021gd15aucest,
  title  = {{Pharmacolibrary model Permethrin_Personne2021_gd15_aucest}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_permethrin/Permethrin_Personne2021_gd15_aucest},
  note   = {Parameters from doi:10.3389/fped.2021.730383},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

<dbs-fmusim paramsurl="drugs/toxin_permethrin/Permethrin_Personne2021_gd15_aucest/Permethrin_Personne2021_gd15_aucest_params.json" metaurl="assets/fmu/TK_Retention_1.vr.json" wasmurl="assets/fmu/TK_Retention_1.js" controlsurl="drugs/toxin_permethrin/Permethrin_Personne2021_gd15_aucest/Permethrin_Personne2021_gd15_aucest_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `TK_Retention_1` · parameters `Permethrin_Personne2021_gd15_aucest_params.json` · controls `Permethrin_Personne2021_gd15_aucest_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpermethrin%5D%20Permethrin_Personne2021_gd15_aucest&amp;body=Drug%3A%20permethrin%0ARecord%3A%20Permethrin_Personne2021_gd15_aucest%0APaper%3A%20Personne_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_permethrin%2FPermethrin_Personne2021_gd15_aucest%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 17:20 UTC</sub>
