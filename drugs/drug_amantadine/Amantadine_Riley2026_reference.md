<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N04B&quot;,&quot;href&quot;:&quot;atc/N04B.md&quot;},{&quot;label&quot;:&quot;amantadine&quot;,&quot;href&quot;:&quot;drugs/drug_amantadine/&quot;},{&quot;label&quot;:&quot;Riley_2026 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Amantadine_Kornhuber2006_reference&quot;,&quot;label&quot;:&quot;Kornhuber_2006_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_amantadine/Amantadine_Kornhuber2006_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Amantadine_Riley2026_reference&quot;,&quot;label&quot;:&quot;Riley_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_amantadine/Amantadine_Riley2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Amantadine_Jaber2021_reference&quot;,&quot;label&quot;:&quot;Jaber_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_amantadine/Amantadine_Jaber2021_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Amantadine_Ohk2022_reference&quot;,&quot;label&quot;:&quot;Ohk_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_amantadine/Amantadine_Ohk2022_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# amantadine — `Amantadine_Riley2026_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (horse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">horse</span>

> F use library defaults, not estimates from this paper; t6_deviations.

<div class="pk-model-meta" hidden drug="amantadine" model-id="Amantadine_Riley2026_reference" status="needs_review" stale="false" population="healthy adult horses" measured-compound="amantadine" parameterization="mechanistic" topology="2C"></div>

## Citation
Riley HL, Mama KR, Jacobs ME, McKemie DS, Kass PH, Knych HK. Assessment of pharmacokinetic parameters, oral bioavailability, and physiological effects of amantadine in horses. BMC veterinary research (2026).
  ·  DOI: [10.1186/s12917-026-05672-9](https://doi.org/10.1186/s12917-026-05672-9)

## Population and dosing

**Population:** healthy adult horses · condition healthy · age group adult · n = 8.

**Dosing:** 210, 350, 700 mg, iv and oral, single.

> **Species: horse.** This record comes from an animal study (horse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

<figure class="pk-models-diagram"><img src="drugs/drug_amantadine/Amantadine_Riley2026_reference/Amantadine_Riley2026_reference.svg" alt="Amantadine_Riley2026_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_amantadine v_amantadine v2_amantadine cl_amantadine q2_amantadine fab_amantadine t1_2z_amantadine vss_amantadine"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| tvKa (1/h) | kabs | 3.16 | 1/h | 20.3 |  |
| tvV (L/kg) | V | 3.19 | L/kg | 11.8 | 0.093 (None% RSE) |
| tvV2 (L/kg) | V2 | 2.17 | L/kg | 10.7 | 0.039 (None% RSE) |
| tvCl (mL/min/kg) | CL | 22.4 | mL/min/kg | 7.92 | 0.042 (None% RSE) |
| tvCl2 (mL/min/kg) | Q2 | 6.78 | mL/min/kg | 18.4 |  |
| tvFbio (%) | Fab | 23.2 |  | 13.6 |  |
| K10 HL (h) | t1/2z | 1.64 | h | 13.6 |  |
| Vdss (L/kg) | Vss | 5.36 | L/kg | 8.16 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_amantadine/Amantadine_Riley2026_reference/Amantadine_Riley2026_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.947). Primary extraction retained.">cross-check: partial</span> <span class="pk-badge pk-badge--species" title="Animal study (horse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">horse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**F use library defaults, not estimates from this paper; t6_deviations.**

These values affect the simulated profile but are not supported by this paper; they need to be extracted or explicitly justified as conventions. Extracted — amantadine: kabs 3.16 1/h, V 3.19 L/kg, V2 2.17 L/kg, CL 22.4 mL/min/kg, Q2 6.78 mL/min/kg, Fab 23.2, t1/2z 1.64 h, Vss 5.36 L/kg.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of tvcl2: this record has 6.78, the second reading none. That field does not shape the model.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| tvKa (1/h) | `Q49` · kabs | 3.16 | 1/h | 0.0008778 | 1/s | 1/h | 20.3 | tv_prefix (0.95) | Tab2:row2:col1, Tab2:row2:col2 |  |
| tvV (L/kg) | `Q61` · V | 3.19 | L/kg | 0.2233 | m3 | l/kg | 11.8 | tv_prefix (0.95) | Tab2:row3:col1, Tab2:row3:col2 | 0.093 (None% RSE) |
| tvV2 (L/kg) | `Q64` · V2 | 2.17 | L/kg | 0.1519 | m3 | l/kg | 10.7 | tv_prefix (0.95) | Tab2:row4:col1, Tab2:row4:col2 | 0.039 (None% RSE) |
| tvCl (mL/min/kg) | `Q22` · CL | 22.4 | mL/min/kg | 2.613e-05 | m3/s | ml/(min·kg) | 7.92 | tv_prefix (0.95) | Tab2:row5:col1, Tab2:row5:col2 | 0.042 (None% RSE) |
| tvCl2 (mL/min/kg) | `Q99` · Q2 | 6.78 | mL/min/kg | 7.91e-06 | m3/s | ml/(min·kg) | 18.4 | llm (0.6) | Tab2:row6:col1, Tab2:row6:col2 |  |
| tvFbio (%) | `Q40` · Fab | 23.2 |  |  |  |  | 13.6 | llm (0.6) | Tab2:row7:col1, Tab2:row7:col2 |  |
| K10 HL (h) | `Q57` · t1/2z | 1.64 | h | 5904 | s | h | 13.6 | llm_corrected (0.6) | Tab2:row9:col1, Tab2:row9:col2 |  |
| Vdss (L/kg) | `Q65` · Vss | 5.36 | L/kg | 0.3752 | m3 | l/kg | 8.16 | llm (0.6) | Tab2:row11:col1, Tab2:row11:col2 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['F', 'Tlag']

**Interpretation flags:**
- table section iiv: 'V' routed out of structural estimates ('Between subject variability (%CV)')
- table section iiv: 'V2' routed out of structural estimates ('Between subject variability (%CV)')
- table section iiv: 'Cl' routed out of structural estimates ('Between subject variability (%CV)')
- table section iiv: 'Cl2' routed out of structural estimates ('Between subject variability (%CV)')
- table section iiv: 'Fbio' routed out of structural estimates ('Between subject variability (%CV)')
- dropped duplicate Q57 ('Effective HL (h)', value '2.76') — already have one for this compound
- routed 'stdev0' → Q315 (sigma) to residual_error — variability estimate, not a structural parameter
- dropped value-less row: 'tvKa, rate of absorption'
- dropped value-less row: 'tvV, the value of the central compartment'
- dropped value-less row: 'tvV2, denotes the value of the peripheral compartment'
- dropped value-less row: 'tvCl, the clearance of drug from plasma'
- dropped value-less row: 'tvCL2, the clearance of drug from the peripheral compartment'
- dropped value-less row: 'tvlag, lag time'
- dropped value-less row: 'K10 HL = K10 half-life'
- dropped value-less row: 'Alpha HL, half-life of distribution'
- dropped value-less row: 'Beta HL, beta half-life'
- dropped value-less row: 'Vdss, volume of distribution at steady state'
- dropped value-less row: 'CV(%)' (captured trailing unit '%' for child rows)
- implicit units: 'tvKa (1/h)' → 1/h (from the popPK convention: 'The paper does not state a unit for the absorption rate constant (kabs/tvKa). By population PK convention, first-order r')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=amantadine
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `glm-5.3-flash`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.947 (18/19 fields) | 1 |

<details><summary>1 field discrepancy</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[tvcl2]` | 6.78 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Tab2:row5:col1', 'Tab2:row5:col2'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Tab2:row2:col1', 'Tab2:row2:col2'] |
| C5_dimension_Q57 | pass | [time] |  | ['Tab2:row9:col1', 'Tab2:row9:col2'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Tab2:row3:col1', 'Tab2:row3:col2'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Tab2:row4:col1', 'Tab2:row4:col2'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Tab2:row11:col1', 'Tab2:row11:col2'] |
| C5_dimension_Q99 | pass | [length] ** 3 / [time] |  | ['Tab2:row6:col1', 'Tab2:row6:col2'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 22.4 | ['Tab2:row5:col1', 'Tab2:row5:col2'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 94.1 L/h | ['Tab2:row5:col1', 'Tab2:row5:col2'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 223 L | ['Tab2:row3:col1', 'Tab2:row3:col2'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 152 L | ['Tab2:row4:col1', 'Tab2:row4:col2'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 375 L | ['Tab2:row11:col1', 'Tab2:row11:col2'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | C_central (measured=amantadine) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | defaulted_parameters: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | pass |  | verdict partial; agreement 0.947 (18 of 19 compared fields agree, 1 extracted by one reader only); 1 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.947 | a second reader did not contradict the extraction |
| T1_cmax | reference | pass | 0.0004789 | 0.0005863 | 1.224 | reported 478.9 ng/mL→SI vs simulated kg/m3 |
| T1_tmax | reference | pass | 1 | 0.7808 | 0.7808 | reported 1.0 h→SI vs simulated h |
| T1_tmax | reference | pass | 0.63 | 0.7808 | 1.239 | reported 0.63 h→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_amantadine/Amantadine_Riley2026_reference/Amantadine_Riley2026_reference_modelica.zip" download>Amantadine_Riley2026_reference_modelica.zip</a> <span class="pk-size">(4.7 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_amantadine/Amantadine_Riley2026_reference/Amantadine_Riley2026_reference_fmi.zip" download>Amantadine_Riley2026_reference_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_amantadine/Amantadine_Riley2026_reference/Amantadine_Riley2026_reference_matlab.zip" download>Amantadine_Riley2026_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_amantadine/Amantadine_Riley2026_reference/Amantadine_Riley2026_reference_matlab_simbio.zip" download>Amantadine_Riley2026_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_amantadine/Amantadine_Riley2026_reference/Amantadine_Riley2026_reference_sbml.zip" download>Amantadine_Riley2026_reference_sbml.zip</a> <span class="pk-size">(2.6 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_amantadine/Amantadine_Riley2026_reference/Amantadine_Riley2026_reference_cellml.zip" download>Amantadine_Riley2026_reference_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-11-29).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.1512 | kg/mol |
| input | dosing | `F` | 0.9 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.00021 | kg |
| input | model | `Cl` | 2.613e-05 | m3/s |
| input | model | `VdPerKg` | 0.00319 | m3/kg |
| input | model | `VdpPerKg` | 0.00217 | m3/kg |
| input | model | `k12` | 7.91e-06 | m3/s |
| input | model | `k21` | 7.91e-06 | m3/s |
| input | model | `ka` | 0.0008778 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Riley HL, Mama KR, Jacobs ME, McKemie DS, Kass PH, Knych HK. Assessment of pharmacokinetic parameters, oral bioavailability, and physiological effects of amantadine in horses. BMC veterinary research (2026). [doi:10.1186/s12917-026-05672-9](https://doi.org/10.1186/s12917-026-05672-9)

**This record:** Pharmacolibrary, model `Amantadine_Riley2026_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_amantadine/Amantadine_Riley2026_reference>

```bibtex
@misc{pharmacolibrary_AmantadineRiley2026reference,
  title  = {{Pharmacolibrary model Amantadine_Riley2026_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_amantadine/Amantadine_Riley2026_reference},
  note   = {Parameters from doi:10.1186/s12917-026-05672-9},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 210 mg, single dose, first-order absorption (ka 3.16 /h, F 0.9). Doses in the paper: 210, 350, 700 mg.

<dbs-fmusim paramsurl="drugs/drug_amantadine/Amantadine_Riley2026_reference/Amantadine_Riley2026_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_amantadine/Amantadine_Riley2026_reference/Amantadine_Riley2026_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Amantadine_Riley2026_reference_params.json` · controls `Amantadine_Riley2026_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. [Report a problem with this record](https://github.com/pharmacolibrary/pharmacolibrary.github.io/issues/new?title=%5Bamantadine%5D%20Amantadine_Riley2026_reference&body=Drug%3A%20amantadine%0ARecord%3A%20Amantadine_Riley2026_reference%0APaper%3A%20Riley_2026%0APage%3A%20https%3A//pharmacolibrary.github.io/%23/drugs/drug_amantadine/Amantadine_Riley2026_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A)</sub>  
<sub>Pharmacolibrary · extracted 2026-10-06 12:39 UTC</sub>
