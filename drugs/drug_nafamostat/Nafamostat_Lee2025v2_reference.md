<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Nafamostat&quot;,&quot;href&quot;:&quot;drugs/drug_nafamostat/&quot;},{&quot;label&quot;:&quot;Lee_2025_2 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Nafamostat_Oh2022_reference&quot;,&quot;label&quot;:&quot;Oh_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_nafamostat/Nafamostat_Oh2022_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Nafamostat — `Nafamostat_Lee2025v2_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Nafamostat" model-id="Nafamostat_Lee2025v2_reference" status="rejected" stale="false" population="ECMO patients" measured-compound="nafamostat" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Lee DH, Lee JH, Jang JH, Kim YK, Kang G, Jung SY et al. Pharmacokinetic and pharmacodynamic analyses of nafamostat in ECMO patients: comparing central vein and ECMO machine samples. Frontiers in pharmacology 16:1541131 (2025).
  ·  DOI: [10.3389/fphar.2025.1541131](https://doi.org/10.3389/fphar.2025.1541131)

## Population and dosing

**Population:** ECMO patients · condition ECMO · age group adult · n = 162.

**Dosing:** 15 mg/h, iv, multiple.

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 1 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="qh_nafamostat"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Fluid flow rate, L/min | QH | 3.36 | L/min |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_nafamostat/Nafamostat_Lee2025v2_reference/Nafamostat_Lee2025v2_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.1). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has nafamostat, the second reading nafamostat mesylate; it also differs on 8 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Fluid flow rate, L/min | `Q369` · QH | 3.36 | L/min | 5.6e-05 | m3/s | l/min | llm (0.6) | Lee_2025_2_table_1:row19:col1, Lee_2025_2_table_1:row19:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| Type | Q38 | tv_prefix |

## Departures & gaps

**Interpretation flags:**
- column 'mean (sd) or no.' classified 'ci' by the LLM but kept as the estimate: the header names the point value
- dropped unlinked row (NIL): 'Sex, no.' — extend the ontology if this is a real PK parameter (source ['Lee_2025_2_table_1:row1:col1'])
- dropped unlinked row (NIL): 'Age, yr' — extend the ontology if this is a real PK parameter (source ['Lee_2025_2_table_1:row2:col1', 'Lee_2025_2_table_1:row2:col2'])
- dropped unlinked row (NIL): 'Height, cm' — extend the ontology if this is a real PK parameter (source ['Lee_2025_2_table_1:row3:col1', 'Lee_2025_2_table_1:row3:col2'])
- dropped unlinked row (NIL): 'Weight, kg' — extend the ontology if this is a real PK parameter (source ['Lee_2025_2_table_1:row4:col1', 'Lee_2025_2_table_1:row4:col2'])
- dropped unlinked row (NIL): 'ICU duration, day' — extend the ontology if this is a real PK parameter (source ['Lee_2025_2_table_1:row6:col1', 'Lee_2025_2_table_1:row6:col2'])
- dropped unlinked row (NIL): 'MV duration, day' — extend the ontology if this is a real PK parameter (source ['Lee_2025_2_table_1:row7:col1', 'Lee_2025_2_table_1:row7:col2'])
- dropped unlinked row (NIL): 'Shock' — extend the ontology if this is a real PK parameter (source ['Lee_2025_2_table_1:row8:col1'])
- dropped unlinked row (NIL): 'Hypertension' — extend the ontology if this is a real PK parameter (source ['Lee_2025_2_table_1:row9:col1'])
- dropped unlinked row (NIL): 'Diabetes' — extend the ontology if this is a real PK parameter (source ['Lee_2025_2_table_1:row10:col1'])
- dropped unlinked row (NIL): 'CRRT' — extend the ontology if this is a real PK parameter (source ['Lee_2025_2_table_1:row11:col1'])
- dropped unlinked row (NIL): 'Survived' — extend the ontology if this is a real PK parameter (source ['Lee_2025_2_table_1:row12:col1'])
- dropped unlinked row (NIL): 'Duration, day' — extend the ontology if this is a real PK parameter (source ['Lee_2025_2_table_1:row15:col1', 'Lee_2025_2_table_1:row15:col2'])
- dropped unlinked row (NIL): 'FiO 2 , mmHg' — extend the ontology if this is a real PK parameter (source ['Lee_2025_2_table_1:row16:col1', 'Lee_2025_2_table_1:row16:col2'])
- dropped unlinked row (NIL): 'Gas flow rate, L/min' — extend the ontology if this is a real PK parameter (source ['Lee_2025_2_table_1:row17:col1', 'Lee_2025_2_table_1:row17:col2'])
- dropped unlinked row (NIL): 'C-reactive protein, mg/dL' — extend the ontology if this is a real PK parameter (source ['Lee_2025_2_table_1:row21:col1', 'Lee_2025_2_table_1:row21:col2'])
- unit_dimension_mismatch: 'Creatinine clearance, mg/dL' → Q26 (unit '[mass] / [length] ** 3' vs ontology '[length] ** 3 / [time]') — route to review
- 'Creatinine clearance, mg/dL' left out of the parameters: its unit 'mg/dL' cannot be Q26 (CLR) — see dimension_conflicts
- dropped unlinked row (NIL): 'Blood urea nitrogen, mg/dL' — extend the ontology if this is a real PK parameter (source ['Lee_2025_2_table_1:row23:col1', 'Lee_2025_2_table_1:row23:col2'])
- dropped unlinked row (NIL): 'Serum albumin, mg/dL' — extend the ontology if this is a real PK parameter (source ['Lee_2025_2_table_1:row24:col1', 'Lee_2025_2_table_1:row24:col2'])
- dropped unlinked row (NIL): 'Total bilirubin, mg/dL' — extend the ontology if this is a real PK parameter (source ['Lee_2025_2_table_1:row25:col1', 'Lee_2025_2_table_1:row25:col2'])
- dropped unlinked row (NIL): 'Protein, g/dL' — extend the ontology if this is a real PK parameter (source ['Lee_2025_2_table_1:row26:col1', 'Lee_2025_2_table_1:row26:col2'])
- dropped unlinked row (NIL): 'PT, s' — extend the ontology if this is a real PK parameter (source ['Lee_2025_2_table_1:row27:col1', 'Lee_2025_2_table_1:row27:col2'])
- dropped unlinked row (NIL): 'INR' — extend the ontology if this is a real PK parameter (source ['Lee_2025_2_table_1:row28:col1', 'Lee_2025_2_table_1:row28:col2'])
- dropped unlinked row (NIL): 'APTT, s' — extend the ontology if this is a real PK parameter (source ['Lee_2025_2_table_1:row29:col1', 'Lee_2025_2_table_1:row29:col2'])
- dropped unlinked row (NIL): 'Platelet count (x10 3 /μL), no.' — extend the ontology if this is a real PK parameter (source ['Lee_2025_2_table_1:row30:col1', 'Lee_2025_2_table_1:row30:col2'])
- dropped unlinked row (NIL): 'ABGA, mmol/L' — extend the ontology if this is a real PK parameter (source ['Lee_2025_2_table_1:row31:col1', 'Lee_2025_2_table_1:row31:col2'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=nafamostat
- topology: 1 first-order transfer(s) across 2 compounds → general_linear
- base model from table(s) without population columns (Lee_2025_2_table_1); populations ecmo model, estimate, patient model kept as separate records
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is GENERAL_LINEAR (peripheral family needs ≥2C)

**Extraction notes:**
- table tab_2: unbound_uncertainty
- table tab_2: representations disagree; selected evidence retained, not merged
- table Lee_2025_2_table_1: ambiguous_numeric_format
- table Lee_2025_2_table_1: ragged_grid
- companion parameter table 1 transcribed (49 record(s))
- table Lee_2025_2_table_2: unknown_column_role
- table Lee_2025_2_table_2: ragged_grid
- companion parameter table 2 transcribed (46 record(s))
- LLM selected parameter table(s) 1, 2, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.1 (1/10 fields) | 9 |

<details><summary>9 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['nafamostat', 'aptt', 'none']] | [] | mismatch |
| `gpt-oss-120b` | `parameters[fluid flow rate]` | 3.36 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[type]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[θcl]` |  | 85.2 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θq]` |  | 46.7 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θv1]` |  | 3.83 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θv2]` |  | 36.8 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | nafamostat | nafamostat mesylate | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | nafamostat | nafamostat mesylate | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 1 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q369 | pass | [length] ** 3 / [time] |  | ['Lee_2025_2_table_1:row19:col1', 'Lee_2025_2_table_1:row19:col2'] |
| C8_topology | fail |  |  |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnafamostat%5D%20Nafamostat_Lee2025v2_reference&amp;body=Drug%3A%20nafamostat%0ARecord%3A%20Nafamostat_Lee2025v2_reference%0APaper%3A%20Lee_2025_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_nafamostat%2FNafamostat_Lee2025v2_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-17 11:48 UTC</sub>
