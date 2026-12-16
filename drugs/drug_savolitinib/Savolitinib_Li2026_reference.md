<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L01E&quot;,&quot;href&quot;:&quot;atc/L01E.md&quot;},{&quot;label&quot;:&quot;savolitinib&quot;,&quot;href&quot;:&quot;drugs/drug_savolitinib/&quot;},{&quot;label&quot;:&quot;Li_2026 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Savolitinib_Li2026_reference&quot;,&quot;label&quot;:&quot;Li_2026_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_savolitinib/Savolitinib_Li2026_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Savolitinib_Jones2023_reference&quot;,&quot;label&quot;:&quot;Jones_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_savolitinib/Savolitinib_Jones2023_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# savolitinib — `Savolitinib_Li2026_reference`

> ## <span class="pk-badge pk-badge--blue" title="molar_mass_missing:M2: a molar mass is missing: the model forms 1 mg of metabolite per mg of parent converted, not one molecule per molecule">Simulated</span>

<div class="pk-model-meta" hidden drug="savolitinib" model-id="Savolitinib_Li2026_reference" status="simulated" stale="false" population="patients with advanced solid tumours" measured-compound="savolitinib" parameterization="apparent" topology="parent_metabolite"></div>

## Citation
Li X, Zhong Y, Song J, Zhong Z, Wang J. Population Pharmacokinetics of Savolitinib and Its Active Metabolite M2 in Patients with Advanced Solid Tumour. European Journal of Drug Metabolism and Pharmacokinetics 51(6):717-725 (2026).
  ·  DOI: [10.1007/s13318-026-01034-w](https://doi.org/10.1007/s13318-026-01034-w)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** patients with advanced solid tumours · condition advanced solid tumour · age group adult.

## Model

**Structure:** parent–metabolite model: parent with 2 compartment(s); metabolite M2: 2 compartment(s); formed from the central compartment; oral dose — template `PK_3M_9C`.  
**Parameterization:** CL/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 9 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_savolitinib/Savolitinib_Li2026_reference/Savolitinib_Li2026_reference.svg" alt="Savolitinib_Li2026_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="kabs_savolitinib v1_f_savolitinib cl_f_savolitinib cl_f_m2 v1_f_m2 q_savolitinib v2_f_savolitinib q_m2 v2_f_m2"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| θ1 KA (1/h) | kabs | 0.742 | 1/h | 5.7 |
| θ2 V2P/F (L) | V1/F | 144 | L | 2.5 |
| θ3 CLP/F (L/h) | CL/F | 31.4 | L/h | 2.1 |
| θ4 CLM/F (L/h) | CL/F | 68.4 | L/h | 2.3 |
| θ5 V3M/F (L) | V1/F | 20 | L | 4.4 |
| θ6 QP (L/h) | Q | 1.56 | L/h | 9.2 |
| θ7 V4P/F (L) | V2/F | 15.3 | L | 3.8 |
| θ8 QM (L/h) | Q | 9.02 | L/h | 2.4 |
| θ9 V5M/F (L) | V2/F | 274 | L | 4.2 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_savolitinib/Savolitinib_Li2026_reference/Savolitinib_Li2026_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- a molar mass is missing: the model forms 1 mg of metabolite per mg of parent converted, not one molecule per molecule

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--blue" title="molar_mass_missing:M2: a molar mass is missing: the model forms 1 mg of metabolite per mg of parent converted, not one molecule per molecule">Simulated</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Simulated; t3_molar_mass[M2] (advisory).**

Extracted — savolitinib: kabs 0.742 1/h, V1/F 144 L, CL/F 31.4 L/h, Q 1.56 L/h, V2/F 15.3 L; M2: CL/F 68.4 L/h, V1/F 20 L, Q 9.02 L/h, V2/F 274 L.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| θ1 KA (1/h) | `Q49` · kabs | 0.742 | 1/h | 0.0002061 | 1/s | 1/h | 5.7 | exact (1) | tab_0:row3:col1 |
| θ2 V2P/F (L) | `Q290` · V1/F | 144 | L | 0.144 | m3 | l | 2.5 | exact (1) | tab_0:row4:col1 |
| θ3 CLP/F (L/h) | `Q27` · CL/F | 31.4 | L/h | 8.722e-06 | m3/s | l/h | 2.1 | exact (1) | tab_0:row5:col1 |
| θ4 CLM/F (L/h) | `Q27` · CL/F | 68.4 | L/h | 1.9e-05 | m3/s | l/h | 2.3 | exact (1) | tab_0:row6:col1 |
| θ5 V3M/F (L) | `Q290` · V1/F | 20 | L | 0.02 | m3 | l | 4.4 | exact (1) | tab_0:row7:col1 |
| θ6 QP (L/h) | `Q30` · Q | 1.56 | L/h | 4.333e-07 | m3/s | l/h | 9.2 | exact (1) | tab_0:row8:col1 |
| θ7 V4P/F (L) | `Q82` · V2/F | 15.3 | L | 0.0153 | m3 | l | 3.8 | exact (1) | tab_0:row9:col1 |
| θ8 QM (L/h) | `Q30` · Q | 9.02 | L/h | 2.506e-06 | m3/s | l/h | 2.4 | exact (1) | tab_0:row10:col1 |
| θ9 V5M/F (L) | `Q82` · V2/F | 274 | L | 0.274 | m3 | l | 4.2 | exact (1) | tab_0:row11:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- compound tags: 10 row(s) → M2 (name 10)
- table section iiv: 'η1 ω 2 KA' routed out of structural estimates ('Between-subject variability')
- table section iiv: 'η2 ω 2 V2P/F' routed out of structural estimates ('Between-subject variability')
- table section iiv: 'η3 ω 2 CLP/F' routed out of structural estimates ('Between-subject variability')
- table section iiv: 'η4 ω 2 CLM/F' routed out of structural estimates ('Between-subject variability')
- table section residual_error: 'ε1 Proportional error for savoli-' routed out of structural estimates ('Residual variability')
- dropped unlinked row (NIL): 'θ10 BW on CLM/F' — extend the ontology if this is a real PK parameter (source ['tab_0:row13:col1'])
- dropped unlinked row (NIL): 'θ11 ALP on CLP/F' — extend the ontology if this is a real PK parameter (source ['tab_0:row14:col1'])
- dropped unlinked row (NIL): 'θ12 BW on CLP/F' — extend the ontology if this is a real PK parameter (source ['tab_0:row15:col1'])
- dropped unlinked row (NIL): 'θ13 CLCR on CLP/F' — extend the ontology if this is a real PK parameter (source ['tab_0:row16:col1'])
- dropped unlinked row (NIL): 'θ14 TBIL on CLP/F' — extend the ontology if this is a real PK parameter (source ['tab_0:row17:col1'])
- dropped unlinked row (NIL): 'θ15 BW on V2P/F' — extend the ontology if this is a real PK parameter (source ['tab_0:row18:col1'])
- dropped unlinked row (NIL): 'θ16 RF on CLM/F' — extend the ontology if this is a real PK parameter (source ['tab_0:row19:col1'])
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=savolitinib
- template fit: PK_3M_9C — formed from central; parent 2, metabolites [2]
- row roles (LLM): model_class=compartmental; 24/24 row label(s) assigned, 9 linked by role; re-tagged parent→M2 ×9
- molar mass: none of 1 PubChem candidate(s) is 'M2' (LLM) — left in mass units
- molar mass: none found for 'M2' — its concentrations stay mass-only

**Extraction notes:**
- table tab_0: unbound_uncertainty
- table tab_0: unparsed_numeric_cell
- LLM selected parameter table(s) 1

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 9 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['tab_0:row5:col1'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['tab_0:row6:col1'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['tab_0:row4:col1'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['tab_0:row7:col1'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['tab_0:row8:col1'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['tab_0:row10:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['tab_0:row3:col1'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['tab_0:row9:col1'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['tab_0:row11:col1'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 31.4 L/h | ['tab_0:row5:col1'] |
| C9_phys_window_Q27 | pass | clearance within physiological range | 68.4 L/h | ['tab_0:row6:col1'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 144 L | ['tab_0:row4:col1'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 20 L | ['tab_0:row7:col1'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 15.3 L | ['tab_0:row9:col1'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 274 L | ['tab_0:row11:col1'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | note |
|---|---|---|---|---|
| T0_analyte_identity | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  | no covariate effects in record |
| T3_apparent_invariant | pass |  | F=Fm=1, no molar correction | apparent params must not be double-corrected |
| T3_metabolite_built[M2] | pass | own V, CL and formation clearance &gt; 0 | {'V': 0.02, 'CL': 1.9e-05, 'formation': 8.722222222222222e-06} | M2 = compartment M1 with its own numbers |
| T3_metabolite_output[M2] | pass |  | 0.0001667 | C_M1 (M2) must rise above 0 when the parent is dosed |
| T3_molar_mass[M2] | fail |  | {'MW': 0.34537, 'MW_m1': 0.0} | a molar mass is missing: the model forms 1 mg of metabolite per mg of parent converted, not one molecule per molecule |
| T3_output_variable | pass | C_central (measured=savolitinib) | C_central | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 9 scholar param(s) emitted or defaulted | 9 covered | all structural parameters accounted for |
| T3_topology_template | pass | parent_metabolite_central → PK_3M_9C* | PK_3M_9C | engineer template must match the scholar topology |
| T6_deviations | pass |  | all deviations documented+quantified | LLM adjudication → deterministic rule |
| X1_cross_check | skipped |  |  | no second reading of this record |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_savolitinib/Savolitinib_Li2026_reference/Savolitinib_Li2026_reference_modelica.zip" download>Savolitinib_Li2026_reference_modelica.zip</a> <span class="pk-size">(5.0 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_savolitinib/Savolitinib_Li2026_reference/Savolitinib_Li2026_reference_fmi.zip" download>Savolitinib_Li2026_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_3M_9C.fmu" download>PK_3M_9C.fmu</a> <span class="pk-size">(1.4 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_savolitinib/Savolitinib_Li2026_reference/Savolitinib_Li2026_reference_matlab.zip" download>Savolitinib_Li2026_reference_matlab.zip</a> <span class="pk-size">(3.9 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_savolitinib/Savolitinib_Li2026_reference/Savolitinib_Li2026_reference_sbml.zip" download>Savolitinib_Li2026_reference_sbml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_savolitinib/Savolitinib_Li2026_reference/Savolitinib_Li2026_reference_cellml.zip" download>Savolitinib_Li2026_reference_cellml.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_savolitinib/Savolitinib_Li2026_reference/Savolitinib_Li2026_reference_nlmixr2.zip" download>Savolitinib_Li2026_reference_nlmixr2.zip</a> <span class="pk-size">(2.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_3M_9C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-12).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0001 | kg |
| input | model | `CL1` | 0 | m3/s |
| input | model | `CLm1` | 1.9e-05 | m3/s |
| input | model | `MW` | 0.3454 |  |
| input | model | `MW_m1` | 0 |  |
| input | model | `Vd1` | 0.144 |  |
| input | model | `Vd1m1` | 0.02 | m3 |
| input | model | `Vd2` | 0.0153 |  |
| input | model | `Vd2m1` | 0.274 |  |
| input | model | `ka` | 0.0002061 | 1/s |
| input | model | `q12` | 4.333e-07 |  |
| input | model | `q1_m11` | 8.722e-06 | m3/s |
| input | model | `q21` | 4.333e-07 |  |
| input | model | `qm11_m12` | 2.506e-06 |  |
| input | model | `qm12_m11` | 2.506e-06 |  |
| output | concentration | `C_central` |  | kg/m3 |
| output | concentration | `C_M1` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_3M_9C`, compiled by OpenModelica Compiler OpenModelica 1.26.7.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- Parent–metabolite exports (MATLAB, SBML, CellML) are checked against OpenModelica, Octave and roadrunner to 1e-5 in the generator's test suite (`test/test_three_m_formats.py`).

## How to cite

**Source paper** (the parameters are its): Li X, Zhong Y, Song J, Zhong Z, Wang J. Population Pharmacokinetics of Savolitinib and Its Active Metabolite M2 in Patients with Advanced Solid Tumour. European Journal of Drug Metabolism and Pharmacokinetics 51(6):717-725 (2026). [doi:10.1007/s13318-026-01034-w](https://doi.org/10.1007/s13318-026-01034-w)

**This record:** Pharmacolibrary, model `Savolitinib_Li2026_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_savolitinib/Savolitinib_Li2026_reference>

```bibtex
@misc{pharmacolibrary_SavolitinibLi2026reference,
  title  = {{Pharmacolibrary model Savolitinib_Li2026_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_savolitinib/Savolitinib_Li2026_reference},
  note   = {Parameters from doi:10.1007/s13318-026-01034-w},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 100 mg, single dose, first-order absorption (ka 0.742 /h, F 1). _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/drug_savolitinib/Savolitinib_Li2026_reference/Savolitinib_Li2026_reference_params.json" metaurl="assets/fmu/PK_3M_9C.vr.json" wasmurl="assets/fmu/PK_3M_9C.js" controlsurl="drugs/drug_savolitinib/Savolitinib_Li2026_reference/Savolitinib_Li2026_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_3M_9C` · parameters `Savolitinib_Li2026_reference_params.json` · controls `Savolitinib_Li2026_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bsavolitinib%5D%20Savolitinib_Li2026_reference&amp;body=Drug%3A%20savolitinib%0ARecord%3A%20Savolitinib_Li2026_reference%0APaper%3A%20Li_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_savolitinib%2FSavolitinib_Li2026_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 19:41 UTC</sub>
