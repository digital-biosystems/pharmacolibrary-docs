<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;Paritaprevir&quot;,&quot;href&quot;:&quot;drugs/drug_paritaprevir/&quot;},{&quot;label&quot;:&quot;Mensing_2016 \u00b7 ombitasavire&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Paritaprevir_Mensing2017_nlmixr2lib&quot;,&quot;label&quot;:&quot;Mensing_2017_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_paritaprevir/Paritaprevir_Mensing2017_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Paritaprevir_Mensing2016_ombitasavire&quot;,&quot;label&quot;:&quot;Mensing_2016_ombitasavire&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_paritaprevir/Paritaprevir_Mensing2016_ombitasavire.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Paritaprevir_Mensing2016_paritaprevira_b_c_d&quot;,&quot;label&quot;:&quot;Mensing_2016_paritaprevira_b_c_d&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_paritaprevir/Paritaprevir_Mensing2016_paritaprevira_b_c_d.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Paritaprevir — `Paritaprevir_Mensing2016_ombitasavire`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> cross_check_disputed; x1_cross_check.

<div class="pk-model-meta" hidden drug="Paritaprevir" model-id="Paritaprevir_Mensing2016_ombitasavire" status="needs_review" stale="false" population="patients with HCV genotype 1 infection" measured-compound="paritaprevir" parameterization="apparent" topology="2C"></div>

## Citation
Mensing S, Polepally AR, König D, Khatri A, Liu W, Podsadecki TJ et al. Population Pharmacokinetics of Paritaprevir, Ombitasvir, Dasabuvir, Ritonavir, and Ribavirin in Patients with Hepatitis C Virus Genotype 1 Infection: Combined Analysis from 9 Phase 1b/2 Studies. The AAPS journal 18(1):270–280 (2016).
  ·  DOI: [10.1208/s12248-015-9846-1](https://doi.org/10.1208/s12248-015-9846-1)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** patients with HCV genotype 1 infection · condition HCV genotype 1 infection · age group adult.

**Dosing:** 100, 400 mg, oral, multiple, every 12 h.

**Dosed compound ≠ measured compound:** dosed paritaprevir/ombitasvir/dasabuvir/ritonavir/ribavirin, measured paritaprevir.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_paritaprevir/Paritaprevir_Mensing2016_ombitasavire/Paritaprevir_Mensing2016_ombitasavire.svg" alt="Paritaprevir_Mensing2016_ombitasavire diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_paritaprevir cl_f_paritaprevir v1_f_paritaprevir q_paritaprevir v2_f_paritaprevir"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| ka, day−1 | kabs | 4.97 | day−1 |  |
| CL/F, L/day | CL/F | 579 | L/day |  |
| Vc/F, L | V1/F | 164 | L | 59 (None% RSE) |
| QF, L/day | Q | 224 | L/day |  |
| Vp/F, L | V2/F | 345 | L |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_paritaprevir/Paritaprevir_Mensing2016_ombitasavire/Paritaprevir_Mensing2016_ombitasavire_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.25). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**cross_check_disputed; x1_cross_check.**

Extracted — paritaprevir: kabs 4.97 day−1, CL/F 579 L/day, V1/F 164 L, Q 224 L/day, V2/F 345 L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has paritaprevir/ombitasvir/dasabuvir/ritonavir/ribavirin, the second reading paritaprevir; it also differs on 8 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| ka, day−1 | `Q49` · kabs | 4.97 | day−1 | 5.752e-05 | 1/s | 1/d | exact (1) | Mensing_2016_table_p7_1:row1:col2 |  |
| CL/F, L/day | `Q27` · CL/F | 579 | L/day | 6.701e-06 | m3/s | l/d | exact (1) | Mensing_2016_table_p7_1:row2:col2 |  |
| Vc/F, L | `Q290` · V1/F | 164 | L | 0.164 | m3 | l | exact (1) | Mensing_2016_table_p7_1:row3:col2 | 59 (None% RSE) |
| QF, L/day | `Q30` · Q | 224 | L/day | 2.593e-06 | m3/s | l/d | llm (0.6) | Mensing_2016_table_p7_1:row4:col2 |  |
| Vp/F, L | `Q82` · V2/F | 345 | L | 0.345 | m3 | l | exact (1) | Mensing_2016_table_p7_1:row5:col2 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- column 'ombitasavire' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=paritaprevir
- population split: 'ombitasavire' subgroup of Mensing_2016 (paper reports 2 populations: ombitasavire, paritaprevira,b,c,d)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table Mensing_2016_table_p7_1: unparsed_numeric_cell

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.25 (3/12 fields) | 9 |

<details><summary>9 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl/f]` | 579 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl/f]` |  | 3770 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka]` | 4.97 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[ka]` |  | 5.97 | only_one_extracted |
| `gpt-oss-120b` | `parameters[qf]` | 224 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc/f]` | 164 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vc/f]` |  | 638 | only_one_extracted |
| `gpt-oss-120b` | `parameters[vp/f]` | 345 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | paritaprevir/ombitasvir/dasabuvir/ritonavir/ribavirin | paritaprevir | mismatch |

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
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Mensing_2016_table_p7_1:row2:col2'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['Mensing_2016_table_p7_1:row3:col2'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Mensing_2016_table_p7_1:row4:col2'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Mensing_2016_table_p7_1:row1:col2'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['Mensing_2016_table_p7_1:row5:col2'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 24.1 L/h | ['Mensing_2016_table_p7_1:row2:col2'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 164 L | ['Mensing_2016_table_p7_1:row3:col2'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 345 L | ['Mensing_2016_table_p7_1:row5:col2'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=paritaprevir) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.25 (3 of 12 compared fields agree, 8 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.25 | cross-check contradicted by a second reader: verdict disputed; agreement 0.25 (3 of 12 compared fields agree, 8 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_cmax | reference | skipped |  | 0.0002278 |  | the transcribed record carries no number for this value |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_paritaprevir/Paritaprevir_Mensing2016_ombitasavire/Paritaprevir_Mensing2016_ombitasavire_modelica.zip" download>Paritaprevir_Mensing2016_ombitasavire_modelica.zip</a> <span class="pk-size">(4.3 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_paritaprevir/Paritaprevir_Mensing2016_ombitasavire/Paritaprevir_Mensing2016_ombitasavire_fmi.zip" download>Paritaprevir_Mensing2016_ombitasavire_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_paritaprevir/Paritaprevir_Mensing2016_ombitasavire/Paritaprevir_Mensing2016_ombitasavire_matlab.zip" download>Paritaprevir_Mensing2016_ombitasavire_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_paritaprevir/Paritaprevir_Mensing2016_ombitasavire/Paritaprevir_Mensing2016_ombitasavire_matlab_simbio.zip" download>Paritaprevir_Mensing2016_ombitasavire_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_paritaprevir/Paritaprevir_Mensing2016_ombitasavire/Paritaprevir_Mensing2016_ombitasavire_sbml.zip" download>Paritaprevir_Mensing2016_ombitasavire_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_paritaprevir/Paritaprevir_Mensing2016_ombitasavire/Paritaprevir_Mensing2016_ombitasavire_cellml.zip" download>Paritaprevir_Mensing2016_ombitasavire_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_paritaprevir/Paritaprevir_Mensing2016_ombitasavire/Paritaprevir_Mensing2016_ombitasavire_nlmixr2.zip" download>Paritaprevir_Mensing2016_ombitasavire_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.7659 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0001 | kg |
| input | model | `Cl` | 6.701e-06 | m3/s |
| input | model | `VdPerKg` | 0.002343 | m3/kg |
| input | model | `VdpPerKg` | 0.004929 | m3/kg |
| input | model | `k12` | 2.593e-06 | m3/s |
| input | model | `k21` | 2.593e-06 | m3/s |
| input | model | `ka` | 5.752e-05 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Mensing S, Polepally AR, König D, Khatri A, Liu W, Podsadecki TJ et al. Population Pharmacokinetics of Paritaprevir, Ombitasvir, Dasabuvir, Ritonavir, and Ribavirin in Patients with Hepatitis C Virus Genotype 1 Infection: Combined Analysis from 9 Phase 1b/2 Studies. The AAPS journal 18(1):270–280 (2016). [doi:10.1208/s12248-015-9846-1](https://doi.org/10.1208/s12248-015-9846-1)

**This record:** Pharmacolibrary, model `Paritaprevir_Mensing2016_ombitasavire`. <https://pharmacolibrary.github.io/#/drugs/drug_paritaprevir/Paritaprevir_Mensing2016_ombitasavire>

```bibtex
@misc{pharmacolibrary_ParitaprevirMensing2016ombitasavire,
  title  = {{Pharmacolibrary model Paritaprevir_Mensing2016_ombitasavire}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_paritaprevir/Paritaprevir_Mensing2016_ombitasavire},
  note   = {Parameters from doi:10.1208/s12248-015-9846-1},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 100 mg, single dose, first-order absorption (ka 0.207 /h, F 1). Doses in the paper: 100–400 mg.

<dbs-fmusim paramsurl="drugs/drug_paritaprevir/Paritaprevir_Mensing2016_ombitasavire/Paritaprevir_Mensing2016_ombitasavire_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_paritaprevir/Paritaprevir_Mensing2016_ombitasavire/Paritaprevir_Mensing2016_ombitasavire_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Paritaprevir_Mensing2016_ombitasavire_params.json` · controls `Paritaprevir_Mensing2016_ombitasavire_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bparitaprevir%5D%20Paritaprevir_Mensing2016_ombitasavire&amp;body=Drug%3A%20paritaprevir%0ARecord%3A%20Paritaprevir_Mensing2016_ombitasavire%0APaper%3A%20Mensing_2016%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_paritaprevir%2FParitaprevir_Mensing2016_ombitasavire%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-23 14:21 UTC</sub>
