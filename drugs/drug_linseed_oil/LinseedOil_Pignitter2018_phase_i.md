<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Linseed oil&quot;,&quot;href&quot;:&quot;drugs/drug_linseed_oil/&quot;},{&quot;label&quot;:&quot;Pignitter_2018 \u00b7 phase_i&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Linseed oil — `LinseedOil_Pignitter2018_phase_i`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Linseed oil" model-id="LinseedOil_Pignitter2018_phase_i" status="rejected" stale="false" population="healthy volunteers" measured-compound="alpha-linolenic acid" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Pignitter M, Lindenmeier M, Andersen G, Herrfurth C, Beermann C, Schmitt JJ et al. Effect of 1- and 2-Month High-Dose Alpha-Linolenic Acid Treatment on 13 C-Labeled Alpha-Linolenic Acid Incorporation and Conversion in Healthy Subjects. Molecular nutrition & food research 62(20):e1800271 (2018).
  ·  DOI: [10.1002/mnfr.201800271](https://doi.org/10.1002/mnfr.201800271)

## Population and dosing

**Population:** healthy volunteers · condition healthy · age group adult · n = 10.

**Dosing:** 7000, 40000 mg, oral, multiple, every 24 h.

**Dosed compound ≠ measured compound:** dosed linseed oil, measured alpha-linolenic acid.

## Model

**Structure:** general linear; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="d1_docosahexaenoic_acid d1_eicosapentaenoic_acid d1_docosapentaenoic_acid kel_alpha_linolenic_acid kel_docosapentaenoic_acid kel_docosahexaenoic_acid kel_alpha_linolenic_acid_2 d1_alpha_linolenic_acid"></div>

| label | parameter | value | unit |
|---|---|---|---|
| d (3,11) | D1 | 0.01 | h |
| d (4,11) | D1 | 0.00 | h |
| d (5,11) | D1 | 0.00 | h |
| k (0,2) | kel | 100 | 1/h |
| k (2,3) | kel | 0.90 | 1/h |
| k (2,6) | kel | 0.95 | 1/h |
| k (7,1) | kel | 0.20 | 1/h |
| d (2,7) | D1 | 1.00 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_linseed_oil/LinseedOil_Pignitter2018_phase_i/LinseedOil_Pignitter2018_phase_i_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.154). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has linseed oil, the second reading linseed_oil; it also differs on 10 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| d (3,11) | `Q310` · D1 | 0.01 | h | 36 | s | h | exact (1) | Pignitter_2018_table_2:row0:col1 |
| d (4,11) | `Q310` · D1 | 0.00 | h | 0 | s | h | exact (1) | Pignitter_2018_table_2:row1:col1 |
| d (5,11) | `Q310` · D1 | 0.00 | h | 0 | s | h | exact (1) | Pignitter_2018_table_2:row2:col1 |
| k (0,2) | `Q47` · kel | 100 | 1/h | 0.02778 | 1/s | 1/h | exact (1) | Pignitter_2018_table_2:row4:col1 |
| k (2,3) | `Q47` · kel | 0.90 | 1/h | 0.00025 | 1/s | 1/h | exact (1) | Pignitter_2018_table_2:row9:col1 |
| k (2,6) | `Q47` · kel | 0.95 | 1/h | 0.0002639 | 1/s | 1/h | exact (1) | Pignitter_2018_table_2:row12:col1 |
| k (7,1) | `Q47` · kel | 0.20 | 1/h | 5.556e-05 | 1/s | 1/h | exact (1) | Pignitter_2018_table_2:row16:col1 |
| d (2,7) | `Q310` · D1 | 1.00 | h | 3600 | s | h | exact (1) | Pignitter_2018_table_2:row19:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q310 ('d (6,11)', value '0.00') — already have one for this compound
- dropped 'k (0,3)' → Q47 = 0.00: a rate of 0.00 is not a parameter value (source ['Pignitter_2018_table_2:row5:col1'])
- dropped 'k (0,4)' → Q47 = 0.00: a rate of 0.00 is not a parameter value (source ['Pignitter_2018_table_2:row6:col1'])
- dropped 'k (0,5)' → Q47 = 0.00: a rate of 0.00 is not a parameter value (source ['Pignitter_2018_table_2:row7:col1'])
- dropped 'k (0,6)' → Q47 = 0.00: a rate of 0.00 is not a parameter value (source ['Pignitter_2018_table_2:row8:col1'])
- dropped 'k (2,4)' → Q47 = 0.00: a rate of 0.00 is not a parameter value (source ['Pignitter_2018_table_2:row10:col1'])
- dropped 'k (2,5)' → Q47 = 0.00: a rate of 0.00 is not a parameter value (source ['Pignitter_2018_table_2:row11:col1'])
- dropped duplicate Q47 ('k (4,3)', value '0.36') — already have one for this compound
- dropped duplicate Q47 ('k (5,4)', value '0.86') — already have one for this compound
- dropped duplicate Q47 ('k (6,5)', value '0.97') — already have one for this compound
- dropped 'k (8,2)' → Q47 = 0.00: a rate of 0.00 is not a parameter value (source ['Pignitter_2018_table_2:row17:col1'])
- dropped duplicate Q47 ('k (11,2)', value '0.18') — already have one for this compound
- dropped duplicate Q310 ('d (3,8)', value '1.00') — already have one for this compound
- implicit units: 'd (3,11)' → h (from the popPK convention: 'Parameter represents duration of input; duration is a time measure, and in PK contexts it is conventionally expressed in')
- implicit units: 'd (4,11)' → h (from the popPK convention: 'Parameter represents duration of input; duration is a time measure, and in PK contexts it is conventionally expressed in')
- implicit units: 'd (5,11)' → h (from the popPK convention: 'Parameter represents duration of input; duration is a time measure, and in PK contexts it is conventionally expressed in')
- implicit units: 'k (0,2)' → 1/h (from the popPK convention: 'Parameter is an elimination rate constant (first-order kinetics); the standard unit for first-order rate constants is in')
- implicit units: 'k (2,3)' → 1/h (from the popPK convention: 'Parameter is an elimination rate constant (first-order kinetics); the standard unit for first-order rate constants is in')
- implicit units: 'k (2,6)' → 1/h (from the popPK convention: 'Parameter is an elimination rate constant (first-order kinetics); the standard unit for first-order rate constants is in')
- implicit units: 'k (7,1)' → 1/h (from the popPK convention: 'Parameter is an elimination rate constant (first-order kinetics); the standard unit for first-order rate constants is in')
- implicit units: 'd (2,7)' → h (from the popPK convention: 'Parameter represents duration of input; duration is a time measure, and in PK contexts it is conventionally expressed in')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=alpha-linolenic acid
- topology: 3 first-order transfer(s) across 4 compounds → general_linear
- template fit: none — only the metabolite is modelled — no parent compartment
- population split: 'phase i' subgroup of Pignitter_2018 (paper reports 4 populations: phase i, phase i / based on averaged data, phase ii, phase ii / based on averaged data)
- row roles (LLM): model_class=compartmental; 38/38 row label(s) assigned, 32 linked by role; re-tagged parent→docosahexaenoic acid ×36, parent→eicosapentaenoic acid ×14, parent→docosapentaenoic acid ×16, parent→alpha-linolenic acid ×6
- molar mass: none of 2 PubChem candidate(s) is 'docosahexaenoic acid' (LLM) — left in mass units
- molar mass: none found for 'docosahexaenoic acid' — its concentrations stay mass-only

**Extraction notes:**
- LLM selected parameter table(s) 2, 3, 4
- table Pignitter_2018_table_3: no_numeric_grid
- table Pignitter_2018_table_3: unparsed_numeric_cell
- table Pignitter_2018_table_4: unparsed_numeric_cell

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.154 (2/13 fields) | 11 |

<details><summary>11 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['alpha-linolenic acid', 'eicosapentaenoic acid', 'metabolism'], ['eicosapentaenoic acid', 'docosapentaenoic acid', 'metabolism'], ['docosapentaenoic acid', 'docosahexaenoic acid', 'metabolism']] | [] | mismatch |
| `gpt-oss-120b` | `parameters[d]` |  | 0.01 | only_one_extracted |
| `gpt-oss-120b` | `parameters[d]` | 1.00 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[d]` | 0.01 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[d]` | 0.00 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[d]` | 0.00 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k]` | 0.20 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k]` | 0.95 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k]` | 0.90 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | linseed oil | linseed_oil | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | alpha-linolenic acid | 13C-ALA | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q310 | pass | [time] |  | ['Pignitter_2018_table_2:row0:col1'] |
| C5_dimension_Q310 | pass | [time] |  | ['Pignitter_2018_table_2:row1:col1'] |
| C5_dimension_Q310 | pass | [time] |  | ['Pignitter_2018_table_2:row2:col1'] |
| C5_dimension_Q310 | pass | [time] |  | ['Pignitter_2018_table_2:row19:col1'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Pignitter_2018_table_2:row4:col1'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Pignitter_2018_table_2:row9:col1'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Pignitter_2018_table_2:row12:col1'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Pignitter_2018_table_2:row16:col1'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Blinseed_oil%5D%20LinseedOil_Pignitter2018_phase_i&amp;body=Drug%3A%20linseed_oil%0ARecord%3A%20LinseedOil_Pignitter2018_phase_i%0APaper%3A%20Pignitter_2018%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_linseed_oil%2FLinseedOil_Pignitter2018_phase_i%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 17:26 UTC</sub>
