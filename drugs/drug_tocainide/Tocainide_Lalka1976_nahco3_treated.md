<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C01B&quot;,&quot;href&quot;:&quot;atc/C01B.md&quot;},{&quot;label&quot;:&quot;tocainide&quot;,&quot;href&quot;:&quot;drugs/drug_tocainide/&quot;},{&quot;label&quot;:&quot;Lalka_1976 \u00b7 nahco3_treated&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Tocainide_Harron1987_reference&quot;,&quot;label&quot;:&quot;Harron_1987_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tocainide/Tocainide_Harron1987_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Tocainide_MacMahon1985_reference&quot;,&quot;label&quot;:&quot;MacMahon_1985_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tocainide/Tocainide_MacMahon1985_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Tocainide_Oltmanns1983_reference&quot;,&quot;label&quot;:&quot;Oltmanns_1983_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tocainide/Tocainide_Oltmanns1983_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Tocainide_Wiegers1983_reference&quot;,&quot;label&quot;:&quot;Wiegers_1983_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tocainide/Tocainide_Wiegers1983_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# tocainide — `Tocainide_Lalka1976_nahco3_treated`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q67 unit min-1 (1 / [time]) vs 1 / [time].

<div class="pk-model-meta" hidden drug="tocainide" model-id="Tocainide_Lalka1976_nahco3_treated" status="rejected" stale="false" population="healthy male subjects" measured-compound="tocainide" parameterization="mechanistic" topology="1C"></div>

## Citation
Lalka D, Meyer MB, Duce BR, Elvin AT. Kinetics of the oral antiarrhythmic lidocaine congener, tocainide. Clinical pharmacology and therapeutics 19(6):757–766 (1976).
  ·  DOI: [10.1002/cpt1976196757](https://doi.org/10.1002/cpt1976196757)

## Population and dosing

**Population:** healthy male subjects · condition healthy · age group adult.

**Dosing:** 10, 300, 1000 mg, oral, iv, single.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 10 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="equation_variable_tocainide 1_tocainide kel_tocainide k12_tocainide k21_tocainide v_tocainide vss_tocainide clb_tocainide clr_tocainide clnr_tocainide auc_tocainide"></div>

| label | parameter | value | unit |
|---|---|---|---|
| A (mcg/ml) | equation variable | 1.64 | mcg/ml |
| α (min-1) | λ1 | 0.064 | min-1 |
| β (min-1) | kel | 0.0010 | min-1 |
| k12 (min-1) | k12 | 0.027 | min-1 |
| k21 (min-1) | k21 | 0.037 | min-1 |
| Vc (L) | V | 74.7 | L |
| (Vd)ss (L) | Vss | 118.5 | L |
| ClB (ml/min) | CLb | 166 | ml/min |
| Clr (ml/min) | CLR | 64 | ml/min |
| ClNR (ml/min) | CLNR | 102 | ml/min |
| AUC (min mcg/ml) | AUC | 1530 | min mcg/ml |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_tocainide/Tocainide_Lalka1976_nahco3_treated/Tocainide_Lalka1976_nahco3_treated_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.25). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q67 unit min-1 (1 / [time]) vs 1 / [time].**

A reported unit could not be converted (equation variable, λ1 and AUC), so that value has no SI equivalent. Extracted — tocainide: λ1 0.064 min-1, kel 0.001 min-1, k12 0.027 min-1, k21 0.037 min-1, V 74.7 L, Vss 118 L, CLb 166 ml/min, CLR 64 ml/min, … (+2).

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of (vd)ss: this record has 118.5, the second reading none; it also differs on 11 more fields. That field does not shape the model.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| A (mcg/ml) | `Q900` · equation variable | 1.64 | mcg/ml |  |  | µg/ml | llm (0.6) | Lalka_1976_table_4:row0:col5 |
| α (min-1) | `Q67` · λ1 | 0.064 | min-1 |  |  | 1/min | exact (1) | Lalka_1976_table_4:row1:col5 |
| β (min-1) | `Q47` · kel | 0.0010 | min-1 | 1.667e-05 | 1/s | 1/min | exact (1) | Lalka_1976_table_4:row3:col5 |
| k12 (min-1) | `Q301` · k12 | 0.027 | min-1 | 0.00045 | 1/s | 1/min | exact (1) | Lalka_1976_table_4:row4:col5 |
| k21 (min-1) | `Q302` · k21 | 0.037 | min-1 | 0.0006167 | 1/s | 1/min | exact (1) | Lalka_1976_table_4:row5:col5 |
| Vc (L) | `Q61` · V | 74.7 | L | 0.0747 | m3 | l | exact (1) | Lalka_1976_table_4:row7:col5 |
| (Vd)ss (L) | `Q65` · Vss | 118.5 | L | 0.1185 | m3 | l | llm_corrected (0.6) | Lalka_1976_table_4:row8:col5 |
| ClB (ml/min) | `Q23` · CLb | 166 | ml/min | 2.767e-06 | m3/s | ml/min | exact (1) | Lalka_1976_table_4:row10:col5 |
| Clr (ml/min) | `Q26` · CLR | 64 | ml/min | 1.067e-06 | m3/s | ml/min | exact (1) | Lalka_1976_table_4:row11:col5 |
| ClNR (ml/min) | `Q79` · CLNR | 102 | ml/min | 1.7e-06 | m3/s | ml/min | exact (1) | Lalka_1976_table_4:row12:col5 |
| AUC (min mcg/ml) | `Q88` · AUC | 1530 | min mcg/ml |  |  | (min·µg)/ml | exact (1) | Lalka_1976_table_4:row13:col5 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'α (min-1)' → Q67 (unit '1 / [time]' vs ontology '[mass] / [time]') — route to review
- dropped duplicate Q900 ('B (mcg/ml)', value '1.78') — already have one for this compound
- dropped duplicate Q47 ('Kel (min-1)', value '0.0018') — already have one for this compound
- unit_dimension_mismatch: '(Vd)β (L)' → Q47 (unit '[length] ** 3' vs ontology '1 / [time]') — route to review
- dropped duplicate Q47 ('(Vd)β (L)', value '133.4') — already have one for this compound
- unit_dimension_unknown: 'min mcg/ml' (AUC)
- dropped unlinked row (NIL): 'A. E.' — extend the ontology if this is a real PK parameter (source ['Lalka_1976_table_6:row0:col2'])
- dropped unlinked row (NIL): 'E. W.' — extend the ontology if this is a real PK parameter (source ['Lalka_1976_table_6:row1:col2'])
- dropped unlinked row (NIL): 'D. L.' — extend the ontology if this is a real PK parameter (source ['Lalka_1976_table_6:row2:col2'])
- dropped unlinked row (NIL): 'R. M.' — extend the ontology if this is a real PK parameter (source ['Lalka_1976_table_6:row5:col2'])
- dropped unlinked row (NIL): 'Overall mean ± SD' — extend the ontology if this is a real PK parameter (source ['Lalka_1976_table_6:row6:col2'])
- implicit units: 'AUC (min mcg/ml)' — the LLM proposed 'min mcg/ml', whose dimension does not fit Q88; left unset
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=tocainide
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- 1C volume normalization: Q63→Q61 (single-compartment model has no central/peripheral split; 'Vc (L)' is the general volume)
- status held at "Needs review" — not promoted
- population split: 'nahco3 treated' subgroup of Lalka_1976 (paper reports 2 populations: average, nahco3 treated)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery
- LLM selected parameter table(s) 4, 5, 6, 7
- unparsed cell Lalka_1976_table_5:row6:col1 = '300 mg'
- unparsed cell Lalka_1976_table_5:row8:col1 = '300 mg'
- unparsed cell Lalka_1976_table_5:row10:col1 = '300 mg'
- unparsed cell Lalka_1976_table_5:row12:col1 = '300 mg'
- transposed table Lalka_1976_table_7: parameters were across the columns, populations/subgroups down the first column — transposed for parsing

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.25 (4/16 fields) | 12 |

<details><summary>12 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[(vd)ss]` | 118.5 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[a]` | 1.64 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[auc]` | 1530 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clb]` | 166 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clnr]` | 102 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clr]` | 64 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k12]` | 0.027 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k21]` | 0.037 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[total body clearance]` |  | 166 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc]` | 74.7 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[α]` | 0.064 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[β]` | 0.0010 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 10 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q23 | pass | [length] ** 3 / [time] |  | ['Lalka_1976_table_4:row10:col5'] |
| C5_dimension_Q26 | pass | [length] ** 3 / [time] |  | ['Lalka_1976_table_4:row11:col5'] |
| C5_dimension_Q301 | pass | 1 / [time] |  | ['Lalka_1976_table_4:row4:col5'] |
| C5_dimension_Q302 | pass | 1 / [time] |  | ['Lalka_1976_table_4:row5:col5'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Lalka_1976_table_4:row3:col5'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Lalka_1976_table_4:row7:col5'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Lalka_1976_table_4:row8:col5'] |
| C5_dimension_Q67 | fail | 1 / [time] | min-1 (1 / [time]) | ['Lalka_1976_table_4:row1:col5'] |
| C5_dimension_Q79 | pass | [length] ** 3 / [time] |  | ['Lalka_1976_table_4:row12:col5'] |
| C5_unit_missing_Q88 | fail | [mass] * [time] / [length] ** 3 | min mcg/ml | ['Lalka_1976_table_4:row13:col5'] |
| C6_cl_magnitude | fail | &lt;= 90.0 L/h | 166 | ['Lalka_1976_table_4:row10:col5'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q23 | pass | clearance within physiological range | 9.96 L/h | ['Lalka_1976_table_4:row10:col5'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 74.7 L | ['Lalka_1976_table_4:row7:col5'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 119 L | ['Lalka_1976_table_4:row8:col5'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btocainide%5D%20Tocainide_Lalka1976_nahco3_treated&amp;body=Drug%3A%20tocainide%0ARecord%3A%20Tocainide_Lalka1976_nahco3_treated%0APaper%3A%20Lalka_1976%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tocainide%2FTocainide_Lalka1976_nahco3_treated%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-08 23:10 UTC</sub>
