<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Clavulanic acid&quot;,&quot;href&quot;:&quot;drugs/drug_clavulanic_acid/&quot;},{&quot;label&quot;:&quot;Vegas_2021 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;ClavulanicAcid_Zhang2023_nlmixr2lib&quot;,&quot;label&quot;:&quot;Zhang_2023_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_clavulanic_acid/ClavulanicAcid_Zhang2023_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;ClavulanicAcid_Grgoire2026_reference&quot;,&quot;label&quot;:&quot;Gr\u00e9goire_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_clavulanic_acid/ClavulanicAcid_Grgoire2026_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;ClavulanicAcid_Vegas2021_reference&quot;,&quot;label&quot;:&quot;Vegas_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_clavulanic_acid/ClavulanicAcid_Vegas2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Clavulanic acid — `ClavulanicAcid_Vegas2021_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (dog), not measured in people (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 1.00).">dog</span>

> The record claims a two-compartment structure but lists three-compartment parameters (Q3, V3) for amoxicillin.

<div class="pk-model-meta" hidden drug="Clavulanic acid" model-id="ClavulanicAcid_Vegas2021_reference" status="needs_review" stale="false" population="healthy and critically ill dogs" measured-compound="amoxicillin" parameterization="mechanistic" topology="2C"></div>

## Citation
Vegas Cómitre MD, Cortellini S, Cherlet M, Devreese M, Roques BB, Bousquet-Melou A et al. Population Pharmacokinetics of Intravenous Amoxicillin Combined With Clavulanic Acid in Healthy and Critically Ill Dogs. Frontiers in veterinary science 8:770202 (2021).
  ·  DOI: [10.3389/fvets.2021.770202](https://doi.org/10.3389/fvets.2021.770202)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** healthy and critically ill dogs.

**Dosing:** 1400 mg, iv, multiple, every 8 h.

**Dosed compound ≠ measured compound:** dosed amoxicillin-clavulanic acid, measured amoxicillin.

> **Species: dog.** This record comes from an animal study (dog), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 1.00).

## Model

**Structure:** 3-compartment, IV mammillary model — template `PK_3C`.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_clavulanic_acid/ClavulanicAcid_Vegas2021_reference/ClavulanicAcid_Vegas2021_reference.svg" alt="ClavulanicAcid_Vegas2021_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_amoxicillin v1_amoxicillin q_amoxicillin v2_amoxicillin q3_amoxicillin v3_amoxicillin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Cl (L/kg/h) | CL | 0.336 | L/kg/h |
| V1 (L/kg) | V1 | 0.173 | L/kg |
| Cl2 (L/kg/h) | Q | 0.861 | L/kg/h |
| V2 (L/kg) | V2 | 0.174 | L/kg |
| Cl3 (L/kg/h) | Q3 | 0.0373 | L/kg/h |
| V3 (L/kg) | V3 | 0.0776 | L/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_clavulanic_acid/ClavulanicAcid_Vegas2021_reference/ClavulanicAcid_Vegas2021_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.7). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (dog), not measured in people (from an LLM reading of the title and abstract by qwen3.8-27b, p(non-human) 1.00).">dog</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record claims a two-compartment structure but lists three-compartment parameters (Q3, V3) for amoxicillin.**

The model structure is defined as two-compartment, yet the parameter list includes V3 (0.0776 L/kg) and Q3 (0.0373 L/kg/h) for amoxicillin. This forces the record to be built as a three-compartment model, conflicting with the stated topology. A second reader could not identify the dose compound or primary analyte and omitted the third intercompartmental clearance, creating disagreement. Extracted — clavulanic acid: CL 0.336 L/kg/h, V1 0.173 L/kg, Q 0.861 L/kg/h, V2 0.174 L/kg, Q3 0.0373 L/kg/h, V3 0.0776 L/kg.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has amoxicillin-clavulanic acid, the second reading unknown; it also differs on 2 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Cl (L/kg/h) | `Q22` · CL | 0.336 | L/kg/h | 6.533e-06 | m3/s | l/(h·kg) | exact (1) | tab_3:row1:col1 |
| V1 (L/kg) | `Q63` · V1 | 0.173 | L/kg | 0.01211 | m3 | l/kg | exact (1) | tab_3:row2:col1 |
| Cl2 (L/kg/h) | `Q30` · Q | 0.861 | L/kg/h | 1.674e-05 | m3/s | l/(h·kg) | special_case (0.95) | tab_3:row3:col1 |
| V2 (L/kg) | `Q64` · V2 | 0.174 | L/kg | 0.01218 | m3 | l/kg | exact (1) | tab_3:row4:col1 |
| Cl3 (L/kg/h) | `Q308` · Q3 | 0.0373 | L/kg/h | 7.253e-07 | m3/s | l/(h·kg) | llm (0.6) | tab_3:row5:col1 |
| V3 (L/kg) | `Q77` · V3 | 0.0776 | L/kg | 0.005432 | m3 | l/kg | exact (1) | tab_3:row6:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `topology_from_parameters`: topology 2C but the record's peripheral parameters describe 3 compartment(s) — built as 3C

**Interpretation flags:**
- dropped unlinked row (NIL): 'θ (Health) on Cl' — extend the ontology if this is a real PK parameter (source ['tab_3:row7:col1'])
- dropped unlinked row (NIL): 'θ (Health) on Cl2' — extend the ontology if this is a real PK parameter (source ['tab_3:row8:col1'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=amoxicillin
- structure disagreement: deterministic 2C vs LLM 3C — review compartment count

**Extraction notes:**
- LLM selected parameter table(s) 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.7 (7/10 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl3]` | 0.0373 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | amoxicillin-clavulanic acid | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | amoxicillin | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | pass |  |  |  |  |  |
| C2_base_Q22 | pass | 0.336 | 0.336 | 1 | 0.05 | footnote reference category |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  |  |  | ['tab_3:row1:col1'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  |  |  | ['tab_3:row3:col1'] |
| C5_dimension_Q308 | pass | [length] ** 3 / [time] |  |  |  | ['tab_3:row5:col1'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  |  |  | ['tab_3:row2:col1'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  |  |  | ['tab_3:row4:col1'] |
| C5_dimension_Q77 | pass | [length] ** 3 |  |  |  | ['tab_3:row6:col1'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.336 |  |  | ['tab_3:row1:col1'] |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 23.5 L/h |  |  | ['tab_3:row1:col1'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 12.1 L |  |  | ['tab_3:row2:col1'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 12.2 L |  |  | ['tab_3:row4:col1'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_output_variable | pass | C_central (measured=amoxicillin) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 4 scholar param(s) emitted or defaulted | 4 covered |  | all structural parameters accounted for |
| T3_topology_template | fail | 2C → PK_2C* | PK_3C |  | engineer template must match the scholar topology |
| T6_deviations | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check | fail | no second reader contradicts | verdict disputed; agreement 0.7 (7 of 10 compared fields agree, 1 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.7 | cross-check contradicted by a second reader: verdict disputed; agreement 0.7 (7 of 10 compared fields agree, 1 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_clavulanic_acid/ClavulanicAcid_Vegas2021_reference/ClavulanicAcid_Vegas2021_reference_modelica.zip" download>ClavulanicAcid_Vegas2021_reference_modelica.zip</a> <span class="pk-size">(3.8 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_clavulanic_acid/ClavulanicAcid_Vegas2021_reference/ClavulanicAcid_Vegas2021_reference_fmi.zip" download>ClavulanicAcid_Vegas2021_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_3C.fmu" download>PK_3C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_clavulanic_acid/ClavulanicAcid_Vegas2021_reference/ClavulanicAcid_Vegas2021_reference_matlab.zip" download>ClavulanicAcid_Vegas2021_reference_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_clavulanic_acid/ClavulanicAcid_Vegas2021_reference/ClavulanicAcid_Vegas2021_reference_matlab_simbio.zip" download>ClavulanicAcid_Vegas2021_reference_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_clavulanic_acid/ClavulanicAcid_Vegas2021_reference/ClavulanicAcid_Vegas2021_reference_sbml.zip" download>ClavulanicAcid_Vegas2021_reference_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_clavulanic_acid/ClavulanicAcid_Vegas2021_reference/ClavulanicAcid_Vegas2021_reference_cellml.zip" download>ClavulanicAcid_Vegas2021_reference_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_clavulanic_acid/ClavulanicAcid_Vegas2021_reference/ClavulanicAcid_Vegas2021_reference_nlmixr2.zip" download>ClavulanicAcid_Vegas2021_reference_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_3C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.3654 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0014 | kg |
| input | model | `Cl` | 6.533e-06 | m3/s |
| input | model | `VdPerKg` | 0.000173 | m3/kg |
| input | model | `Vdp2PerKg` | 7.76e-05 | m3/kg |
| input | model | `VdpPerKg` | 0.000174 | m3/kg |
| input | model | `k12` | 1.674e-05 | m3/s |
| input | model | `k13` | 7.253e-07 | m3/s |
| input | model | `k21` | 1.674e-05 | m3/s |
| input | model | `k31` | 7.253e-07 | m3/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_3C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Vegas Cómitre MD, Cortellini S, Cherlet M, Devreese M, Roques BB, Bousquet-Melou A et al. Population Pharmacokinetics of Intravenous Amoxicillin Combined With Clavulanic Acid in Healthy and Critically Ill Dogs. Frontiers in veterinary science 8:770202 (2021). [doi:10.3389/fvets.2021.770202](https://doi.org/10.3389/fvets.2021.770202)

**This record:** Pharmacolibrary, model `ClavulanicAcid_Vegas2021_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_clavulanic_acid/ClavulanicAcid_Vegas2021_reference>

```bibtex
@misc{pharmacolibrary_ClavulanicAcidVegas2021reference,
  title  = {{Pharmacolibrary model ClavulanicAcid_Vegas2021_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_clavulanic_acid/ClavulanicAcid_Vegas2021_reference},
  note   = {Parameters from doi:10.3389/fvets.2021.770202},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 1400 mg infusion over 10 min, single dose. Dose in the paper: 1400 mg.

<dbs-fmusim paramsurl="drugs/drug_clavulanic_acid/ClavulanicAcid_Vegas2021_reference/ClavulanicAcid_Vegas2021_reference_params.json" metaurl="assets/fmu/PK_3C.vr.json" wasmurl="assets/fmu/PK_3C.js" controlsurl="drugs/drug_clavulanic_acid/ClavulanicAcid_Vegas2021_reference/ClavulanicAcid_Vegas2021_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_3C` · parameters `ClavulanicAcid_Vegas2021_reference_params.json` · controls `ClavulanicAcid_Vegas2021_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bclavulanic_acid%5D%20ClavulanicAcid_Vegas2021_reference&amp;body=Drug%3A%20clavulanic_acid%0ARecord%3A%20ClavulanicAcid_Vegas2021_reference%0APaper%3A%20Vegas_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_clavulanic_acid%2FClavulanicAcid_Vegas2021_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-09 16:52 UTC</sub>
