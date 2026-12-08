<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Myristicin&quot;,&quot;href&quot;:&quot;drugs/toxin_myristicin/&quot;},{&quot;label&quot;:&quot;Al-Malahmeh_2017 \u00b7 5_allyl_2_3_dihydroxyanisole&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Myristicin — `Myristicin_AlMalahmeh2017_5_allyl_2_3_dihydroxyanisole`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.60).">human + animal</span>

> no kinetic quantity — no half-life, rate constant, volume or clearance (exposure/outcome paper).

<div class="pk-model-meta" hidden drug="Myristicin" model-id="Myristicin_AlMalahmeh2017_5_allyl_2_3_dihydroxyanisole" status="rejected" stale="false" population="PBK model of male rat and human liver kinetics" measured-compound="Myristicin" parameterization="mechanistic" topology="manual_model_class"></div>

## Citation
Al-Malahmeh AJ, Al-Ajlouni A, Wesseling S, Soffers AE, Al-Subeihi A, Kiwamoto R et al. Physiologically based kinetic modeling of the bioactivation of myristicin. Archives of toxicology 91(2):713–734 (2017).
  ·  DOI: [10.1007/s00204-016-1752-5](https://doi.org/10.1007/s00204-016-1752-5)

## Population and dosing

**Population:** PBK model of male rat and human liver kinetics · condition healthy; oral dietary/herbal exposure (risk assessment modeling) · age group adult.

**Dosing:** 0.05, 300 mg/kg bw, oral, single.

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from the LLM relevance screen, p(non-human) 0.60).

## Model

**Structure:** nonlinear / manual; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted, plus 1 covariate effect.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="vh_myristicin blood_air_partition_myristicin q_myristicin equation_variable_2_3_dihydroxymyristicin a1_1_oxomyristicin theta_q1_um_5_allyl_2_3_dihydroxyanisole"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Liver | VH | 3.4 |  |
| Blood | blood_air_partition | 7.4 |  |
| Cardiac output (l/h) | Q | 5.4 | l/h |
| 2′,3′-Dihydroxymyristicin | equation variable | 16 | c |
| 1′-Oxomyristicin | A1 | 5922 | c |
| theta_q1_um | theta_q1_um | 33 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_myristicin/Myristicin_AlMalahmeh2017_5_allyl_2_3_dihydroxyanisole/Myristicin_AlMalahmeh2017_5_allyl_2_3_dihydroxyanisole_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.417). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.60).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**no kinetic quantity — no half-life, rate constant, volume or clearance (exposure/outcome paper).**

