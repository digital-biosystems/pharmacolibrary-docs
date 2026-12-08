<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Prometryn&quot;,&quot;href&quot;:&quot;drugs/toxin_prometryn/&quot;},{&quot;label&quot;:&quot;Peng_2026 \u00b7 hepatopancreas_female&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Prometryn — `Prometryn_Peng2026_hepatopancreas_female`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span>

> CL/F and volume parameters have incorrect units, causing dimensional mismatches and failing physiological clearance checks for prometryn.

<div class="pk-model-meta" hidden drug="Prometryn" model-id="Prometryn_Peng2026_hepatopancreas_female" status="rejected" stale="false" population="red swamp crayfish (Procambarus clarkii)" measured-compound="Prometryn" parameterization="apparent" topology="1C"></div>

## Citation
Peng J, Wan Y, Yu Y, Mao T, Zhou J, Zhang L et al. Comprehensive assessment of prometryn bioaccumulation, metabolic fate, and intestinal microbiota dysbiosis in red swamp crayfish (Procambarus clarkii). NPJ science of food 10(1) (2026).
  ·  DOI: [10.1038/s41538-026-01008-x](https://doi.org/10.1038/s41538-026-01008-x)

## Population and dosing

**Population:** red swamp crayfish (Procambarus clarkii) · condition acute waterborne exposure · n = 12.

> **Species: other animal.** This record comes from an animal study (other animal), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 10 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kel_prometryn t1_2z_prometryn tmax_prometryn cmax_prometryn auct_prometryn auc_prometryn auc_dose_prometryn auc_ext_prometryn v_f_prometryn cl_f_prometryn"></div>

| label | parameter | value | unit |
|---|---|---|---|
| λz | kel | 0.1072 | 1/h |
| T1/2 | t1/2z | 6.47 | h |
| Tmax | tmax | 12.00 | h |
| Cmax | Cmax | 868.60 | µg/kg |
| AUC0-120 h | AUCt | 23539.13 | h·μg/kg |
| AUC0-∞ | AUC∞ | 23595.11 | h·μg/kg |
| AUC0-∞_D | AUC/dose | 2457.82 | h·μg·kg/L/mg |
| AUC_%Extrap | AUC%ext | 0.2373 |  |
| Vz/F | V/F | 0.0038 | L/kg |
| CL/F | CL/F | 0.0004 | kg·h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_prometryn/Prometryn_Peng2026_hepatopancreas_female/Prometryn_Peng2026_hepatopancreas_female_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--green" title="re-read by gpt-oss-120b (confirmed, agreement 1.0). Primary extraction retained.">cross-checked ✓</span> <span class="pk-badge pk-badge--species" title="Animal study (other animal), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">other animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**CL/F and volume parameters have incorrect units, causing dimensional mismatches and failing physiological clearance checks for prometryn.**

The clearance and volume parameters, such as CL/F (0.0004 kg·h) and V/F (0.0038 L/kg), carry units that conflict with their expected physical dimensions. This mismatch triggered a failed check for the clearance value, which was deemed outside the physiological window for red swamp crayfish. Consequently, the record was rejected due to these implausible magnitudes and unit inconsistencies. Extracted — prometryn: kel 0.107 1/h, t1/2z 6.47 h, tmax 12 h, Cmax 869 µg/kg, AUCt 2.35e+04 h·μg/kg, AUC∞ 2.36e+04 h·μg/kg, AUC/dose 2.46e+03 h·μg·kg/L/mg, AUC%ext 0.237, … (+2).

Independently confirmed by `gpt-oss-120b`.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| λz | `Q47` · kel | 0.1072 | 1/h | 2.978e-05 | 1/s | 1/h | exact (1) | Tab3:row2:col7, Peng_2026_table_4:row1:col7, Peng_2026_table_5:row1:col7 |
| T1/2 | `Q57` · t1/2z | 6.47 | h | 2.329e+04 | s | h | half_life_rule (0.95) | Tab3:row3:col7, Peng_2026_table_4:row2:col7, Peng_2026_table_5:row2:col7 |
| Tmax | `Q56` · tmax | 12.00 | h | 4.32e+04 | s | h | exact (1) | Tab3:row4:col7, Peng_2026_table_4:row3:col7, Peng_2026_table_5:row3:col7 |
| Cmax | `Q32` · Cmax | 868.60 | µg/kg |  |  | µg/kg | exact (1) | Tab3:row5:col7, Peng_2026_table_4:row4:col7, Peng_2026_table_5:row4:col7 |
| AUC0-120 h | `Q19` · AUCt | 23539.13 | h·μg/kg |  |  | (h·µg)/kg | llm (0.6) | Tab3:row6:col7, Peng_2026_table_4:row5:col7, Peng_2026_table_5:row5:col7 |
| AUC0-∞ | `Q17` · AUC∞ | 23595.11 | h·μg/kg |  |  | (h·µg)/kg | exact (1) | Tab3:row7:col7, Peng_2026_table_4:row6:col7, Peng_2026_table_5:row6:col7 |
| AUC0-∞_D | `Q189` · AUC/dose | 2457.82 | h·μg·kg/L/mg | 8.848e+06 | kg*s/m3 | (h·µg·kg)/(mg·l) | llm_corrected (0.6) | Tab3:row8:col7, Peng_2026_table_4:row7:col7, Peng_2026_table_5:row7:col7 |
| AUC_%Extrap | `Q84` · AUC%ext | 0.2373 |  | 0.2373 |  |  | llm (0.6) | Tab3:row9:col7, Peng_2026_table_4:row8:col7, Peng_2026_table_5:row8:col7 |
| Vz/F | `Q76` · V/F | 0.0038 | L/kg | 0.000266 | m3 | l/kg | exact (1) | Tab3:row10:col7, Peng_2026_table_4:row9:col7 |
| CL/F | `Q27` · CL/F | 0.0004 | kg·h |  |  | h·kg | exact (1) | Tab3:row11:col7, Peng_2026_table_4:row10:col7 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'Cmax' → Q32 (unit '[mass]' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'AUC0-120 h' → Q19 (unit '[time] * [mass]' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'AUC0-∞' → Q17 (unit '[time] * [mass]' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'CL/F' → Q27 (unit '[mass] * [time]' vs ontology '[length] ** 3 / [time]') — route to review
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Prometryn
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- toxin: 2 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- status held at "Needs review" — not promoted
- population split: 'hepatopancreas / female' subgroup of Peng_2026 (paper reports 8 populations: gill / female, gill / male, hemolymph / female, hemolymph / male, hepatopancreas / female, hepatopancreas / male, muscle / female, muscle / male)
- row roles: 8 per-group rows of Prometryn summary_statistic but 0 reference group(s) — kept as printed
- row roles (LLM): model_class=noncompartmental; 10/10 row label(s) assigned, 38 linked by role; re-tagged Prometryn→parent ×211
- molar mass: no plausible PubChem entry for 'Prometryn sulfoxide' ('prometryn sulfoxide') — left in mass units
- molar mass: none found for 'Prometryn sulfoxide' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- companion parameter table 4 transcribed (80 record(s))
- companion parameter table 5 transcribed (51 record(s))
- LLM selected parameter table(s) 3, 4, 5

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--green">cross-checked ✓</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | confirmed | 1.0 (14/14 fields) | none |

_All readers agree on the compared fields of this record._

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 10 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | pass |  |  |  |  |  |
| C1_half_life_beta | pass | 7.05 | 6.585 | 0.934 | 0.25 | reported t½β |
| C5_dimension_Q17 | fail | [mass] * [time] / [length] ** 3 | h·μg/kg ([time] * [mass]) |  |  | ['Tab3:row7:col7', 'Peng_2026_table_4:row6:col7', 'Peng_2026_table_5:row6:col7'] |
| C5_dimension_Q189 | pass | [time] * [mass] / [length] ** 3 |  |  |  | ['Tab3:row8:col7', 'Peng_2026_table_4:row7:col7', 'Peng_2026_table_5:row7:col7'] |
| C5_dimension_Q19 | fail | [mass] * [time] / [length] ** 3 | h·μg/kg ([time] * [mass]) |  |  | ['Tab3:row6:col7', 'Peng_2026_table_4:row5:col7', 'Peng_2026_table_5:row5:col7'] |
| C5_dimension_Q27 | fail | [length] ** 3 / [time] | kg·h ([mass] * [time]) |  |  | ['Tab3:row11:col7', 'Peng_2026_table_4:row10:col7'] |
| C5_dimension_Q32 | fail | [mass] / [length] ** 3 | µg/kg ([mass]) |  |  | ['Tab3:row5:col7', 'Peng_2026_table_4:row4:col7', 'Peng_2026_table_5:row4:col7'] |
| C5_dimension_Q47 | pass | 1 / [time] |  |  |  | ['Tab3:row2:col7', 'Peng_2026_table_4:row1:col7', 'Peng_2026_table_5:row1:col7'] |
| C5_dimension_Q56 | pass | [time] |  |  |  | ['Tab3:row4:col7', 'Peng_2026_table_4:row3:col7', 'Peng_2026_table_5:row3:col7'] |
| C5_dimension_Q57 | pass | [time] |  |  |  | ['Tab3:row3:col7', 'Peng_2026_table_4:row2:col7', 'Peng_2026_table_5:row2:col7'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  |  |  | ['Tab3:row10:col7', 'Peng_2026_table_4:row9:col7'] |
| C7_apparent_coherence | pass |  |  |  |  |  |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q76 | fail | volume within physiological range | 0.266 L |  |  | ['Tab3:row10:col7', 'Peng_2026_table_4:row9:col7'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bprometryn%5D%20Prometryn_Peng2026_hepatopancreas_female&amp;body=Drug%3A%20prometryn%0ARecord%3A%20Prometryn_Peng2026_hepatopancreas_female%0APaper%3A%20Peng_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_prometryn%2FPrometryn_Peng2026_hepatopancreas_female%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 19:10 UTC</sub>
