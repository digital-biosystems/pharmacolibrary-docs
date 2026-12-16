<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Veratramine&quot;,&quot;href&quot;:&quot;drugs/toxin_veratramine/&quot;},{&quot;label&quot;:&quot;Lyu_2016 \u00b7 oral_administration_female&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Veratramine_Lyu2016_7_hydroxyl_veratramine_female&quot;,&quot;label&quot;:&quot;Lyu_2016_7_hydroxyl_veratramine_female&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_veratramine/Veratramine_Lyu2016_7_hydroxyl_veratramine_female.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Veratramine_Lyu2016_7_hydroxyl_veratramine_male&quot;,&quot;label&quot;:&quot;Lyu_2016_7_hydroxyl_veratramine_male&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_veratramine/Veratramine_Lyu2016_7_hydroxyl_veratramine_male.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Veratramine_Lyu2016_veratramine_3_o_sulfate_female&quot;,&quot;label&quot;:&quot;Lyu_2016_veratramine_3_o_sulfate_female&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_veratramine/Veratramine_Lyu2016_veratramine_3_o_sulfate_female.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Veratramine_Lyu2016_veratramine_3_o_sulfate_male&quot;,&quot;label&quot;:&quot;Lyu_2016_veratramine_3_o_sulfate_male&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_veratramine/Veratramine_Lyu2016_veratramine_3_o_sulfate_male.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Veratramine — `Veratramine_Lyu2016_oral_administration_female`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> C9 clearance/volume outside physiological window (implausible magnitude — unit/scale extraction error).

<div class="pk-model-meta" hidden drug="Veratramine" model-id="Veratramine_Lyu2016_oral_administration_female" status="rejected" stale="false" population="male and female Sprague-Dawley rats" measured-compound="Veratramine" parameterization="mechanistic" topology="1C"></div>

## Citation
Lyu C, Zhang Y, Zhou W, Zhang S, Kou F, Wei H et al. Gender-Dependent Pharmacokinetics of Veratramine in Rats: In Vivo and In Vitro Evidence. The AAPS journal 18(2):432–444 (2016).
  ·  DOI: [10.1208/s12248-016-9870-9](https://doi.org/10.1208/s12248-016-9870-9)

## Population and dosing

**Population:** male and female Sprague-Dawley rats · condition healthy (toxicity observed in males after dosing) · age group adult.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_veratramine auc_veratramine auct_veratramine t1_2z_veratramine mrt_veratramine cl_veratramine clr_veratramine v_veratramine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax (ng/mL) | Cmax | 4.35 | ng/mL |
| AUCinf (min μg/mL) | AUC∞ | 2.71 | min μg/mL |
| AUC0-t (min μg/mL) | AUCt | 2.74 | min μg/mL |
| t1/2 (min) | t1/2z | 219 | min |
| MRT (min) | MRT | 494 | min |
| CLinf(mL/min) | CL | 1529 | mL/min |
| CLrenal^ (ml/min) | CLR | 1.66 | ml/min |
| Glucose | V | 20.0 | mL |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_veratramine/Veratramine_Lyu2016_oral_administration_female/Veratramine_Lyu2016_oral_administration_female_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.909). Primary extraction retained.">cross-check: partial</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C9 clearance/volume outside physiological window (implausible magnitude — unit/scale extraction error).**

Extracted — veratramine: Cmax 4.35 ng/mL, AUC∞ 2.71 min μg/mL, AUCt 2.74 min μg/mL, t1/2z 219 min, MRT 494 min, CL 1.53e+03 mL/min, CLR 1.66 ml/min, V 20 mL.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of clrenal^: this record has 1.66, the second reading none. That field does not shape the model.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax (ng/mL) | `Q32` · Cmax | 4.35 | ng/mL | 4.35e-06 | kg/m3 | ng/ml | exact (1) | Lyu_2016_table_1:row0:col2 |
| AUCinf (min μg/mL) | `Q17` · AUC∞ | 2.71 | min μg/mL | 0.1626 | kg*s/m3 | (min·µg)/ml | exact (1) | Lyu_2016_table_1:row1:col2 |
| AUC0-t (min μg/mL) | `Q19` · AUCt | 2.74 | min μg/mL | 0.1644 | kg*s/m3 | (min·µg)/ml | exact (1) | Lyu_2016_table_1:row2:col2 |
| t1/2 (min) | `Q57` · t1/2z | 219 | min | 1.314e+04 | s | min | half_life_rule (0.95) | Lyu_2016_table_1:row3:col2 |
| MRT (min) | `Q53` · MRT | 494 | min | 2.964e+04 | s | min | exact (1) | Lyu_2016_table_1:row4:col2 |
| CLinf(mL/min) | `Q22` · CL | 1529 | mL/min | 2.548e-05 | m3/s | ml/min | llm (0.6) | Lyu_2016_table_1:row5:col2 |
| CLrenal^ (ml/min) | `Q26` · CLR | 1.66 | ml/min | 2.767e-08 | m3/s | ml/min | llm (0.6) | Lyu_2016_table_1:row6:col2 |
| Glucose | `Q61` · V | 20.0 | mL | 2e-05 | m3 | L | review_gapfill (0.7) | Modimola_2022:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Veratramine
- toxin: 2 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model (site presystemic: 'Whereas, after oral administration, due to the fast and extensive first-pass metabolism in liver, it was observed that a')
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- population split: 'oral administration female (n = 5)' subgroup of Lyu_2016 (paper reports 8 populations: 7-hydroxyl-veratramine female (n = 5), 7-hydroxyl-veratramine male (n = 5), intravenous administration female (n = 5), intravenous administration male (n = 5), oral administration female (n = 5), oral administration male (n = 5), veratramine-3-o-sulfate female (n = 5), veratramine-3-o-sulfate male (n = 5))
- row roles (LLM): model_class=noncompartmental; 0/9 row label(s) assigned, 0 linked by role
- molar mass: LLM call failed (JSONDecodeError) — metabolites left in mass units
- molar mass: none found for '7-hydroxyl-veratramine' — its concentrations stay mass-only
- molar mass: none found for 'veratramine-3-O-sulfate' — its concentrations stay mass-only
- gap-filled Q61 (V) from Modimola_2022's review values (primary lacked it)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery
- LLM selected parameter table(s) 1, 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.909 (10/11 fields) | 1 |

<details><summary>1 field discrepancy</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[clrenal^]` | 1.66 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q17 | pass | [time] * [mass] / [length] ** 3 |  | ['Lyu_2016_table_1:row1:col2'] |
| C5_dimension_Q19 | pass | [time] * [mass] / [length] ** 3 |  | ['Lyu_2016_table_1:row2:col2'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Lyu_2016_table_1:row5:col2'] |
| C5_dimension_Q26 | pass | [length] ** 3 / [time] |  | ['Lyu_2016_table_1:row6:col2'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Lyu_2016_table_1:row0:col2'] |
| C5_dimension_Q53 | pass | [time] |  | ['Lyu_2016_table_1:row4:col2'] |
| C5_dimension_Q57 | pass | [time] |  | ['Lyu_2016_table_1:row3:col2'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Modimola_2022:review'] |
| C6_cl_magnitude | fail | &lt;= 90.0 L/h | 1529 | ['Lyu_2016_table_1:row5:col2'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 91.7 L/h | ['Lyu_2016_table_1:row5:col2'] |
| C9_phys_window_Q61 | fail | volume within physiological range | 0.02 L | ['Modimola_2022:review'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bveratramine%5D%20Veratramine_Lyu2016_oral_administration_female&amp;body=Drug%3A%20veratramine%0ARecord%3A%20Veratramine_Lyu2016_oral_administration_female%0APaper%3A%20Lyu_2016%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_veratramine%2FVeratramine_Lyu2016_oral_administration_female%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 21:31 UTC</sub>
