<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Amiodarone&quot;,&quot;href&quot;:&quot;drugs/toxin_amiodarone/&quot;},{&quot;label&quot;:&quot;Lescroart_2022 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Amiodarone_Brien1990_reference&quot;,&quot;label&quot;:&quot;Brien_1990_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_amiodarone/Amiodarone_Brien1990_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Amiodarone_Deb2021_reference&quot;,&quot;label&quot;:&quot;Deb_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_amiodarone/Amiodarone_Deb2021_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Amiodarone_Pollak2000_reference&quot;,&quot;label&quot;:&quot;Pollak_2000_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_amiodarone/Amiodarone_Pollak2000_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Amiodarone_Freedman1991_reference&quot;,&quot;label&quot;:&quot;Freedman_1991_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_amiodarone/Amiodarone_Freedman1991_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Amiodarone_Lescroart2022_reference&quot;,&quot;label&quot;:&quot;Lescroart_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_amiodarone/Amiodarone_Lescroart2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Amiodarone_RodrguezFernndez2022_reference&quot;,&quot;label&quot;:&quot;Rodr\u00edguez-Fern\u00e1ndez_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_amiodarone/Amiodarone_RodrguezFernndez2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Amiodarone — `Amiodarone_Lescroart2022_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (pig), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">pig</span>

> The model does not reproduce the paper's peak concentration (Cmax) (paper 0.123, model 0.000927); the model does not reproduce the paper's time of the peak (tmax) (paper 0.025, model 2.65) (+2 more).

<div class="pk-model-meta" hidden drug="Amiodarone" model-id="Amiodarone_Lescroart2022_reference" status="needs_review" stale="false" population="pigs undergoing CPR with and without VV ECMO" measured-compound="Amiodarone" parameterization="mechanistic" topology="2C"></div>

## Citation
Lescroart M, Pressiat C, Péquignot B, Tran N, Hébert JL, Alsagheer N et al. Impaired Pharmacokinetics of Amiodarone under Veno-Venous Extracorporeal Membrane Oxygenation: From Bench to Bedside. Pharmaceutics 14(5):974 (2022).
  ·  DOI: [10.3390/pharmaceutics14050974](https://doi.org/10.3390/pharmaceutics14050974)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** pigs undergoing CPR with and without VV ECMO · condition cardiac arrest/CPR under ARDS with VV ECMO · age group adult · n = 10.

**Dosing:** 100, 300 mg, iv, single.

> **Species: pig.** This record comes from an animal study (pig), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/toxin_amiodarone/Amiodarone_Lescroart2022_reference/Amiodarone_Lescroart2022_reference.svg" alt="Amiodarone_Lescroart2022_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_amiodarone v1_amiodarone q_amiodarone v2_amiodarone kabs_amiodarone"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| Cl (L/h) | CL | 0.39 | L/h | 18.3 |
| Vc (L) | V1 | 1.09 | L | 28.5 |
| Q (L/h) | Q | 0.33 | L/h | 10.4 |
| Vp (L) | V2 | 1.64 | L | 24.4 |
| k a3 | kabs | 2.05 | h -1 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_amiodarone/Amiodarone_Lescroart2022_reference/Amiodarone_Lescroart2022_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="a second model re-read this paper; the two readings agree on 0.0 of the compared fields. Primary extraction retained.">cross-check: partial</span> <span class="pk-badge pk-badge--species" title="Animal study (pig), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">pig</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's peak concentration (Cmax) (paper 0.123, model 0.000927); the model does not reproduce the paper's time of the peak (tmax) (paper 0.025, model 2.65) (+2 more).**

Simulated as the paper dosed it, the model's peak concentration (Cmax) differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's time of the peak (tmax) differs from the value the paper reports by more than the tolerance. These values affect the simulated profile but are not supported by this paper; they need to be extracted or explicitly justified as conventions. Extracted — amiodarone: CL 0.39 L/h, V1 1.09 L, Q 0.33 L/h, V2 1.64 L, kabs 2.05 h -1.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| Cl (L/h) | `Q22` · CL | 0.39 | L/h | 1.083e-07 | m3/s | l/h | 18.3 | exact (1) | pharmaceutics-14-00974-t003:row2:col1 |
| Vc (L) | `Q63` · V1 | 1.09 | L | 0.00109 | m3 | l | 28.5 | exact (1) | pharmaceutics-14-00974-t003:row3:col1 |
| Q (L/h) | `Q30` · Q | 0.33 | L/h | 9.167e-08 | m3/s | l/h | 10.4 | exact (1) | pharmaceutics-14-00974-t003:row6:col1 |
| Vp (L) | `Q64` · V2 | 1.64 | L | 0.00164 | m3 | l | 24.4 | exact (1) | pharmaceutics-14-00974-t003:row7:col1 |
| k a3 | `Q49` · kabs | 2.05 | h -1 | 0.0005694 | 1/s | 1/h |  | review_gapfill (0.7) | Rodríguez-Fernández_2022:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['F', 'Tlag']

**Interpretation flags:**
- table section iiv: 'ωCl (%)' routed out of structural estimates ('Between subject intervariability')
- table section iiv: 'ωVc (%)' routed out of structural estimates ('Between subject intervariability')
- table section residual_error: 'σ (%)' routed out of structural estimates ('Residual variability')
- 'βECMO/Cl' is a β covariate effect on E, not Q31 (llm link set aside)
- dropped unlinked row (NIL): 'βECMO/Cl' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-14-00974-t003:row4:col1'])
- 'βECMO/Vc' is a β covariate effect on E, not Q22 (llm link set aside)
- dropped unlinked row (NIL): 'βECMO/Vc' — extend the ontology if this is a real PK parameter (source ['pharmaceutics-14-00974-t003:row5:col1'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Amiodarone
- gap-filled Q49 (kabs) from Rodríguez-Fernández_2022's review values (primary lacked it)

**Extraction notes:**
- LLM selected parameter table(s) 3

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['pharmaceutics-14-00974-t003:row2:col1'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['pharmaceutics-14-00974-t003:row6:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Rodríguez-Fernández_2022:review'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['pharmaceutics-14-00974-t003:row3:col1'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['pharmaceutics-14-00974-t003:row7:col1'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.39 | ['pharmaceutics-14-00974-t003:row2:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.39 L/h | ['pharmaceutics-14-00974-t003:row2:col1'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 1.09 L | ['pharmaceutics-14-00974-t003:row3:col1'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 1.64 L | ['pharmaceutics-14-00974-t003:row7:col1'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | C_central (measured=Amiodarone) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | defaulted_parameters: not acceptable |  | LLM adjudication → deterministic rule |
| T1_cmax | reference | fail | 0.1235 | 0.0009267 | 0.0075 | mg/L→SI vs simulated kg/m3 |
| T1_cmax | reference | fail | 0.0617 | 0.0009267 | 0.015 | mg/L→SI vs simulated kg/m3 |
| T1_cmax | reference | skipped | 0.02 | 0.0009267 |  | unresolved concentration unit (exp 'Cmax, VV ECMO vs control', sim 'kg/m3') |
| T1_cmax | reference | fail | 0.0641 | 0.0009267 | 0.0145 | mg/L→SI vs simulated kg/m3 |
| T1_tmax | reference | fail | 0.025 | 2.645 | 105.8 | s→SI vs simulated h |
| T1_tmax | reference | fail | 0.025 | 2.645 | 105.8 | s→SI vs simulated h |
| T1_tmax | reference | skipped | 1 | 2.645 |  | unresolved time unit 'Tmax, control vs VV ECMO' |
| T1_tmax | reference | fail | 0.01361 | 2.645 | 194.3 | s→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_amiodarone/Amiodarone_Lescroart2022_reference/Amiodarone_Lescroart2022_reference_modelica.zip" download>Amiodarone_Lescroart2022_reference_modelica.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_amiodarone/Amiodarone_Lescroart2022_reference/Amiodarone_Lescroart2022_reference_fmi.zip" download>Amiodarone_Lescroart2022_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_amiodarone/Amiodarone_Lescroart2022_reference/Amiodarone_Lescroart2022_reference_matlab.zip" download>Amiodarone_Lescroart2022_reference_matlab.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-check pk-check-fail" title="Cmax and AUC against the .mo run in OpenModelica, tolerance 2 %">FAIL</span> <span class="pk-check-why">Cmax +5.15e+03 %, AUC +911 %</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_amiodarone/Amiodarone_Lescroart2022_reference/Amiodarone_Lescroart2022_reference_matlab_simbio.zip" download>Amiodarone_Lescroart2022_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_amiodarone/Amiodarone_Lescroart2022_reference/Amiodarone_Lescroart2022_reference_sbml.zip" download>Amiodarone_Lescroart2022_reference_sbml.zip</a> <span class="pk-size">(2.6 kB)</span></td><td><span class="pk-check pk-check-fail" title="Cmax and AUC against the .mo run in OpenModelica, tolerance 2 %">FAIL</span> <span class="pk-check-why">Cmax +5.15e+03 %, AUC +911 %</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_amiodarone/Amiodarone_Lescroart2022_reference/Amiodarone_Lescroart2022_reference_cellml.zip" download>Amiodarone_Lescroart2022_reference_cellml.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-check pk-check-fail" title="Cmax and AUC against the .mo run in OpenModelica, tolerance 2 %; CellML: AttributeError: &#x27;Generator&#x27; object has no attribute &#x27;setProfile&#x27;">FAIL</span> <span class="pk-check-why">run failed</span></td></tr>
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
| input | compound | `MM` | 0.6453 | kg/mol |
| input | dosing | `F` | 0.9 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0001 | kg |
| input | model | `Cl` | 1.083e-07 | m3/s |
| input | model | `VdPerKg` | 1.557e-05 | m3/kg |
| input | model | `k12` | 8.41e-05 | m3/s |
| input | model | `k21` | 5.589e-05 | m3/s |
| input | model | `ka` | 0.0005694 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Lescroart M, Pressiat C, Péquignot B, Tran N, Hébert JL, Alsagheer N et al. Impaired Pharmacokinetics of Amiodarone under Veno-Venous Extracorporeal Membrane Oxygenation: From Bench to Bedside. Pharmaceutics 14(5):974 (2022). [doi:10.3390/pharmaceutics14050974](https://doi.org/10.3390/pharmaceutics14050974)

**This record:** Pharmacolibrary, model `Amiodarone_Lescroart2022_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_amiodarone/Amiodarone_Lescroart2022_reference>

```bibtex
@misc{pharmacolibrary_AmiodaroneLescroart2022reference,
  title  = {{Pharmacolibrary model Amiodarone_Lescroart2022_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_amiodarone/Amiodarone_Lescroart2022_reference},
  note   = {Parameters from doi:10.3390/pharmaceutics14050974},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 100 mg, single dose, first-order absorption (ka 2.05 /h, F 0.9). Doses in the paper: 100, 300 mg.

<dbs-fmusim paramsurl="drugs/toxin_amiodarone/Amiodarone_Lescroart2022_reference/Amiodarone_Lescroart2022_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/toxin_amiodarone/Amiodarone_Lescroart2022_reference/Amiodarone_Lescroart2022_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Amiodarone_Lescroart2022_reference_params.json` · controls `Amiodarone_Lescroart2022_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bamiodarone%5D%20Amiodarone_Lescroart2022_reference&amp;body=Drug%3A%20amiodarone%0ARecord%3A%20Amiodarone_Lescroart2022_reference%0APaper%3A%20Lescroart_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_amiodarone%2FAmiodarone_Lescroart2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-12 19:26 UTC</sub>
