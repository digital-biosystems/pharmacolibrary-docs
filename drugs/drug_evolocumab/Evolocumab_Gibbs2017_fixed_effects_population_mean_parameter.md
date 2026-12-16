<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C10A&quot;,&quot;href&quot;:&quot;atc/C10A.md&quot;},{&quot;label&quot;:&quot;evolocumab&quot;,&quot;href&quot;:&quot;drugs/drug_evolocumab/&quot;},{&quot;label&quot;:&quot;Gibbs_2017 \u00b7 fixed_effects_population_mean_parameter&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter&quot;,&quot;label&quot;:&quot;Gibbs_2017_fixed_effects_population_mean_parameter&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_evolocumab/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Evolocumab_Wang2019_reference&quot;,&quot;label&quot;:&quot;Wang_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_evolocumab/Evolocumab_Wang2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Kuchimanchi_2018_LDL_C&quot;,&quot;label&quot;:&quot;Kuchimanchi_2018 \u00b7 LDL-C&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_evolocumab/pd_Kuchimanchi_2018_LDL_C.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# evolocumab — `Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The model does not reproduce the paper's terminal half-life (paper 8, model 173); f use library defaults, not estimates from this paper (+2 more).

<div class="pk-model-meta" hidden drug="evolocumab" model-id="Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter" status="needs_review" stale="false" population="healthy subjects and statin-treated hypercholesterolemic patients" measured-compound="evolocumab" parameterization="mechanistic" topology="1C"></div>

## Citation
Gibbs JP, Doshi S, Kuchimanchi M, Grover A, Emery MG, Dodds MG et al. Impact of Target-Mediated Elimination on the Dose and Regimen of Evolocumab, a Human Monoclonal Antibody Against Proprotein Convertase Subtilisin/Kexin Type 9 (PCSK9). Journal of clinical pharmacology 57(5):616–626 (2017).
  ·  DOI: [10.1002/jcph.840](https://doi.org/10.1002/jcph.840)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** healthy subjects and statin-treated hypercholesterolemic patients · age group adult.

**Dosing:** 7, 14, 35, 140, 280, 420 mg, sc, multiple, every 168 h.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_evolocumab/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter.svg" alt="Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_evolocumab v_evolocumab cl_evolocumab kint_evolocumab"></div>

| label | parameter | value | unit |
|---|---|---|---|
| ka | kabs | 0.245 | 1/h |
| V | V | 2.66 | L |
| CL | CL | 0.256 | L/day |
| kint | kint | 0.0529 | 1/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_evolocumab/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.333). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's terminal half-life (paper 8, model 173); f use library defaults, not estimates from this paper (+2 more).**

Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. These values affect the simulated profile but are not supported by this paper; they need to be extracted or explicitly justified as conventions. Extracted — evolocumab: kabs 0.245 1/h, V 2.66 L, CL 0.256 L/day, kint 0.0529 1/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has none, the second reading none → none (none); it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| ka | `Q49` · kabs | 0.245 | 1/h | 6.806e-05 | 1/s | 1/h | exact (1) | jcph840-tbl-0002:row2:col1, jcph840-tbl-0002:row2:col2, jcph840-tbl-0002:row2:col3 |
| V | `Q61` · V | 2.66 | L | 0.00266 | m3 | L | exact (1) | jcph840-tbl-0002:row3:col2, jcph840-tbl-0002:row3:col3 |
| CL | `Q22` · CL | 0.256 | L/day | 2.963e-09 | m3/s | L/h | exact (1) | jcph840-tbl-0002:row4:col2, jcph840-tbl-0002:row4:col3 |
| kint | `Q334` · kint | 0.0529 | 1/h | 1.469e-05 | 1/s | 1/h | exact (1) | jcph840-tbl-0002:row8:col1, jcph840-tbl-0002:row8:col2, jcph840-tbl-0002:row8:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['F', 'Tlag']

**Interpretation flags:**
- dropped PD-category row 'kdeg' → Q328 (kout, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['jcph840-tbl-0002:row5:col1', 'jcph840-tbl-0002:row5:col2', 'jcph840-tbl-0002:row5:col3'])
- dropped unlinked row (NIL): 'BASEPCSK9' — extend the ontology if this is a real PK parameter (source ['jcph840-tbl-0002:row6:col2', 'jcph840-tbl-0002:row6:col3'])
- dropped unlinked row (NIL): 'kss' — extend the ontology if this is a real PK parameter (source ['jcph840-tbl-0002:row7:col2', 'jcph840-tbl-0002:row7:col3'])
- dropped unlinked row (NIL): 'θ1' — extend the ontology if this is a real PK parameter (source ['jcph840-tbl-0002:row9:col2', 'jcph840-tbl-0002:row9:col3'])
- implicit units: 'ka' → 1/h (from the popPK convention: 'The paper does not explicitly state the unit for ka in the text or table footnotes. However, ka is a first-order absorpt')
- implicit units: 'V' → L (from the paper text: "The abstract states: 'The estimated linear clearance and volume of evolocumab were 0.256 L/day and 2.66 L, respectively'")
- implicit units: 'CL' → L/day (from the paper text: "The abstract states: 'The estimated linear clearance and volume of evolocumab were 0.256 L/day and 2.66 L, respectively'")
- implicit units: 'kint' → 1/h (from the popPK convention: 'The paper does not explicitly state the unit for kint. kint is a first-order rate constant (internalization/elimination ')
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q61 (V); Q22 (CL)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=evolocumab
- population split: 'fixed effects: population mean parameter' subgroup of Gibbs_2017 (paper reports 2 populations: fixed effects: population mean parameter, random effects: intersubject/residual variance)
- molar mass: none found for 'evolocumab' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- unparsed cell jcph840-tbl-0002:row5:col4 = '0.00a'
- unparsed cell jcph840-tbl-0002:row8:col4 = '0.00a'
- unparsed cell jcph840-tbl-0002:row9:col4 = '0.00a'
- unparsed cell jcph840-tbl-0002:row11:col4 = '−0.671 (–78)'
- unparsed cell jcph840-tbl-0002:row12:col4 = '−0.183 (–48)'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.333 (3/9 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [] | [['none', 'none', 'none']] | mismatch |
| `gpt-oss-120b` | `parameters[basepcsk9]` |  | 0.00583 | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl].value` | 0.256 | 0.260 | mismatch |
| `gpt-oss-120b` | `parameters[ka].value` | 0.245 | 0.157 | mismatch |
| `gpt-oss-120b` | `parameters[kint].value` | 0.0529 | 0.00184 | mismatch |
| `gpt-oss-120b` | `parameters[v].value` | 2.66 | 0.0362 | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | pass |  |  |  |  |  |
| C1_half_life_beta | pass | 8 | 7.202 | 0.9002 | 0.25 | reported t½β |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  |  |  | ['jcph840-tbl-0002:row4:col2', 'jcph840-tbl-0002:row4:col3'] |
| C5_dimension_Q334 | pass | 1 / [time] |  |  |  | ['jcph840-tbl-0002:row8:col1', 'jcph840-tbl-0002:row8:col2', 'jcph840-tbl-0002:row8:col3'] |
| C5_dimension_Q49 | pass | 1 / [time] |  |  |  | ['jcph840-tbl-0002:row2:col1', 'jcph840-tbl-0002:row2:col2', 'jcph840-tbl-0002:row2:col3'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  |  |  | ['jcph840-tbl-0002:row3:col2', 'jcph840-tbl-0002:row3:col3'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.256 |  |  | ['jcph840-tbl-0002:row4:col2', 'jcph840-tbl-0002:row4:col3'] |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.0107 L/h |  |  | ['jcph840-tbl-0002:row4:col2', 'jcph840-tbl-0002:row4:col3'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 2.66 L |  |  | ['jcph840-tbl-0002:row3:col2', 'jcph840-tbl-0002:row3:col3'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | C_central (measured=evolocumab) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 3 scholar param(s) emitted or defaulted | 3 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | defaulted_parameters: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.333 (3 of 9 compared fields agree, 1 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.333 | cross-check contradicted by a second reader: verdict disputed; agreement 0.333 (3 of 9 compared fields agree, 1 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_t_half_beta | reference | fail | 8 | 172.8 | 21.61 | reported 8.0 hours→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_evolocumab/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter_modelica.zip" download>Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter_modelica.zip</a> <span class="pk-size">(5.7 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_evolocumab/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter_fmi.zip" download>Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_evolocumab/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter_matlab.zip" download>Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter_matlab.zip</a> <span class="pk-size">(4.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_evolocumab/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter_matlab_simbio.zip" download>Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_evolocumab/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter_sbml.zip" download>Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_evolocumab/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter_cellml.zip" download>Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter_cellml.zip</a> <span class="pk-size">(3.6 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_evolocumab/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter_nlmixr2.zip" download>Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 0.9 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 7e-06 | kg |
| input | model | `Cl` | 2.963e-09 | m3/s |
| input | model | `VdPerKg` | 3.8e-05 | m3/kg |
| input | model | `ka` | 6.806e-05 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Gibbs JP, Doshi S, Kuchimanchi M, Grover A, Emery MG, Dodds MG et al. Impact of Target-Mediated Elimination on the Dose and Regimen of Evolocumab, a Human Monoclonal Antibody Against Proprotein Convertase Subtilisin/Kexin Type 9 (PCSK9). Journal of clinical pharmacology 57(5):616–626 (2017). [doi:10.1002/jcph.840](https://doi.org/10.1002/jcph.840)

**This record:** Pharmacolibrary, model `Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter`. <https://pharmacolibrary.github.io/#/drugs/drug_evolocumab/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter>

```bibtex
@misc{pharmacolibrary_EvolocumabGibbs2017fixedeffectspopulationmeanparameter,
  title  = {{Pharmacolibrary model Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_evolocumab/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter},
  note   = {Parameters from doi:10.1002/jcph.840},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 7 mg, single dose, first-order absorption (ka 0.245 /h, F 0.9). Doses in the paper: 7, 14, 35, 140, 280, 420 mg.

<dbs-fmusim paramsurl="drugs/drug_evolocumab/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/drug_evolocumab/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter/Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter_params.json` · controls `Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bevolocumab%5D%20Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter&amp;body=Drug%3A%20evolocumab%0ARecord%3A%20Evolocumab_Gibbs2017_fixed_effects_population_mean_parameter%0APaper%3A%20Gibbs_2017%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_evolocumab%2FEvolocumab_Gibbs2017_fixed_effects_population_mean_parameter%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 10:09 UTC</sub>