No model template covers this structure. Extracted — myristicin: VH 3.4, blood_air_partition 7.4, Q 5.4 l/h; 1'-oxomyristicin: A1 5.92e+03 c.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has myristicin → 1'-hydroxymyristicin (metabolite); myristicin → 2',3'-dihydroxymyristicin (metabolite); myristicin → 3'-hydroxymyristicin (metabolite) …, the second reading myristicin → 1′-hydroxymyristicin (hydroxylation); myristicin → 2′,3′-dihydroxymyristicin (epoxidation); myristicin → 3′-hydroxymyristicin (hydroxylation) …; it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Liver | `Q368` · VH | 3.4 |  |  |  |  | llm_confirmed (0.6) | Al-Malahmeh_2017_table_2:row2:col1, Al-Malahmeh_2017_table_2:row2:col3, Al-Malahmeh_2017_table_2:row10:col1, Al-Malahmeh_2017_table_3:row2:col1, Al-Malahmeh_2017_table_3:row2:col3, Al-Malahmeh_2017_table_3:row10:col1 |
| Blood | `Q411` · blood_air_partition | 7.4 |  |  |  |  | llm (0.6) | Al-Malahmeh_2017_table_2:row6:col1, Al-Malahmeh_2017_table_3:row6:col1 |
| Cardiac output (l/h) | `Q30` · Q | 5.4 | l/h | 1.5e-06 | m3/s | l/h | llm (0.6) | Al-Malahmeh_2017_table_2:row8:col1, Al-Malahmeh_2017_table_3:row8:col1 |
| 2′,3′-Dihydroxymyristicin | `Q900` · equation variable | 16 | c |  |  | c | llm (0.6) | Al-Malahmeh_2017_table_4:row2:col2, Al-Malahmeh_2017_table_4:row2:col3, Al-Malahmeh_2017_table_4:row2:col4, Al-Malahmeh_2017_table_4:row2:col6, Al-Malahmeh_2017_table_4:row2:col7, Al-Malahmeh_2017_table_4:row2:col8 |
| 1′-Oxomyristicin | `Q415` · A1 | 5922 | c |  |  | c | llm (0.6) | Al-Malahmeh_2017_table_4:row8:col2, Al-Malahmeh_2017_table_4:row8:col3, Al-Malahmeh_2017_table_4:row8:col4, Al-Malahmeh_2017_table_4:row8:col6, Al-Malahmeh_2017_table_4:row8:col7, Al-Malahmeh_2017_table_4:row8:col8 |
| theta_q1_um | `Q900` · theta_q1_um | 33 |  |  |  |  |  | Al-Malahmeh_2017_table_5:row5:col3, Al-Malahmeh_2017_table_5:row5:col7 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- transposed table Al-Malahmeh_2017_table_5: rows are variants (2′,3′-Dihydroxymyristicin, 3′-Hydroxymyristicin, 1′-Hydroxymyristicin, 5-Allyl-2,3-dihydroxyanisole, 1′-Hydroxymyristicin glucuronide, 1′-Oxomyristicin), the parameters are the column headers (K m (uM)) — read one record per variant
- compound tags: 6 row(s) → 2',3'-dihydroxymyristicin, 6 row(s) → 3'-hydroxymyristicin, 12 row(s) → 1'-hydroxymyristicin, 8 row(s) → 5-allyl-2,3-dihydroxyanisole, 6 row(s) → 1'-oxomyristicin (name 38)
- column '5-allyl-2,3-dihydroxyanisole' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'physiological parameters (brown et al. 1997)' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'tissue: blood partition coefficients' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'rat / k ma,c' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'rat / v maxa,b' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'rat / in vitro catalytic efficiency d' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'human / k ma,c' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'human / v maxa,b' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'human / in vitro catalytic efficiencyd' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'Body weight (kg)' — extend the ontology if this is a real PK parameter (source ['Al-Malahmeh_2017_table_2:row0:col1', 'Al-Malahmeh_2017_table_3:row0:col1'])
- dropped unlinked row (NIL): 'Percentage of body weight' — extend the ontology if this is a real PK parameter (source ['Al-Malahmeh_2017_table_2:row1:col3', 'Al-Malahmeh_2017_table_3:row1:col3'])
- dropped unlinked row (NIL): 'Fat' — extend the ontology if this is a real PK parameter (source ['Al-Malahmeh_2017_table_2:row3:col1', 'Al-Malahmeh_2017_table_2:row3:col3', 'Al-Malahmeh_2017_table_2:row11:col1', 'Al-Malahmeh_2017_table_3:row3:col1', 'Al-Malahmeh_2017_table_3:row3:col3', 'Al-Malahmeh_2017_table_3:row11:col1'])
- dropped unlinked row (NIL): 'Rapidly perfused' — extend the ontology if this is a real PK parameter (source ['Al-Malahmeh_2017_table_2:row4:col1', 'Al-Malahmeh_2017_table_2:row4:col3', 'Al-Malahmeh_2017_table_2:row12:col1', 'Al-Malahmeh_2017_table_3:row4:col1', 'Al-Malahmeh_2017_table_3:row4:col3', 'Al-Malahmeh_2017_table_3:row12:col1'])
- dropped unlinked row (NIL): 'Slowly perfused' — extend the ontology if this is a real PK parameter (source ['Al-Malahmeh_2017_table_2:row5:col1', 'Al-Malahmeh_2017_table_2:row13:col1', 'Al-Malahmeh_2017_table_3:row5:col1'])
- dropped unlinked row (NIL): '3′-Hydroxymyristicin' — extend the ontology if this is a real PK parameter (source ['Al-Malahmeh_2017_table_4:row3:col2', 'Al-Malahmeh_2017_table_4:row3:col3', 'Al-Malahmeh_2017_table_4:row3:col4', 'Al-Malahmeh_2017_table_4:row3:col6', 'Al-Malahmeh_2017_table_4:row3:col7', 'Al-Malahmeh_2017_table_4:row3:col8'])
- dropped unlinked row (NIL): '1′-Hydroxymyristicin' — extend the ontology if this is a real PK parameter (source ['Al-Malahmeh_2017_table_4:row4:col2', 'Al-Malahmeh_2017_table_4:row4:col3', 'Al-Malahmeh_2017_table_4:row4:col4', 'Al-Malahmeh_2017_table_4:row4:col6', 'Al-Malahmeh_2017_table_4:row4:col7', 'Al-Malahmeh_2017_table_4:row4:col8'])
- dropped unlinked row (NIL): '5-Allyl-2,3-dihydroxyanisole' — extend the ontology if this is a real PK parameter (source ['Al-Malahmeh_2017_table_4:row5:col2', 'Al-Malahmeh_2017_table_4:row5:col3', 'Al-Malahmeh_2017_table_4:row5:col4', 'Al-Malahmeh_2017_table_4:row5:col6', 'Al-Malahmeh_2017_table_4:row5:col7', 'Al-Malahmeh_2017_table_4:row5:col8'])
- dropped unlinked row (NIL): '1′-Hydroxymyristicin glucuronidee' — extend the ontology if this is a real PK parameter (source ['Al-Malahmeh_2017_table_4:row7:col2', 'Al-Malahmeh_2017_table_4:row7:col3', 'Al-Malahmeh_2017_table_4:row7:col4', 'Al-Malahmeh_2017_table_4:row7:col6', 'Al-Malahmeh_2017_table_4:row7:col7', 'Al-Malahmeh_2017_table_4:row7:col8'])
- covariate effect for Q1 has no base parameter row (kept as unattached equation-variable)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Myristicin
- topology: prose indicates saturable/MM/TMDD/time-varying kinetics — manual_model_class
- template fit: none — nonlinear / manual model class
- pharmacogenetic covariate 'theta_q1_um' (um) — PGx domain
- status held at "Needs review" — not promoted
- estimate-method split: '5-Allyl-2,3-dihydroxyanisole' is one of 6 estimates of Al-Malahmeh_2017's substance matrix (2′,3′-Dihydroxymyristicin, 3′-Hydroxymyristicin, 1′-Hydroxymyristicin, 5-Allyl-2,3-dihydroxyanisole, 1′-Hydroxymyristicin glucuronide, 1′-Oxomyristicin); same population, different estimation method
- row roles (LLM): model_class=pbpk; 0/17 row label(s) assigned, 0 linked by role
- molar mass: LLM call failed (JSONDecodeError) — metabolites left in mass units
- molar mass: none found for "1'-hydroxymyristicin" — its concentrations stay mass-only
- molar mass: none found for "2',3'-dihydroxymyristicin" — its concentrations stay mass-only
- molar mass: none found for "3'-hydroxymyristicin" — its concentrations stay mass-only
- molar mass: none found for '5-allyl-2,3-dihydroxyanisole' — its concentrations stay mass-only
- molar mass: none found for "1'-hydroxymyristicin glucuronide" — its concentrations stay mass-only
- molar mass: none found for "1'-oxomyristicin" — its concentrations stay mass-only
- molar mass: none found for "1'-sulfoxymyristicin" — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is MANUAL_MODEL_CLASS (peripheral family needs ≥2C)

