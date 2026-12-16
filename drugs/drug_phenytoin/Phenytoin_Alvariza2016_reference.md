<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N03A&quot;,&quot;href&quot;:&quot;atc/N03A.md&quot;},{&quot;label&quot;:&quot;phenytoin&quot;,&quot;href&quot;:&quot;drugs/drug_phenytoin/&quot;},{&quot;label&quot;:&quot;Alvariza_2016_PAGE \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Phenytoin_Guk2017_reference&quot;,&quot;label&quot;:&quot;Guk_2017_ACoP_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_phenytoin/Phenytoin_Guk2017_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Phenytoin_Hennig2015_nlmixr2lib&quot;,&quot;label&quot;:&quot;Hennig_2015_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_phenytoin/Phenytoin_Hennig2015_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Phenytoin_Tanaka2012_nlmixr2lib&quot;,&quot;label&quot;:&quot;Tanaka_2012_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_phenytoin/Phenytoin_Tanaka2012_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Phenytoin_Alvariza2016_reference&quot;,&quot;label&quot;:&quot;Alvariza_2016_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_phenytoin/Phenytoin_Alvariza2016_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Phenytoin_Matcha2021_reference&quot;,&quot;label&quot;:&quot;Matcha_2021_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_phenytoin/Phenytoin_Matcha2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# phenytoin — `Phenytoin_Alvariza2016_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> T6_deviations.

<div class="pk-model-meta" hidden drug="phenytoin" model-id="Phenytoin_Alvariza2016_reference" status="needs_review" stale="false" population="healthy adults" measured-compound="phenytoin" parameterization="apparent" topology="parent_metabolite"></div>

## Citation
Alvariza S, Ibarra M, Vázquez M, Fagiolino P. Autoinduction of phenytoin hepatobiliary secretion as a mechanism for its nonlinear pharmacokinetics. PAGE 25 (2016) (2016).

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** healthy adults · condition healthy · age group adult.

## Model

**Structure:** parent–metabolite model: parent with 1 compartment(s); metabolite p-hydroxy-phenytoin: 1 compartment(s); formed from the central compartment; oral dose — template `PK_3M_9C`.  
**Parameterization:** CL/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_phenytoin/Phenytoin_Alvariza2016_reference/Phenytoin_Alvariza2016_reference.svg" alt="Phenytoin_Alvariza2016_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_phenytoin v_phenytoin kabs_phenytoin cl_f_p_hydroxy_phenytoin v_p_hydroxy_phenytoin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| PHT initial CL/F | CL/F | 1.35 | L/h |
| PHT Vd | V | 61.8 | L |
| PHT absorption constant rate | kabs | 0.388 | h-1 |
| HPPH final CL/F | CL/F | 101 | L/h |
| HPPH Vd | V | 2450 | L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_phenytoin/Phenytoin_Alvariza2016_reference/Phenytoin_Alvariza2016_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.9). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**T6_deviations.**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — phenytoin: CL/F 1.35 L/h, V 61.8 L, kabs 0.388 h-1; p-hydroxy-phenytoin: CL/F 101 L/h, V 2.45e+03 L.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of fraction of hpph produced by pht elimination: this record has none, the second reading 1. That field does not shape the model.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| PHT initial CL/F | `Q27` · CL/F | 1.35 | L/h | 3.75e-07 | m3/s | l/h | llm_confirmed (0.6) | Alvariza_2016_PAGE:abstract |
| PHT Vd | `Q61` · V | 61.8 | L | 0.0618 | m3 | l | llm_confirmed (0.6) | Alvariza_2016_PAGE:abstract |
| PHT absorption constant rate | `Q49` · kabs | 0.388 | h-1 | 0.0001078 | 1/s | 1/h | llm_confirmed (0.6) | Alvariza_2016_PAGE:abstract |
| HPPH final CL/F | `Q27` · CL/F | 101 | L/h | 2.806e-05 | m3/s | l/h | exact (1) | Alvariza_2016_PAGE:abstract |
| HPPH Vd | `Q61` · V | 2450 | L | 2.45 | m3 | l | exact (1) | Alvariza_2016_PAGE:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- dropped duplicate Q27 ('PHT final CL/F', value 2.21) — already have one for this compound
- dropped unlinked row (NIL): 'PHT final CLG/F' — extend the ontology if this is a real PK parameter (source ['Alvariza_2016_PAGE:abstract'])
- dropped unlinked row (NIL): 'constant rate for PHT enzyme and transporter induction' — extend the ontology if this is a real PK parameter (source ['Alvariza_2016_PAGE:abstract'])
- dropped PD-category row 'PHT reabsorption constant rate' → Q337 (ktol, category G13) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Alvariza_2016_PAGE:abstract'])
- metabolite volume: 'HPPH Vd' Q63→Q61 for p-hydroxy-phenytoin — it is 1-compartment, so its central volume is its only volume
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=phenytoin
- template fit: PK_3M_9C — formed from central; parent 1, metabolites [1]
- row roles (LLM): model_class=compartmental; 9/9 row label(s) assigned, 7 linked by role; re-tagged phenytoin→parent ×5, phenytoin→p-hydroxy-phenytoin ×3
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Alvariza_2016_PAGE_metadata.yaml (9 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.9 (9/10 fields) | 1 |

<details><summary>1 field discrepancy</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[fraction of hpph produced by pht elimination]` |  | 1 | only_one_extracted |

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
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Alvariza_2016_PAGE:abstract'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Alvariza_2016_PAGE:abstract'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Alvariza_2016_PAGE:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Alvariza_2016_PAGE:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Alvariza_2016_PAGE:abstract'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 1.35 L/h | ['Alvariza_2016_PAGE:abstract'] |
| C9_phys_window_Q27 | pass | clearance within physiological range | 101 L/h | ['Alvariza_2016_PAGE:abstract'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 61.8 L | ['Alvariza_2016_PAGE:abstract'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 2.45e+03 L | ['Alvariza_2016_PAGE:abstract'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_apparent_invariant | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_metabolite_built[p-hydroxy-phenytoin] | pass | own V, CL and formation clearance &gt; 0 | {'V': 2.45, 'CL': 2.8055555555555557e-05, 'formation': 3.75e-07} |  | p-hydroxy-phenytoin = compartment M1 with its own numbers |
| T3_metabolite_output[p-hydroxy-phenytoin] | pass |  | 3.361e-05 |  | C_M1 (p-hydroxy-phenytoin) must rise above 0 when the parent is dosed |
| T3_molar_mass[p-hydroxy-phenytoin] | pass |  | {'MW': 0.252268, 'MW_m1': 0.268272} |  | formation is molecule-for-molecule |
| T3_output_variable | pass | C_central (measured=phenytoin) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_shared_parameters | skipped |  |  |  | parent–metabolite template: every compound has its own slot |
| T3_topology_template | pass | parent_metabolite_central → PK_3M_9C* | PK_3M_9C |  | engineer template must match the scholar topology |
| T6_deviations | fail |  | deviation_id=defaulted_parameters: not acceptable; deviation_id=apparent_assumption: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check | pass |  | verdict partial; agreement 0.9 (9 of 10 compared fields agree, 1 extracted by one reader only); 1 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.9 | a second reader did not contradict the extraction |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_phenytoin/Phenytoin_Alvariza2016_reference/Phenytoin_Alvariza2016_reference_modelica.zip" download>Phenytoin_Alvariza2016_reference_modelica.zip</a> <span class="pk-size">(5.0 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_phenytoin/Phenytoin_Alvariza2016_reference/Phenytoin_Alvariza2016_reference_fmi.zip" download>Phenytoin_Alvariza2016_reference_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/PK_3M_9C.fmu" download>PK_3M_9C.fmu</a> <span class="pk-size">(1.4 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_phenytoin/Phenytoin_Alvariza2016_reference/Phenytoin_Alvariza2016_reference_matlab.zip" download>Phenytoin_Alvariza2016_reference_matlab.zip</a> <span class="pk-size">(3.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_phenytoin/Phenytoin_Alvariza2016_reference/Phenytoin_Alvariza2016_reference_sbml.zip" download>Phenytoin_Alvariza2016_reference_sbml.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_phenytoin/Phenytoin_Alvariza2016_reference/Phenytoin_Alvariza2016_reference_cellml.zip" download>Phenytoin_Alvariza2016_reference_cellml.zip</a> <span class="pk-size">(3.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_phenytoin/Phenytoin_Alvariza2016_reference/Phenytoin_Alvariza2016_reference_nlmixr2.zip" download>Phenytoin_Alvariza2016_reference_nlmixr2.zip</a> <span class="pk-size">(2.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_3M_9C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0003 | kg |
| input | model | `CL1` | 0 | m3/s |
| input | model | `CLm1` | 2.806e-05 | m3/s |
| input | model | `MW` | 0.2523 |  |
| input | model | `MW_m1` | 0.2683 |  |
| input | model | `Vd1` | 0.0618 |  |
| input | model | `Vd1m1` | 2.45 | m3 |
| input | model | `ka` | 0.0001078 | 1/s |
| input | model | `q1_m11` | 3.75e-07 | m3/s |
| output | concentration | `C_central` |  | kg/m3 |
| output | concentration | `C_M1` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_3M_9C`, compiled by OpenModelica Compiler OpenModelica 1.26.7.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- Parent–metabolite exports (MATLAB, SBML, CellML) are checked against OpenModelica, Octave and roadrunner to 1e-5 in the generator's test suite (`test/test_three_m_formats.py`).

## How to cite

**Source paper** (the parameters are its): Alvariza S, Ibarra M, Vázquez M, Fagiolino P. Autoinduction of phenytoin hepatobiliary secretion as a mechanism for its nonlinear pharmacokinetics. PAGE 25 (2016) (2016).

**This record:** Pharmacolibrary, model `Phenytoin_Alvariza2016_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_phenytoin/Phenytoin_Alvariza2016_reference>

```bibtex
@misc{pharmacolibrary_PhenytoinAlvariza2016reference,
  title  = {{Pharmacolibrary model Phenytoin_Alvariza2016_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_phenytoin/Phenytoin_Alvariza2016_reference},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 300 mg, single dose, first-order absorption (ka 0.388 /h, F 1). _The paper's dose was not captured; the default is the WHO ATC DDD 300 mg oral (N03AB02) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/drug_phenytoin/Phenytoin_Alvariza2016_reference/Phenytoin_Alvariza2016_reference_params.json" metaurl="assets/fmu/PK_3M_9C.vr.json" wasmurl="assets/fmu/PK_3M_9C.js" controlsurl="drugs/drug_phenytoin/Phenytoin_Alvariza2016_reference/Phenytoin_Alvariza2016_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_3M_9C` · parameters `Phenytoin_Alvariza2016_reference_params.json` · controls `Phenytoin_Alvariza2016_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bphenytoin%5D%20Phenytoin_Alvariza2016_reference&amp;body=Drug%3A%20phenytoin%0ARecord%3A%20Phenytoin_Alvariza2016_reference%0APaper%3A%20Alvariza_2016_PAGE%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_phenytoin%2FPhenytoin_Alvariza2016_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 19:31 UTC</sub>
