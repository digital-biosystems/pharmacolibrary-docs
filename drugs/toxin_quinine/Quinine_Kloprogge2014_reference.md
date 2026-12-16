<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Quinine&quot;,&quot;href&quot;:&quot;drugs/toxin_quinine/&quot;},{&quot;label&quot;:&quot;Kloprogge_2014 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Quinine_Kloprogge2014_reference&quot;,&quot;label&quot;:&quot;Kloprogge_2014_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quinine/Quinine_Kloprogge2014_reference.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Quinine_Verdier1986_reference&quot;,&quot;label&quot;:&quot;Verdier_1986_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quinine/Quinine_Verdier1986_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Quinine_Adehin2019_reference&quot;,&quot;label&quot;:&quot;Adehin_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quinine/Quinine_Adehin2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Quinine_Hendriksen2013_reference&quot;,&quot;label&quot;:&quot;Hendriksen_2013_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_quinine/Quinine_Hendriksen2013_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Quinine — `Quinine_Kloprogge2014_reference`

> ## <span class="pk-badge pk-badge--green">Reproduces paper</span>

<div class="pk-model-meta" hidden drug="Quinine" model-id="Quinine_Kloprogge2014_reference" status="curated_candidate" stale="false" population="pregnant women in second and third trimester with uncomplicated Plasmodium falciparum malaria in Uganda" measured-compound="quinine" parameterization="apparent" topology="1C"></div>

## Citation
Kloprogge F, Jullien V, Piola P, Dhorda M, Muwanga S, Nosten F et al. Population pharmacokinetics of quinine in pregnant women with uncomplicated Plasmodium falciparum malaria in Uganda. The Journal of antimicrobial chemotherapy 69(11):3033-3040 (2014).
  ·  DOI: [10.1093/jac/dku228](https://doi.org/10.1093/jac/dku228)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** pregnant women in second and third trimester with uncomplicated Plasmodium falciparum malaria in Uganda · condition uncomplicated malaria during pregnancy · age group adult · n = 22.

**Dosing:** 700 mg, oral, multiple.

**Dosed compound ≠ measured compound:** dosed quinine sulphate, measured quinine.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CL/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 7 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/toxin_quinine/Quinine_Kloprogge2014_reference/Quinine_Kloprogge2014_reference.svg" alt="Quinine_Kloprogge2014_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="auct_quinine cmax_quinine tmax_quinine t1_2z_quinine cl_f_quinine vss_quinine kabs_quinine"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| AUC0-8 (mg·h/L) | AUCt | 26.2 | mg·h/L | 27.7 (None% RSE) |
| Cmax (mg/L) | Cmax | 3.95 | mg/L | 4.16 (None% RSE) |
| Tmax (h) | tmax | 3.01 | h | 2.75 (None% RSE) |
| t½ (h) | t1/2z | 14.6 | h | 16.1 (None% RSE) |
| CL/F (L /h/kg) | CL/F | 0.196 | L /h/kg | 7.69 (65.4% RSE) |
| VSS/F (L/kg) | Vss | 4.07 | L/kg | 4.02 (None% RSE) |
| ka (1/h) | kabs | 0.817 | 1/h |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_quinine/Quinine_Kloprogge2014_reference/Quinine_Kloprogge2014_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--green">Reproduces paper</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.833). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Reproduces paper: every check that could be run on this record passed.**

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of f: this record has none, the second reading none; it also differs on 1 more field. That field does not shape the model.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| AUC0-8 (mg·h/L) | `Q19` · AUCt | 26.2 | mg·h/L | 94.32 | kg*s/m3 | (h·mg)/l | llm (0.6) | DKU228TB2:row11:col2 | 27.7 (None% RSE) |
| Cmax (mg/L) | `Q32` · Cmax | 3.95 | mg/L | 0.00395 | kg/m3 | mg/l | exact (1) | DKU228TB2:row13:col2 | 4.16 (None% RSE) |
| Tmax (h) | `Q56` · tmax | 3.01 | h | 1.084e+04 | s | h | exact (1) | DKU228TB2:row14:col2 | 2.75 (None% RSE) |
| t½ (h) | `Q57` · t1/2z | 14.6 | h | 5.256e+04 | s | h | half_life_rule (0.95) | DKU228TB2:row15:col2 | 16.1 (None% RSE) |
| CL/F (L /h/kg) | `Q27` · CL/F | 0.196 | L /h/kg | 3.811e-06 | m3/s | l/(h·kg) | exact (1) | DKU228TB2:row16:col2 | 7.69 (65.4% RSE) |
| VSS/F (L/kg) | `Q65` · Vss | 4.07 | L/kg | 0.2849 | m3 | l/kg | llm (0.6) | DKU228TB2:row17:col2 | 4.02 (None% RSE) |
| ka (1/h) | `Q49` · kabs | 0.817 | 1/h | 0.0002269 | 1/s | 1/h | review_gapfill (0.7) | Kloprogge_2014:review |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| F | Q40 | exact |
| relative bioavailability | Q87 | exact |

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)
- `vss_as_v`: Vss (Q65) used as the distribution volume — no Vc/V reported

**Interpretation flags:**
- table section iiv: 'ka (1/h)' routed out of structural estimates ('IIV/IOV (% CV)a (% RSE)b')
- table section iiv: 'CL/F (L/h)' routed out of structural estimates ('IIV/IOV (% CV)a (% RSE)b')
- table section iiv: 'Vp/F (L)' routed out of structural estimates ('IIV/IOV (% CV)a (% RSE)b')
- table section iiv: 'AUC0-8 (mg·h/L)' routed out of structural estimates ('IIV/IOV (% CV)a (% RSE)b')
- table section iiv: 'AUC0-12 (mg·h/L)' routed out of structural estimates ('IIV/IOV (% CV)a (% RSE)b')
- table section iiv: 'Cmax (mg/L)' routed out of structural estimates ('IIV/IOV (% CV)a (% RSE)b')
- table section iiv: 'Tmax (h)' routed out of structural estimates ('IIV/IOV (% CV)a (% RSE)b')
- table section iiv: 't½ (h)' routed out of structural estimates ('IIV/IOV (% CV)a (% RSE)b')
- table section iiv: 'CL/F (L /h/kg)' routed out of structural estimates ('IIV/IOV (% CV)a (% RSE)b')
- table section iiv: 'VSS/F (L/kg)' routed out of structural estimates ('IIV/IOV (% CV)a (% RSE)b')
- dropped duplicate Q19 ('AUC0-12 (mg·h/L)', value '36.7') — already have one for this compound
- dropped value-less row: 'ka'
- dropped value-less row: 'absorption rate constant'
- dropped value-less row: 'CL/F'
- dropped value-less row: 'elimination clearance'
- dropped value-less row: 'Vc/F'
- dropped value-less row: 'apparent volume of distribution of the central compartment'
- dropped value-less row: 'Q/F'
- dropped value-less row: 'inter-compartmental clearance'
- dropped value-less row: 'Vp/F'
- dropped value-less row: 'apparent volume of distribution of the peripheral compartment'
- dropped value-less row: 'AUC'
- dropped value-less row: 'total area under the plasma concentration–time curve'
- dropped value-less row: 'Cmax'
- dropped value-less row: 'maximum concentration after the last dose'
- dropped value-less row: 'Tmax'
- dropped value-less row: 'time after dose to maximum concentration'
- dropped value-less row: 't½'
- dropped value-less row: 'elimination t½'
- dropped value-less row: 'VSS'
- dropped value-less row: 'sum of the post hoc apparent central and peripheral volume estimates'
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=quinine
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Kloprogge_2014's review values (primary lacked it)

**Extraction notes:**
- table DKU228TB2: unbound_uncertainty
- table DKU228TB2: unparsed_numeric_cell
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.833 (10/12 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[f]` |  |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[relative bioavailability]` |  |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  | ['DKU228TB2:row11:col2'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['DKU228TB2:row16:col2'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['DKU228TB2:row13:col2'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Kloprogge_2014:review'] |
| C5_dimension_Q56 | pass | [time] |  | ['DKU228TB2:row14:col2'] |
| C5_dimension_Q57 | pass | [time] |  | ['DKU228TB2:row15:col2'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['DKU228TB2:row17:col2'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 13.7 L/h | ['DKU228TB2:row16:col2'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 285 L | ['DKU228TB2:row17:col2'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=quinine) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 2 scholar param(s) emitted or defaulted | 2 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | pass |  | verdict partial; agreement 0.833 (10 of 12 compared fields agree, 2 extracted by one reader only); 1 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.833 | a second reader did not contradict the extraction |
| T1_t_half_terminal | reference | pass | 14.6 | 14.39 | 0.9857 | reported 14.6 h→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_quinine/Quinine_Kloprogge2014_reference/Quinine_Kloprogge2014_reference_modelica.zip" download>Quinine_Kloprogge2014_reference_modelica.zip</a> <span class="pk-size">(4.7 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_quinine/Quinine_Kloprogge2014_reference/Quinine_Kloprogge2014_reference_fmi.zip" download>Quinine_Kloprogge2014_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_quinine/Quinine_Kloprogge2014_reference/Quinine_Kloprogge2014_reference_matlab.zip" download>Quinine_Kloprogge2014_reference_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_quinine/Quinine_Kloprogge2014_reference/Quinine_Kloprogge2014_reference_matlab_simbio.zip" download>Quinine_Kloprogge2014_reference_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_quinine/Quinine_Kloprogge2014_reference/Quinine_Kloprogge2014_reference_sbml.zip" download>Quinine_Kloprogge2014_reference_sbml.zip</a> <span class="pk-size">(2.8 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_quinine/Quinine_Kloprogge2014_reference/Quinine_Kloprogge2014_reference_cellml.zip" download>Quinine_Kloprogge2014_reference_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/toxin_quinine/Quinine_Kloprogge2014_reference/Quinine_Kloprogge2014_reference_nlmixr2.zip" download>Quinine_Kloprogge2014_reference_nlmixr2.zip</a> <span class="pk-size">(2.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.3244 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0007 | kg |
| input | model | `Cl` | 3.811e-06 | m3/s |
| input | model | `VdPerKg` | 0.00407 | m3/kg |
| input | model | `ka` | 0.0002269 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Kloprogge F, Jullien V, Piola P, Dhorda M, Muwanga S, Nosten F et al. Population pharmacokinetics of quinine in pregnant women with uncomplicated Plasmodium falciparum malaria in Uganda. The Journal of antimicrobial chemotherapy 69(11):3033-3040 (2014). [doi:10.1093/jac/dku228](https://doi.org/10.1093/jac/dku228)

**This record:** Pharmacolibrary, model `Quinine_Kloprogge2014_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_quinine/Quinine_Kloprogge2014_reference>

```bibtex
@misc{pharmacolibrary_QuinineKloprogge2014reference,
  title  = {{Pharmacolibrary model Quinine_Kloprogge2014_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_quinine/Quinine_Kloprogge2014_reference},
  note   = {Parameters from doi:10.1093/jac/dku228},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 700 mg, single dose, first-order absorption (ka 0.817 /h, F 1). Dose in the paper: 700 mg.

<dbs-fmusim paramsurl="drugs/toxin_quinine/Quinine_Kloprogge2014_reference/Quinine_Kloprogge2014_reference_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/toxin_quinine/Quinine_Kloprogge2014_reference/Quinine_Kloprogge2014_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `Quinine_Kloprogge2014_reference_params.json` · controls `Quinine_Kloprogge2014_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bquinine%5D%20Quinine_Kloprogge2014_reference&amp;body=Drug%3A%20quinine%0ARecord%3A%20Quinine_Kloprogge2014_reference%0APaper%3A%20Kloprogge_2014%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_quinine%2FQuinine_Kloprogge2014_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 04:49 UTC</sub>
