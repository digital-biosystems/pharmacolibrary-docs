<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N06A&quot;,&quot;href&quot;:&quot;atc/N06A.md&quot;},{&quot;label&quot;:&quot;venlafaxine&quot;,&quot;href&quot;:&quot;drugs/drug_venlafaxine/&quot;},{&quot;label&quot;:&quot;Wang_2022 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Venlafaxine_Wang2022_reference&quot;,&quot;label&quot;:&quot;Wang_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_venlafaxine/Venlafaxine_Wang2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;pd_Maringwa_2025_HAMD&quot;,&quot;label&quot;:&quot;Maringwa_2025 \u00b7 HAMD&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_venlafaxine/pd_Maringwa_2025_HAMD.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# venlafaxine — `Venlafaxine_Wang2022_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> Q12/q21 (hepatic flow, 90 L/h) use library defaults, not estimates from this paper; t6_deviations.

<div class="pk-model-meta" hidden drug="venlafaxine" model-id="Venlafaxine_Wang2022_reference" status="needs_review" stale="false" population="healthy volunteers and psychiatric patients" measured-compound="venlafaxine" parameterization="apparent" topology="parent_metabolite"></div>

## Citation
Wang Z, Li L, Huang S, Wang X, Liu S, Li X et al. Joint population pharmacokinetic modeling of venlafaxine and O-desmethyl venlafaxine in healthy volunteers and patients to evaluate the impact of morbidity and concomitant medication. Frontiers in pharmacology 13:978202 (2022).
  ·  DOI: [10.3389/fphar.2022.978202](https://doi.org/10.3389/fphar.2022.978202)

## Population and dosing

**Population:** healthy volunteers and psychiatric patients · condition healthy and psychiatric morbidity · age group adult · n = 151.

**Dosing:** 50 mg, oral, single.

## Model

**Structure:** parent–metabolite model: parent with 1 compartment(s) plus a liver compartment (first pass); metabolite O-desmethyl venlafaxine: 1 compartment(s); formed in the liver; oral dose — template `PK_3M_3C`.  
**Parameterization:** CL/F, V/F, V1/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

<figure class="pk-models-diagram"><img src="drugs/drug_venlafaxine/Venlafaxine_Wang2022_reference/Venlafaxine_Wang2022_reference.svg" alt="Venlafaxine_Wang2022_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_venlafaxine v_f_venlafaxine cl_f_o_desmethyl_venlafaxine v1_f_o_desmethyl_venlafaxine kabs_venlafaxine fm_o_desmethyl_venlafaxine"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| CL/F, L/h | CL/F | 80.9 | L/h | 9.7 | 0.219 (13.4% RSE) |
| V/F, L | V/F | 628 | L | 5.8 | 0.106 (35.2% RSE) |
| CLM/F, L/h | CL/F | 22.1 | L/h | 6.6 |  |
| V M/F, L | V1/F | 238 | L | 33.1 |  |
| Ka, 1/h | kabs | 0.63 | 1/h |  |  |
| FP | fm | 0.048 |  | 18.3 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_venlafaxine/Venlafaxine_Wang2022_reference/Venlafaxine_Wang2022_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--green" title="re-read by gpt-oss-120b (confirmed, agreement 1.0). Primary extraction retained.">cross-checked ✓</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Q12/q21 (hepatic flow, 90 L/h) use library defaults, not estimates from this paper; t6_deviations.**

These values affect the simulated profile but are not supported by this paper; they need to be extracted or explicitly justified as conventions. Extracted — venlafaxine: CL/F 80.9 L/h, V/F 628 L, kabs 0.63 1/h; O-desmethyl venlafaxine: CL/F 22.1 L/h, V1/F 238 L, fm 0.048.

Independently confirmed by `gpt-oss-120b`.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| CL/F, L/h | `Q27` · CL/F | 80.9 | L/h | 2.247e-05 | m3/s | l/h | 9.7 | exact (1) | T2:row1:col1 | 0.219 (13.4% RSE) |
| V/F, L | `Q76` · V/F | 628 | L | 0.628 | m3 | l | 5.8 | exact (1) | T2:row2:col1 | 0.106 (35.2% RSE) |
| CLM/F, L/h | `Q27` · CL/F | 22.1 | L/h | 6.139e-06 | m3/s | l/h | 6.6 | exact (1) | T2:row3:col1 |  |
| V M/F, L | `Q290` · V1/F | 238 | L | 0.238 | m3 | l | 33.1 | exact (1) | T2:row4:col1 |  |
| Ka, 1/h | `Q49` · kabs | 0.63 | 1/h | 0.000175 | 1/s | 1/h |  | exact (1) | T2:row5:col1 |  |
| FP | `Q45` · fm | 0.048 |  | 0.048 |  |  | 18.3 | exact (1) | T2:row6:col1 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['q12/q21 (hepatic flow, 90 L/h)', 'Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- compound tags: 4 row(s) → O-desmethyl venlafaxine (m_suffix 4)
- table section iiv: 'CL/F' routed out of structural estimates ('Interindividual variability, %CV')
- table section iiv: 'V/F' routed out of structural estimates ('Interindividual variability, %CV')
- table section iiv: 'CLM/F' routed out of structural estimates ('Interindividual variability, %CV')
- table section iiv: 'V M/F' routed out of structural estimates ('Interindividual variability, %CV')
- table section residual_error: 'Proportional error on VEN' routed out of structural estimates ('Residual variability, % CV')
- table section residual_error: 'Proportional error on ODV' routed out of structural estimates ('Residual variability, % CV')
- dropped unlinked row (NIL): 'θmorbid state on CL/F' — extend the ontology if this is a real PK parameter (source ['T2:row7:col1'])
- dropped unlinked row (NIL): 'θamisulpride on CL/F' — extend the ontology if this is a real PK parameter (source ['T2:row8:col1'])
- dropped unlinked row (NIL): 'θamisulpride on CLM/F' — extend the ontology if this is a real PK parameter (source ['T2:row9:col1'])
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=venlafaxine
- edge venlafaxine → O-desmethyl venlafaxine: 'Kfm' (Q305) relinked to Q45, the formation parameter the metabolite carries
- template fit: PK_3M_3C — first-pass formation; parent 1 + hepatic, metabolites [1] (site presystemic: 'Results and conclusion: Concentrations of VEN and ODV were well described with a one-compartment model incorporating fir')
- row roles (LLM): model_class=compartmental; 15/15 row label(s) assigned, 6 linked by role; re-tagged parent→O-desmethyl venlafaxine ×7
- skipped review gap-fill of V2: primary is PARENT_METABOLITE (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is PARENT_METABOLITE (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table T2: conflicting_units
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--green">cross-checked ✓</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | confirmed | 1.0 (17/17 fields) | none |

_All readers agree on the compared fields of this record._

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['T2:row1:col1'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['T2:row3:col1'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['T2:row4:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['T2:row5:col1'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['T2:row2:col1'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 80.9 L/h | ['T2:row1:col1'] |
| C9_phys_window_Q27 | pass | clearance within physiological range | 22.1 L/h | ['T2:row3:col1'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 238 L | ['T2:row4:col1'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 628 L | ['T2:row2:col1'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | note |
|---|---|---|---|---|
| T0_analyte_identity | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  | no covariate effects in record |
| T3_apparent_invariant | pass |  | F=Fm=1, no molar correction | apparent params must not be double-corrected |
| T3_metabolite_built[O-desmethyl venlafaxine] | pass | own V, CL and formation clearance &gt; 0 | {'V': 0.23800000000000002, 'CL': 6.138888888888889e-06, 'formation': 1.078666666666667e-06} | O-desmethyl venlafaxine = compartment M1 with its own numbers |
| T3_metabolite_output[O-desmethyl venlafaxine] | pass |  | 2.95e-06 | C_M1 (O-desmethyl venlafaxine) must rise above 0 when the parent is dosed |
| T3_molar_mass[O-desmethyl venlafaxine] | pass |  | {'MW': 0.2774018, 'MW_m1': 0.263381} | formation is molecule-for-molecule |
| T3_output_variable | pass | C_central (measured=venlafaxine) | central.C | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 5 scholar param(s) emitted or defaulted | 5 covered | all structural parameters accounted for |
| T3_shared_parameters | skipped |  |  | parent–metabolite template: every compound has its own slot |
| T3_topology_template | pass | parent_metabolite_hepatic → PK_3M_3C* | PK_3M_3C | engineer template must match the scholar topology |
| T6_deviations | fail |  | defaulted_parameters: not acceptable | LLM adjudication → deterministic rule |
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
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_venlafaxine/Venlafaxine_Wang2022_reference/Venlafaxine_Wang2022_reference_modelica.zip" download>Venlafaxine_Wang2022_reference_modelica.zip</a> <span class="pk-size">(5.4 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_venlafaxine/Venlafaxine_Wang2022_reference/Venlafaxine_Wang2022_reference_fmi.zip" download>Venlafaxine_Wang2022_reference_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/PK_3M_3C.fmu" download>PK_3M_3C.fmu</a> <span class="pk-size">(1.4 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_venlafaxine/Venlafaxine_Wang2022_reference/Venlafaxine_Wang2022_reference_matlab.zip" download>Venlafaxine_Wang2022_reference_matlab.zip</a> <span class="pk-size">(3.9 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_venlafaxine/Venlafaxine_Wang2022_reference/Venlafaxine_Wang2022_reference_sbml.zip" download>Venlafaxine_Wang2022_reference_sbml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_venlafaxine/Venlafaxine_Wang2022_reference/Venlafaxine_Wang2022_reference_cellml.zip" download>Venlafaxine_Wang2022_reference_cellml.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_venlafaxine/Venlafaxine_Wang2022_reference/Venlafaxine_Wang2022_reference_nlmixr2.zip" download>Venlafaxine_Wang2022_reference_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-fail" title="Cmax and AUC against the .mo run in OpenModelica, tolerance 2 %; rxode2: Execution halted">FAIL</span> <span class="pk-check-why">run failed</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_3M_3C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-08).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 5e-05 | kg |
| input | model | `CL1` | 2.139e-05 | m3/s |
| input | model | `CLm1` | 6.139e-06 | m3/s |
| input | model | `MW` | 0.2774 |  |
| input | model | `MW_m1` | 0.2634 |  |
| input | model | `Vd1` | 0.628 |  |
| input | model | `Vd1m1` | 0.238 | m3 |
| input | model | `Vd2` | 0.628 |  |
| input | model | `ka` | 0.000175 | 1/s |
| input | model | `q12` | 2.5e-05 |  |
| input | model | `q1_m11` | 1.079e-06 | m3/s |
| input | model | `q21` | 2.5e-05 |  |
| output | concentration | `central.C` |  | kg/m3 |
| output | concentration | `C_M1` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_3M_3C`, compiled by OpenModelica Compiler OpenModelica 1.26.7.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- Parent–metabolite exports (MATLAB, SBML, CellML) are checked against OpenModelica, Octave and roadrunner to 1e-5 in the generator's test suite (`test/test_three_m_formats.py`).

## How to cite

**Source paper** (the parameters are its): Wang Z, Li L, Huang S, Wang X, Liu S, Li X et al. Joint population pharmacokinetic modeling of venlafaxine and O-desmethyl venlafaxine in healthy volunteers and patients to evaluate the impact of morbidity and concomitant medication. Frontiers in pharmacology 13:978202 (2022). [doi:10.3389/fphar.2022.978202](https://doi.org/10.3389/fphar.2022.978202)

**This record:** Pharmacolibrary, model `Venlafaxine_Wang2022_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_venlafaxine/Venlafaxine_Wang2022_reference>

```bibtex
@misc{pharmacolibrary_VenlafaxineWang2022reference,
  title  = {{Pharmacolibrary model Venlafaxine_Wang2022_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_venlafaxine/Venlafaxine_Wang2022_reference},
  note   = {Parameters from doi:10.3389/fphar.2022.978202},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 50 mg, single dose, first-order absorption into a hepatic compartment first (first pass) (ka 0.63 /h, F 1). Dose in the paper: 50 mg.

<dbs-fmusim paramsurl="drugs/drug_venlafaxine/Venlafaxine_Wang2022_reference/Venlafaxine_Wang2022_reference_params.json" metaurl="assets/fmu/PK_3M_3C.vr.json" wasmurl="assets/fmu/PK_3M_3C.js" controlsurl="drugs/drug_venlafaxine/Venlafaxine_Wang2022_reference/Venlafaxine_Wang2022_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_3M_3C` · parameters `Venlafaxine_Wang2022_reference_params.json` · controls `Venlafaxine_Wang2022_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bvenlafaxine%5D%20Venlafaxine_Wang2022_reference&amp;body=Drug%3A%20venlafaxine%0ARecord%3A%20Venlafaxine_Wang2022_reference%0APaper%3A%20Wang_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_venlafaxine%2FVenlafaxine_Wang2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-22 12:16 UTC</sub>
