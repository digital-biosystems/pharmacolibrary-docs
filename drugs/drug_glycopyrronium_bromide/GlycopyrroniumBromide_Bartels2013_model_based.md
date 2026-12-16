<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A03A&quot;,&quot;href&quot;:&quot;atc/A03A.md&quot;},{&quot;label&quot;:&quot;glycopyrronium bromide&quot;,&quot;href&quot;:&quot;drugs/drug_glycopyrronium_bromide/&quot;},{&quot;label&quot;:&quot;Bartels_2013 \u00b7 model_based&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;GlycopyrroniumBromide_Bartels2013_model_based&quot;,&quot;label&quot;:&quot;Bartels_2013_model_based&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_glycopyrronium_bromide/GlycopyrroniumBromide_Bartels2013_model_based.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;GlycopyrroniumBromide_Bartels2013_noncompartmental&quot;,&quot;label&quot;:&quot;Bartels_2013_noncompartmental&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_glycopyrronium_bromide/GlycopyrroniumBromide_Bartels2013_noncompartmental.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;GlycopyrroniumBromide_Bartels2013_population_mean_cv&quot;,&quot;label&quot;:&quot;Bartels_2013_population_mean_cv&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_glycopyrronium_bromide/GlycopyrroniumBromide_Bartels2013_population_mean_cv.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# glycopyrronium bromide — `GlycopyrroniumBromide_Bartels2013_model_based`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The model does not reproduce the paper's terminal half-life (paper 52.5, model 2.02); f use library defaults, not estimates from this paper (+2 more).

<div class="pk-model-meta" hidden drug="glycopyrronium bromide" model-id="GlycopyrroniumBromide_Bartels2013_model_based" status="needs_review" stale="false" population="healthy volunteers" measured-compound="glycopyrronium" parameterization="mechanistic" topology="1C"></div>

## Citation
Bartels C, Looby M, Sechaud R, Kaiser G. Determination of the pharmacokinetics of glycopyrronium in the lung using a population pharmacokinetic modelling approach. British journal of clinical pharmacology 76(6):868–879 (2013).
  ·  DOI: [10.1111/bcp.12118](https://doi.org/10.1111/bcp.12118)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** healthy volunteers · condition healthy · age group adult.

**Dosing:** 120, 200, 400 mg, oral, inhaled, iv, single.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_glycopyrronium_bromide/GlycopyrroniumBromide_Bartels2013_model_based/GlycopyrroniumBromide_Bartels2013_model_based.svg" alt="GlycopyrroniumBromide_Bartels2013_model_based diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_glycopyrronium vss_glycopyrronium t1_2z_glycopyrronium t1_2ka_glycopyrronium"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Systemic clearance | CL | 44.9 | L/h |
| Volume of distribution at steady state ‡ | Vss | 82.7 | L |
| Intermediate lung absorption half-life | t1/2z | 0.45 | h |
| GI tract absorption half-life | t1/2ka | 2 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_glycopyrronium_bromide/GlycopyrroniumBromide_Bartels2013_model_based/GlycopyrroniumBromide_Bartels2013_model_based_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.167). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's terminal half-life (paper 52.5, model 2.02); f use library defaults, not estimates from this paper (+2 more).**

Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. These values affect the simulated profile but are not supported by this paper; they need to be extracted or explicitly justified as conventions. Extracted — glycopyrronium bromide: CL 44.9 L/h, Vss 82.7 L, t1/2z 0.45 h, t1/2ka 2 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has glycopyrronium, the second reading unknown; it also differs on 9 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Systemic clearance | `Q22` · CL | 44.9 | L/h | 1.247e-05 | m3/s | L/h | llm_confirmed (0.6) | Bartels_2013_table_2:row1:col5 |
| Volume of distribution at steady state ‡ | `Q65` · Vss | 82.7 | L | 0.0827 | m3 | L | llm_corrected (0.6) | Bartels_2013_table_2:row2:col4, Bartels_2013_table_2:row2:col5 |
| Intermediate lung absorption half-life | `Q57` · t1/2z | 0.45 | h | 1620 | s | h | llm_corrected (0.6) | Bartels_2013_table_2:row12:col2, Bartels_2013_table_2:row12:col4 |
| GI tract absorption half-life | `Q95` · t1/2ka | 2 | h | 7200 | s | h | llm_corrected (0.6) | Bartels_2013_table_2:row15:col3, Bartels_2013_table_2:row15:col5 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| Fast lung absorption half-life | Q59 | llm_corrected |

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['F', 'Tlag']
- `ka_from_half_life`: ka = ln2 / t1/2ka = ln2 / 7200 s = 9.627e-05/s (absorption half-life 2 h reported, ka not)
- `vss_as_v`: Vss (Q65) used as the distribution volume — no Vc/V reported

**Interpretation flags:**
- dropped duplicate Q57 ('Slow lung absorption half-life', value '80') — already have one for this compound
- dropped unlinked row (NIL): '0' — extend the ontology if this is a real PK parameter (source ['Bartels_2013_table_2:row21:col1'])
- implicit units: 'Systemic clearance' → L/h (from the popPK convention: 'The paper does not explicitly state the unit for this parameter in the provided text or table footnotes. However, system')
- implicit units: 'Volume of distribution at steady state ‡' → L (from the popPK convention: 'The paper does not explicitly state the unit for this parameter in the provided text or table footnotes. However, volume')
- implicit units: 'Intermediate lung absorption half-life' → h (from the paper text: "The table footnote for Table 5 states: 'rate constants, K, expressed as half-lives, t1/2 = ln(2)/K'. While it doesn't ex")
- implicit units: 'GI tract absorption half-life' → h (from the paper text: "The table footnote for Table 5 states: 'rate constants, K, expressed as half-lives, t1/2 = ln(2)/K'. The value 2 is cons")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=glycopyrronium
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- population split: 'model-based' subgroup of Bartels_2013 (paper reports 3 populations: model-based, noncompartmental, population mean (%cv))

**Extraction notes:**
- unparsed cell Bartels_2013_table_2:row1:col4 = 'l h -1'
- unparsed cell Bartels_2013_table_2:row11:col5 = '&lt;~0.03 (estimate)'
- unparsed cell Bartels_2013_table_2:row13:col6 = '52 or 57 §'
- unparsed cell Bartels_2013_table_2:row21:col2 = '1 0'
- companion parameter table 2 transcribed (14 record(s))
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.167 (2/12 fields) | 10 |

<details><summary>10 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[fast lung absorption half-life]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[fast lung absorption half-life]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[gi tract absorption half-life]` | 2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[intermediate lung absorption half-life]` | 0.45 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[systemic clearance]` | 44.9 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[systemic clearance]` |  | 44.9 | only_one_extracted |
| `gpt-oss-120b` | `parameters[volume of distribution at steady state]` | 82.7 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[volume of distribution at steady state]` |  | 82.7 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | glycopyrronium | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | glycopyrronium | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Bartels_2013_table_2:row1:col5'] |
| C5_dimension_Q57 | pass | [time] |  | ['Bartels_2013_table_2:row12:col2', 'Bartels_2013_table_2:row12:col4'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Bartels_2013_table_2:row2:col4', 'Bartels_2013_table_2:row2:col5'] |
| C5_dimension_Q95 | pass | [time] |  | ['Bartels_2013_table_2:row15:col3', 'Bartels_2013_table_2:row15:col5'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 44.9 | ['Bartels_2013_table_2:row1:col5'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 44.9 L/h | ['Bartels_2013_table_2:row1:col5'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 82.7 L | ['Bartels_2013_table_2:row2:col4', 'Bartels_2013_table_2:row2:col5'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | C_central (measured=glycopyrronium) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 1 scholar param(s) emitted or defaulted | 1 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | defaulted_parameters: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.167 (2 of 12 compared fields agree, 8 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.167 | cross-check contradicted by a second reader: verdict disputed; agreement 0.167 (2 of 12 compared fields agree, 8 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_t_half_terminal | reference | fail | 52.5 | 2.022 | 0.0385 | reported 52.5 h→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 57.2 | 2.022 | 0.0353 | reported 57.2 h→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 84 | 2.022 | 0.0241 | reported 3.5 days→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_glycopyrronium_bromide/GlycopyrroniumBromide_Bartels2013_model_based/GlycopyrroniumBromide_Bartels2013_model_based_modelica.zip" download>GlycopyrroniumBromide_Bartels2013_model_based_modelica.zip</a> <span class="pk-size">(5.3 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_glycopyrronium_bromide/GlycopyrroniumBromide_Bartels2013_model_based/GlycopyrroniumBromide_Bartels2013_model_based_fmi.zip" download>GlycopyrroniumBromide_Bartels2013_model_based_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_glycopyrronium_bromide/GlycopyrroniumBromide_Bartels2013_model_based/GlycopyrroniumBromide_Bartels2013_model_based_matlab.zip" download>GlycopyrroniumBromide_Bartels2013_model_based_matlab.zip</a> <span class="pk-size">(4.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_glycopyrronium_bromide/GlycopyrroniumBromide_Bartels2013_model_based/GlycopyrroniumBromide_Bartels2013_model_based_matlab_simbio.zip" download>GlycopyrroniumBromide_Bartels2013_model_based_matlab_simbio.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_glycopyrronium_bromide/GlycopyrroniumBromide_Bartels2013_model_based/GlycopyrroniumBromide_Bartels2013_model_based_sbml.zip" download>GlycopyrroniumBromide_Bartels2013_model_based_sbml.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_glycopyrronium_bromide/GlycopyrroniumBromide_Bartels2013_model_based/GlycopyrroniumBromide_Bartels2013_model_based_cellml.zip" download>GlycopyrroniumBromide_Bartels2013_model_based_cellml.zip</a> <span class="pk-size">(3.6 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_glycopyrronium_bromide/GlycopyrroniumBromide_Bartels2013_model_based/GlycopyrroniumBromide_Bartels2013_model_based_nlmixr2.zip" download>GlycopyrroniumBromide_Bartels2013_model_based_nlmixr2.zip</a> <span class="pk-size">(2.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.3184 | kg/mol |
| input | dosing | `F` | 0.9 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.00012 | kg |
| input | model | `Cl` | 1.247e-05 | m3/s |
| input | model | `VdPerKg` | 0.001181 | m3/kg |
| input | model | `ka` | 9.627e-05 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Bartels C, Looby M, Sechaud R, Kaiser G. Determination of the pharmacokinetics of glycopyrronium in the lung using a population pharmacokinetic modelling approach. British journal of clinical pharmacology 76(6):868–879 (2013). [doi:10.1111/bcp.12118](https://doi.org/10.1111/bcp.12118)

**This record:** Pharmacolibrary, model `GlycopyrroniumBromide_Bartels2013_model_based`. <https://pharmacolibrary.github.io/#/drugs/drug_glycopyrronium_bromide/GlycopyrroniumBromide_Bartels2013_model_based>

```bibtex
@misc{pharmacolibrary_GlycopyrroniumBromideBartels2013modelbased,
  title  = {{Pharmacolibrary model GlycopyrroniumBromide_Bartels2013_model_based}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_glycopyrronium_bromide/GlycopyrroniumBromide_Bartels2013_model_based},
  note   = {Parameters from doi:10.1111/bcp.12118},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 120 mg, single dose, first-order absorption (ka 0.347 /h, F 0.9). Doses in the paper: 120, 200, 400 mg.

<dbs-fmusim paramsurl="drugs/drug_glycopyrronium_bromide/GlycopyrroniumBromide_Bartels2013_model_based/GlycopyrroniumBromide_Bartels2013_model_based_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/drug_glycopyrronium_bromide/GlycopyrroniumBromide_Bartels2013_model_based/GlycopyrroniumBromide_Bartels2013_model_based_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `GlycopyrroniumBromide_Bartels2013_model_based_params.json` · controls `GlycopyrroniumBromide_Bartels2013_model_based_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bglycopyrronium_bromide%5D%20GlycopyrroniumBromide_Bartels2013_model_based&amp;body=Drug%3A%20glycopyrronium_bromide%0ARecord%3A%20GlycopyrroniumBromide_Bartels2013_model_based%0APaper%3A%20Bartels_2013%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_glycopyrronium_bromide%2FGlycopyrroniumBromide_Bartels2013_model_based%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-04 12:43 UTC</sub>
