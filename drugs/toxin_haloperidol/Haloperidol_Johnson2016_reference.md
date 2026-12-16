<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Haloperidol&quot;,&quot;href&quot;:&quot;drugs/toxin_haloperidol/&quot;},{&quot;label&quot;:&quot;Johnson_2016 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Haloperidol_Franken2017_reference&quot;,&quot;label&quot;:&quot;Franken_2017_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_haloperidol/Haloperidol_Franken2017_reference.md&quot;,&quot;status&quot;:&quot;Reproduces paper&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Haloperidol_Holley1983_reference&quot;,&quot;label&quot;:&quot;Holley_1983_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_haloperidol/Haloperidol_Holley1983_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Haloperidol_Johnson2016_reference&quot;,&quot;label&quot;:&quot;Johnson_2016_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_haloperidol/Haloperidol_Johnson2016_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Haloperidol_Li2022_base&quot;,&quot;label&quot;:&quot;Li_2022_base&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_haloperidol/Haloperidol_Li2022_base.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Haloperidol_Li2022_final&quot;,&quot;label&quot;:&quot;Li_2022_final&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_haloperidol/Haloperidol_Li2022_final.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Haloperidol_Li2022_reference&quot;,&quot;label&quot;:&quot;Li_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_haloperidol/Haloperidol_Li2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Haloperidol — `Haloperidol_Johnson2016_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.30).">human + animal</span>

> cross_check_disputed; x1_cross_check.

<div class="pk-model-meta" hidden drug="Haloperidol" model-id="Haloperidol_Johnson2016_reference" status="needs_review" stale="false" population="humans (healthy/schizophrenia) and rats for model basis" measured-compound="haloperidol" parameterization="apparent" topology="2C"></div>

## Citation
Johnson M, Kozielska M, Pilla Reddy V, Vermeulen A, Barton HA, Grimwood S et al. Translational Modeling in Schizophrenia: Predicting Human Dopamine D2 Receptor Occupancy. Pharmaceutical research 33(4):1003–1017 (2016).
  ·  DOI: [10.1007/s11095-015-1846-4](https://doi.org/10.1007/s11095-015-1846-4)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** review reference.

> **Species: human + animal.** The paper reports both human and animal data; check which group this record describes before reading it as human pharmacology (read from the LLM relevance screen, p(non-human) 0.30).

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/toxin_haloperidol/Haloperidol_Johnson2016_reference/Haloperidol_Johnson2016_reference.svg" alt="Haloperidol_Johnson2016_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_haloperidol v1_haloperidol v2_haloperidol q_haloperidol kabs_haloperidol"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL eff (L/h) based on ER | CL/F | 8.58 | L/h |
| Vc (L) | V1 | 719.0 | L |
| Vp (L) | V2 | 1500.0 | L |
| Q (L/h) | Q | 140.0 | L/h |
| Ka (h -1 ) | kabs | 1.37 | h -1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_haloperidol/Haloperidol_Johnson2016_reference/Haloperidol_Johnson2016_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss:120b (not confirmed, agreement 0.13). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="The paper reports both human and animal data (from the LLM relevance screen, p(non-human) 0.30).">human + animal</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**cross_check_disputed; x1_cross_check.**

Extracted — haloperidol: CL/F 8.58 L/h, V1 719 L, V2 1.5e+03 L, Q 140 L/h, kabs 1.37 h -1.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on parameter Q22: this record has 37.9, the second reading 2.04; it also differs on 19 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL eff (L/h) based on ER | `Q27` · CL/F | 8.58 | L/h | 2.383e-06 | m3/s | L/h | review (0.7) | Johnson_2016:review |
| Vc (L) | `Q63` · V1 | 719.0 | L | 0.719 | m3 | L | review (0.7) | Johnson_2016:review |
| Vp (L) | `Q64` · V2 | 1500.0 | L | 1.5 | m3 | L | review (0.7) | Johnson_2016:review |
| Q (L/h) | `Q30` · Q | 140.0 | L/h | 3.889e-05 | m3/s | L/h | review (0.7) | Johnson_2016:review |
| Ka (h -1 ) | `Q49` · kabs | 1.37 | h -1 | 0.0003806 | 1/s | 1/h | review (0.7) | Johnson_2016:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- built from REVIEW reference values (Johnson_2016) — secondary source
- volume reported by review

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `glm-5.3-flash`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | not confirmed | 0.13 (3/23 fields) | 20 |

<details><summary>20 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `model.parameterization` | apparent | mechanistic | mismatch |
| `gpt-oss:120b` | `model.topology_template` | 2C | 1C | mismatch |
| `gpt-oss:120b` | `values[Q22]` | 37.9 | 2.04 | mismatch |
| `gpt-oss:120b` | `values[Q23]` | 2.04 | 2.13 | mismatch |
| `gpt-oss:120b` | `values[Q27]` | 8.58 |  | only_one_extracted |
| `gpt-oss:120b` | `values[Q307]` | 1.2 |  | only_one_extracted |
| `gpt-oss:120b` | `values[Q30]` | 140.0 |  | only_one_extracted |
| `gpt-oss:120b` | `values[Q322]` | 0.7 |  | only_one_extracted |
| `gpt-oss:120b` | `values[Q330]` | 8.316 | 3.04 | mismatch |
| `gpt-oss:120b` | `values[Q331]` | 82.0 | 14.6 | mismatch |
| `gpt-oss:120b` | `values[Q332]` | 28.0 | 195 | mismatch |
| `gpt-oss:120b` | `values[Q354]` | 0.433 |  | only_one_extracted |
| `gpt-oss:120b` | `values[Q40]` | 60.0 |  | only_one_extracted |
| `gpt-oss:120b` | `values[Q410]` | 100.0 | 28.3 | mismatch |
| `gpt-oss:120b` | `values[Q412]` | 493.0 |  | only_one_extracted |
| `gpt-oss:120b` | `values[Q49]` | 1.37 |  | only_one_extracted |
| `gpt-oss:120b` | `values[Q61]` | 1.4 | 0.150 | mismatch |
| `gpt-oss:120b` | `values[Q63]` | 719.0 |  | only_one_extracted |
| `gpt-oss:120b` | `values[Q64]` | 1500.0 |  | only_one_extracted |
| `gpt-oss:120b` | `values[Q77]` |  | 1.40 | only_one_extracted |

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
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Johnson_2016:review'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Johnson_2016:review'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Johnson_2016:review'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Johnson_2016:review'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Johnson_2016:review'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 8.58 L/h | ['Johnson_2016:review'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 719 L | ['Johnson_2016:review'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 1.5e+03 L | ['Johnson_2016:review'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_apparent_invariant | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable | pass | C_central (measured=haloperidol) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_topology_template | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check | fail | no second reader contradicts | verdict disputed; agreement 0.13 (3 of 23 compared fields agree, 11 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.13 | cross-check contradicted by a second reader: verdict disputed; agreement 0.13 (3 of 23 compared fields agree, 11 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_haloperidol/Haloperidol_Johnson2016_reference/Haloperidol_Johnson2016_reference_modelica.zip" download>Haloperidol_Johnson2016_reference_modelica.zip</a> <span class="pk-size">(3.7 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_haloperidol/Haloperidol_Johnson2016_reference/Haloperidol_Johnson2016_reference_fmi.zip" download>Haloperidol_Johnson2016_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_haloperidol/Haloperidol_Johnson2016_reference/Haloperidol_Johnson2016_reference_matlab.zip" download>Haloperidol_Johnson2016_reference_matlab.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-check pk-check-fail" title="Cmax and AUC against the .mo run in OpenModelica, tolerance 2 %">FAIL</span> <span class="pk-check-why">Cmax −11.4 %, AUC −27 %</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_haloperidol/Haloperidol_Johnson2016_reference/Haloperidol_Johnson2016_reference_matlab_simbio.zip" download>Haloperidol_Johnson2016_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_haloperidol/Haloperidol_Johnson2016_reference/Haloperidol_Johnson2016_reference_sbml.zip" download>Haloperidol_Johnson2016_reference_sbml.zip</a> <span class="pk-size">(2.7 kB)</span></td><td><span class="pk-check pk-check-fail" title="Cmax and AUC against the .mo run in OpenModelica, tolerance 2 %">FAIL</span> <span class="pk-check-why">Cmax −11.7 %, AUC −27 %</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_haloperidol/Haloperidol_Johnson2016_reference/Haloperidol_Johnson2016_reference_cellml.zip" download>Haloperidol_Johnson2016_reference_cellml.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-check pk-check-fail" title="Cmax and AUC against the .mo run in OpenModelica, tolerance 2 %; CellML: AttributeError: &#x27;Generator&#x27; object has no attribute &#x27;setProfile&#x27;">FAIL</span> <span class="pk-check-why">run failed</span></td></tr>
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
| input | compound | `MM` | 0.3759 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 8e-06 | kg |
| input | model | `Cl` | 2.383e-06 | m3/s |
| input | model | `VdPerKg` | 0.01027 | m3/kg |
| input | model | `k12` | 5.409e-05 | m3/s |
| input | model | `k21` | 2.593e-05 | m3/s |
| input | model | `ka` | 0.0003806 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Johnson M, Kozielska M, Pilla Reddy V, Vermeulen A, Barton HA, Grimwood S et al. Translational Modeling in Schizophrenia: Predicting Human Dopamine D2 Receptor Occupancy. Pharmaceutical research 33(4):1003–1017 (2016). [doi:10.1007/s11095-015-1846-4](https://doi.org/10.1007/s11095-015-1846-4)

**This record:** Pharmacolibrary, model `Haloperidol_Johnson2016_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_haloperidol/Haloperidol_Johnson2016_reference>

```bibtex
@misc{pharmacolibrary_HaloperidolJohnson2016reference,
  title  = {{Pharmacolibrary model Haloperidol_Johnson2016_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_haloperidol/Haloperidol_Johnson2016_reference},
  note   = {Parameters from doi:10.1007/s11095-015-1846-4},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 8 mg, single dose, first-order absorption (ka 1.37 /h, F 1). _The paper's dose was not captured; the default is the WHO ATC DDD 8 mg oral (N05AD01) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/toxin_haloperidol/Haloperidol_Johnson2016_reference/Haloperidol_Johnson2016_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/toxin_haloperidol/Haloperidol_Johnson2016_reference/Haloperidol_Johnson2016_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Haloperidol_Johnson2016_reference_params.json` · controls `Haloperidol_Johnson2016_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bhaloperidol%5D%20Haloperidol_Johnson2016_reference&amp;body=Drug%3A%20haloperidol%0ARecord%3A%20Haloperidol_Johnson2016_reference%0APaper%3A%20Johnson_2016%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_haloperidol%2FHaloperidol_Johnson2016_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 18:44 UTC</sub>
