<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N07B&quot;,&quot;href&quot;:&quot;atc/N07B.md&quot;},{&quot;label&quot;:&quot;methadone&quot;,&quot;href&quot;:&quot;drugs/drug_methadone/&quot;},{&quot;label&quot;:&quot;Foster_2004 \u00b7 rac_methadone&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Methadone_Gittel2021_reference&quot;,&quot;label&quot;:&quot;Gittel_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_methadone/Methadone_Gittel2021_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Methadone_Shin2024_reference&quot;,&quot;label&quot;:&quot;Shin_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_methadone/Methadone_Shin2024_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Methadone_Watt2026_nlmixr2lib&quot;,&quot;label&quot;:&quot;Watt_2026_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_methadone/Methadone_Watt2026_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Methadone_VanDonge2019_reference&quot;,&quot;label&quot;:&quot;VanDonge_2019_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_methadone/Methadone_VanDonge2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# methadone — `Methadone_Foster2004_rac_methadone`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C8 unreachable/orphan compartment or unlinked metabolite.

<div class="pk-model-meta" hidden drug="methadone" model-id="Methadone_Foster2004_rac_methadone" status="rejected" stale="false" population="methadone maintenance patients" measured-compound="racmethadone" parameterization="apparent" topology="3C"></div>

## Citation
Foster DJ, Somogyi AA, White JM, Bochner F. Population pharmacokinetics of (R)-, (S)- and rac-methadone in methadone maintenance patients. British journal of clinical pharmacology 57(6):742–755 (2004).
  ·  DOI: [10.1111/j.1365-2125.2004.02079.x](https://doi.org/10.1111/j.1365-2125.2004.02079.x)

## Population and dosing

**Population:** methadone maintenance patients · condition opioid dependence · age group adult.

## Model

**Structure:** 3-compartment; no model was built for this record.  
**Parameterization:** CL/F, V/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 16 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_racmethadone v1_f_racmethadone k12_racmethadone k21_racmethadone kabs_racmethadone tlag_racmethadone t1_2_racmethadone t1_2_racmethadone_2 vss_racmethadone v2_f_racmethadone v_f_racmethadone auct_racmethadone mrt_racmethadone cmax_racmethadone ct_racmethadone tmax_racmethadone"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL/F (l h -1 ) | CL/F | 8.5 | l h -1 |
| V c /F (l) | V1/F | 112 | l |
| k 12 (h -1 ) | k12 | 0.57 | h -1 |
| k 21 (h -1 ) | k21 | 0.20 | h -1 |
| k a (h -1 ) | kabs | 0.59 | h -1 |
| t lag (h) | tlag | 0.45 | h |
| t 1/2a (h) | t1/2α | 0.83 | h |
| t 1/2b (h) | t1/2β | 39 | h |
| V dss /F (l) | Vss | 440 | l |
| V p /F (l) | V2/F | 321 | l |
| V db /F (l) | V/F | 474 | l |
| AUC t (mg.hr. ml -1 ) † | AUCt | 8.27 | mg.hr. ml -1 |
| MRT (h) | MRT | 52 | h |
| C max (ng.ml -1 ) † | Cmax | 494 | ng.ml -1 |
| C last (ng.ml -1 ) † | Ct | 269 | ng.ml -1 |
| T max (h) | tmax | 2.3 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_methadone/Methadone_Foster2004_rac_methadone/Methadone_Foster2004_rac_methadone_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.81). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C8 unreachable/orphan compartment or unlinked metabolite.**

Extracted — methadone: CL/F 8.5 l h -1, V1/F 112 l, k12 0.57 h -1, k21 0.2 h -1, kabs 0.59 h -1, tlag 0.45 h, t1/2α 0.83 h, t1/2β 39 h, … (+8).

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has racmethadone, the second reading rac-methadone; it also differs on 3 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL/F (l h -1 ) | `Q27` · CL/F | 8.5 | l h -1 | 2.361e-06 | m3/s | l/h | exact (1) | tab_1:row1:col1 |
| V c /F (l) | `Q290` · V1/F | 112 | l | 0.112 | m3 | l | space_fold (0.95) | tab_1:row2:col1 |
| k 12 (h -1 ) | `Q301` · k12 | 0.57 | h -1 | 0.0001583 | 1/s | 1/h | space_fold (0.95) | tab_1:row3:col1 |
| k 21 (h -1 ) | `Q302` · k21 | 0.20 | h -1 | 5.556e-05 | 1/s | 1/h | space_fold (0.95) | tab_1:row4:col1 |
| k a (h -1 ) | `Q49` · kabs | 0.59 | h -1 | 0.0001639 | 1/s | 1/h | space_fold (0.95) | tab_1:row5:col1 |
| t lag (h) | `Q83` · tlag | 0.45 | h | 1620 | s | h | space_fold (0.95) | tab_1:row6:col1 |
| t 1/2a (h) | `Q59` · t1/2α | 0.83 | h | 2988 | s | h | llm (0.6) | tab_1:row7:col1 |
| t 1/2b (h) | `Q60` · t1/2β | 39 | h | 1.404e+05 | s | h | llm (0.6) | tab_1:row8:col1 |
| V dss /F (l) | `Q65` · Vss | 440 | l | 0.44 | m3 | l | llm (0.6) | tab_1:row9:col1 |
| V p /F (l) | `Q82` · V2/F | 321 | l | 0.321 | m3 | l | space_fold (0.95) | tab_1:row10:col1 |
| V db /F (l) | `Q76` · V/F | 474 | l | 0.474 | m3 | l | llm (0.6) | tab_1:row11:col1 |
| AUC t (mg.hr. ml -1 ) † | `Q19` · AUCt | 8.27 | mg.hr. ml -1 | 2.977e+04 | kg*s/m3 | (h·mg)/ml | space_fold (0.95) | tab_1:row12:col1 |
| MRT (h) | `Q53` · MRT | 52 | h | 1.872e+05 | s | h | exact (1) | tab_1:row13:col1 |
| C max (ng.ml -1 ) † | `Q32` · Cmax | 494 | ng.ml -1 | 0.000494 | kg/m3 | ng/ml | space_fold (0.95) | tab_1:row14:col1 |
| C last (ng.ml -1 ) † | `Q75` · Ct | 269 | ng.ml -1 | 0.000269 | kg/m3 | ng/ml | llm (0.6) | tab_1:row15:col1 |
| T max (h) | `Q56` · tmax | 2.3 | h | 8280 | s | h | space_fold (0.95) | tab_1:row16:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=racmethadone
- structure disagreement: deterministic 3C vs LLM 2C — review compartment count
- population split: 'rac-methadone' subgroup of Foster_2004 (paper reports 3 populations: (r)-methadone, (s)-methadone, rac-methadone)
- molar mass: PubChem entry choice failed (JSONDecodeError)
- molar mass: none of 3 PubChem candidate(s) is 'racmethadone' (LLM) — left in mass units
- molar mass: none found for 'racmethadone' — its concentrations stay mass-only
- skipped review gap-fill of Q: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table Foster_2004_table_3: unknown_column_role
- table Foster_2004_table_3: units_need_context
- table Foster_2004_table_3: unparsed_numeric_cell
- companion parameter table 3 transcribed (3 record(s))
- LLM selected parameter table(s) 2, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.81 (17/21 fields) | 4 |

<details><summary>4 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[v db /f]` | 474 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v dss /f].parameter_id` | Q65 | Q76 | mismatch |
| `gpt-oss-120b` | `screen.dose_compound` | racmethadone | rac-methadone | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | racmethadone | rac-methadone | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 16 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['tab_1:row12:col1'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['tab_1:row1:col1'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['tab_1:row2:col1'] |
| C5_dimension_Q301 | pass | 1 / [time] |  | ['tab_1:row3:col1'] |
| C5_dimension_Q302 | pass | 1 / [time] |  | ['tab_1:row4:col1'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['tab_1:row14:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['tab_1:row5:col1'] |
| C5_dimension_Q53 | pass | [time] |  | ['tab_1:row13:col1'] |
| C5_dimension_Q56 | pass | [time] |  | ['tab_1:row16:col1'] |
| C5_dimension_Q59 | pass | [time] |  | ['tab_1:row7:col1'] |
| C5_dimension_Q60 | pass | [time] |  | ['tab_1:row8:col1'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['tab_1:row9:col1'] |
| C5_dimension_Q75 | pass | [mass] / [length] ** 3 |  | ['tab_1:row15:col1'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['tab_1:row11:col1'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['tab_1:row10:col1'] |
| C5_dimension_Q83 | pass | [time] |  | ['tab_1:row6:col1'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | fail |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 8.5 L/h | ['tab_1:row1:col1'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 112 L | ['tab_1:row2:col1'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 440 L | ['tab_1:row9:col1'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 474 L | ['tab_1:row11:col1'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 321 L | ['tab_1:row10:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmethadone%5D%20Methadone_Foster2004_rac_methadone&amp;body=Drug%3A%20methadone%0ARecord%3A%20Methadone_Foster2004_rac_methadone%0APaper%3A%20Foster_2004%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_methadone%2FMethadone_Foster2004_rac_methadone%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-23 13:25 UTC</sub>
