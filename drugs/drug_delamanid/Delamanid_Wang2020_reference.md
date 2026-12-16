<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J04A&quot;,&quot;href&quot;:&quot;atc/J04A.md&quot;},{&quot;label&quot;:&quot;delamanid&quot;,&quot;href&quot;:&quot;drugs/drug_delamanid/&quot;},{&quot;label&quot;:&quot;Wang_2020 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Delamanid_Sawe2026_reference&quot;,&quot;label&quot;:&quot;Sawe_2026_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_delamanid/Delamanid_Sawe2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# delamanid — `Delamanid_Wang2020_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> T1/2ka  has no unit.

<div class="pk-model-meta" hidden drug="delamanid" model-id="Delamanid_Wang2020_reference" status="needs_review" stale="false" population="patients with pulmonary multidrug-resistant tuberculosis" measured-compound="delamanid" parameterization="apparent" topology="2C"></div>

## Citation
Wang X, Mallikaarjun S, Gibiansky E. Population Pharmacokinetic Analysis of Delamanid in Patients with Pulmonary Multidrug-Resistant Tuberculosis. Antimicrobial agents and chemotherapy 65(1) (2020).
  ·  DOI: [10.1128/AAC.01202-20](https://doi.org/10.1128/AAC.01202-20)

## Population and dosing

**Population:** patients with pulmonary multidrug-resistant tuberculosis · condition multidrug-resistant tuberculosis · age group adult · n = 744.

**Dosing:** 100, 200, 250, 300 mg, oral, multiple, every 12 h.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** CL/F, Q/F, V2/F, V3/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 10 extracted, plus 3 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_delamanid v2_f_delamanid q_f_delamanid v3_f_delamanid t1_2ka_delamanid tlag_delamanid f_1_pm_delamanid v_delamanid v3_delamanid fg_delamanid cl_delamanid theta_q49_pm_delamanid theta_tlag_pm_delamanid"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL/F (liters/h) | CL/F | 1 | liters/h |
| V 2 /F (liters) | V2/F | 2 | liters |
| Q/F (liters/h) | Q/F | 3 | liters/h |
| V 3 /F (liters) | V3/F | 4 | liters |
| K a,AM (1/h) | t1/2ka | 5 |  |
| LAG AM (h) | tlag | 6 | h |
| f_1_pm | f_1_pm | 11 |  |
| V 2 , V 3,WT | V | 13 | L |
| V 3,SEX | V3 | 14 | L |
| F 1,NEAsian | FG | 15 |  |
| CL ALBϽ3.4 | CL | 17 | L/h |
| theta_q49_pm | theta_q49_pm | 9 |  |
| theta_tlag_pm | theta_tlag_pm | 10 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_delamanid/Delamanid_Wang2020_reference/Delamanid_Wang2020_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.211). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**T1/2ka  has no unit.**

Without a unit the value cannot be converted, so the model cannot use it. Extracted — delamanid: CL/F 1 liters/h, V2/F 2 liters, Q/F 3 liters/h, V3/F 4 liters, t1/2ka 5, tlag 6 h, V 13 L, V3 14 L, … (+2).

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of c max: this record has none, the second reading 333; it also differs on 14 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL/F (liters/h) | `Q27` · CL/F | 1 | liters/h | 2.778e-07 | m3/s | l/h | exact (1) | tab_3:row2:col1, tab_3:row2:col3 |
| V 2 /F (liters) | `Q82` · V2/F | 2 | liters | 0.002 | m3 | l | space_fold (0.95) | tab_3:row3:col1, tab_3:row3:col3 |
| Q/F (liters/h) | `Q69` · Q/F | 3 | liters/h | 8.333e-07 | m3/s | l/h | exact (1) | tab_3:row4:col1, tab_3:row4:col3 |
| V 3 /F (liters) | `Q78` · V3/F | 4 | liters | 0.004 | m3 | l | space_fold (0.95) | tab_3:row5:col1, tab_3:row5:col3 |
| K a,AM (1/h) | `Q95` · t1/2ka | 5 |  |  |  |  | llm (0.6) | tab_3:row6:col1, tab_3:row6:col3 |
| LAG AM (h) | `Q83` · tlag | 6 | h | 2.16e+04 | s | h | llm (0.6) | tab_3:row7:col1, tab_3:row7:col3 |
| f_1_pm | `Q900` · f_1_pm | 11 |  |  |  |  |  | tab_3:row12:col3, tab_3:row12:col5 |
| V 2 , V 3,WT | `Q61` · V | 13 | L | 0.013 | m3 | L | llm (0.6) | tab_3:row14:col2, tab_3:row14:col4 |
| V 3,SEX | `Q77` · V3 | 14 | L | 0.014 | m3 | L | llm (0.6) | tab_3:row15:col3, tab_3:row15:col5 |
| F 1,NEAsian | `Q41` · FG | 15 |  |  |  |  | llm (0.6) | tab_3:row16:col2, tab_3:row16:col4 |
| CL ALBϽ3.4 | `Q22` · CL | 17 | L/h | 4.722e-06 | m3/s | L/h | llm_confirmed (0.6) | tab_3:row18:col2, tab_3:row18:col4 |
| theta_q49_pm | `Q900` · theta_q49_pm | 9 |  |  |  |  |  | tab_3:row10:col1, tab_3:row10:col3 |
| theta_tlag_pm | `Q900` · theta_tlag_pm | 10 |  |  |  |  |  | tab_3:row11:col1, tab_3:row11:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'variability' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'F 1, 200 mg' — extend the ontology if this is a real PK parameter (source ['tab_3:row8:col2', 'tab_3:row8:col4'])
- dropped unlinked row (NIL): 'F 1, Ͼ200mg' — extend the ontology if this is a real PK parameter (source ['tab_3:row9:col1', 'tab_3:row9:col3'])
- covariate level 'F 1,PM' → Q900:f_1_pm = 11 (linear_fractional on Q27)
- dropped unlinked row (NIL): 'F 1,out' — extend the ontology if this is a real PK parameter (source ['tab_3:row13:col3', 'tab_3:row13:col5'])
- dropped unlinked row (NIL): 'F 1,SEAsian' — extend the ontology if this is a real PK parameter (source ['tab_3:row17:col3', 'tab_3:row17:col5'])
- dropped unlinked row (NIL): 'pr 2' — extend the ontology if this is a real PK parameter (source ['tab_3:row20:col5', 'tab_3:row20:col7'])
- dropped unlinked row (NIL): 'pr,7208 2' — extend the ontology if this is a real PK parameter (source ['tab_3:row21:col5', 'tab_3:row21:col7'])
- dropped unlinked row (NIL): 'add,9213 2' — extend the ontology if this is a real PK parameter (source ['tab_3:row22:col4', 'tab_3:row22:col6', 'tab_3:row22:col7'])
- routed 'add 2 (ng/ml)²' → Q317 (add_error) to residual_error — variability estimate, not a structural parameter
- covariate effect for Q49 has no base parameter row (kept as unattached equation-variable)
- implicit units: 'V 2 , V 3,WT' → L (from the popPK convention: 'V2 and V3 are volumes of distribution. In population PK models, volumes are standardly expressed in liters (L). The valu')
- implicit units: 'V 3,SEX' → L (from the popPK convention: 'V3 is the volume of distribution of the second peripheral compartment. Volumes are standardly expressed in liters (L). T')
- implicit units: 'CL ALBϽ3.4' → L/h (from the popPK convention: 'CL (Clearance) is standardly expressed in L/h for oral PK modeling. The value 17 is consistent with a clearance rate in ')
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=delamanid
- structure disagreement: deterministic 2C vs LLM 3C — review compartment count

**Extraction notes:**
- unparsed cell tab_3:row2:col2 = '37.1 (35.8-38.4)'
- unparsed cell tab_3:row2:col4 = '37.2 (35.2-39.5)'
- unparsed cell tab_3:row3:col2 = '655 (604-707)'
- unparsed cell tab_3:row3:col4 = '660 (609-780)'
- unparsed cell tab_3:row4:col2 = '104 (90.1-117)'
- unparsed cell tab_3:row4:col4 = '105 (92.9-137)'
- unparsed cell tab_3:row5:col2 = '870 (792-948)'
- unparsed cell tab_3:row5:col4 = '869 (785-982)'
- unparsed cell tab_3:row6:col2 = '0.397 (0.348-0.447)'
- unparsed cell tab_3:row6:col4 = '0.409 (0.364-0.89)'
- unparsed cell tab_3:row7:col2 = '0.825 (0.814-0.837)'
- unparsed cell tab_3:row7:col4 = '0.826 (0.791-1.58)'
- unparsed cell tab_3:row8:col3 = '0.760 (0.749-0.772)'
- unparsed cell tab_3:row8:col5 = '0.761 (0.734-0.791)'
- unparsed cell tab_3:row9:col2 = '0.580 (0.483-0.676)'
- unparsed cell tab_3:row9:col4 = '0.578 (0.498-0.675)'
- unparsed cell tab_3:row10:col2 = '0.248 (0.215-0.281)'
- unparsed cell tab_3:row10:col4 = '0.251 (0.232-0.293)'
- unparsed cell tab_3:row11:col2 = '1.38 (1.3-1.45)'
- unparsed cell tab_3:row11:col4 = '1.38 (1.31-1.44)'
- unparsed cell tab_3:row12:col4 = '1.26 (1.22-1.29)'
- unparsed cell tab_3:row12:col6 = '1.26 (1.19-1.34)'
- unparsed cell tab_3:row13:col4 = '1.09 (1.08-1.10)'
- unparsed cell tab_3:row13:col6 = '1.09 (1.05-1.13)'
- unparsed cell tab_3:row14:col3 = '0.316 (0.162-0.47)'
- unparsed cell tab_3:row14:col5 = '0.318 (0.0742-0.489)'
- unparsed cell tab_3:row15:col4 = '1.65 (1.45-1.85)'
- unparsed cell tab_3:row15:col6 = '1.66 (1.43-1.86)'
- unparsed cell tab_3:row16:col3 = '1.53 (1.43-1.63)'
- unparsed cell tab_3:row16:col5 = '1.53 (1.44-1.63)'
- unparsed cell tab_3:row17:col4 = '1.40 (1.32-1.48)'
- unparsed cell tab_3:row17:col6 = '1.40 (1.34-1.47)'
- unparsed cell tab_3:row18:col3 = 'Ϫ0.892 (Ϫ1.03 to Ϫ0.756)'
- unparsed cell tab_3:row18:col5 = 'Ϫ0.899 (Ϫ1.22 to Ϫ0.583)'
- unparsed cell tab_3:row20:col3 = '⌺(1,1)'
- unparsed cell tab_3:row20:col4 = '0.0715 (0.0706-0.0724)'
- unparsed cell tab_3:row20:col6 = '0.0709 (0.0652-0.0762)'
- unparsed cell tab_3:row21:col3 = '⌺(2,2)'
- unparsed cell tab_3:row21:col4 = '0.174 (0.163-0.186)'
- unparsed cell tab_3:row21:col6 = '0.176 (0.15-0.204)'
- unparsed cell tab_3:row22:col2 = '⌺(3,3)'
- unparsed cell tab_3:row22:col3 = '1,950 (1880-2020)'
- unparsed cell tab_3:row22:col5 = '1,950 (1650-2290)'
- unparsed cell tab_3:row23:col1 = '⌺(4,4)'
- unparsed cell tab_3:row23:col2 = '2.39 (2.05-2.73)'
- unparsed cell tab_3:row23:col4 = '2.38 (0.399-6.86)'
- LLM selected parameter table(s) 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.211 (4/19 fields) | 15 |

<details><summary>15 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[c max]` |  | 333 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl albͻ3.4]` | 17 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl/f].covariate_forms` | ['linear_fractional'] | [] | mismatch |
| `gpt-oss-120b` | `parameters[cl/f].value` | 1 | 23.7 | mismatch |
| `gpt-oss-120b` | `parameters[f 1,neasian]` | 15 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[f_1_pm]` | 11 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[k a,am]` | 5 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[lag am]` | 6 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[q/f].value` | 3 | 71.9 | mismatch |
| `gpt-oss-120b` | `parameters[theta_q49_pm]` | 9 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[theta_tlag_pm]` | 10 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v 2 , v 3,wt]` | 13 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v 2 /f]` | 2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v 3 /f]` | 4 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v 3,sex]` | 14 |  | only_one_extracted |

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
| C2_reference | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['tab_3:row18:col2', 'tab_3:row18:col4'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['tab_3:row2:col1', 'tab_3:row2:col3'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['tab_3:row14:col2', 'tab_3:row14:col4'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['tab_3:row4:col1', 'tab_3:row4:col3'] |
| C5_dimension_Q77 | pass | [length] ** 3 |  | ['tab_3:row15:col3', 'tab_3:row15:col5'] |
| C5_dimension_Q78 | pass | [length] ** 3 |  | ['tab_3:row5:col1', 'tab_3:row5:col3'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['tab_3:row3:col1', 'tab_3:row3:col3'] |
| C5_dimension_Q83 | pass | [time] |  | ['tab_3:row7:col1', 'tab_3:row7:col3'] |
| C5_unit_missing_Q95 | fail | [time] |  | ['tab_3:row6:col1', 'tab_3:row6:col3'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 17 L/h | ['tab_3:row18:col2', 'tab_3:row18:col4'] |
| C9_phys_window_Q27 | pass | clearance within physiological range | 1 L/h | ['tab_3:row2:col1', 'tab_3:row2:col3'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 13 L | ['tab_3:row14:col2', 'tab_3:row14:col4'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 2 L | ['tab_3:row3:col1', 'tab_3:row3:col3'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdelamanid%5D%20Delamanid_Wang2020_reference&amp;body=Drug%3A%20delamanid%0ARecord%3A%20Delamanid_Wang2020_reference%0APaper%3A%20Wang_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_delamanid%2FDelamanid_Wang2020_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 12:43 UTC</sub>
