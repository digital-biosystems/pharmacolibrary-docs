<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J01D&quot;,&quot;href&quot;:&quot;atc/J01D.md&quot;},{&quot;label&quot;:&quot;cefoxitin&quot;,&quot;href&quot;:&quot;drugs/drug_cefoxitin/&quot;},{&quot;label&quot;:&quot;Soback_1988 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Cefoxitin_Chabert2022_reference&quot;,&quot;label&quot;:&quot;Chabert_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_cefoxitin/Cefoxitin_Chabert2022_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Cefoxitin_Novy2024_reference&quot;,&quot;label&quot;:&quot;Novy_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_cefoxitin/Cefoxitin_Novy2024_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Cefoxitin_Soback1988_reference&quot;,&quot;label&quot;:&quot;Soback_1988_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_cefoxitin/Cefoxitin_Soback1988_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Cefoxitin_Pacifici2010_reference&quot;,&quot;label&quot;:&quot;Pacifici_2010_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_cefoxitin/Cefoxitin_Pacifici2010_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Ferro_2015_M_abscessus_kill_rate&quot;,&quot;label&quot;:&quot;Ferro_2015 \u00b7 M. abscessus kill rate&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_cefoxitin/pd_Ferro_2015_M_abscessus_kill_rate.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Ferro_2015_M_fortuitum_kill_rate&quot;,&quot;label&quot;:&quot;Ferro_2015 \u00b7 M. fortuitum kill rate&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_cefoxitin/pd_Ferro_2015_M_fortuitum_kill_rate.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# cefoxitin — `Cefoxitin_Soback1988_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (cattle), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">cattle</span>

> F use library defaults, not estimates from this paper; t6_deviations (+1 more).

<div class="pk-model-meta" hidden drug="cefoxitin" model-id="Cefoxitin_Soback1988_reference" status="needs_review" stale="false" population="unweaned calves" measured-compound="cefoxitin" parameterization="mechanistic" topology="1C"></div>

## Citation
Soback S. Pharmacokinetics of single doses of cefoxitin given by the intravenous and intramuscular routes to unweaned calves. Journal of veterinary pharmacology and therapeutics 11(2):155–162 (1988).
  ·  DOI: [10.1111/j.1365-2885.1988.tb00136.x](https://doi.org/10.1111/j.1365-2885.1988.tb00136.x)

## Population and dosing

**Population:** unweaned calves · condition healthy · age group infant · n = 24.

> **Species: cattle.** This record comes from an animal study (cattle), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

<figure class="pk-models-diagram"><img src="drugs/drug_cefoxitin/Cefoxitin_Soback1988_reference/Cefoxitin_Soback1988_reference.svg" alt="Cefoxitin_Soback1988_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="equation_variable_cefoxitin t1_2z_cefoxitin cl_cefoxitin vss_cefoxitin mrt_cefoxitin mat_cefoxitin v_cefoxitin kabs_cefoxitin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cefoxitin | equation variable | 20 | mg/kg |
| The elimination half-life (t1/2) | t1/2z | 66.9 | min |
| The total body clearance (ClT) | CL | 4.88 | ml/min/kg |
| the volume of distribution (Vss) | Vss | 0.3187 | l/kg |
| The mean residence time (MRT) | MRT | 68.2 | min |
| The mean absorption time (MAT) | MAT | 50.6 | min |
| cefoxitin volume of distribution | V | 19.5 | L |
| Ka (h−1) | kabs | 9.78 | h−1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_cefoxitin/Cefoxitin_Soback1988_reference/Cefoxitin_Soback1988_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.118). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (cattle), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">cattle</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**F use library defaults, not estimates from this paper; t6_deviations (+1 more).**

These values affect the simulated profile but are not supported by this paper; they need to be extracted or explicitly justified as conventions. Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — cefoxitin: t1/2z 66.9 min, CL 4.88 ml/min/kg, Vss 0.319 l/kg, MRT 68.2 min, MAT 50.6 min, V 19.5 L, kabs 9.78 h−1.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has cefoxitin, the second reading unknown; it also differs on 14 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cefoxitin | `Q900` · equation variable | 20 | mg/kg |  |  | mg/kg | llm (0.6) | Soback_1988:abstract |
| The elimination half-life (t1/2) | `Q57` · t1/2z | 66.9 | min | 4014 | s | min | llm (0.6) | Soback_1988:abstract |
| The total body clearance (ClT) | `Q22` · CL | 4.88 | ml/min/kg | 5.693e-06 | m3/s | ml/(min·kg) | llm_confirmed (0.6) | Soback_1988:abstract |
| the volume of distribution (Vss) | `Q65` · Vss | 0.3187 | l/kg | 0.02231 | m3 | l/kg | llm_corrected (0.6) | Soback_1988:abstract |
| The mean residence time (MRT) | `Q53` · MRT | 68.2 | min | 4092 | s | min | llm_confirmed (0.6) | Soback_1988:abstract |
| The mean absorption time (MAT) | `Q73` · MAT | 50.6 | min | 3036 | s | min | llm_confirmed (0.6) | Soback_1988:abstract |
| cefoxitin volume of distribution | `Q61` · V | 19.5 | L | 0.0195 | m3 | L | review_gapfill (0.7) | Chabert_2022:review |
| Ka (h−1) | `Q49` · kabs | 9.78 | h−1 | 0.002717 | 1/s | 1/h | review_gapfill (0.7) | Roelofsen_2022:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['F', 'Tlag']

**Interpretation flags:**
- dropped duplicate Q57 ('The t1/2', value 125.5) — already have one for this compound
- dropped value-less row: 'The cefoxitin protein binding'
- dropped value-less row: 'concentrations'
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=cefoxitin
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- gap-filled Q61 (V) from Chabert_2022's review values (primary lacked it)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Roelofsen_2022's review values (primary lacked it)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Soback_1988_metadata.yaml (9 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8-27b`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.118 (2/17 fields) | 15 |

<details><summary>15 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cefoxitin volume of distribution]` | 19.5 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cefoxitin]` | 20 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clt]` |  | 4.88 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka]` | 9.78 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[mat]` |  | 50.6 | only_one_extracted |
| `gpt-oss-120b` | `parameters[mrt]` |  | 68.2 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2]` |  | 66.9 | only_one_extracted |
| `gpt-oss-120b` | `parameters[the elimination half-life]` | 66.9 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[the mean absorption time]` | 50.6 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[the mean residence time]` | 68.2 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[the total body clearance]` | 4.88 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[the volume of distribution]` | 0.3187 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vss]` |  | 0.3187 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | cefoxitin | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | cefoxitin | unknown | mismatch |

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
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Soback_1988:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Roelofsen_2022:review'] |
| C5_dimension_Q53 | pass | [time] |  | ['Soback_1988:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Soback_1988:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Chabert_2022:review'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Soback_1988:abstract'] |
| C5_dimension_Q73 | pass | [time] |  | ['Soback_1988:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 4.88 | ['Soback_1988:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 20.5 L/h | ['Soback_1988:abstract'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 19.5 L | ['Chabert_2022:review'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 22.3 L | ['Soback_1988:abstract'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_output_variable | pass | C_central (measured=cefoxitin) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 3 scholar param(s) emitted or defaulted | 3 covered |  | all structural parameters accounted for |
| T3_topology_template | pass | 1C → PK_1C* | PK_1C_enteral |  | engineer template must match the scholar topology |
| T6_deviations | fail |  | defaulted_parameters: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check | fail | no second reader contradicts | verdict disputed; agreement 0.118 (2 of 17 compared fields agree, 13 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.118 | cross-check contradicted by a second reader: verdict disputed; agreement 0.118 (2 of 17 compared fields agree, 13 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_cefoxitin/Cefoxitin_Soback1988_reference/Cefoxitin_Soback1988_reference_modelica.zip" download>Cefoxitin_Soback1988_reference_modelica.zip</a> <span class="pk-size">(4.4 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_cefoxitin/Cefoxitin_Soback1988_reference/Cefoxitin_Soback1988_reference_fmi.zip" download>Cefoxitin_Soback1988_reference_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_cefoxitin/Cefoxitin_Soback1988_reference/Cefoxitin_Soback1988_reference_matlab.zip" download>Cefoxitin_Soback1988_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_cefoxitin/Cefoxitin_Soback1988_reference/Cefoxitin_Soback1988_reference_matlab_simbio.zip" download>Cefoxitin_Soback1988_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_cefoxitin/Cefoxitin_Soback1988_reference/Cefoxitin_Soback1988_reference_sbml.zip" download>Cefoxitin_Soback1988_reference_sbml.zip</a> <span class="pk-size">(2.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_cefoxitin/Cefoxitin_Soback1988_reference/Cefoxitin_Soback1988_reference_cellml.zip" download>Cefoxitin_Soback1988_reference_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-11-29).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.4275 | kg/mol |
| input | dosing | `F` | 0.9 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0001 | kg |
| input | model | `Cl` | 5.693e-06 | m3/s |
| input | model | `VdPerKg` | 0.0002786 | m3/kg |
| input | model | `ka` | 0.002717 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Soback S. Pharmacokinetics of single doses of cefoxitin given by the intravenous and intramuscular routes to unweaned calves. Journal of veterinary pharmacology and therapeutics 11(2):155–162 (1988). [doi:10.1111/j.1365-2885.1988.tb00136.x](https://doi.org/10.1111/j.1365-2885.1988.tb00136.x)

**This record:** Pharmacolibrary, model `Cefoxitin_Soback1988_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_cefoxitin/Cefoxitin_Soback1988_reference>

```bibtex
@misc{pharmacolibrary_CefoxitinSoback1988reference,
  title  = {{Pharmacolibrary model Cefoxitin_Soback1988_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_cefoxitin/Cefoxitin_Soback1988_reference},
  note   = {Parameters from doi:10.1111/j.1365-2885.1988.tb00136.x},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 100 mg, single dose, first-order absorption (ka 9.78 /h, F 0.9). _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/drug_cefoxitin/Cefoxitin_Soback1988_reference/Cefoxitin_Soback1988_reference_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/drug_cefoxitin/Cefoxitin_Soback1988_reference/Cefoxitin_Soback1988_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `Cefoxitin_Soback1988_reference_params.json` · controls `Cefoxitin_Soback1988_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. [Report a problem with this record](https://github.com/pharmacolibrary/pharmacolibrary.github.io/issues/new?title=%5Bcefoxitin%5D%20Cefoxitin_Soback1988_reference&body=Drug%3A%20cefoxitin%0ARecord%3A%20Cefoxitin_Soback1988_reference%0APaper%3A%20Soback_1988%0APage%3A%20https%3A//pharmacolibrary.github.io/%23/drugs/drug_cefoxitin/Cefoxitin_Soback1988_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A)</sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 10:54 UTC</sub>
