<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;zalcitabine&quot;,&quot;href&quot;:&quot;drugs/drug_zalcitabine/&quot;},{&quot;label&quot;:&quot;Ibrahim_1991 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Zalcitabine_Ibrahim1991_reference&quot;,&quot;label&quot;:&quot;Ibrahim_1991_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_zalcitabine/Zalcitabine_Ibrahim1991_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Zalcitabine_Adams1998_reference&quot;,&quot;label&quot;:&quot;Adams_1998_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_zalcitabine/Zalcitabine_Adams1998_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# zalcitabine — `Zalcitabine_Ibrahim1991_reference`

> ## <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> F use library defaults, not estimates from this paper; the covariate scenarios were not simulated (+2 more).

<div class="pk-model-meta" hidden drug="zalcitabine" model-id="Zalcitabine_Ibrahim1991_reference" status="needs_review" stale="false" population="rats administered high-dose DDC" measured-compound="2&#39;,3&#39;-dideoxycytidine (DDC; zalcitabine)" parameterization="mechanistic" topology="1C"></div>

## Citation
Ibrahim SS, Boudinot FD. Pharmacokinetics of 2',3'-dideoxycytidine after high-dose administration to rats. Journal of pharmaceutical sciences 80(1):36–38 (1991).
  ·  DOI: [10.1002/jps.2600800110](https://doi.org/10.1002/jps.2600800110)

## Population and dosing

**Population:** rats administered high-dose DDC.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

<figure class="pk-models-diagram"><img src="drugs/drug_zalcitabine/Zalcitabine_Ibrahim1991_reference/Zalcitabine_Ibrahim1991_reference.svg" alt="Zalcitabine_Ibrahim1991_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_2_3_dideoxycytidine_ddc_zalcitabine cl_2_3_dideoxycytidine_ddc_zalcitabine clr_2_3_dideoxycytidine_ddc_zalcitabine clnr_2_3_dideoxycytidine_ddc_zalcitabine vss_2_3_dideoxycytidine_ddc_zalcitabine v_2_3_dideoxycytidine_ddc_zalcitabine kabs_2_3_dideoxycytidine_ddc_zalcitabine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| terminal half-life | t1/2z | 1.29 | h |
| Total | CL | 1.48 | L/h/kg |
| renal | CLR | 0.73 | L/h/kg |
| nonrenal | CLNR | 0.75 | L/h/kg |
| steady-state volume of distribution of DDC | Vss | 1.25 | L/kg |
| V e D in occipital cortex in the baseline condition | V | 0.6 | ml g À1 |
| ka | kabs | 50.0 | h-1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_zalcitabine/Zalcitabine_Ibrahim1991_reference/Zalcitabine_Ibrahim1991_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by qwen3.8-27b (not confirmed, agreement 0.125). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**F use library defaults, not estimates from this paper; the covariate scenarios were not simulated (+2 more).**

These values affect the simulated profile but are not supported by this paper; they need to be extracted or explicitly justified as conventions. The base model was simulated, not the covariate effects the record defines. Only the abstract was available, so reported summary statistics stand in for a fitted model. None of the extracted parameters is zalcitabine's own; they describe 2',3'-dideoxycytidine (DDC; zalcitabine). Extracted — 2',3'-dideoxycytidine (DDC; zalcitabine): t1/2z 1.29 h, CL 1.48 L/h/kg, CLR 0.73 L/h/kg, CLNR 0.75 L/h/kg, Vss 1.25 L/kg, V 0.6 ml g À1, kabs 50 h-1.

A second, independent reading of the paper (`qwen3.8-27b`) disagrees on which compound was dosed: this record has 2',3'-dideoxycytidine (DDC; zalcitabine), the second reading 2',3'-dideoxycytidine; it also differs on 13 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| terminal half-life | `Q57` · t1/2z | 1.29 | h | 4644 | s | h | llm (0.6) | Ibrahim_1991:abstract |
| Total | `Q22` · CL | 1.48 | L/h/kg | 2.878e-05 | m3/s | l/(h·kg) | llm (0.6) | Ibrahim_1991:abstract |
| renal | `Q26` · CLR | 0.73 | L/h/kg | 1.419e-05 | m3/s | l/(h·kg) | llm (0.6) | Ibrahim_1991:abstract |
| nonrenal | `Q79` · CLNR | 0.75 | L/h/kg | 1.458e-05 | m3/s | l/(h·kg) | llm (0.6) | Ibrahim_1991:abstract |
| steady-state volume of distribution of DDC | `Q65` · Vss | 1.25 | L/kg | 0.0875 | m3 | l/kg | llm_corrected (0.6) | Ibrahim_1991:abstract |
| V e D in occipital cortex in the baseline condition | `Q61` · V | 0.6 | ml g À1 | 0.042 | m3 | L | review_gapfill (0.7) | Gründer_2003:review |
| ka | `Q49` · kabs | 50.0 | h-1 | 0.01389 | 1/s | 1/h | review_gapfill (0.7) | Senek_2020:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['F', 'Tlag']

**Interpretation flags:**
- covariate renal for CLint from footnote/prose kept as documentation only (['Ibrahim_1991:abstract', 'Ibrahim_1991:abstract'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=2',3'-dideoxycytidine (DDC; zalcitabine)
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- gap-filled Q61 (V) from Gründer_2003's review values (primary lacked it)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Senek_2020's review values (primary lacked it)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Ibrahim_1991_metadata.yaml (7 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `gpt-6-luna`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `qwen3.8-27b` | not confirmed | 0.125 (2/16 fields) | 14 |

<details><summary>14 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `qwen3.8-27b` | `parameters[ka]` | 50.0 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[nonrenal clearances]` |  | 0.75 | only_one_extracted |
| `qwen3.8-27b` | `parameters[nonrenal]` | 0.75 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[renal... clearances]` |  | 0.73 | only_one_extracted |
| `qwen3.8-27b` | `parameters[renal]` | 0.73 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[steady-state volume of distribution of ddc]` |  | 1.25 | only_one_extracted |
| `qwen3.8-27b` | `parameters[steady-state volume of distribution of ddc]` | 1.25 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[terminal half-life]` |  | 1.29 | only_one_extracted |
| `qwen3.8-27b` | `parameters[terminal half-life]` | 1.29 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[total... clearances]` |  | 1.48 | only_one_extracted |
| `qwen3.8-27b` | `parameters[total]` | 1.48 |  | only_one_extracted |
| `qwen3.8-27b` | `parameters[v e d in occipital cortex in the baseline condition]` | 0.6 |  | only_one_extracted |
| `qwen3.8-27b` | `screen.dose_compound` | 2',3'-dideoxycytidine (DDC; zalcitabine) | 2',3'-dideoxycytidine | mismatch |
| `qwen3.8-27b` | `screen.primary_analyte` | 2',3'-dideoxycytidine (DDC; zalcitabine) | 2',3'-dideoxycytidine | mismatch |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Ibrahim_1991:abstract'] |
| C5_dimension_Q26 | pass | [length] ** 3 / [time] |  | ['Ibrahim_1991:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Senek_2020:review'] |
| C5_dimension_Q57 | pass | [time] |  | ['Ibrahim_1991:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 / [mass] |  | ['Gründer_2003:review'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Ibrahim_1991:abstract'] |
| C5_dimension_Q79 | pass | [length] ** 3 / [time] |  | ['Ibrahim_1991:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 1.48 | ['Ibrahim_1991:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 104 L/h | ['Ibrahim_1991:abstract'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 42 L | ['Gründer_2003:review'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 87.5 L | ['Ibrahim_1991:abstract'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_output_variable |  | pass | C_central (measured=2',3'-dideoxycytidine (DDC; zalcitabine)) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 4 scholar param(s) emitted or defaulted | 4 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | defaulted_parameters: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.125 (2 of 16 compared fields agree, 12 extracted by one reader only); 0 of 1 reader(s) without a contradiction (qwen3.8-27b) | 0.125 | cross-check contradicted by a second reader: verdict disputed; agreement 0.125 (2 of 16 compared fields agree, 12 extracted by one reader only); 0 of 1 reader(s) without a contradiction (qwen3.8-27b) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_zalcitabine/Zalcitabine_Ibrahim1991_reference/Zalcitabine_Ibrahim1991_reference_modelica.zip" download>Zalcitabine_Ibrahim1991_reference_modelica.zip</a> <span class="pk-size">(4.5 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_zalcitabine/Zalcitabine_Ibrahim1991_reference/Zalcitabine_Ibrahim1991_reference_fmi.zip" download>Zalcitabine_Ibrahim1991_reference_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_zalcitabine/Zalcitabine_Ibrahim1991_reference/Zalcitabine_Ibrahim1991_reference_matlab.zip" download>Zalcitabine_Ibrahim1991_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_zalcitabine/Zalcitabine_Ibrahim1991_reference/Zalcitabine_Ibrahim1991_reference_matlab_simbio.zip" download>Zalcitabine_Ibrahim1991_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_zalcitabine/Zalcitabine_Ibrahim1991_reference/Zalcitabine_Ibrahim1991_reference_sbml.zip" download>Zalcitabine_Ibrahim1991_reference_sbml.zip</a> <span class="pk-size">(2.6 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_zalcitabine/Zalcitabine_Ibrahim1991_reference/Zalcitabine_Ibrahim1991_reference_cellml.zip" download>Zalcitabine_Ibrahim1991_reference_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-11-29).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.2112 | kg/mol |
| input | dosing | `F` | 0.9 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 2.25e-06 | kg |
| input | model | `Cl` | 2.878e-05 | m3/s |
| input | model | `VdPerKg` | 0.0006 | m3/kg |
| input | model | `ka` | 0.01389 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Ibrahim SS, Boudinot FD. Pharmacokinetics of 2',3'-dideoxycytidine after high-dose administration to rats. Journal of pharmaceutical sciences 80(1):36–38 (1991). [doi:10.1002/jps.2600800110](https://doi.org/10.1002/jps.2600800110)

**This record:** Pharmacolibrary, model `Zalcitabine_Ibrahim1991_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_zalcitabine/Zalcitabine_Ibrahim1991_reference>

```bibtex
@misc{pharmacolibrary_ZalcitabineIbrahim1991reference,
  title  = {{Pharmacolibrary model Zalcitabine_Ibrahim1991_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_zalcitabine/Zalcitabine_Ibrahim1991_reference},
  note   = {Parameters from doi:10.1002/jps.2600800110},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 2.25 mg, single dose, first-order absorption (ka 50 /h, F 0.9). _The paper's dose was not captured; the default is the WHO ATC DDD 2.25 mg oral (J05AF03) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/drug_zalcitabine/Zalcitabine_Ibrahim1991_reference/Zalcitabine_Ibrahim1991_reference_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/drug_zalcitabine/Zalcitabine_Ibrahim1991_reference/Zalcitabine_Ibrahim1991_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `Zalcitabine_Ibrahim1991_reference_params.json` · controls `Zalcitabine_Ibrahim1991_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. [Report a problem with this record](https://github.com/pharmacolibrary/pharmacolibrary.github.io/issues/new?title=%5Bzalcitabine%5D%20Zalcitabine_Ibrahim1991_reference&body=Drug%3A%20zalcitabine%0ARecord%3A%20Zalcitabine_Ibrahim1991_reference%0APaper%3A%20Ibrahim_1991%0APage%3A%20https%3A//pharmacolibrary.github.io/%23/drugs/drug_zalcitabine/Zalcitabine_Ibrahim1991_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A)</sub>  
<sub>Pharmacolibrary · extracted 2026-11-24 05:49 UTC</sub>
