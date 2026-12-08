<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Salicylic acid&quot;,&quot;href&quot;:&quot;drugs/toxin_salicylic_acid/&quot;},{&quot;label&quot;:&quot;Raymond_2015 \u00b7 high_concn&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;SalicylicAcid_Buntenktter2017_reference&quot;,&quot;label&quot;:&quot;Buntenk\u00f6tter_2017_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_salicylic_acid/SalicylicAcid_Buntenktter2017_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;SalicylicAcid_Koh2025_reference&quot;,&quot;label&quot;:&quot;Koh_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_salicylic_acid/SalicylicAcid_Koh2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;SalicylicAcid_Williams1986_reference&quot;,&quot;label&quot;:&quot;Williams_1986_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_salicylic_acid/SalicylicAcid_Williams1986_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Salicylic acid — `SalicylicAcid_Raymond2015_high_concn`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q66 unit L*hr ([length] ** 3 * [time]) vs [mass] / [time]; Q3 unit 1/hr (1 / [time]) vs [length] ** 3 / [time] / [mass]; Q86 unit mg/L ([mass] / [length] ** 3) vs [mass] * [time] / [length] ** 3.

<div class="pk-model-meta" hidden drug="Salicylic acid" model-id="SalicylicAcid_Raymond2015_high_concn" status="rejected" stale="false" population="healthy adults and aspirin-poisoned adults" measured-compound="salicylic acid (salicylate)" parameterization="mechanistic" topology="1C"></div>

## Citation
Raymond GM, Bassingthwaighte JB. Diverse Data Sets Can Yield Reliable Information through Mechanistic Modeling: Salicylic Acid Clearance. British journal of pharmaceutical research 7(6):457-476 (2015).
  ·  DOI: [10.9734/bjpr/2015/19156](https://doi.org/10.9734/bjpr/2015/19156)

## Population and dosing

**Population:** healthy adults and aspirin-poisoned adults · condition mixed (low-dose aspirin use, route/sex study, acute aspirin overdose) · age group adult.

**Dosing:** 81, 1000 mg, oral, single.

**Dosed compound ≠ measured compound:** dosed aspirin (acetylsalicylic acid), measured salicylic acid (salicylate).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 10 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_salicylic_acid km_salicylic_acid vmax_salicylic_acid clint_salicylic_acid c0_salicylic_acid equation_variable_salicylic_acid kp_salicylic_acid koff_salicylic_acid kon_salicylic_acid kabs_salicylic_acid_salicylate tlag_salicylic_acid_salicylate"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Half-life, min | t1/2z | 1600 | min |
| Km mg/L | Km | 24.1 | mg/L |
| Vmax mg/(L*hr) | Vmax | 8.4 | L*hr |
| Vmax / Km 1/hr | CLint | 0.35 | 1/hr |
| LS0 mg/L | C0 | 5.07 | mg/L |
| Wgt in SimultOptimization | equation variable | 1.6435 |  |
| KP mg/L | Kp | 169 | mg/L |
| koff2 1/sec | koff | 7.45 | 1/sec |
| kon1 L/(mg•sec) | kon | 3.0 | mg•sec |
| ka capsule | kabs | 0.22 | h−1 |
| Lag0 | tlag | 2.81 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_salicylic_acid/SalicylicAcid_Raymond2015_high_concn/SalicylicAcid_Raymond2015_high_concn_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.5). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q66 unit L*hr ([length] ** 3 * [time]) vs [mass] / [time]; Q3 unit 1/hr (1 / [time]) vs [length] ** 3 / [time] / [mass]; Q86 unit mg/L ([mass] / [length] ** 3) vs [mass] * [time] / [length] ** 3.**

A reported unit could not be converted (Vmax, CLint, C0 and Kp), so that value has no SI equivalent. Extracted — salicylic acid: t1/2z 1.6e+03 min, Km 24.1 mg/L, Vmax 8.4 L*hr, CLint 0.35 1/hr, C0 5.07 mg/L, Kp 169 mg/L, koff 7.45 1/sec, kon 3 mg•sec; salicylic acid (salicylate): kabs 0.22 h−1, tlag 2.81 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has aspirin (acetylsalicylic acid), the second reading Salicylic acid; it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Half-life, min | `Q57` · t1/2z | 1600 | min | 9.6e+04 | s | min | half_life_rule (0.95) | T1:row3:col3 |
| Km mg/L | `Q1` · Km | 24.1 | mg/L | 0.0241 | kg/m3 | mg/l | exact (1) | Raymond_2015_table_2:row0:col2, Raymond_2015_table_2:row0:col4 |
| Vmax mg/(L*hr) | `Q66` · Vmax | 8.4 | L*hr |  |  | h·l | llm_confirmed (0.6) | Raymond_2015_table_2:row1:col1, Raymond_2015_table_2:row1:col2, Raymond_2015_table_2:row1:col3, Raymond_2015_table_2:row1:col4 |
| Vmax / Km 1/hr | `Q3` · CLint | 0.35 | 1/hr |  |  | 1/h | llm_corrected (0.6) | Raymond_2015_table_2:row2:col1, Raymond_2015_table_2:row2:col2, Raymond_2015_table_2:row2:col3, Raymond_2015_table_2:row2:col4 |
| LS0 mg/L | `Q86` · C0 | 5.07 | mg/L |  |  | mg/l | llm (0.6) | Raymond_2015_table_2:row3:col1, Raymond_2015_table_2:row3:col4, Raymond_2015_table_3:row5:col1, Raymond_2015_table_3:row5:col5, Raymond_2015_table_3:row5:col8 |
| Wgt in SimultOptimization | `Q900` · equation variable | 1.6435 |  | 1.643 |  |  | llm (0.6) | Raymond_2015_table_2:row6:col1, Raymond_2015_table_2:row6:col2, Raymond_2015_table_2:row6:col3 |
| KP mg/L | `Q410` · Kp | 169 | mg/L |  |  | mg/l | exact (1) | Raymond_2015_table_3:row3:col1, Raymond_2015_table_3:row3:col2, Raymond_2015_table_3:row3:col3, Raymond_2015_table_3:row3:col5, Raymond_2015_table_3:row3:col8 |
| koff2 1/sec | `Q330` · koff | 7.45 | 1/sec | 7.45 | 1/s | 1/s | llm (0.6) | Raymond_2015_table_3:row4:col1, Raymond_2015_table_3:row4:col2, Raymond_2015_table_3:row4:col3, Raymond_2015_table_3:row4:col5, Raymond_2015_table_3:row4:col8 |
| kon1 L/(mg•sec) | `Q329` · kon | 3.0 | mg•sec |  |  | s·mg | llm (0.6) | Raymond_2015_table_3:row8:col1, Raymond_2015_table_3:row8:col2, Raymond_2015_table_3:row8:col3, Raymond_2015_table_3:row8:col5, Raymond_2015_table_3:row8:col8 |
| ka capsule | `Q49` · kabs | 0.22 | h−1 | 6.111e-05 | 1/s | 1/h | review_gapfill (0.7) | Koh_2025:review |
| Lag0 | `Q83` · tlag | 2.81 | h | 1.012e+04 | s | h | review_gapfill (0.7) | Koh_2025:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- transposed table T1: rows are variants (Low concn, Middle concn, High concn), the parameters are the column headers (Half-life, min) — read one record per variant
- unit_dimension_mismatch: 'Vmax mg/(L*hr)' → Q66 (unit '[length] ** 3 * [time]' vs ontology '[mass] / [time]') — route to review
- unit_dimension_mismatch: 'Vmax / Km 1/hr' → Q3 (unit '1 / [time]' vs ontology '[length] ** 3 / [time] / [mass]') — route to review
- unit_dimension_mismatch: 'LS0 mg/L' → Q86 (unit '[mass] / [length] ** 3' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'MS0 mg/L' → Q86 (unit '[mass] / [length] ** 3' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- dropped duplicate Q86 ('MS0 mg/L', value '65.99') — already have one for this compound
- unit_dimension_mismatch: 'HS0 mg/L' → Q86 (unit '[mass] / [length] ** 3' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- dropped duplicate Q86 ('HS0 mg/L', value '333.1') — already have one for this compound
- dropped duplicate Q900 ('Parameter', value None) — already have one for this compound
- unit_dimension_mismatch: 'KS mg/L' → Q86 (unit '[mass] / [length] ** 3' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- dropped duplicate Q86 ('KS mg/L', value '6.33') — already have one for this compound
- unit_dimension_mismatch: 'KP mg/L' → Q410 (unit '[mass] / [length] ** 3' vs ontology 'dimensionless') — route to review
- unit_dimension_mismatch: 'kon1 L/(mg•sec)' → Q329 (unit '[mass] * [time]' vs ontology '[length] ** 3 / [time] / [mass]') — route to review
- unit_dimension_mismatch: 'ETOT mg/L' → Q86 (unit '[mass] / [length] ** 3' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- dropped duplicate Q86 ('ETOT mg/L', value '1.5e-4') — already have one for this compound
- dropped duplicate Q1 ('Km mg/L= KS + koff2 / kon1', value '8.82') — already have one for this compound
- dropped duplicate Q66 ('Vmax mg/(L•hr)= TOT•koff2', value '4.02') — already have one for this compound
- dropped duplicate Q330 ('koff1 1/sec = KS•kon1', value '19.0') — already have one for this compound
- dropped duplicate Q329 ('kon2 L/(mg•sec)= koff2/KP', value '0.0467') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=salicylic acid (salicylate)
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- template fit: none — other model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- estimate-method split: 'High concn' is one of 3 estimates of Raymond_2015's substance matrix (Low concn, Middle concn, High concn); same population, different estimation method
- row roles (LLM): model_class=other; 0/22 row label(s) assigned, 0 linked by role
- molar mass: LLM call failed (JSONDecodeError) — metabolites left in mass units
- molar mass: none found for 'aspirin' — its concentrations stay mass-only
- molar mass: none found for 'salicylic acid' — its concentrations stay mass-only
- molar mass: none found for 'salicylic acid (salicylate)' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Koh_2025's review values (primary lacked it)
- gap-filled Q83 (tlag) from Koh_2025's review values (primary lacked it)

**Extraction notes:**
- companion parameter table 2 transcribed (23 record(s))
- table Raymond_2015_table_3: units_need_context
- companion parameter table 3 transcribed (57 record(s))
- LLM selected parameter table(s) 1, 2, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.5 (7/14 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[km].value` | 24.1 | 18.2 | mismatch |
| `gpt-oss-120b` | `parameters[ks]` |  | 6.33 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vmax / km].value` | 0.35 | 0.44 | mismatch |
| `gpt-oss-120b` | `parameters[vmax mg/].value` | 8.4 | 7.85 | mismatch |
| `gpt-oss-120b` | `parameters[wgt in simultoptimization]` | 1.6435 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | aspirin (acetylsalicylic acid) | Salicylic acid | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | salicylic acid (salicylate) | Salicylic acid | mismatch |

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
| C5_dimension_Q1 | pass | [mass] / [length] ** 3 |  | ['Raymond_2015_table_2:row0:col2', 'Raymond_2015_table_2:row0:col4'] |
| C5_dimension_Q3 | fail | [length] ** 3 / [time] / [mass] | 1/hr (1 / [time]) | ['Raymond_2015_table_2:row2:col1', 'Raymond_2015_table_2:row2:col2', 'Raymond_2015_table_2:row2:col3', 'Raymond_2015_table_2:row2:col4'] |
| C5_dimension_Q329 | fail | [length] ** 3 / [time] / [mass] | mg•sec ([mass] * [time]) | ['Raymond_2015_table_3:row8:col1', 'Raymond_2015_table_3:row8:col2', 'Raymond_2015_table_3:row8:col3', 'Raymond_2015_table_3:row8:col5', 'Raymond_2015_table_3:row8:col8'] |
| C5_dimension_Q330 | pass | 1 / [time] |  | ['Raymond_2015_table_3:row4:col1', 'Raymond_2015_table_3:row4:col2', 'Raymond_2015_table_3:row4:col3', 'Raymond_2015_table_3:row4:col5', 'Raymond_2015_table_3:row4:col8'] |
| C5_dimension_Q410 | fail | dimensionless | mg/L ([mass] / [length] ** 3) | ['Raymond_2015_table_3:row3:col1', 'Raymond_2015_table_3:row3:col2', 'Raymond_2015_table_3:row3:col3', 'Raymond_2015_table_3:row3:col5', 'Raymond_2015_table_3:row3:col8'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Koh_2025:review'] |
| C5_dimension_Q57 | pass | [time] |  | ['T1:row3:col3'] |
| C5_dimension_Q66 | fail | [mass] / [time] | L*hr ([length] ** 3 * [time]) | ['Raymond_2015_table_2:row1:col1', 'Raymond_2015_table_2:row1:col2', 'Raymond_2015_table_2:row1:col3', 'Raymond_2015_table_2:row1:col4'] |
| C5_dimension_Q83 | pass | [time] |  | ['Koh_2025:review'] |
| C5_dimension_Q86 | fail | [mass] * [time] / [length] ** 3 | mg/L ([mass] / [length] ** 3) | ['Raymond_2015_table_2:row3:col1', 'Raymond_2015_table_2:row3:col4', 'Raymond_2015_table_3:row5:col1', 'Raymond_2015_table_3:row5:col5', 'Raymond_2015_table_3:row5:col8'] |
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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsalicylic_acid%5D%20SalicylicAcid_Raymond2015_high_concn&amp;body=Drug%3A%20salicylic_acid%0ARecord%3A%20SalicylicAcid_Raymond2015_high_concn%0APaper%3A%20Raymond_2015%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_salicylic_acid%2FSalicylicAcid_Raymond2015_high_concn%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 10:34 UTC</sub>
