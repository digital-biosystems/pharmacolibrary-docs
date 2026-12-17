<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Kisspeptin&quot;,&quot;href&quot;:&quot;drugs/drug_kisspeptin/&quot;},{&quot;label&quot;:&quot;Abbara_2020 \u00b7 healthy&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Kisspeptin — `Kisspeptin_Abbara2020_healthy`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Kisspeptin" model-id="Kisspeptin_Abbara2020_healthy" status="rejected" stale="false" population="healthy women, women with PCOS, and women with HA" measured-compound="MVT-602" parameterization="mechanistic" topology="1C"></div>

## Citation
Abbara A, Eng PC, Phylactou M, Clarke SA, Richardson R, Sykes CM et al. Kisspeptin receptor agonist has therapeutic potential for female reproductive disorders. The Journal of clinical investigation 130(12):6739–6753 (2020).
  ·  DOI: [10.1172/JCI139681](https://doi.org/10.1172/JCI139681)

## Population and dosing

**Population:** healthy women, women with PCOS, and women with HA · condition healthy, PCOS, HA · age group adult.

**Dosing:** 0.003, 0.01, 0.03, 1, 9.6 nmol/kg, sc, single.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 2 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="tmax_mvt_602 auc_mvt_602"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Time of maximal LH (h) | tmax | 15.14 | h |
| AUC of LH (IU×h/L) | AUC | 169.00 | IU×h/L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_kisspeptin/Kisspeptin_Abbara2020_healthy/Kisspeptin_Abbara2020_healthy_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.286). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has MVT-602, the second reading unknown; it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Time of maximal LH (h) | `Q56` · tmax | 15.14 | h | 5.45e+04 | s | h | llm (0.6) | Abbara_2020_table_4:row7:col1 |
| AUC of LH (IU×h/L) | `Q88` · AUC | 169.00 | IU×h/L |  |  | (h·IU)/l | llm_confirmed (0.6) | Abbara_2020_table_4:row9:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 't1/2, h (range)' — extend the ontology if this is a real PK parameter (source ['Abbara_2020_table_4:row0:col1'])
- dropped unlinked row (NIL): 'tmax, h (range)' — extend the ontology if this is a real PK parameter (source ['Abbara_2020_table_4:row1:col1'])
- dropped unlinked row (NIL): 'Cmax, pmol/L (range)' — extend the ontology if this is a real PK parameter (source ['Abbara_2020_table_4:row2:col1'])
- dropped unlinked row (NIL): 'Pharmacodynamic response on LH' — extend the ontology if this is a real PK parameter (source ['Abbara_2020_table_4:row3:col1'])
- dropped unlinked row (NIL): 'Time of start of episode (h)' — extend the ontology if this is a real PK parameter (source ['Abbara_2020_table_4:row4:col1'])
- dropped unlinked row (NIL): 'Duration of ascent of LH (h)' — extend the ontology if this is a real PK parameter (source ['Abbara_2020_table_4:row5:col1'])
- dropped unlinked row (NIL): 'Duration of decay in LH (h)' — extend the ontology if this is a real PK parameter (source ['Abbara_2020_table_4:row6:col1'])
- dropped unlinked row (NIL): 'Amplitude of LH response (IU/L)' — extend the ontology if this is a real PK parameter (source ['Abbara_2020_table_4:row8:col1'])
- unit_dimension_unknown: 'IU×h/L' (AUC)
- implicit units: 'AUC of LH (IU×h/L)' — the LLM proposed 'IU*h/L', whose dimension does not fit Q88; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=MVT-602
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- population split: 'healthy (n = 3)' subgroup of Abbara_2020 (paper reports 6 populations: ha (n = 3), healthy (n = 3), kp54, 9.6 nmol/kg (n = 9), mvt-602, 0.01 nmol/kg (n = 3), mvt-602, 0.03 nmol/kg (n = 3), pcos (n = 3))
- molar mass: none of 1 PubChem candidate(s) is 'MVT-602' (LLM) — left in mass units
- molar mass: none found for 'MVT-602' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'MVT-602', not kisspeptin — the review values are the parent's

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery (table 2 is not among the extracted tables)
- LLM selected parameter table(s) 2, 4
- table Abbara_2020_table_2: unknown_column_role
- table Abbara_2020_table_2: units_need_context
- table Abbara_2020_table_2: ragged_grid
- table Abbara_2020_table_4: unknown_column_role
- table Abbara_2020_table_4: ragged_grid

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.286 (2/7 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[auc of lh]` | 169.00 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[pharmacodynamic response on lh]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[time of maximal lh]` | 15.14 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | MVT-602 | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | MVT-602 | unknown | mismatch |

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
| C5_dimension_Q56 | pass | [time] |  | ['Abbara_2020_table_4:row7:col1'] |
| C5_unit_missing_Q88 | fail | [mass] * [time] / [length] ** 3 | IU×h/L | ['Abbara_2020_table_4:row9:col1'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bkisspeptin%5D%20Kisspeptin_Abbara2020_healthy&amp;body=Drug%3A%20kisspeptin%0ARecord%3A%20Kisspeptin_Abbara2020_healthy%0APaper%3A%20Abbara_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_kisspeptin%2FKisspeptin_Abbara2020_healthy%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-15 08:11 UTC</sub>
