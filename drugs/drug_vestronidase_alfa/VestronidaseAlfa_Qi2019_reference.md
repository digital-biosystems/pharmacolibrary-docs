<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A16A&quot;,&quot;href&quot;:&quot;atc/A16A.md&quot;},{&quot;label&quot;:&quot;vestronidase alfa&quot;,&quot;href&quot;:&quot;drugs/drug_vestronidase_alfa/&quot;},{&quot;label&quot;:&quot;Qi_2019 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;VestronidaseAlfa_Qi2019_reference&quot;,&quot;label&quot;:&quot;Qi_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_vestronidase_alfa/VestronidaseAlfa_Qi2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;pd_Qi_2019_uCS&quot;,&quot;label&quot;:&quot;Qi_2019 \u00b7 uCS&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_vestronidase_alfa/pd_Qi_2019_uCS.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Qi_2019_uDS&quot;,&quot;label&quot;:&quot;Qi_2019 \u00b7 uDS&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_vestronidase_alfa/pd_Qi_2019_uDS.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# vestronidase alfa — `VestronidaseAlfa_Qi2019_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The model does not reproduce the paper's terminal half-life (paper 2.5, model 3.47); x1_cross_check.

<div class="pk-model-meta" hidden drug="vestronidase alfa" model-id="VestronidaseAlfa_Qi2019_reference" status="needs_review" stale="false" population="adult and pediatric subjects with MPS VII" measured-compound="vestronidase_alfa" parameterization="mechanistic" topology="2C"></div>

## Citation
Qi Y, McKeever K, Taylor J, Haller C, Song W, Jones SA et al. Pharmacokinetic and Pharmacodynamic Modeling to Optimize the Dose of Vestronidase Alfa, an Enzyme Replacement Therapy for Treatment of Patients with Mucopolysaccharidosis Type VII: Results from Three Trials. Clinical pharmacokinetics 58(5):673–683 (2019).
  ·  DOI: [10.1007/s40262-018-0721-y](https://doi.org/10.1007/s40262-018-0721-y)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** adult and pediatric subjects with MPS VII · condition mucopolysaccharidosis type VII · age group mixed.

**Dosing:** 70, 140, 280 mg, iv, multiple, every 168 h.

## Model

**Structure:** 2-compartment, IV mammillary model — template `PK_2C`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_vestronidase_alfa/VestronidaseAlfa_Qi2019_reference/VestronidaseAlfa_Qi2019_reference.svg" alt="VestronidaseAlfa_Qi2019_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_vestronidase_alfa v1_vestronidase_alfa q_vestronidase_alfa v2_vestronidase_alfa"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| CL (L/h)a | CL | 1.99 | L/h | 0.170 (None% RSE) |
| Vc (L)a | V1 | 1.49 | L | 0.0944 (None% RSE) |
| Q (L/h)a | Q | 0.940 | L/h |  |
| Vp (L)a | V2 | 3.03 | L | 0.0236 (None% RSE) |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_vestronidase_alfa/VestronidaseAlfa_Qi2019_reference/VestronidaseAlfa_Qi2019_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.667). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's terminal half-life (paper 2.5, model 3.47); x1_cross_check.**

Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. Extracted — vestronidase alfa: CL 1.99 L/h, V1 1.49 L, Q 0.94 L/h, V2 3.03 L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has vestronidase_alfa, the second reading vestronidase alfa; it also differs on 2 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| CL (L/h)a | `Q22` · CL | 1.99 | L/h | 5.528e-07 | m3/s | L/h | llm_confirmed (0.6) | Tab2:row2:col1, Tab2:row2:col2, Tab2:row2:col5 | 0.170 (None% RSE) |
| Vc (L)a | `Q63` · V1 | 1.49 | L | 0.00149 | m3 | L | llm_confirmed (0.6) | Tab2:row3:col1, Tab2:row3:col2, Tab2:row3:col5 | 0.0944 (None% RSE) |
| Q (L/h)a | `Q30` · Q | 0.940 | L/h | 2.611e-07 | m3/s | L/h | llm (0.6) | Tab2:row4:col1, Tab2:row4:col2, Tab2:row4:col5 |  |
| Vp (L)a | `Q64` · V2 | 3.03 | L | 0.00303 | m3 | L | llm_confirmed (0.6) | Tab2:row5:col1, Tab2:row5:col2, Tab2:row5:col5 | 0.0236 (None% RSE) |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'ω2 for CL' routed out of structural estimates ('Interindividual variability')
- table section iiv: 'ω2 for Vc' routed out of structural estimates ('Interindividual variability')
- table section iiv: 'ω2 for Q' routed out of structural estimates ('Interindividual variability')
- table section iiv: 'ω2 for Vp' routed out of structural estimates ('Interindividual variability')
- table section residual_error: 'σ2 prop' routed out of structural estimates ('Residual variability')
- dropped unlinked row (NIL): 'BWT on CL and Qb' — extend the ontology if this is a real PK parameter (source ['Tab2:row7:col1', 'Tab2:row7:col2', 'Tab2:row7:col5'])
- dropped unlinked row (NIL): 'BWT on Vc and Vpb' — extend the ontology if this is a real PK parameter (source ['Tab2:row8:col1', 'Tab2:row8:col2', 'Tab2:row8:col5'])
- implicit units: 'CL (L/h)a' → L/h (from the paper text: "Table 2 footnote states 'CL serum clearance' and the text explicitly states 'Typical PK parameter value estimates for se")
- implicit units: 'Vc (L)a' → L (from the paper text: "Table 2 footnote states 'Vc volume of distribution in the central compartment' and the text explicitly states 'volume of")
- implicit units: 'Q (L/h)a' → L/h (from the paper text: "Table 2 footnote states 'Q intercompartmental clearance' and the text explicitly states 'intercompartment clearance (Q).")
- implicit units: 'Vp (L)a' → L (from the paper text: "Table 2 footnote states 'Vp volume of distribution in the peripheral compartment' and the text explicitly states 'volume")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=vestronidase_alfa
- molar mass: none found for 'vestronidase_alfa' — its concentrations stay mass-only

**Extraction notes:**
- unparsed cell Tab2:row2:col3 = '1.63, 2.38'
- unparsed cell Tab2:row2:col6 = '1.60, 2.42'
- unparsed cell Tab2:row3:col3 = '1.26, 1.83'
- unparsed cell Tab2:row3:col6 = '1.27, 1.76'
- unparsed cell Tab2:row4:col3 = '0.676, 1.28'
- unparsed cell Tab2:row4:col6 = '0.640, 1.29'
- unparsed cell Tab2:row5:col3 = '2.86, 3.38'
- unparsed cell Tab2:row5:col6 = '2.65, 3.42'
- unparsed cell Tab2:row7:col3 = '0.444, 0.730c'
- unparsed cell Tab2:row7:col6 = '0.413, 0.703'
- unparsed cell Tab2:row8:col3 = '0.315, 0.651c'
- unparsed cell Tab2:row8:col6 = '0.371, 0.642'
- unparsed cell Tab2:row10:col3 = '0.00281, 0.337'
- unparsed cell Tab2:row10:col4 = '43.0d'
- unparsed cell Tab2:row10:col6 = '0.0411, 0.331'
- unparsed cell Tab2:row11:col3 = '− 0.00556, 0.194'
- unparsed cell Tab2:row11:col6 = '0.00773, 0.209'
- unparsed cell Tab2:row12:col3 = '− 0.0152, 1.14'
- unparsed cell Tab2:row12:col4 = '86.9d'
- unparsed cell Tab2:row12:col6 = '0.117, 1.14'
- unparsed cell Tab2:row13:col3 = '0.00516, 0.0420'
- unparsed cell Tab2:row13:col6 = '0.00911, 0.0518'
- unparsed cell Tab2:row15:col3 = '0.0690, 0.149'
- unparsed cell Tab2:row15:col6 = '0.0687, 0.147'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.667 (6/9 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[bwt on cl and qb]` |  | 0.574 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | vestronidase_alfa | vestronidase alfa | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | vestronidase_alfa | vestronidase alfa | mismatch |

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
| C1_half_life_beta | pass | 3.6 | 3.475 | 0.9653 | 0.25 | reported t½β |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  |  |  | ['Tab2:row2:col1', 'Tab2:row2:col2', 'Tab2:row2:col5'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  |  |  | ['Tab2:row4:col1', 'Tab2:row4:col2', 'Tab2:row4:col5'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  |  |  | ['Tab2:row3:col1', 'Tab2:row3:col2', 'Tab2:row3:col5'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  |  |  | ['Tab2:row5:col1', 'Tab2:row5:col2', 'Tab2:row5:col5'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 1.99 |  |  | ['Tab2:row2:col1', 'Tab2:row2:col2', 'Tab2:row2:col5'] |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 1.99 L/h |  |  | ['Tab2:row2:col1', 'Tab2:row2:col2', 'Tab2:row2:col5'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 1.49 L |  |  | ['Tab2:row3:col1', 'Tab2:row3:col2', 'Tab2:row3:col5'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 3.03 L |  |  | ['Tab2:row5:col1', 'Tab2:row5:col2', 'Tab2:row5:col5'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | C_central (measured=vestronidase_alfa) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 4 scholar param(s) emitted or defaulted | 4 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.667 (6 of 9 compared fields agree, 1 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.667 | cross-check contradicted by a second reader: verdict disputed; agreement 0.667 (6 of 9 compared fields agree, 1 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_t_half_beta | reference | pass | 3.6 | 3.474 | 0.9651 | reported 3.6 h→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 2.5 | 3.474 | 1.39 | reported 2.5 h→SI vs simulated h |
| T1_t_half_terminal | reference | skipped |  | 3.474 |  | the transcribed record carries no number for this value |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_vestronidase_alfa/VestronidaseAlfa_Qi2019_reference/VestronidaseAlfa_Qi2019_reference_modelica.zip" download>VestronidaseAlfa_Qi2019_reference_modelica.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_vestronidase_alfa/VestronidaseAlfa_Qi2019_reference/VestronidaseAlfa_Qi2019_reference_fmi.zip" download>VestronidaseAlfa_Qi2019_reference_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_2C.fmu" download>PK_2C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_vestronidase_alfa/VestronidaseAlfa_Qi2019_reference/VestronidaseAlfa_Qi2019_reference_matlab.zip" download>VestronidaseAlfa_Qi2019_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_vestronidase_alfa/VestronidaseAlfa_Qi2019_reference/VestronidaseAlfa_Qi2019_reference_matlab_simbio.zip" download>VestronidaseAlfa_Qi2019_reference_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_vestronidase_alfa/VestronidaseAlfa_Qi2019_reference/VestronidaseAlfa_Qi2019_reference_sbml.zip" download>VestronidaseAlfa_Qi2019_reference_sbml.zip</a> <span class="pk-size">(2.7 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_vestronidase_alfa/VestronidaseAlfa_Qi2019_reference/VestronidaseAlfa_Qi2019_reference_cellml.zip" download>VestronidaseAlfa_Qi2019_reference_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_vestronidase_alfa/VestronidaseAlfa_Qi2019_reference/VestronidaseAlfa_Qi2019_reference_nlmixr2.zip" download>VestronidaseAlfa_Qi2019_reference_nlmixr2.zip</a> <span class="pk-size">(2.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 7e-05 | kg |
| input | model | `Cl` | 5.528e-07 | m3/s |
| input | model | `VdPerKg` | 2.129e-05 | m3/kg |
| input | model | `VdpPerKg` | 4.329e-05 | m3/kg |
| input | model | `k12` | 2.611e-07 | m3/s |
| input | model | `k21` | 2.611e-07 | m3/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Qi Y, McKeever K, Taylor J, Haller C, Song W, Jones SA et al. Pharmacokinetic and Pharmacodynamic Modeling to Optimize the Dose of Vestronidase Alfa, an Enzyme Replacement Therapy for Treatment of Patients with Mucopolysaccharidosis Type VII: Results from Three Trials. Clinical pharmacokinetics 58(5):673–683 (2019). [doi:10.1007/s40262-018-0721-y](https://doi.org/10.1007/s40262-018-0721-y)

**This record:** Pharmacolibrary, model `VestronidaseAlfa_Qi2019_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_vestronidase_alfa/VestronidaseAlfa_Qi2019_reference>

```bibtex
@misc{pharmacolibrary_VestronidaseAlfaQi2019reference,
  title  = {{Pharmacolibrary model VestronidaseAlfa_Qi2019_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_vestronidase_alfa/VestronidaseAlfa_Qi2019_reference},
  note   = {Parameters from doi:10.1007/s40262-018-0721-y},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 70 mg infusion over 10 min, single dose. Doses in the paper: 70, 140, 280 mg.

<dbs-fmusim paramsurl="drugs/drug_vestronidase_alfa/VestronidaseAlfa_Qi2019_reference/VestronidaseAlfa_Qi2019_reference_params.json" metaurl="assets/fmu/PK_2C.vr.json" wasmurl="assets/fmu/PK_2C.js" controlsurl="drugs/drug_vestronidase_alfa/VestronidaseAlfa_Qi2019_reference/VestronidaseAlfa_Qi2019_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C` · parameters `VestronidaseAlfa_Qi2019_reference_params.json` · controls `VestronidaseAlfa_Qi2019_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bvestronidase_alfa%5D%20VestronidaseAlfa_Qi2019_reference&amp;body=Drug%3A%20vestronidase_alfa%0ARecord%3A%20VestronidaseAlfa_Qi2019_reference%0APaper%3A%20Qi_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_vestronidase_alfa%2FVestronidaseAlfa_Qi2019_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-05 12:12 UTC</sub>
