<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Avibactam&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/&quot;},{&quot;label&quot;:&quot;Xie_2025 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Avibactam_Chen2025_nlmixr2lib&quot;,&quot;label&quot;:&quot;Chen_2025_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/Avibactam_Chen2025_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Avibactam_Dimelow2018_nlmixr2lib&quot;,&quot;label&quot;:&quot;Dimelow_2018_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/Avibactam_Dimelow2018_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Avibactam_Hu2026_nlmixr2lib_nonrrt&quot;,&quot;label&quot;:&quot;Hu_2026_nlmixr2lib_nonrrt&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/Avibactam_Hu2026_nlmixr2lib_nonrrt.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Avibactam_Hu2026_nlmixr2lib_rrt&quot;,&quot;label&quot;:&quot;Hu_2026_nlmixr2lib_rrt&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/Avibactam_Hu2026_nlmixr2lib_rrt.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Avibactam_Li2019_nlmixr2lib&quot;,&quot;label&quot;:&quot;Li_2019_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/Avibactam_Li2019_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Avibactam_Zhou2016_nlmixr2lib&quot;,&quot;label&quot;:&quot;Zhou_2016_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_avibactam/Avibactam_Zhou2016_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Avibactam — `Avibactam_Xie2025_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> No volume or clearance — not a compartmental population PK model.

<div class="pk-model-meta" hidden drug="Avibactam" model-id="Avibactam_Xie2025_reference" status="rejected" stale="false" population="adults with serious infections" measured-compound="aztreonam" parameterization="mechanistic" topology="1C"></div>

## Citation
Xie R, Rogers H, Chow JW, Soto E, Raber SR. Population pharmacokinetic/pharmacodynamic modeling to optimize aztreonam-avibactam dose regimens for adult patients. Antimicrobial agents and chemotherapy 69(8):e0195024 (2025).
  ·  DOI: [10.1128/aac.01950-24](https://doi.org/10.1128/aac.01950-24)

## Population and dosing

**Population:** adults with serious infections · condition serious infections · age group adult · n = 3066.

**Dosed compound ≠ measured compound:** dosed aztreonam-avibactam, measured aztreonam.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_aztreonam aucss_aztreonam auc_aztreonam"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Aztreonam / Cmax,ss, mg/L | Cmax | 56.42 | mg/L |
| Aztreonam / AUC24,ss, mg. h/L | AUCSS | 890.37 | mg. h/L |
| Avibactam / AUC24,ss, mg. h/L | AUC | 178.91 | mg. h/L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_avibactam/Avibactam_Xie2025_reference/Avibactam_Xie2025_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.286). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**No volume or clearance — not a compartmental population PK model.**

The paper reports no distribution volume and no clearance or elimination rate; it is an exposure/outcome paper.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has aztreonam-avibactam, the second reading avibactam; it also differs on 4 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Aztreonam / Cmax,ss, mg/L | `Q32` · Cmax | 56.42 | mg/L | 0.05642 | kg/m3 | mg/l | llm_confirmed (0.6) | Xie_2025_table_4:row2:col2, Xie_2025_table_4:row3:col2, Xie_2025_table_4:row5:col2, Xie_2025_table_4:row7:col2, Xie_2025_table_4:row8:col2, Xie_2025_table_4:row10:col2, Xie_2025_table_4:row12:col2, Xie_2025_table_4:row13:col2, Xie_2025_table_4:row15:col2, Xie_2025_table_4:row17:col2, Xie_2025_table_4:row18:col2, Xie_2025_table_4:row20:col2 |
| Aztreonam / AUC24,ss, mg. h/L | `Q18` · AUCSS | 890.37 | mg. h/L | 3205 | kg*s/m3 | (h·mg)/l | llm (0.6) | Xie_2025_table_4:row2:col3, Xie_2025_table_4:row3:col3, Xie_2025_table_4:row5:col3, Xie_2025_table_4:row7:col3, Xie_2025_table_4:row8:col3, Xie_2025_table_4:row10:col3, Xie_2025_table_4:row12:col3, Xie_2025_table_4:row13:col3, Xie_2025_table_4:row15:col3, Xie_2025_table_4:row17:col3, Xie_2025_table_4:row18:col3, Xie_2025_table_4:row20:col3 |
| Avibactam / AUC24,ss, mg. h/L | `Q88` · AUC | 178.91 | mg. h/L | 644.1 | kg*s/m3 | (h·mg)/l | llm (0.6) | Xie_2025_table_4:row2:col6, Xie_2025_table_4:row3:col6, Xie_2025_table_4:row5:col6, Xie_2025_table_4:row7:col6, Xie_2025_table_4:row8:col6, Xie_2025_table_4:row10:col6, Xie_2025_table_4:row12:col6, Xie_2025_table_4:row13:col6, Xie_2025_table_4:row15:col6, Xie_2025_table_4:row17:col6, Xie_2025_table_4:row18:col6, Xie_2025_table_4:row20:col6 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'pk sampling schedule' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'treatments and duration' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'mean (sd)' classified 'ci' by the LLM but kept as the estimate: the header names the point value
- dropped unlinked row (NIL): 'C3601006\nNCT04486625 (15)' — extend the ontology if this is a real PK parameter (source ['Xie_2025_table_1:row0:col4'])
- dropped unlinked row (NIL): 'C3601007\nNCT04973826 (16)' — extend the ontology if this is a real PK parameter (source ['Xie_2025_table_1:row1:col3', 'Xie_2025_table_1:row1:col4'])
- dropped unlinked row (NIL): 'C3601001\nNCT02655419 (REJUVENATE) (4)' — extend the ontology if this is a real PK parameter (source ['Xie_2025_table_1:row2:col4'])
- dropped unlinked row (NIL): 'C3601002\nNCT03329092 (REVISIT) (5)' — extend the ontology if this is a real PK parameter (source ['Xie_2025_table_1:row3:col3'])
- dropped unlinked row (NIL): 'Aztreonam / N' — extend the ontology if this is a real PK parameter (source ['Xie_2025_table_4:row2:col1', 'Xie_2025_table_4:row3:col1', 'Xie_2025_table_4:row5:col1', 'Xie_2025_table_4:row7:col1', 'Xie_2025_table_4:row8:col1', 'Xie_2025_table_4:row10:col1', 'Xie_2025_table_4:row12:col1', 'Xie_2025_table_4:row13:col1', 'Xie_2025_table_4:row15:col1', 'Xie_2025_table_4:row17:col1', 'Xie_2025_table_4:row18:col1', 'Xie_2025_table_4:row20:col1'])
- dropped unlinked row (NIL): 'Avibactam / N' — extend the ontology if this is a real PK parameter (source ['Xie_2025_table_4:row2:col4', 'Xie_2025_table_4:row3:col4', 'Xie_2025_table_4:row5:col4', 'Xie_2025_table_4:row7:col4', 'Xie_2025_table_4:row8:col4', 'Xie_2025_table_4:row10:col4', 'Xie_2025_table_4:row12:col4', 'Xie_2025_table_4:row13:col4', 'Xie_2025_table_4:row15:col4', 'Xie_2025_table_4:row17:col4', 'Xie_2025_table_4:row18:col4', 'Xie_2025_table_4:row20:col4'])
- dropped duplicate Q32 ('Avibactam / Cmax,ss, mg/L', value '11.71') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=aztreonam
- base model from table(s) without population columns (Xie_2025_table_1, Xie_2025_table_4); populations avibactam, base model (run 1) / estimate, ceftazidime-avibactam 2 g/0.5 g q8h + aztreonam 2 g q6h, ceftazidime-avibactam 2 g/0.5 g q8h + aztreonam 2 g q8h, estimate kept as separate records
- molar mass: none of 1 PubChem candidate(s) is 'aztreonam' (LLM) — left in mass units
- molar mass: none found for 'aztreonam' — its concentrations stay mass-only

**Extraction notes:**
- table Xie_2025_table_3: ambiguous_numeric_format
- table Xie_2025_table_3: units_need_context
- companion parameter table 3 transcribed (90 record(s))
- table Xie_2025_table_4: unbound_uncertainty
- transposed table Xie_2025_table_4: logical view retains original source coordinates
- companion parameter table 4 transcribed (88 record(s))
- table Xie_2025_table_7: ambiguous_numeric_format
- transposed table Xie_2025_table_7: logical view retains original source coordinates
- companion parameter table 7 transcribed (10 record(s))
- table Xie_2025_table_S3: unbound_uncertainty
- table Xie_2025_table_S3: ragged_grid
- companion parameter table S3 transcribed (170 record(s), model stage 'final')
- LLM selected parameter table(s) 3, 4, 7, S3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.286 (2/7 fields) | 5 |

<details><summary>5 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[avibactam / auc24,ss]` | 178.91 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[aztreonam / auc24,ss]` | 890.37 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[aztreonam / cmax,ss]` | 56.42 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | aztreonam-avibactam | avibactam | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | aztreonam | avibactam | mismatch |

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
| C5_dimension_Q18 | pass | [mass] * [time] / [length] ** 3 |  | ['Xie_2025_table_4:row2:col3', 'Xie_2025_table_4:row3:col3', 'Xie_2025_table_4:row5:col3', 'Xie_2025_table_4:row7:col3', 'Xie_2025_table_4:row8:col3', 'Xie_2025_table_4:row10:col3', 'Xie_2025_table_4:row12:col3', 'Xie_2025_table_4:row13:col3', 'Xie_2025_table_4:row15:col3', 'Xie_2025_table_4:row17:col3', 'Xie_2025_table_4:row18:col3', 'Xie_2025_table_4:row20:col3'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Xie_2025_table_4:row2:col2', 'Xie_2025_table_4:row3:col2', 'Xie_2025_table_4:row5:col2', 'Xie_2025_table_4:row7:col2', 'Xie_2025_table_4:row8:col2', 'Xie_2025_table_4:row10:col2', 'Xie_2025_table_4:row12:col2', 'Xie_2025_table_4:row13:col2', 'Xie_2025_table_4:row15:col2', 'Xie_2025_table_4:row17:col2', 'Xie_2025_table_4:row18:col2', 'Xie_2025_table_4:row20:col2'] |
| C5_dimension_Q88 | pass | [mass] * [time] / [length] ** 3 |  | ['Xie_2025_table_4:row2:col6', 'Xie_2025_table_4:row3:col6', 'Xie_2025_table_4:row5:col6', 'Xie_2025_table_4:row7:col6', 'Xie_2025_table_4:row8:col6', 'Xie_2025_table_4:row10:col6', 'Xie_2025_table_4:row12:col6', 'Xie_2025_table_4:row13:col6', 'Xie_2025_table_4:row15:col6', 'Xie_2025_table_4:row17:col6', 'Xie_2025_table_4:row18:col6', 'Xie_2025_table_4:row20:col6'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bavibactam%5D%20Avibactam_Xie2025_reference&amp;body=Drug%3A%20avibactam%0ARecord%3A%20Avibactam_Xie2025_reference%0APaper%3A%20Xie_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_avibactam%2FAvibactam_Xie2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-09 16:28 UTC</sub>
