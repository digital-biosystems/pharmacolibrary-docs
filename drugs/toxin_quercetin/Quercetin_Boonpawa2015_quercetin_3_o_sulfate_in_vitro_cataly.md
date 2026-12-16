<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Quercetin&quot;,&quot;href&quot;:&quot;drugs/toxin_quercetin/&quot;},{&quot;label&quot;:&quot;Boonpawa_2015 \u00b7 quercetin_3_o_sulfate_in_vitro_catalytic_efficiency1&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Quercetin_Shen2024_qt_ncs_gl&quot;,&quot;label&quot;:&quot;Shen_2024_qt_ncs_gl&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quercetin/Quercetin_Shen2024_qt_ncs_gl.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Quercetin_Shen2024_qt_ncs_p188&quot;,&quot;label&quot;:&quot;Shen_2024_qt_ncs_p188&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quercetin/Quercetin_Shen2024_qt_ncs_p188.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Quercetin — `Quercetin_Boonpawa2015_quercetin_3_o_sulfate_in_vitro_cataly`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

> C9 clearance/volume outside physiological window (implausible magnitude — unit/scale extraction error).

<div class="pk-model-meta" hidden drug="Quercetin" model-id="Quercetin_Boonpawa2015_quercetin_3_o_sulfate_in_vitro_cataly" status="rejected" stale="false" population="individual human subjects (20 donors) and average human" measured-compound="Quercetin-3´-O-glucuronide" parameterization="mechanistic" topology="1C"></div>

## Citation
Boonpawa R, Moradi N, Spenkelink A, Rietjens IM, Punt A. Use of physiologically based kinetic (PBK) modeling to study interindividual human variation and species differences in plasma concentrations of quercetin and its metabolites. Biochemical pharmacology 98(4):690–702 (2015).
  ·  DOI: [10.1016/j.bcp.2015.09.022](https://doi.org/10.1016/j.bcp.2015.09.022)

## Population and dosing

**Population:** individual human subjects (20 donors) and average human · condition healthy · age group adult · n = 20.

**Dosed compound ≠ measured compound:** dosed Quercetin (as quercetin glycosides from onion intake), measured Quercetin-3´-O-glucuronide.

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from the LLM relevance screen, p(non-human) 0.50).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="km_quercetin_3_o_glucuronide equation_variable_quercetin_3_o_glucuronide vmax_quercetin_3_o_glucuronide v_quercetin_3_o_glucuronide"></div>

| label | parameter | value | unit |
|---|---|---|---|
| H0120 | Km | 0.08 |  |
| H0177 | equation variable | 0.02 |  |
| H0442 | Vmax | 0.47 |  |
| blood (approximately) | V | 250.0 | µL |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_quercetin/Quercetin_Boonpawa2015_quercetin_3_o_sulfate_in_vitro_cataly/Quercetin_Boonpawa2015_quercetin_3_o_sulfate_in_vitro_cataly_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.50).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C9 clearance/volume outside physiological window (implausible magnitude — unit/scale extraction error).**

