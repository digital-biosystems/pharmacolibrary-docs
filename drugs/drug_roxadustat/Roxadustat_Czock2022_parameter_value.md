<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B03X&quot;,&quot;href&quot;:&quot;atc/B03X.md&quot;},{&quot;label&quot;:&quot;roxadustat&quot;,&quot;href&quot;:&quot;drugs/drug_roxadustat/&quot;},{&quot;label&quot;:&quot;Czock_2022 \u00b7 parameter_value&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Roxadustat_Takada2022v2_reference&quot;,&quot;label&quot;:&quot;Takada_2022_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_roxadustat/Roxadustat_Takada2022v2_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# roxadustat — `Roxadustat_Czock2022_parameter_value`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> AUC has no unit.

<div class="pk-model-meta" hidden drug="roxadustat" model-id="Roxadustat_Czock2022_parameter_value" status="needs_review" stale="false" population="healthy volunteers, adults with chronic kidney disease" measured-compound="roxadustat" parameterization="apparent" topology="1C"></div>

## Citation
Czock D, Keller F. Clinical Pharmacokinetics and Pharmacodynamics of Roxadustat. Clinical pharmacokinetics 61(3):347–362 (2022).
  ·  DOI: [10.1007/s40262-021-01095-x](https://doi.org/10.1007/s40262-021-01095-x)

## Population and dosing

**Population:** healthy volunteers, adults with chronic kidney disease · condition healthy, chronic kidney disease · age group adult.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="tmax_roxadustat auc_roxadustat cl_f_roxadustat t1_2z_roxadustat fu_roxadustat v_f_roxadustat"></div>

| label | parameter | value | unit |
|---|---|---|---|
| tpeak E1 = tpeak EPO | tmax | 9 | h |
| AUC (h·ng/mL per mg) | AUC | 480 | h·ng/mL per mg |
| CL/F (L/h) | CL/F | 2.29 | L/h |
| t½ or t½α and t½ß (h) | t1/2z | 15.7 | h |
| fu (%) | fu | 0.94 | h |
| Vd/F | V/F | 39.0 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_roxadustat/Roxadustat_Czock2022_parameter_value/Roxadustat_Czock2022_parameter_value_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.6). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**AUC has no unit.**

Without a unit the value cannot be converted, so the model cannot use it. A reported unit could not be converted (AUC and fu), so that value has no SI equivalent. Extracted — roxadustat: tmax 9 h, AUC 480 h·ng/mL per mg, CL/F 2.29 L/h, t1/2z 15.7 h, fu 0.94 h, V/F 39 L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of auc: this record has 480, the second reading none; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| tpeak E1 = tpeak EPO | `Q56` · tmax | 9 | h | 3.24e+04 | s | h | llm_confirmed (0.6) | Tab2:row19:col3 |
| AUC (h·ng/mL per mg) | `Q88` · AUC | 480 | h·ng/mL per mg |  |  | (h·ng)/(ml·permg) | exact (1) | Czock_2022_table_1:row2:col15, Czock_2022_table_1:row2:col16 |
| CL/F (L/h) | `Q27` · CL/F | 2.29 | L/h | 6.361e-07 | m3/s | l/h | exact (1) | Czock_2022_table_1:row6:col15, Czock_2022_table_1:row6:col16 |
| t½ or t½α and t½ß (h) | `Q57` · t1/2z | 15.7 | h | 5.652e+04 | s | h | llm (0.6) | Czock_2022_table_1:row8:col7, Czock_2022_table_1:row8:col15, Czock_2022_table_1:row8:col16 |
| fu (%) | `Q46` · fu | 0.94 | h |  |  | h | exact (1) | Czock_2022_table_1:row10:col7 |
| Vd/F | `Q76` · V/F | 39.0 | L | 0.039 | m3 | L | review_gapfill (0.7) | Czock_2022:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| Kinetics Cmax ROXA | Q32 | llm_confirmed |
| AUEC1 EPO | Q17 | llm |

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q32 ('Dynamics E1 peak = Cpeak EPO', value None) — already have one for this compound
- dropped PD-category row 'CE50 = roxadustat concentration producing half-maximum E1 EPO = 150 IU/L' → Q321 (EC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Tab2:row24:col3'])
- dropped PD-category row 'TED50 = t½ EPO' → Q321 (EC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Tab2:row26:col3', 'Tab2:row26:col4'])
- dropped PD-category row 'Hill coefficient' → Q325 (Hill, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Tab2:row29:col3'])
- dropped unlinked row (NIL): 'CE05 EPO = Cthreshold ROXA' — extend the ontology if this is a real PK parameter (source ['Tab2:row30:col3'])
- dropped unlinked row (NIL): 'Dose' — extend the ontology if this is a real PK parameter (source ['Czock_2022_table_1:row1:col7'])
- unit_dimension_unknown: 'h·ng/mL per mg' (AUC)
- unit_dimension_unknown: 'ng/mL per mg' (Cmax)
- dropped duplicate Q32 ('Cmax (ng/mL per mg)', value '65') — already have one for this compound
- implicit units: 'tpeak E1 = tpeak EPO' → h (from the popPK convention: "The parameter is time to peak concentration (tpeak). While the table footer defines it as 'time', standard convention fo")
- implicit units: 'AUC (h·ng/mL per mg)' — the LLM proposed 'h·ng/mL per mg', whose dimension does not fit Q88; left unset
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=roxadustat
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- population split: 'parameter value' subgroup of Czock_2022 (paper reports 5 populations: eskd, healthy, liver cirrhosis cp b, parameter value, severe renal impairment)
- gap-filled Q76 (V/F) from Czock_2022's review values (primary lacked it)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- unparsed cell Tab2:row3:col5 = 'Yu [71]'
- unparsed cell Tab2:row5:col3 = 'Shibata [63]'
- unparsed cell Tab2:row6:col4 = 'Yu [71]'
- unparsed cell Tab2:row9:col5 = 'Yu [71]'
- unparsed cell Tab2:row12:col3 = 'Groenendaal [29]'
- unparsed cell Tab2:row14:col4 = 'Yu [71]'
- unparsed cell Tab2:row17:col4 = 'Yu [71]'
- unparsed cell Tab2:row19:col5 = 'Besarab [8]'
- unparsed cell Tab2:row21:col3 = 'Groenendaal [26]'
- unparsed cell Tab2:row22:col2 = 'Groenendaal [29]'
- unparsed cell Tab2:row23:col3 = 'Provenzano [56]'
- unparsed cell Tab2:row24:col5 = 'Portolés [52]'
- unparsed cell Tab2:row26:col5 = 'Graphical analysis, Fig. 3'
- unparsed cell Tab2:row31:col5 = 'Provenzano [56]'
- unparsed cell Tab2:row32:col3 = 'Groenendaal [26]'
- unparsed cell Tab2:row33:col2 = 'Groenendaal [26]'
- unparsed cell Tab2:row34:col3 = 'Provenzano [56]'
- unparsed cell Tab2:row35:col4 = 'Yu [71]'
- transposed table Czock_2022_table_1: parameters were across the columns, populations/subgroups down the first column — transposed for parsing
- unparsed cell Czock_2022_table_1:row1:col1 = '100 mg, SD'
- unparsed cell Czock_2022_table_1:row1:col2 = '100 mg, SD'
- unparsed cell Czock_2022_table_1:row1:col3 = '100 mg, SD'
- unparsed cell Czock_2022_table_1:row1:col4 = '100 mg, SD'
- unparsed cell Czock_2022_table_1:row1:col5 = '100 mg, SD'
- unparsed cell Czock_2022_table_1:row1:col11 = '200 mg, SS'
- unparsed cell Czock_2022_table_1:row1:col12 = '100 mg, SD'
- unparsed cell Czock_2022_table_1:row1:col13 = '100 mg, SD'
- unparsed cell Czock_2022_table_1:row1:col14 = '200 mg, SD'
- unparsed cell Czock_2022_table_1:row1:col15 = '200 mg, SD'
- unparsed cell Czock_2022_table_1:row1:col16 = '200 mg, SD'
- unparsed cell Czock_2022_table_1:row1:col17 = '200 mg, SD'
- unparsed cell Czock_2022_table_1:row1:col18 = '200 mg, SD'
- unparsed cell Czock_2022_table_1:row1:col19 = '100 mg, SD'
- unparsed cell Czock_2022_table_1:row1:col20 = '100 mg, SD'
- unparsed cell Czock_2022_table_1:row1:col21 = '100 mg, SD'
- unparsed cell Czock_2022_table_1:row1:col22 = '100 mg, SD'
- unparsed cell Czock_2022_table_1:row1:col23 = '100 mg, SD'
- unparsed cell Czock_2022_table_1:row1:col24 = '100 mg, SD'
- unparsed cell Czock_2022_table_1:row2:col6 = '729 ± 381b'
- unparsed cell Czock_2022_table_1:row2:col7 = '629 ± 306b'
- unparsed cell Czock_2022_table_1:row3:col6 = '74 ± 27b'
- unparsed cell Czock_2022_table_1:row3:col7 = '59 ± 25b'
- unparsed cell Czock_2022_table_1:row6:col1 = '2.01a'
- unparsed cell Czock_2022_table_1:row6:col2 = '1.57a'
- unparsed cell Czock_2022_table_1:row6:col6 = '1.85 ± 1.01b'
- unparsed cell Czock_2022_table_1:row6:col7 = '2.48 ±2.52b'
- unparsed cell Czock_2022_table_1:row6:col9 = '1.36a'
- unparsed cell Czock_2022_table_1:row6:col11 = '2.26a'
- unparsed cell Czock_2022_table_1:row6:col12 = '2.65a'
- unparsed cell Czock_2022_table_1:row6:col13 = '2.52a'
- unparsed cell Czock_2022_table_1:row7:col1 = '37a'
- unparsed cell Czock_2022_table_1:row7:col2 = '33a'
- unparsed cell Czock_2022_table_1:row7:col6 = '53 ± 39b'
- unparsed cell Czock_2022_table_1:row7:col7 = '52 ± 45b'
- unparsed cell Czock_2022_table_1:row7:col8 = '61a'
- unparsed cell Czock_2022_table_1:row7:col9 = '72a'
- unparsed cell Czock_2022_table_1:row7:col10 = '26a'
- unparsed cell Czock_2022_table_1:row7:col11 = '31a'
- unparsed cell Czock_2022_table_1:row7:col12 = '49a'
- unparsed cell Czock_2022_table_1:row7:col13 = '48a'
- unparsed cell Czock_2022_table_1:row7:col14 = '30a'
- unparsed cell Czock_2022_table_1:row7:col15 = '36a'
- unparsed cell Czock_2022_table_1:row7:col16 = '34a'
- unparsed cell Czock_2022_table_1:row7:col17 = '130a'
- unparsed cell Czock_2022_table_1:row7:col18 = '65a'
- unparsed cell Czock_2022_table_1:row7:col19 = '22a'
- unparsed cell Czock_2022_table_1:row7:col20 = '22a'
- unparsed cell Czock_2022_table_1:row7:col21 = '22a'
- unparsed cell Czock_2022_table_1:row7:col22 = '22a'
- unparsed cell Czock_2022_table_1:row8:col1 = '12.6 (10.2–16.8)'
- unparsed cell Czock_2022_table_1:row8:col2 = '14.7 (10.0–30.1)'
- unparsed cell Czock_2022_table_1:row8:col8 = '7.5 and 38.5a'
- unparsed cell Czock_2022_table_1:row8:col9 = '6.3 and 36.7a'
- unparsed cell Czock_2022_table_1:row8:col10 = '8.3 and 19.8a'
- companion parameter table 1 transcribed (93 record(s))
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.6 (9/15 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[auc]` | 480 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[auec1 epo].parameter_id` | Q17 | Q88 | mismatch |
| `gpt-oss-120b` | `parameters[dose]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1⁄2 or t1⁄2α and t1⁄2ß]` | 15.7 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ted50 = t1⁄2 epo]` |  | 10 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vd/f]` | 39.0 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | pass |  |  |  |  |  |
| C1_half_life_beta | pass | 11.8 | 11.8 | 1 | 0.25 | reported t½β |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  |  |  | ['Czock_2022_table_1:row6:col15', 'Czock_2022_table_1:row6:col16'] |
| C5_dimension_Q56 | pass | [time] |  |  |  | ['Tab2:row19:col3'] |
| C5_dimension_Q57 | pass | [time] |  |  |  | ['Czock_2022_table_1:row8:col7', 'Czock_2022_table_1:row8:col15', 'Czock_2022_table_1:row8:col16'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  |  |  | ['Czock_2022:review'] |
| C5_unit_missing_Q88 | fail | [mass] * [time] / [length] ** 3 | h·ng/mL per mg |  |  | ['Czock_2022_table_1:row2:col15', 'Czock_2022_table_1:row2:col16'] |
| C7_apparent_coherence | pass |  |  |  |  |  |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 2.29 L/h |  |  | ['Czock_2022_table_1:row6:col15', 'Czock_2022_table_1:row6:col16'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 39 L |  |  | ['Czock_2022:review'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_roxadustat/Roxadustat_Czock2022_parameter_value/Roxadustat_Czock2022_parameter_value_modelica.zip" download>Roxadustat_Czock2022_parameter_value_modelica.zip</a> <span class="pk-size">(5.1 kB)</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><a href="drugs/drug_roxadustat/Roxadustat_Czock2022_parameter_value/Roxadustat_Czock2022_parameter_value_fmi.zip" download>Roxadustat_Czock2022_parameter_value_fmi.zip</a> <span class="pk-size">(4.3 kB)</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_roxadustat/Roxadustat_Czock2022_parameter_value/Roxadustat_Czock2022_parameter_value_matlab.zip" download>Roxadustat_Czock2022_parameter_value_matlab.zip</a> <span class="pk-size">(3.5 kB)</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_roxadustat/Roxadustat_Czock2022_parameter_value/Roxadustat_Czock2022_parameter_value_matlab_simbio.zip" download>Roxadustat_Czock2022_parameter_value_matlab_simbio.zip</a> <span class="pk-size">(2.9 kB)</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_roxadustat/Roxadustat_Czock2022_parameter_value/Roxadustat_Czock2022_parameter_value_sbml.zip" download>Roxadustat_Czock2022_parameter_value_sbml.zip</a> <span class="pk-size">(2.7 kB)</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_roxadustat/Roxadustat_Czock2022_parameter_value/Roxadustat_Czock2022_parameter_value_cellml.zip" download>Roxadustat_Czock2022_parameter_value_cellml.zip</a> <span class="pk-size">(3.1 kB)</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
</div></div>

## How to cite

**Source paper** (the parameters are its): Czock D, Keller F. Clinical Pharmacokinetics and Pharmacodynamics of Roxadustat. Clinical pharmacokinetics 61(3):347–362 (2022). [doi:10.1007/s40262-021-01095-x](https://doi.org/10.1007/s40262-021-01095-x)

**This record:** Pharmacolibrary, model `Roxadustat_Czock2022_parameter_value`. <https://pharmacolibrary.github.io/#/drugs/drug_roxadustat/Roxadustat_Czock2022_parameter_value>

```bibtex
@misc{pharmacolibrary_RoxadustatCzock2022parametervalue,
  title  = {{Pharmacolibrary model Roxadustat_Czock2022_parameter_value}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_roxadustat/Roxadustat_Czock2022_parameter_value},
  note   = {Parameters from doi:10.1007/s40262-021-01095-x},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. [Report a problem with this record](https://github.com/pharmacolibrary/pharmacolibrary.github.io/issues/new?title=%5Broxadustat%5D%20Roxadustat_Czock2022_parameter_value&body=Drug%3A%20roxadustat%0ARecord%3A%20Roxadustat_Czock2022_parameter_value%0APaper%3A%20Czock_2022%0APage%3A%20https%3A//pharmacolibrary.github.io/%23/drugs/drug_roxadustat/Roxadustat_Czock2022_parameter_value%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A)</sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 18:36 UTC</sub>
