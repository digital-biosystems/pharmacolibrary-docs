<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Paraquat dichloride&quot;,&quot;href&quot;:&quot;drugs/toxin_paraquat_dichloride/&quot;},{&quot;label&quot;:&quot;Kim_2016 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;ParaquatDichloride_Breckenridge2013_reference&quot;,&quot;label&quot;:&quot;Breckenridge_2013_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_paraquat_dichloride/ParaquatDichloride_Breckenridge2013_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;ParaquatDichloride_Lacher2014_reference&quot;,&quot;label&quot;:&quot;Lacher_2014_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_paraquat_dichloride/ParaquatDichloride_Lacher2014_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;ParaquatDichloride_Liu2011_reference&quot;,&quot;label&quot;:&quot;Liu_2011_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_paraquat_dichloride/ParaquatDichloride_Liu2011_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;ParaquatDichloride_Wunnapuk2014_reference&quot;,&quot;label&quot;:&quot;Wunnapuk_2014_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_paraquat_dichloride/ParaquatDichloride_Wunnapuk2014_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Paraquat dichloride — `ParaquatDichloride_Kim2016_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The record for paraquat dichloride was rejected because the units for the dose-normalized parameters are dimensionally incorrect.

<div class="pk-model-meta" hidden drug="Paraquat dichloride" model-id="ParaquatDichloride_Kim2016_reference" status="rejected" stale="false" population="Korean patients with acute poisoning" measured-compound="Paraquat" parameterization="apparent" topology="1C"></div>

## Citation
Kim HJ, Kim HK, Lee H, Bae JS, Kown JT, Gil HW et al. Toxicokinetics of paraquat in Korean patients with acute poisoning. The Korean journal of physiology & pharmacology : official journal of the Korean Physiological Society and the Korean Society of Pharmacology 20(1):35–39 (2016).
  ·  DOI: [10.4196/kjpp.2016.20.1.35](https://doi.org/10.4196/kjpp.2016.20.1.35)

## Population and dosing

**Population:** Korean patients with acute poisoning · condition acute poisoning · age group adult · n = 9.

**Dosing:** 9800, 36800 mg, oral, single.

**Dosed compound ≠ measured compound:** dosed Paraquat dichloride, measured Paraquat.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_paraquat cmax_dose_paraquat tmax_paraquat auc_paraquat auc_dose_paraquat t1_2z_paraquat cl_f_paraquat v_f_paraquat"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cmax (mg/l) | Cmax | 20.8 | mg/l |
| Cmax normalized to paraquat amount ingested by weight (mg/l·g/kg) | Cmax/dose | 52.7 | mg/l·g/kg |
| Tmax (h) | tmax | 5.4 | h |
| AUCinf (mg·l/h) | AUC∞ | 172.5 | mg·l/h |
| AUCinf normalized to paraquat amount ingested by weight (mg·l-h/g/kg) | AUC/dose | 495.1 | mg·l-h/g/kg |
| T1/2 (h) | t1/2z | 13.1 | h |
| CL/F (l/h) | CL/F | 173.4 | l/h |
| Vd/F (l/kg) | V/F | 50.9 | l/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_paraquat_dichloride/ParaquatDichloride_Kim2016_reference/ParaquatDichloride_Kim2016_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.923). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record for paraquat dichloride was rejected because the units for the dose-normalized parameters are dimensionally incorrect.**

The parameter for Cmax normalized to dose is recorded as 52.7 mg/l·g/kg, a unit dimension that conflicts with the required physical dimensions. Similarly, the AUC normalized to dose is recorded as 495.1 mg·l-h/g/kg, which also presents a dimensional mismatch. A second reader disagreed on the ingested amount, providing 20.7 where the record has no value. Extracted — paraquat dichloride: Cmax 20.8 mg/l, Cmax/dose 52.7 mg/l·g/kg, tmax 5.4 h, AUC∞ 172 mg·l/h, AUC/dose 495 mg·l-h/g/kg, t1/2z 13.1 h, CL/F 173 l/h, V/F 50.9 l/kg.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of amount ingested: this record has none, the second reading 20.7. That field does not shape the model.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cmax (mg/l) | `Q32` · Cmax | 20.8 | mg/l | 0.0208 | kg/m3 | mg/l | exact (1) | Kim_2016_table_p3_1:row1:col1 |
| Cmax normalized to paraquat amount ingested by weight (mg/l·g/kg) | `Q174` · Cmax/dose | 52.7 | mg/l·g/kg |  |  | mg/(g·kg·l) | llm_corrected (0.6) | Kim_2016_table_p3_1:row2:col1 |
| Tmax (h) | `Q56` · tmax | 5.4 | h | 1.944e+04 | s | h | exact (1) | Kim_2016_table_p3_1:row4:col1 |
| AUCinf (mg·l/h) | `Q17` · AUC∞ | 172.5 | mg·l/h |  |  | (mg·l)/h | exact (1) | Kim_2016_table_p3_1:row5:col1 |
| AUCinf normalized to paraquat amount ingested by weight (mg·l-h/g/kg) | `Q189` · AUC/dose | 495.1 | mg·l-h/g/kg |  |  | (h·mg·l)/(g·kg) | llm_corrected (0.6) | Kim_2016_table_p3_1:row6:col1 |
| T1/2 (h) | `Q57` · t1/2z | 13.1 | h | 4.716e+04 | s | h | half_life_rule (0.95) | Kim_2016_table_p3_1:row8:col1 |
| CL/F (l/h) | `Q27` · CL/F | 173.4 | l/h | 4.817e-05 | m3/s | l/h | exact (1) | Kim_2016_table_p3_1:row9:col1 |
| Vd/F (l/kg) | `Q76` · V/F | 50.9 | l/kg | 3.563 | m3 | l/kg | exact (1) | Kim_2016_table_p3_1:row10:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Amount ingested (g)' — extend the ontology if this is a real PK parameter (source ['Kim_2016_table_p3_1:row0:col1'])
- unit_dimension_mismatch: 'Cmax normalized to paraquat amount ingested by weight (mg/l·g/kg)' → Q174 (unit '[mass] ** 2 / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_mismatch: 'Cmax normalized to paraquat amount ingested by BMI (mg/l·g/kg/m²)' → Q32 (unit '[mass] ** 2 / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- dropped duplicate Q32 ('Cmax normalized to paraquat amount ingested by BMI (mg/l·g/kg/m²)', value '19.9') — already have one for this compound
- unit_dimension_mismatch: 'AUCinf (mg·l/h)' → Q17 (unit '[mass] * [length] ** 3 / [time]' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- unit_dimension_unknown: 'mg·l-h/g/kg' (AUC/dose)
- unit_dimension_mismatch: 'AUCinf normalized to paraquat amount ingested by BMI (mg/l·h/g/kg/m²)' → Q17 (unit '[time] / [length] ** 3' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- dropped duplicate Q17 ('AUCinf normalized to paraquat amount ingested by BMI (mg/l·h/g/kg/m²)', value '188.0') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Paraquat
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- review gap-fill skipped: this record measures 'Paraquat', not paraquat_dichloride — the review values are the parent's

**Extraction notes:**
- table Kim_2016_table_p3_1: unparsed_numeric_cell

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.923 (12/13 fields) | 1 |

<details><summary>1 field discrepancy</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[amount ingested]` |  | 20.7 | only_one_extracted |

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
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q17 | fail | [mass] * [time] / [length] ** 3 | mg·l/h ([mass] * [length] ** 3 / [time]) | ['Kim_2016_table_p3_1:row5:col1'] |
| C5_dimension_Q174 | fail | [mass] / [length] ** 3 | mg/l·g/kg ([mass] ** 2 / [length] ** 3) | ['Kim_2016_table_p3_1:row2:col1'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Kim_2016_table_p3_1:row9:col1'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Kim_2016_table_p3_1:row1:col1'] |
| C5_dimension_Q56 | pass | [time] |  | ['Kim_2016_table_p3_1:row4:col1'] |
| C5_dimension_Q57 | pass | [time] |  | ['Kim_2016_table_p3_1:row8:col1'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Kim_2016_table_p3_1:row10:col1'] |
| C5_unit_missing_Q189 | fail | [mass] * [time] / [length] ** 3 | mg·l-h/g/kg | ['Kim_2016_table_p3_1:row6:col1'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 173 L/h | ['Kim_2016_table_p3_1:row9:col1'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 3.56e+03 L | ['Kim_2016_table_p3_1:row10:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bparaquat_dichloride%5D%20ParaquatDichloride_Kim2016_reference&amp;body=Drug%3A%20paraquat_dichloride%0ARecord%3A%20ParaquatDichloride_Kim2016_reference%0APaper%3A%20Kim_2016%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_paraquat_dichloride%2FParaquatDichloride_Kim2016_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 15:28 UTC</sub>