None of the extracted parameters is quercetin's own; they describe Quercetin-3´-O-glucuronide. Extracted — Quercetin-3´-O-glucuronide: Km 0.08, Vmax 0.47, V 250 µL.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| H0120 | `Q1` · Km | 0.08 |  |  |  |  | llm (0.6) | Boonpawa_2015_table_8:row0:col4 |
| H0177 | `Q900` · equation variable | 0.02 |  | 0.02 |  |  | llm (0.6) | Boonpawa_2015_table_8:row2:col4 |
| H0442 | `Q66` · Vmax | 0.47 |  |  |  |  | llm (0.6) | Boonpawa_2015_table_8:row19:col4 |
| blood (approximately) | `Q61` · V | 250.0 | µL | 2.5e-07 | m3 | L | review_gapfill (0.7) | Domínguez_2021:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'H0164' — extend the ontology if this is a real PK parameter (source ['Boonpawa_2015_table_8:row1:col4'])
- dropped duplicate Q1 ('H0205', value '0.05') — already have one for this compound
- dropped unlinked row (NIL): 'H0208' — extend the ontology if this is a real PK parameter (source ['Boonpawa_2015_table_8:row4:col4'])
- dropped duplicate Q1 ('H0217', value '0.07') — already have one for this compound
- dropped duplicate Q1 ('H0220', value '0.33') — already have one for this compound
- dropped duplicate Q1 ('H0236', value '0.25') — already have one for this compound
- dropped duplicate Q1 ('H0238', value '0.07') — already have one for this compound
- dropped unlinked row (NIL): 'H0251' — extend the ontology if this is a real PK parameter (source ['Boonpawa_2015_table_8:row9:col4'])
- dropped duplicate Q1 ('H0270', value '0.48') — already have one for this compound
- dropped duplicate Q1 ('H0291', value '0.02') — already have one for this compound
- dropped duplicate Q1 ('H0311', value '0.18') — already have one for this compound
- dropped duplicate Q1 ('H0420', value '0.003') — already have one for this compound
- dropped duplicate Q1 ('H0422', value '0.17') — already have one for this compound
- dropped duplicate Q1 ('H0428', value '1.19') — already have one for this compound
- dropped duplicate Q1 ('H0432', value '0.06') — already have one for this compound
- dropped duplicate Q1 ('H0438', value '0.20') — already have one for this compound
- dropped duplicate Q1 ('H0441', value '0.06') — already have one for this compound
- implicit units: LLM call failed (JSONDecodeError: Extra data: line 1 column 205 (char 204)) — units left missing
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Quercetin-3´-O-glucuronide
- population split: 'quercetin-3'-o-sulfate in vitro catalytic efficiency1' subgroup of Boonpawa_2015 (paper reports 31 populations: 3'-o-methylquercetin, 4'-o-methylquercetin, h0120, h0164, h0177, h0205, h0208, h0217, h0220, h0236, h0238, h0251, h0270, h0291, h0311, h0420, h0422, h0428, h0432, h0438, h0441, h0442, human, male rat‡, quercetin-3'-o-glucuronide, quercetin-3'-o-sulfate, quercetin-3'-o-sulfate in vitro catalytic efficiency1, quercetin-3-o-glucuronide, quercetin-4'-o-glucuronide, quercetin-7-o-glucuronide, quercetin-7-o-sulfate)
- molar mass: none found for 'Quercetin-3´-O-glucuronide' — its concentrations stay mass-only
- gap-filled Q61 (V) from Domínguez_2021's review values (primary lacked it)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- table Boonpawa_2015_table_10: unknown_column_role
- table Boonpawa_2015_table_10: ragged_grid
- table tab_6: representations disagree; selected evidence retained, not merged
- table Boonpawa_2015_table_4: units_need_context
- companion parameter table 4 transcribed (28 record(s))
- table Boonpawa_2015_table_5: units_need_context
- companion parameter table 5 transcribed (105 record(s))
- transposed table Boonpawa_2015_table_6: logical view retains original source coordinates
- companion parameter table 6 transcribed (36 record(s))
- transposed table Boonpawa_2015_table_7: logical view retains original source coordinates
- companion parameter table 7 transcribed (180 record(s))
- LLM selected parameter table(s) 4, 5, 6, 7

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 2 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Domínguez_2021:review'] |
| C5_unit_missing_Q1 | fail | [mass] / [length] ** 3 |  | ['Boonpawa_2015_table_8:row0:col4'] |
| C5_unit_missing_Q66 | fail | [mass] / [time] |  | ['Boonpawa_2015_table_8:row19:col4'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | fail | volume within physiological range | 0.00025 L | ['Domínguez_2021:review'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bquercetin%5D%20Quercetin_Boonpawa2015_quercetin_3_o_sulfate_in_vitro_cataly&amp;body=Drug%3A%20quercetin%0ARecord%3A%20Quercetin_Boonpawa2015_quercetin_3_o_sulfate_in_vitro_cataly%0APaper%3A%20Boonpawa_2015%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_quercetin%2FQuercetin_Boonpawa2015_quercetin_3_o_sulfate_in_vitro_cataly%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 03:48 UTC</sub>
