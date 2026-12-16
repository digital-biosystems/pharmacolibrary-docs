<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D11A&quot;,&quot;href&quot;:&quot;atc/D11A.md&quot;},{&quot;label&quot;:&quot;eflornithine&quot;,&quot;href&quot;:&quot;drugs/drug_eflornithine/&quot;},{&quot;label&quot;:&quot;Jansson_2008 \u00b7 value_for_d_eflornithine&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Eflornithine_Jansson2008_l_eflornithine_estimate_rse&quot;,&quot;label&quot;:&quot;Jansson_2008_l_eflornithine_estimate_rse&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_eflornithine/Eflornithine_Jansson2008_l_eflornithine_estimate_rse.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Eflornithine_Jansson2008_value_for_d_eflornithine&quot;,&quot;label&quot;:&quot;Jansson_2008_value_for_d_eflornithine&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_eflornithine/Eflornithine_Jansson2008_value_for_d_eflornithine.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Eflornithine_Jansson2008_value_for_l_eflornithine&quot;,&quot;label&quot;:&quot;Jansson_2008_value_for_l_eflornithine&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_eflornithine/Eflornithine_Jansson2008_value_for_l_eflornithine.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Eflornithine_Jansson2008_value_for_r_eflornithine_estimate_r&quot;,&quot;label&quot;:&quot;Jansson_2008_value_for_r_eflornithine_estimate_rse_iiv_rse&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_eflornithine/Eflornithine_Jansson2008_value_for_r_eflornithine_estimate_r.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Eflornithine_Boberg2025_reference&quot;,&quot;label&quot;:&quot;Boberg_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_eflornithine/Eflornithine_Boberg2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# eflornithine — `Eflornithine_Jansson2008_value_for_d_eflornithine`

> ## <span class="pk-badge pk-badge--blue">Simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<div class="pk-model-meta" hidden drug="eflornithine" model-id="Eflornithine_Jansson2008_value_for_d_eflornithine" status="simulated" stale="false" population="male Sprague-Dawley rats" measured-compound="eflornithine" parameterization="mechanistic" topology="2C"></div>

## Citation
Jansson R, Malm M, Roth C, Ashton M. Enantioselective and nonlinear intestinal absorption of eflornithine in the rat. Antimicrobial agents and chemotherapy 52(8):2842–2848 (2008).
  ·  DOI: [10.1128/AAC.00050-08](https://doi.org/10.1128/AAC.00050-08)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** male Sprague-Dawley rats · condition healthy · age group adult.

**Dosing:** 26250, 52500, 70000, 105000, 140000, 210000 mg, oral, iv, single.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_eflornithine/Eflornithine_Jansson2008_value_for_d_eflornithine/Eflornithine_Jansson2008_value_for_d_eflornithine.svg" alt="Eflornithine_Jansson2008_value_for_d_eflornithine diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="tmax_eflornithine fab_eflornithine cl_eflornithine v1_eflornithine q_eflornithine v2_eflornithine kabs_eflornithine tlag_eflornithine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| T max (mol/min/kg of body wt) | tmax | 14.5 | h |
| F (%) at 750 to 2,000 mg/kg of body wt | Fab | 62.3 |  |
| CL (ml/min/kg of body wt) | CL | 12.6 | ml/min/kg |
| V central (liters/kg of body wt) | V1 | 0.401 | L/kg |
| Q (ml/min/kg of body wt) | Q | 1.2 | ml/min/kg |
| V peripheral (liters/kg of body wt) | V2 | 0.446 | L/kg |
| K a (h -1 ) | kabs | 1.16 | h -1 |
| T lag (h) | tlag | 0.447 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_eflornithine/Eflornithine_Jansson2008_value_for_d_eflornithine/Eflornithine_Jansson2008_value_for_d_eflornithine_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--blue">Simulated</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.846). Primary extraction retained.">cross-check: partial</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Simulated: every check that could be run on this record passed; no value reported in the paper was compared with the simulation.**

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of k a: this record has 1.16, the second reading none; it also differs on 1 more field. That field does not shape the model.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| T max (mol/min/kg of body wt) | `Q56` · tmax | 14.5 | h | 5.22e+04 | s | h | space_fold (0.95) | tab_2:row1:col4 |
| F (%) at 750 to 2,000 mg/kg of body wt | `Q40` · Fab | 62.3 |  |  |  |  | llm (0.6) | tab_2:row5:col4 |
| CL (ml/min/kg of body wt) | `Q22` · CL | 12.6 | ml/min/kg | 1.47e-05 | m3/s | L/h | exact (1) | Jansson_2008_table_2:row2:col4, Jansson_2008_table_2:row2:col5 |
| V central (liters/kg of body wt) | `Q63` · V1 | 0.401 | L/kg | 0.02807 | m3 | L | llm (0.6) | Jansson_2008_table_2:row3:col4 |
| Q (ml/min/kg of body wt) | `Q30` · Q | 1.2 | ml/min/kg | 1.4e-06 | m3/s | L/h | exact (1) | Jansson_2008_table_2:row4:col3 |
| V peripheral (liters/kg of body wt) | `Q64` · V2 | 0.446 | L/kg | 0.03122 | m3 | L | llm (0.6) | Jansson_2008_table_2:row5:col3 |
| K a (h -1 ) | `Q49` · kabs | 1.16 | h -1 | 0.0003222 | 1/s | 1/h | review_gapfill (0.7) | Boberg_2025:review |
| T lag (h) | `Q83` · tlag | 0.447 | h | 1609 | s | h | review_gapfill (0.7) | Boberg_2025:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_unknown: 'mol/min/kg of body wt' (tmax)
- dropped unlinked row (NIL): 'K t (mol/kg of body wt)' — extend the ontology if this is a real PK parameter (source ['tab_2:row2:col4'])
- unit_dimension_unknown: 'ml/min/kg of body wt' (CL)
- unit_dimension_unknown: 'liters/kg of body wt' (V1)
- unit_dimension_unknown: 'ml/min/kg of body wt' (Q)
- unit_dimension_unknown: 'liters/kg of body wt' (V2)
- implicit units: 'T max (mol/min/kg of body wt)' → h (from the popPK convention: 'The parameter is T_max (time to maximum concentration). Although the provided prompt text contains a likely OCR/labeling')
- implicit units: 'CL (ml/min/kg of body wt)' → ml/min/kg (from the paper text: "The abstract explicitly states: 'mean clearances of 14.5 and 12.6 ml/min/kg for L-and D-eflornithine, respectively'. The")
- implicit units: 'V central (liters/kg of body wt)' → L/kg (from the paper text: "While the table caption does not explicitly list units for the column, the prompt's parameter description for item 3 exp")
- implicit units: 'Q (ml/min/kg of body wt)' → ml/min/kg (from the paper text: "The prompt's parameter description for item 4 explicitly includes '(ml/min/kg of body wt)' in the parameter label line '")
- implicit units: 'V peripheral (liters/kg of body wt)' → L/kg (from the paper text: "The prompt's parameter description for item 5 explicitly includes '(liters/kg of body wt)' in the parameter label line '")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=eflornithine
- population split: 'value for d-eflornithine' subgroup of Jansson_2008 (paper reports 5 populations: d-eflornithine estimate (rse), l-eflornithine estimate (rse), value for d-eflornithine, value for l-eflornithine, value for r-eflornithine estimate (rse) iiv (rse))
- gap-filled Q49 (kabs) from Boberg_2025's review values (primary lacked it)
- gap-filled Q83 (tlag) from Boberg_2025's review values (primary lacked it)

**Extraction notes:**
- companion parameter table 2 transcribed (9 record(s))
- LLM selected parameter table(s) 2, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.846 (11/13 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[k a]` | 1.16 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t lag]` | 0.447 |  | only_one_extracted |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Jansson_2008_table_2:row2:col4', 'Jansson_2008_table_2:row2:col5'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Jansson_2008_table_2:row4:col3'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Boberg_2025:review'] |
| C5_dimension_Q56 | pass | [time] |  | ['tab_2:row1:col4'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Jansson_2008_table_2:row3:col4'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Jansson_2008_table_2:row5:col3'] |
| C5_dimension_Q83 | pass | [time] |  | ['Boberg_2025:review'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 12.6 | ['Jansson_2008_table_2:row2:col4', 'Jansson_2008_table_2:row2:col5'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 52.9 L/h | ['Jansson_2008_table_2:row2:col4', 'Jansson_2008_table_2:row2:col5'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 28.1 L | ['Jansson_2008_table_2:row3:col4'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 31.2 L | ['Jansson_2008_table_2:row5:col3'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | C_central (measured=eflornithine) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 6 scholar param(s) emitted or defaulted | 6 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | pass |  | verdict partial; agreement 0.846 (11 of 13 compared fields agree, 2 extracted by one reader only); 1 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.846 | a second reader did not contradict the extraction |
| T1_t_half_terminal | reference | skipped |  | 4.737 |  | the transcribed record carries no number for this value |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_eflornithine/Eflornithine_Jansson2008_value_for_d_eflornithine/Eflornithine_Jansson2008_value_for_d_eflornithine_modelica.zip" download>Eflornithine_Jansson2008_value_for_d_eflornithine_modelica.zip</a> <span class="pk-size">(4.9 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_eflornithine/Eflornithine_Jansson2008_value_for_d_eflornithine/Eflornithine_Jansson2008_value_for_d_eflornithine_fmi.zip" download>Eflornithine_Jansson2008_value_for_d_eflornithine_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_eflornithine/Eflornithine_Jansson2008_value_for_d_eflornithine/Eflornithine_Jansson2008_value_for_d_eflornithine_matlab.zip" download>Eflornithine_Jansson2008_value_for_d_eflornithine_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_eflornithine/Eflornithine_Jansson2008_value_for_d_eflornithine/Eflornithine_Jansson2008_value_for_d_eflornithine_matlab_simbio.zip" download>Eflornithine_Jansson2008_value_for_d_eflornithine_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_eflornithine/Eflornithine_Jansson2008_value_for_d_eflornithine/Eflornithine_Jansson2008_value_for_d_eflornithine_sbml.zip" download>Eflornithine_Jansson2008_value_for_d_eflornithine_sbml.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_eflornithine/Eflornithine_Jansson2008_value_for_d_eflornithine/Eflornithine_Jansson2008_value_for_d_eflornithine_cellml.zip" download>Eflornithine_Jansson2008_value_for_d_eflornithine_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.1822 | kg/mol |
| input | dosing | `F` | 62.3 | 1 |
| input | dosing | `Tlag` | 1609 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.02625 | kg |
| input | model | `Cl` | 1.47e-05 | m3/s |
| input | model | `VdPerKg` | 0.000401 | m3/kg |
| input | model | `VdpPerKg` | 0.000446 | m3/kg |
| input | model | `k12` | 1.4e-06 | m3/s |
| input | model | `k21` | 1.4e-06 | m3/s |
| input | model | `ka` | 0.0003222 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Jansson R, Malm M, Roth C, Ashton M. Enantioselective and nonlinear intestinal absorption of eflornithine in the rat. Antimicrobial agents and chemotherapy 52(8):2842–2848 (2008). [doi:10.1128/AAC.00050-08](https://doi.org/10.1128/AAC.00050-08)

**This record:** Pharmacolibrary, model `Eflornithine_Jansson2008_value_for_d_eflornithine`. <https://pharmacolibrary.github.io/#/drugs/drug_eflornithine/Eflornithine_Jansson2008_value_for_d_eflornithine>

```bibtex
@misc{pharmacolibrary_EflornithineJansson2008valuefordeflornithine,
  title  = {{Pharmacolibrary model Eflornithine_Jansson2008_value_for_d_eflornithine}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_eflornithine/Eflornithine_Jansson2008_value_for_d_eflornithine},
  note   = {Parameters from doi:10.1128/AAC.00050-08},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 26250 mg, single dose, first-order absorption (ka 1.16 /h, lag 26.8 min, F 62.3). Doses in the paper: 26250, 52500, 70000, 105000, 140000, 210000 mg.

<dbs-fmusim paramsurl="drugs/drug_eflornithine/Eflornithine_Jansson2008_value_for_d_eflornithine/Eflornithine_Jansson2008_value_for_d_eflornithine_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_eflornithine/Eflornithine_Jansson2008_value_for_d_eflornithine/Eflornithine_Jansson2008_value_for_d_eflornithine_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Eflornithine_Jansson2008_value_for_d_eflornithine_params.json` · controls `Eflornithine_Jansson2008_value_for_d_eflornithine_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Beflornithine%5D%20Eflornithine_Jansson2008_value_for_d_eflornithine&amp;body=Drug%3A%20eflornithine%0ARecord%3A%20Eflornithine_Jansson2008_value_for_d_eflornithine%0APaper%3A%20Jansson_2008%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_eflornithine%2FEflornithine_Jansson2008_value_for_d_eflornithine%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 08:18 UTC</sub>
