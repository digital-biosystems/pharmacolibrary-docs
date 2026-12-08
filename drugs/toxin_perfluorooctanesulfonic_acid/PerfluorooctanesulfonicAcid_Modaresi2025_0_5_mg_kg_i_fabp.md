<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pollutants&quot;,&quot;href&quot;:&quot;toxins/POLL.md&quot;},{&quot;label&quot;:&quot;Perfluorooctanesulfonic acid&quot;,&quot;href&quot;:&quot;drugs/toxin_perfluorooctanesulfonic_acid/&quot;},{&quot;label&quot;:&quot;Modaresi_2025 \u00b7 0_5_mg_kg_i_fabp&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;PerfluorooctanesulfonicAcid_Vaccari2024_reference&quot;,&quot;label&quot;:&quot;Vaccari_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_perfluorooctanesulfonic_acid/PerfluorooctanesulfonicAcid_Vaccari2024_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;PerfluorooctanesulfonicAcid_Inauen2026_sheep&quot;,&quot;label&quot;:&quot;Inauen_2026_sheep&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_perfluorooctanesulfonic_acid/PerfluorooctanesulfonicAcid_Inauen2026_sheep.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;PerfluorooctanesulfonicAcid_Niu2026_reference&quot;,&quot;label&quot;:&quot;Niu_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_perfluorooctanesulfonic_acid/PerfluorooctanesulfonicAcid_Niu2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Perfluorooctanesulfonic acid — `PerfluorooctanesulfonicAcid_Modaresi2025_0_5_mg_kg_i_fabp`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

> The volume of distribution for perfluorooctanesulfonic acid was assigned a daily flow unit, creating a dimensional conflict and physiologically implausible values.

<div class="pk-model-meta" hidden drug="Perfluorooctanesulfonic acid" model-id="PerfluorooctanesulfonicAcid_Modaresi2025_0_5_mg_kg_i_fabp" status="rejected" stale="false" population="wild-type and FABP knockout mice" measured-compound="Perfluorooctanesulfonic acid (PFOS)" parameterization="apparent" topology="1C"></div>

## Citation
Modaresi SMS, Becanova J, Vojta S, Ryu S, Kaye EM, Agudelo J et al. Liver and Intestinal Fatty Acid Binding Proteins Are Not Critical for Perfluorooctanesulfonate (PFOS) Tissue Distribution and Elimination in Mice. Chemical research in toxicology 38(9):1576–1584 (2025).
  ·  DOI: [10.1021/acs.chemrestox.5c00199](https://doi.org/10.1021/acs.chemrestox.5c00199)

## Population and dosing

**Population:** wild-type and FABP knockout mice · condition healthy · age group adult.

**Dosing:** 7, 35, 350 mg, oral, single.

> **Species: mouse.** This record comes from an animal study (mouse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_perfluorooctanesulfonic_acid tmax_perfluorooctanesulfonic_acid cmax_perfluorooctanesulfonic_acid auc_perfluorooctanesulfonic_acid v_f_perfluorooctanesulfonic_acid cl_f_perfluorooctanesulfonic_acid"></div>

| label | parameter | value | unit |
|---|---|---|---|
| t1/2 | t1/2z | 49 | day |
| Tmax | tmax | 3.3 | day |
| Cmax | Cmax | 0.67 | µg/mL |
| AUC | AUC | 38 | µg/mL x day |
| Vd/F | V/F | 769 | mL/kg/day |
| CL/F | CL/F | 11.4 | mL/kg/day |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_perfluorooctanesulfonic_acid/PerfluorooctanesulfonicAcid_Modaresi2025_0_5_mg_kg_i_fabp/PerfluorooctanesulfonicAcid_Modaresi2025_0_5_mg_kg_i_fabp_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.8). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The volume of distribution for perfluorooctanesulfonic acid was assigned a daily flow unit, creating a dimensional conflict and physiologically implausible values.**

The record lists the volume of distribution adjusted for bioavailability with a unit of mL/kg/day, which is dimensionally inconsistent with a volume parameter. This unit error caused the derived clearance and volume metrics to fall outside acceptable physiological ranges. A secondary review noted minor naming discrepancies for the analyte, but the primary rejection stemmed from the structural unit mismatch. Extracted — perfluorooctanesulfonic acid: t1/2z 49 day, tmax 3.3 day, Cmax 0.67 µg/mL, AUC 38 µg/mL x day, V/F 769 mL/kg/day, CL/F 11.4 mL/kg/day.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Perfluorooctanesulfonic acid (PFOS), the second reading Perfluorooctanesulfonic acid; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| t1/2 | `Q57` · t1/2z | 49 | day | 4.234e+06 | s | d | half_life_rule (0.95) | Modaresi_2025_table_1:row1:col7 |
| Tmax | `Q56` · tmax | 3.3 | day | 2.851e+05 | s | d | exact (1) | Modaresi_2025_table_1:row2:col7 |
| Cmax | `Q32` · Cmax | 0.67 | µg/mL | 0.00067 | kg/m3 | µg/ml | exact (1) | Modaresi_2025_table_1:row3:col7 |
| AUC | `Q88` · AUC | 38 | µg/mL x day | 3283 | kg*s/m3 | µg/(d·ml) | exact (1) | Modaresi_2025_table_1:row4:col7 |
| Vd/F | `Q76` · V/F | 769 | mL/kg/day | 6.23e-07 | m3/s | ml/(d·kg) | exact (1) | Modaresi_2025_table_1:row5:col7 |
| CL/F | `Q27` · CL/F | 11.4 | mL/kg/day | 9.236e-09 | m3/s | ml/(d·kg) | exact (1) | Modaresi_2025_table_1:row6:col7 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'Vd/F' → Q76 (unit '[length] ** 3 / [time]' vs ontology '[length] ** 3') — route to review
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Perfluorooctanesulfonic acid (PFOS)
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- population split: '0.5 mg/kg / i-fabp -/-' subgroup of Modaresi_2025 (paper reports 9 populations: 0.1 mg/kg / i-fabp -/-, 0.1 mg/kg / l-fabp -/-, 0.1 mg/kg / wild-type, 0.5 mg/kg / i-fabp -/-, 0.5 mg/kg / l-fabp -/-, 0.5 mg/kg / wild-type, 5 mg/kg / l-fabp int -/-, 5 mg/kg / l-fabp liv -/-, 5 mg/kg / wild-type)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- table tbl1: units_need_context
- table tbl1: unparsed_numeric_cell
- companion parameter table 1 transcribed (54 record(s))
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.8 (8/10 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `screen.dose_compound` | Perfluorooctanesulfonic acid (PFOS) | Perfluorooctanesulfonic acid | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | Perfluorooctanesulfonic acid (PFOS) | Perfluorooctanesulfonic acid | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Modaresi_2025_table_1:row6:col7'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Modaresi_2025_table_1:row3:col7'] |
| C5_dimension_Q56 | pass | [time] |  | ['Modaresi_2025_table_1:row2:col7'] |
| C5_dimension_Q57 | pass | [time] |  | ['Modaresi_2025_table_1:row1:col7'] |
| C5_dimension_Q76 | fail | [length] ** 3 | mL/kg/day ([length] ** 3 / [time]) | ['Modaresi_2025_table_1:row5:col7'] |
| C5_dimension_Q88 | pass | [mass] * [time] / [length] ** 3 |  | ['Modaresi_2025_table_1:row4:col7'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 0.0333 L/h | ['Modaresi_2025_table_1:row6:col7'] |
| C9_phys_window_Q76 | fail | volume within physiological range | 0.000623 L | ['Modaresi_2025_table_1:row5:col7'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bperfluorooctanesulfonic_acid%5D%20PerfluorooctanesulfonicAcid_Modaresi2025_0_5_mg_kg_i_fabp&amp;body=Drug%3A%20perfluorooctanesulfonic_acid%0ARecord%3A%20PerfluorooctanesulfonicAcid_Modaresi2025_0_5_mg_kg_i_fabp%0APaper%3A%20Modaresi_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_perfluorooctanesulfonic_acid%2FPerfluorooctanesulfonicAcid_Modaresi2025_0_5_mg_kg_i_fabp%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 09:48 UTC</sub>
