<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;M05B&quot;,&quot;href&quot;:&quot;atc/M05B.md&quot;},{&quot;label&quot;:&quot;denosumab&quot;,&quot;href&quot;:&quot;drugs/drug_denosumab/&quot;},{&quot;label&quot;:&quot;S\u00e1nchez-Vidaurre_2025 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Denosumab_Choi2025_reference&quot;,&quot;label&quot;:&quot;Choi_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_denosumab/Denosumab_Choi2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Denosumab_Choi2025_reference&quot;,&quot;label&quot;:&quot;Choi_2025_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_denosumab/Denosumab_Choi2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Denosumab_Ding2023_reference&quot;,&quot;label&quot;:&quot;Ding_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_denosumab/Denosumab_Ding2023_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Denosumab_Sutjandra2011_reference&quot;,&quot;label&quot;:&quot;Sutjandra_2011_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_denosumab/Denosumab_Sutjandra2011_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# denosumab — `Denosumab_SnchezVidaurre2025_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q66 unit ng/day ([mass] / [time]) vs [mass] / [time]; c2 negative clearance/volume in a covariate scenario or base (implausible — base value or shift is wrong).

<div class="pk-model-meta" hidden drug="denosumab" model-id="Denosumab_SnchezVidaurre2025_reference" status="rejected" stale="false" population="healthy adult men and postmenopausal women with osteoporosis" measured-compound="denosumab" parameterization="apparent" topology="2C"></div>

## Citation
Sánchez-Vidaurre S, Paravisini A, Queiruga-Parada J. Population PK Modeling of Denosumab Biosimilar MB09 and Reference Denosumab to Establish PK Similarity. Pharmaceutics 17(9) (2025).
  ·  DOI: [10.3390/pharmaceutics17091146](https://doi.org/10.3390/pharmaceutics17091146)

## Population and dosing

**Population:** healthy adult men and postmenopausal women with osteoporosis · condition healthy and osteoporosis · age group adult.

**Dosing:** 35, 60 mg, subcutaneous, single.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_denosumab v_f_denosumab cl_f_denosumab cl_denosumab km_denosumab vmax_denosumab v_denosumab"></div>

| label | parameter | value | unit |
|---|---|---|---|
| KA (1/day) | kabs | 0.406 | 1/day |
| V/F (L) | V/F | 9.33 | L |
| CL/F (L/day) | CL/F | 0.123 | L/day |
| BW~CL | CL | 1.32 | L/day/kg |
| Km (ng/mL) | Km | 0.124 | ng/mL |
| Vm (ng/day) | Vmax | 0.139 | ng/day |
| Study~V | V | -0.534 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_denosumab/Denosumab_SnchezVidaurre2025_reference/Denosumab_SnchezVidaurre2025_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--green" title="re-read by gpt-oss-120b (confirmed, agreement 1.0). Primary extraction retained.">cross-checked ✓</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q66 unit ng/day ([mass] / [time]) vs [mass] / [time]; c2 negative clearance/volume in a covariate scenario or base (implausible — base value or shift is wrong).**

A reported unit could not be converted (Km and Vmax), so that value has no SI equivalent. Extracted — denosumab: kabs 0.406 1/day, V/F 9.33 L, CL/F 0.123 L/day, CL 1.32 L/day/kg, Km 0.124 ng/mL, Vmax 0.139 ng/day, V -0.534.

Independently confirmed by `gpt-oss-120b`.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| KA (1/day) | `Q49` · kabs | 0.406 | 1/day | 4.699e-06 | 1/s | 1/h | exact (1) | pharmaceutics-17-01146-t004:row2:col1, pharmaceutics-17-01146-t004:row2:col3, pharmaceutics-17-01146-t004:row2:col4, Sánchez-Vidaurre_2025_table_3:row1:col1, Sánchez-Vidaurre_2025_table_3:row1:col3, Sánchez-Vidaurre_2025_table_3:row1:col4 |
| V/F (L) | `Q76` · V/F | 9.33 | L | 0.00933 | m3 | l | exact (1) | pharmaceutics-17-01146-t004:row3:col1, pharmaceutics-17-01146-t004:row3:col3, pharmaceutics-17-01146-t004:row3:col4, Sánchez-Vidaurre_2025_table_3:row2:col1, Sánchez-Vidaurre_2025_table_3:row2:col3, Sánchez-Vidaurre_2025_table_3:row2:col4 |
| CL/F (L/day) | `Q27` · CL/F | 0.123 | L/day | 1.424e-09 | m3/s | l/d | exact (1) | pharmaceutics-17-01146-t004:row4:col1, pharmaceutics-17-01146-t004:row4:col3, pharmaceutics-17-01146-t004:row4:col4, Sánchez-Vidaurre_2025_table_3:row3:col1, Sánchez-Vidaurre_2025_table_3:row3:col3, Sánchez-Vidaurre_2025_table_3:row3:col4 |
| BW~CL | `Q22` · CL | 1.32 | L/day/kg | 1.069e-06 | m3/s | L/h | llm_confirmed (0.6) | pharmaceutics-17-01146-t004:row5:col1, pharmaceutics-17-01146-t004:row5:col3, pharmaceutics-17-01146-t004:row5:col4, Sánchez-Vidaurre_2025_table_3:row4:col1, Sánchez-Vidaurre_2025_table_3:row4:col3, Sánchez-Vidaurre_2025_table_3:row4:col4 |
| Km (ng/mL) | `Q1` · Km | 0.124 | ng/mL |  |  | ng/ml | exact (1) | pharmaceutics-17-01146-t004:row6:col1, pharmaceutics-17-01146-t004:row6:col3, pharmaceutics-17-01146-t004:row6:col4, Sánchez-Vidaurre_2025_table_3:row5:col1, Sánchez-Vidaurre_2025_table_3:row5:col3, Sánchez-Vidaurre_2025_table_3:row5:col4 |
| Vm (ng/day) | `Q66` · Vmax | 0.139 | ng/day |  |  | ng/d | special_case (0.95) | pharmaceutics-17-01146-t004:row7:col1, pharmaceutics-17-01146-t004:row7:col3, pharmaceutics-17-01146-t004:row7:col4, Sánchez-Vidaurre_2025_table_3:row6:col1, Sánchez-Vidaurre_2025_table_3:row6:col3, Sánchez-Vidaurre_2025_table_3:row6:col4 |
| Study~V | `Q61` · V | -0.534 |  |  |  |  | llm (0.6) | pharmaceutics-17-01146-t004:row8:col1, pharmaceutics-17-01146-t004:row8:col3, pharmaceutics-17-01146-t004:row8:col4 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_mismatch: 'Vm (ng/day)' → Q66 (unit '[mass] / [time]' vs ontology '[length] ** 3') — route to review
- implicit units: 'KA (1/day)' → 1/day (from the paper text: "The provided parameter description line explicitly states 'KA (1/day) = 0.406'.")
- implicit units: 'BW~CL' → L/day/kg (from the paper text: "The text states 'For a 70 kg subject, the apparent clearance... were 0.123 L/day' and 'Body weight was included on clear")
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=denosumab
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 2C vs LLM 1C — review compartment count
- status held at "Needs review" — not promoted
- molar mass: none found for 'denosumab' — its concentrations stay mass-only
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- unparsed cell pharmaceutics-17-01146-t004:row2:col2 = '2.7%'
- unparsed cell pharmaceutics-17-01146-t004:row2:col5 = '60%'
- unparsed cell pharmaceutics-17-01146-t004:row3:col2 = '0.8%'
- unparsed cell pharmaceutics-17-01146-t004:row3:col5 = '15.7%'
- unparsed cell pharmaceutics-17-01146-t004:row4:col2 = '2.6%'
- unparsed cell pharmaceutics-17-01146-t004:row4:col5 = '34.6%'
- unparsed cell pharmaceutics-17-01146-t004:row5:col2 = '9.8%'
- unparsed cell pharmaceutics-17-01146-t004:row6:col2 = '18.8%'
- unparsed cell pharmaceutics-17-01146-t004:row7:col2 = '7.6%'
- unparsed cell pharmaceutics-17-01146-t004:row8:col2 = '33.7%'
- unparsed cell Sánchez-Vidaurre_2025_table_3:row1:col2 = '3.92%'
- unparsed cell Sánchez-Vidaurre_2025_table_3:row1:col5 = '61%'
- unparsed cell Sánchez-Vidaurre_2025_table_3:row2:col2 = '1.21%'
- unparsed cell Sánchez-Vidaurre_2025_table_3:row2:col5 = '13%'
- unparsed cell Sánchez-Vidaurre_2025_table_3:row3:col2 = '3.55%'
- unparsed cell Sánchez-Vidaurre_2025_table_3:row3:col5 = '37%'
- unparsed cell Sánchez-Vidaurre_2025_table_3:row4:col2 = '16.2%'
- unparsed cell Sánchez-Vidaurre_2025_table_3:row5:col2 = '9.27%'
- unparsed cell Sánchez-Vidaurre_2025_table_3:row6:col2 = '5.28%'
- companion parameter table 3 transcribed (18 record(s))
- LLM selected parameter table(s) 3, 4

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--green">cross-checked ✓</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | confirmed | 1.0 (11/11 fields) | none |

_All readers agree on the compared fields of this record._

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C2_base_sign_Q61 | fail |  | -0.534 |  |
| C5_dimension_Q1 | pass | [mass] / [length] ** 3 |  | ['pharmaceutics-17-01146-t004:row6:col1', 'pharmaceutics-17-01146-t004:row6:col3', 'pharmaceutics-17-01146-t004:row6:col4', 'Sánchez-Vidaurre_2025_table_3:row5:col1', 'Sánchez-Vidaurre_2025_table_3:row5:col3', 'Sánchez-Vidaurre_2025_table_3:row5:col4'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['pharmaceutics-17-01146-t004:row5:col1', 'pharmaceutics-17-01146-t004:row5:col3', 'pharmaceutics-17-01146-t004:row5:col4', 'Sánchez-Vidaurre_2025_table_3:row4:col1', 'Sánchez-Vidaurre_2025_table_3:row4:col3', 'Sánchez-Vidaurre_2025_table_3:row4:col4'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['pharmaceutics-17-01146-t004:row4:col1', 'pharmaceutics-17-01146-t004:row4:col3', 'pharmaceutics-17-01146-t004:row4:col4', 'Sánchez-Vidaurre_2025_table_3:row3:col1', 'Sánchez-Vidaurre_2025_table_3:row3:col3', 'Sánchez-Vidaurre_2025_table_3:row3:col4'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['pharmaceutics-17-01146-t004:row2:col1', 'pharmaceutics-17-01146-t004:row2:col3', 'pharmaceutics-17-01146-t004:row2:col4', 'Sánchez-Vidaurre_2025_table_3:row1:col1', 'Sánchez-Vidaurre_2025_table_3:row1:col3', 'Sánchez-Vidaurre_2025_table_3:row1:col4'] |
| C5_dimension_Q66 | fail | [mass] / [time] | ng/day ([mass] / [time]) | ['pharmaceutics-17-01146-t004:row7:col1', 'pharmaceutics-17-01146-t004:row7:col3', 'pharmaceutics-17-01146-t004:row7:col4', 'Sánchez-Vidaurre_2025_table_3:row6:col1', 'Sánchez-Vidaurre_2025_table_3:row6:col3', 'Sánchez-Vidaurre_2025_table_3:row6:col4'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['pharmaceutics-17-01146-t004:row3:col1', 'pharmaceutics-17-01146-t004:row3:col3', 'pharmaceutics-17-01146-t004:row3:col4', 'Sánchez-Vidaurre_2025_table_3:row2:col1', 'Sánchez-Vidaurre_2025_table_3:row2:col3', 'Sánchez-Vidaurre_2025_table_3:row2:col4'] |
| C5_unit_missing_Q61 | fail | [length] ** 3 |  | ['pharmaceutics-17-01146-t004:row8:col1', 'pharmaceutics-17-01146-t004:row8:col3', 'pharmaceutics-17-01146-t004:row8:col4'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 3.85 L/h | ['pharmaceutics-17-01146-t004:row5:col1', 'pharmaceutics-17-01146-t004:row5:col3', 'pharmaceutics-17-01146-t004:row5:col4', 'Sánchez-Vidaurre_2025_table_3:row4:col1', 'Sánchez-Vidaurre_2025_table_3:row4:col3', 'Sánchez-Vidaurre_2025_table_3:row4:col4'] |
| C9_phys_window_Q27 | pass | clearance within physiological range | 0.00513 L/h | ['pharmaceutics-17-01146-t004:row4:col1', 'pharmaceutics-17-01146-t004:row4:col3', 'pharmaceutics-17-01146-t004:row4:col4', 'Sánchez-Vidaurre_2025_table_3:row3:col1', 'Sánchez-Vidaurre_2025_table_3:row3:col3', 'Sánchez-Vidaurre_2025_table_3:row3:col4'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 9.33 L | ['pharmaceutics-17-01146-t004:row3:col1', 'pharmaceutics-17-01146-t004:row3:col3', 'pharmaceutics-17-01146-t004:row3:col4', 'Sánchez-Vidaurre_2025_table_3:row2:col1', 'Sánchez-Vidaurre_2025_table_3:row2:col3', 'Sánchez-Vidaurre_2025_table_3:row2:col4'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdenosumab%5D%20Denosumab_SnchezVidaurre2025_reference&amp;body=Drug%3A%20denosumab%0ARecord%3A%20Denosumab_SnchezVidaurre2025_reference%0APaper%3A%20S%C3%A1nchez-Vidaurre_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_denosumab%2FDenosumab_SnchezVidaurre2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 03:16 UTC</sub>