**Extraction notes:**
- LLM selected parameter table(s) 2, 3, 4, 5
- table Al-Malahmeh_2017_table_2: missing_label
- table Al-Malahmeh_2017_table_2: unparsed_numeric_cell
- table Al-Malahmeh_2017_table_3: missing_label
- table Al-Malahmeh_2017_table_3: unparsed_numeric_cell
- table Al-Malahmeh_2017_table_4: unparsed_numeric_cell
- table Al-Malahmeh_2017_table_5: unparsed_numeric_cell

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.417 (5/12 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [['myristicin', "1'-hydroxymyristicin", 'metabolite'], ['myristicin', "2',3'-dihydroxymyristicin", 'metabolite'], ['myristicin', "3'-hydroxymyristicin", 'metabolite'], ['myristicin', '5-allyl-2,3-dihydroxyanisole', 'metabolite'], ["1'-hydroxymyristicin", "1'-hydroxymyristicin glucuronide", 'metabolite'], ["1'-hydroxymyristicin", "1'-oxomyristicin", 'metabolite'], ["1'-hydroxymyristicin", "1'-sulfoxymyristicin", 'metabolite']] | [['myristicin', '1′-hydroxymyristicin', 'hydroxylation'], ['myristicin', '2′,3′-dihydroxymyristicin', 'epoxidation'], ['myristicin', '3′-hydroxymyristicin', 'hydroxylation'], ['myristicin', '5-allyl-2,3-dihydroxyanisole', 'o-demethylenation'], ['1′-hydroxymyristicin', '1′-hydroxymyristicin glucuronide', 'glucuronidation'], ['1′-hydroxymyristicin', '1′-oxomyristicin', 'oxidation'], ['1′-hydroxymyristicin', '1′-sulfoxymyristicin', 'sulfonation']] | mismatch |
| `gpt-oss-120b` | `parameters[1′-oxomyristicin]` | 5922 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[2′,3′-dihydroxymyristicin]` | 16 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[blood]` | 7.4 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cardiac output]` | 5.4 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[fat]` |  | 7.0 | only_one_extracted |
| `gpt-oss-120b` | `parameters[rapidly perfused]` |  | 5.1 | only_one_extracted |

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
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Al-Malahmeh_2017_table_2:row8:col1', 'Al-Malahmeh_2017_table_3:row8:col1'] |
| C5_unit_missing_Q368 | fail | [length] ** 3 |  | ['Al-Malahmeh_2017_table_2:row2:col1', 'Al-Malahmeh_2017_table_2:row2:col3', 'Al-Malahmeh_2017_table_2:row10:col1', 'Al-Malahmeh_2017_table_3:row2:col1', 'Al-Malahmeh_2017_table_3:row2:col3', 'Al-Malahmeh_2017_table_3:row10:col1'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmyristicin%5D%20Myristicin_AlMalahmeh2017_5_allyl_2_3_dihydroxyanisole&amp;body=Drug%3A%20myristicin%0ARecord%3A%20Myristicin_AlMalahmeh2017_5_allyl_2_3_dihydroxyanisole%0APaper%3A%20Al-Malahmeh_2017%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_myristicin%2FMyristicin_AlMalahmeh2017_5_allyl_2_3_dihydroxyanisole%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-05 20:36 UTC</sub>
