<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Food toxins&quot;,&quot;href&quot;:&quot;toxins/FOOD.md&quot;},{&quot;label&quot;:&quot;Entacapone&quot;,&quot;href&quot;:&quot;drugs/toxin_entacapone/&quot;},{&quot;label&quot;:&quot;Hayashi_2025 \u00b7 cohort_1&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Entacapone_Forsberg2003_reference&quot;,&quot;label&quot;:&quot;Forsberg_2003_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_entacapone/Entacapone_Forsberg2003_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Entacapone_Rouru1999_reference&quot;,&quot;label&quot;:&quot;Rouru_1999_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_entacapone/Entacapone_Rouru1999_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Entacapone_Baek2018_reference&quot;,&quot;label&quot;:&quot;Baek_2018_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_entacapone/Entacapone_Baek2018_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Entacapone_Chen2012_reference&quot;,&quot;label&quot;:&quot;Chen_2012_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_entacapone/Entacapone_Chen2012_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Entacapone — `Entacapone_Hayashi2025_cohort_1`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> Only clearance was extracted — no volume; cLm/F has no unit.

<div class="pk-model-meta" hidden drug="Entacapone" model-id="Entacapone_Hayashi2025_cohort_1" status="needs_review" stale="false" population="healthy male volunteers" measured-compound="levodopa" parameterization="apparent" topology="1C"></div>

## Citation
Hayashi A, Hosomi A, Kihara S, Nishi M, Torisawa S, Ouchi Y et al. A phase I study to evaluate the effect of high-dose carbidopa on levodopa pharmacokinetics. Frontiers in pharmacology 16:1596139 (2025).
  ·  DOI: [10.3389/fphar.2025.1596139](https://doi.org/10.3389/fphar.2025.1596139)

## Population and dosing

**Population:** healthy male volunteers · condition healthy · age group adult · n = 8.

**Dosing:** 100, 200 mg, oral, single.

**Dosed compound ≠ measured compound:** dosed levodopa/carbidopa/entacapone combination, measured levodopa.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CL/F, CLm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 9 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="tmax_levodopa cmax_levodopa t1_2z_levodopa cl_f_levodopa mrt_levodopa auct_levodopa auc_levodopa auc_ratio_levodopa clm_f_levodopa"></div>

| label | parameter | value | unit |
|---|---|---|---|
| tmax (h) | tmax | 0.88 | h |
| Cmax (ng/mL) | Cmax | 709 | ng/mL |
| t1/2 (h) | t1/2z | 1.58 | h |
| CL/F (L/h) | CL/F | 65.4 | L/h |
| MRT (h) | MRT | 2.69 | h |
| AUC0–t (ng·h/mL) | AUCt | 2.28 | ng·h/mL |
| AUC0–∞ (ng·h/mL) | AUC∞ | 2.21 | ng·h/mL |
| DOPAC Metabolic ratio | AUC ratio | 0.285 |  |
| DA-S Metabolic ratio | CLm/F | 0.739 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_entacapone/Entacapone_Hayashi2025_cohort_1/Entacapone_Hayashi2025_cohort_1_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss:120b (not confirmed, agreement 0.095). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Only clearance was extracted — no volume; cLm/F has no unit.**

A model needs both clearance and volume; without the volume it could only be built on a library default, so it was not. Without a unit the value cannot be converted, so the model cannot use it. None of the extracted parameters is entacapone's own; they describe levodopa. Extracted — levodopa: tmax 0.88 h, Cmax 709 ng/mL, t1/2z 1.58 h, CL/F 65.4 L/h, MRT 2.69 h, AUCt 2.28 ng·h/mL, AUC∞ 2.21 ng·h/mL, AUC ratio 0.285, … (+1).

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on which compound was dosed: this record has levodopa/carbidopa/entacapone combination, the second reading levodopa + carbidopa + entacapone; it also differs on 18 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| tmax (h) | `Q56` · tmax | 0.88 | h | 3168 | s | h | exact (1) | Hayashi_2025_table_1:row0:col2, Hayashi_2025_table_1:row1:col2, Hayashi_2025_table_1:row2:col2, Hayashi_2025_table_2:row0:col2, Hayashi_2025_table_2:row1:col2, Hayashi_2025_table_3:row0:col2, Hayashi_2025_table_3:row1:col2 |
| Cmax (ng/mL) | `Q32` · Cmax | 709 | ng/mL | 0.000709 | kg/m3 | ng/ml | exact (1) | Hayashi_2025_table_1:row0:col3, Hayashi_2025_table_1:row2:col3, Hayashi_2025_table_2:row0:col3, Hayashi_2025_table_2:row1:col3, Hayashi_2025_table_3:row0:col3, Hayashi_2025_table_3:row1:col3 |
| t1/2 (h) | `Q57` · t1/2z | 1.58 | h | 5688 | s | h | half_life_rule (0.95) | Hayashi_2025_table_1:row0:col6, Hayashi_2025_table_1:row1:col6, Hayashi_2025_table_1:row2:col6, Hayashi_2025_table_2:row0:col6, Hayashi_2025_table_2:row1:col6 |
| CL/F (L/h) | `Q27` · CL/F | 65.4 | L/h | 1.817e-05 | m3/s | l/h | exact (1) | Hayashi_2025_table_1:row0:col7, Hayashi_2025_table_1:row1:col7, Hayashi_2025_table_1:row2:col7, Hayashi_2025_table_2:row0:col7, Hayashi_2025_table_2:row1:col7 |
| MRT (h) | `Q53` · MRT | 2.69 | h | 9684 | s | h | exact (1) | Hayashi_2025_table_1:row0:col8, Hayashi_2025_table_1:row1:col8, Hayashi_2025_table_1:row2:col8, Hayashi_2025_table_2:row0:col8, Hayashi_2025_table_2:row1:col8 |
| AUC0–t (ng·h/mL) | `Q19` · AUCt | 2.28 | ng·h/mL | 0.008208 | kg*s/m3 | (h·ng)/ml | exact (1) | Hayashi_2025_table_1:row2:col4 |
| AUC0–∞ (ng·h/mL) | `Q17` · AUC∞ | 2.21 | ng·h/mL | 0.007956 | kg*s/m3 | (h·ng)/ml | exact (1) | Hayashi_2025_table_1:row2:col5 |
| DOPAC Metabolic ratio | `Q21` · AUC ratio | 0.285 |  | 0.285 |  |  | llm (0.6) | Hayashi_2025_table_4:row0:col3, Hayashi_2025_table_4:row1:col3 |
| DA-S Metabolic ratio | `Q351` · CLm/F | 0.739 |  |  |  |  | llm (0.6) | Hayashi_2025_table_4:row0:col6, Hayashi_2025_table_4:row1:col6 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'tmax (h)'; source reconciliation required
- table representations disagree for 'Cmax (ng/mL)'; source reconciliation required
- table representations disagree for 't1/2 (h)'; source reconciliation required
- table representations disagree for 'CL/F (L/h)'; source reconciliation required
- table representations disagree for 'MRT (h)'; source reconciliation required
- table representations disagree for 'AUC0–t (ng·h/mL)'; source reconciliation required
- table representations disagree for 'AUC0–∞ (ng·h/mL)'; source reconciliation required
- unit_dimension_unknown: 'ng•h/mL' (AUCt)
- dropped duplicate Q19 ('AUC0–t (ng•h/mL)', value '206') — already have one for this compound
- unit_dimension_unknown: 'ng•h/mL' (AUC∞)
- dropped duplicate Q17 ('AUC0–∞ (ng•h/mL)', value '221') — already have one for this compound
- dropped duplicate Q17 ('DOPAC AUC0–∞ (ng•h/mL)', value '364') — already have one for this compound
- dropped duplicate Q21 ('3-OMD Metabolic ratio', value '3.31') — already have one for this compound
- dropped unlinked row (NIL): 'DOPAC Reduction (%)' — extend the ontology if this is a real PK parameter (source ['Hayashi_2025_table_4:row1:col4'])
- dropped duplicate Q17 ('DA-S AUC0–∞ (ng•h/mL)', value '891') — already have one for this compound
- dropped unlinked row (NIL): 'DA-S Reduction (%)' — extend the ontology if this is a real PK parameter (source ['Hayashi_2025_table_4:row1:col7'])
- dropped unlinked row (NIL): '3-OMD Reduction (%)' — extend the ontology if this is a real PK parameter (source ['Hayashi_2025_table_4:row1:col10'])
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=levodopa
- toxin: 2 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- status held at "Needs review" — not promoted
- population split: 'cohort 1' subgroup of Hayashi_2025 (paper reports 4 populations: cohort 1, cohort 2, cohort 3, cohort 4)
- molar mass: none found for 'levodopa' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'levodopa', not entacapone — the review values are the parent's

**Extraction notes:**
- table Hayashi_2025_table_1: ambiguous_numeric_format
- transposed table Hayashi_2025_table_1: logical view retains original source coordinates
- table T1: representations disagree; selected evidence retained, not merged
- table Hayashi_2025_table_2: ambiguous_numeric_format
- transposed table Hayashi_2025_table_2: logical view retains original source coordinates
- companion parameter table 2 transcribed (63 record(s))
- table Hayashi_2025_table_3: ambiguous_numeric_format
- transposed table Hayashi_2025_table_3: logical view retains original source coordinates
- companion parameter table 3 transcribed (27 record(s))
- table Hayashi_2025_table_4: ambiguous_numeric_format
- transposed table Hayashi_2025_table_4: logical view retains original source coordinates
- companion parameter table 4 transcribed (45 record(s))
- LLM selected parameter table(s) 1, 2, 3, 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | not confirmed | 0.095 (2/21 fields) | 19 |

<details><summary>19 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `parameters[auc0-inf]` |  | 2.21 | only_one_extracted |
| `gpt-oss:120b` | `parameters[auc0-inf]` | 2.21 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[auc0-t]` |  | 2.28 | only_one_extracted |
| `gpt-oss:120b` | `parameters[auc0-t]` | 2.28 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[cl/f]` |  | 65.4 | only_one_extracted |
| `gpt-oss:120b` | `parameters[cl/f]` | 65.4 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[cmax]` |  | 709 | only_one_extracted |
| `gpt-oss:120b` | `parameters[cmax]` | 709 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[da-s metabolic ratio]` | 0.739 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[dopac metabolic ratio]` |  | 0.285 | only_one_extracted |
| `gpt-oss:120b` | `parameters[dopac metabolic ratio]` | 0.285 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[mrt]` |  | 2.69 | only_one_extracted |
| `gpt-oss:120b` | `parameters[mrt]` | 2.69 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[t1/2]` |  | 1.58 | only_one_extracted |
| `gpt-oss:120b` | `parameters[t1/2]` | 1.58 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[tmax]` |  | 0.88 | only_one_extracted |
| `gpt-oss:120b` | `parameters[tmax]` | 0.88 |  | only_one_extracted |
| `gpt-oss:120b` | `screen.dose_compound` | levodopa/carbidopa/entacapone combination | levodopa + carbidopa + entacapone | mismatch |
| `gpt-oss:120b` | `screen.primary_analyte` | levodopa | entacapone | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 9 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  | ['Hayashi_2025_table_1:row2:col5'] |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['Hayashi_2025_table_1:row2:col4'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Hayashi_2025_table_1:row0:col7', 'Hayashi_2025_table_1:row1:col7', 'Hayashi_2025_table_1:row2:col7', 'Hayashi_2025_table_2:row0:col7', 'Hayashi_2025_table_2:row1:col7'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Hayashi_2025_table_1:row0:col3', 'Hayashi_2025_table_1:row2:col3', 'Hayashi_2025_table_2:row0:col3', 'Hayashi_2025_table_2:row1:col3', 'Hayashi_2025_table_3:row0:col3', 'Hayashi_2025_table_3:row1:col3'] |
| C5_dimension_Q53 | pass | [time] |  | ['Hayashi_2025_table_1:row0:col8', 'Hayashi_2025_table_1:row1:col8', 'Hayashi_2025_table_1:row2:col8', 'Hayashi_2025_table_2:row0:col8', 'Hayashi_2025_table_2:row1:col8'] |
| C5_dimension_Q56 | pass | [time] |  | ['Hayashi_2025_table_1:row0:col2', 'Hayashi_2025_table_1:row1:col2', 'Hayashi_2025_table_1:row2:col2', 'Hayashi_2025_table_2:row0:col2', 'Hayashi_2025_table_2:row1:col2', 'Hayashi_2025_table_3:row0:col2', 'Hayashi_2025_table_3:row1:col2'] |
| C5_dimension_Q57 | pass | [time] |  | ['Hayashi_2025_table_1:row0:col6', 'Hayashi_2025_table_1:row1:col6', 'Hayashi_2025_table_1:row2:col6', 'Hayashi_2025_table_2:row0:col6', 'Hayashi_2025_table_2:row1:col6'] |
| C5_unit_missing_Q351 | fail | [length] ** 3 / [time] |  | ['Hayashi_2025_table_4:row0:col6', 'Hayashi_2025_table_4:row1:col6'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 65.4 L/h | ['Hayashi_2025_table_1:row0:col7', 'Hayashi_2025_table_1:row1:col7', 'Hayashi_2025_table_1:row2:col7', 'Hayashi_2025_table_2:row0:col7', 'Hayashi_2025_table_2:row1:col7'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td></tr>
</tbody></table>
<p>No model archives available.</p>
</div></div>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bentacapone%5D%20Entacapone_Hayashi2025_cohort_1&amp;body=Drug%3A%20entacapone%0ARecord%3A%20Entacapone_Hayashi2025_cohort_1%0APaper%3A%20Hayashi_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_entacapone%2FEntacapone_Hayashi2025_cohort_1%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-15 04:30 UTC</sub>
