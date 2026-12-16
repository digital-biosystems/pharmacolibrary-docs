<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Hemoglobin&quot;,&quot;href&quot;:&quot;drugs/drug_hemoglobin/&quot;},{&quot;label&quot;:&quot;Czock_2022 \u00b7 parameter_value_normal&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Hemoglobin_Aldaz2023_reference&quot;,&quot;label&quot;:&quot;Aldaz_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_hemoglobin/Hemoglobin_Aldaz2023_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Hemoglobin — `Hemoglobin_Czock2022_parameter_value_normal`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Hemoglobin" model-id="Hemoglobin_Czock2022_parameter_value_normal" status="needs_review" stale="false" population="healthy volunteers and CKD patients" measured-compound="roxadustat" parameterization="apparent" topology="1C"></div>

## Citation
Czock D, Keller F. Clinical Pharmacokinetics and Pharmacodynamics of Roxadustat. Clinical pharmacokinetics 61(3):347–362 (2022).
  ·  DOI: [10.1007/s40262-021-01095-x](https://doi.org/10.1007/s40262-021-01095-x)

## Population and dosing

**Population:** healthy volunteers and CKD patients · condition chronic kidney disease · age group mixed.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CL/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="tmax_roxadustat t1_2z_roxadustat t1_2_roxadustat fu_roxadustat cl_f_roxadustat"></div>

| label | parameter | value | unit |
|---|---|---|---|
| tpeak E1 = tpeak EPO | tmax | 8 | h |
| TED50 = t1/2 EPO | t1/2z | 10 | h |
| t½ or t½α and t½ß (h) | t1/2α | 15.7 | h |
| fu (%) | fu | 0.94 | % |
| CL/F (L/h) | CL/F | 2.29 | L/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_hemoglobin/Hemoglobin_Czock2022_parameter_value_normal/Hemoglobin_Czock2022_parameter_value_normal_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.833). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of auec1 epo: this record has none, the second reading none; it also differs on 1 more field. That field does not shape the model.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| tpeak E1 = tpeak EPO | `Q56` · tmax | 8 | h | 2.88e+04 | s | h | llm_confirmed (0.6) | Czock_2022_table_p4_1:row26:col3, Czock_2022_table_p4_1:row27:col3 |
| TED50 = t1/2 EPO | `Q57` · t1/2z | 10 | h | 3.6e+04 | s | h | llm_confirmed (0.6) | Czock_2022_table_p4_1:row31:col3, Czock_2022_table_p4_1:row32:col3, Czock_2022_table_p4_1:row33:col3 |
| t½ or t½α and t½ß (h) | `Q59` · t1/2α | 15.7 | h | 5.652e+04 | s | h | half_life_rule (0.95) | Czock_2022_table_1:row6:col9, Czock_2022_table_1:row14:col9, Czock_2022_table_1:row15:col9 |
| fu (%) | `Q46` · fu | 0.94 | % | 0.0094 |  | % | exact (1) | Czock_2022_table_1:row6:col11 |
| CL/F (L/h) | `Q27` · CL/F | 2.29 | L/h | 6.361e-07 | m3/s | l/h | exact (1) | Czock_2022_table_1:row14:col7, Czock_2022_table_1:row15:col7 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| Kinetics Cmax ROXA | Q32 | llm_confirmed |
| CE05 EPO = Cthreshold ROXA | Q900 | llm |
| AUEC1 EPO | Q17 | llm |

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q32 ('Dynamics E1 peak = Cpeak EPO', value None) — already have one for this compound
- dropped PD-category row 'CE50 = roxadustat concentration producing half-maximum E1 EPO = 150 IU/L' → Q321 (EC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Czock_2022_table_p4_1:row29:col3', 'Czock_2022_table_p4_1:row30:col3'])
- dropped PD-category row 'Hill coefficient' → Q325 (Hill, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Czock_2022_table_p4_1:row34:col3'])
- dropped duplicate Q56 ('tmax (h)', value '2') — already have one for this compound
- unit_dimension_mismatch: 'AUC (h·ng/mL per mg)' → Q88 (unit '[time] / [length] ** 3' vs ontology '[mass] * [time] / [length] ** 3') — route to review
- 'AUC (h·ng/mL per mg)' left out of the parameters: its unit 'h·ng/mL per mg' cannot be Q88 (AUC) — see dimension_conflicts
- unit_dimension_mismatch: 'Cmax (ng/mL per mg)' → Q32 (unit '1 / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- 'Cmax (ng/mL per mg)' left out of the parameters: its unit 'ng/mL per mg' cannot be Q32 (Cmax) — see dimension_conflicts
- implicit units: 'tpeak E1 = tpeak EPO' → h (from the popPK convention: "While the text states 'This peak occurs 8–10 h (time to peak concentration (tpeak))', the specific parameter value 8 in ")
- implicit units: 'TED50 = t1/2 EPO' → h (from the popPK convention: "The parameter is defined as t1/2 EPO (half-life). The text notes 'effect bisection time at 10–17 h, corresponding to EPO")
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=roxadustat
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- population split: 'parameter value normal' subgroup of Czock_2022 (paper reports 10 populations: eskd, healthy, healthy, fasting, healthy, fed, healthy, sca, liver cirrhosis cp b, parameter value failure, parameter value normal, roxadustat dose (mg/kg), severe renal impairment)

**Extraction notes:**
- table Czock_2022_table_p4_1: unbound_uncertainty
- table Czock_2022_table_1: unparsed_numeric_cell
- transposed table Czock_2022_table_1: logical view retains original source coordinates
- companion parameter table 1 transcribed (114 record(s))
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.833 (10/12 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[auec1 epo]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ce05 epo = cthreshold roxa]` |  |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Czock_2022_table_1:row14:col7', 'Czock_2022_table_1:row15:col7'] |
| C5_dimension_Q56 | pass | [time] |  | ['Czock_2022_table_p4_1:row26:col3', 'Czock_2022_table_p4_1:row27:col3'] |
| C5_dimension_Q57 | pass | [time] |  | ['Czock_2022_table_p4_1:row31:col3', 'Czock_2022_table_p4_1:row32:col3', 'Czock_2022_table_p4_1:row33:col3'] |
| C5_dimension_Q59 | pass | [time] |  | ['Czock_2022_table_1:row6:col9', 'Czock_2022_table_1:row14:col9', 'Czock_2022_table_1:row15:col9'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 2.29 L/h | ['Czock_2022_table_1:row14:col7', 'Czock_2022_table_1:row15:col7'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhemoglobin%5D%20Hemoglobin_Czock2022_parameter_value_normal&amp;body=Drug%3A%20hemoglobin%0ARecord%3A%20Hemoglobin_Czock2022_parameter_value_normal%0APaper%3A%20Czock_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_hemoglobin%2FHemoglobin_Czock2022_parameter_value_normal%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 12:53 UTC</sub>
