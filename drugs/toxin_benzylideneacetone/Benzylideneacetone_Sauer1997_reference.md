<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Food toxins&quot;,&quot;href&quot;:&quot;toxins/FOOD.md&quot;},{&quot;label&quot;:&quot;Benzylideneacetone&quot;,&quot;href&quot;:&quot;drugs/toxin_benzylideneacetone/&quot;},{&quot;label&quot;:&quot;Sauer_1997 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Benzylideneacetone_Sauer1997_reference&quot;,&quot;label&quot;:&quot;Sauer_1997_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_benzylideneacetone/Benzylideneacetone_Sauer1997_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Benzylideneacetone_Sauer1997v2_reference&quot;,&quot;label&quot;:&quot;Sauer_1997_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_benzylideneacetone/Benzylideneacetone_Sauer1997v2_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Benzylideneacetone — `Benzylideneacetone_Sauer1997_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

> The model does not reproduce the paper's terminal half-life (paper 0.133, model 0.0882); x1_cross_check.

<div class="pk-model-meta" hidden drug="Benzylideneacetone" model-id="Benzylideneacetone_Sauer1997_reference" status="needs_review" stale="false" population="female B6C3F1 mice" measured-compound="trans-methyl styryl ketone ([14C]-equivalents)" parameterization="mechanistic" topology="1C"></div>

## Citation
Sauer JM, Bao J, Smith RL, Kuester RK, Mayersohn M, Sipes IG. Absorption, disposition, and metabolism of trans-methyl styryl ketone in female B6C3F1 mice. Drug metabolism and disposition: the biological fate of chemicals 25(10):1184–1190 (1997).

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** female B6C3F1 mice · condition healthy · age group adult.

**Dosed compound ≠ measured compound:** dosed trans-methyl styryl ketone (trans-benzylideneacetone; trans-4-phenyl-3-buten-2-one), measured trans-methyl styryl ketone ([14C]-equivalents).

> **Species: mouse.** This record comes from an animal study (mouse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/toxin_benzylideneacetone/Benzylideneacetone_Sauer1997_reference/Benzylideneacetone_Sauer1997_reference.svg" alt="Benzylideneacetone_Sauer1997_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_trans_methyl_styryl_ketone_14c_equivalents mrt_trans_methyl_styryl_ketone_14c_equivalents vss_trans_methyl_styryl_ketone_14c_equivalents clb_trans_methyl_styryl_ketone_14c_equivalents"></div>

| label | parameter | value | unit |
|---|---|---|---|
| terminal disposition half-life (t1/2) | t1/2z | 7.98 | min |
| mean residence time | MRT | 5.6 | min |
| steady-state apparent volume of distribution (Vss) | Vss | 3.33 | liters/kg |
| systemic body clearance (CLs) | CLb | 0.53 | liters/min/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_benzylideneacetone/Benzylideneacetone_Sauer1997_reference/Benzylideneacetone_Sauer1997_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss:120b (not confirmed, agreement 0.167). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's terminal half-life (paper 0.133, model 0.0882); x1_cross_check.**

Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. Only the abstract was available, so reported summary statistics stand in for a fitted model. None of the extracted parameters is benzylideneacetone's own; they describe trans-methyl styryl ketone ([14C]-equivalents). Extracted — trans-methyl styryl ketone ([14C]-equivalents): t1/2z 7.98 min, MRT 5.6 min, Vss 3.33 liters/kg, CLb 0.53 liters/min/kg.

A second, independent reading of the paper (`gpt-oss:120b`) disagrees on which compound was dosed: this record has trans-methyl styryl ketone (trans-benzylideneacetone; trans-4-phenyl-3-buten-2-one), the second reading trans-methyl styryl ketone (MSK); it also differs on 9 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| terminal disposition half-life (t1/2) | `Q57` · t1/2z | 7.98 | min | 478.8 | s | min | llm (0.6) | Sauer_1997:abstract |
| mean residence time | `Q53` · MRT | 5.6 | min | 336 | s | min | exact (1) | Sauer_1997:abstract |
| steady-state apparent volume of distribution (Vss) | `Q65` · Vss | 3.33 | liters/kg | 0.2331 | m3 | l/kg | llm_corrected (0.6) | Sauer_1997:abstract |
| systemic body clearance (CLs) | `Q23` · CLb | 0.53 | liters/min/kg | 0.0006183 | m3/s | l/(min·kg) | llm_corrected (0.6) | Sauer_1997:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `vss_as_v`: Vss (Q65) used as the distribution volume — no Vc/V reported

**Interpretation flags:**
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=trans-methyl styryl ketone ([14C]-equivalents)
- toxin: 5 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- row roles (LLM): model_class=noncompartmental; 0/4 row label(s) assigned, 0 linked by role
- molar mass: LLM call failed (JSONDecodeError) — metabolites left in mass units
- molar mass: none found for 'trans-methyl styryl ketone' — its concentrations stay mass-only
- molar mass: none found for 'N-phenylacetyl-L-glycine' — its concentrations stay mass-only
- molar mass: none found for 'N-benzyl-L-glycine' — its concentrations stay mass-only
- molar mass: none found for 'trans-methyl styryl ketone ([14C]-equivalents)' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Sauer_1997_metadata.yaml (4 record(s)); values are summary statistics, not a fitted model
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss:120b` | not confirmed | 0.167 (2/12 fields) | 10 |

<details><summary>10 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss:120b` | `parameters[mean residence time]` |  | 5.6 | only_one_extracted |
| `gpt-oss:120b` | `parameters[mean residence time]` | 5.6 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[steady-state apparent volume of distribution]` |  | 3.33 | only_one_extracted |
| `gpt-oss:120b` | `parameters[steady-state apparent volume of distribution]` | 3.33 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[systemic body clearance]` |  | 0.53 | only_one_extracted |
| `gpt-oss:120b` | `parameters[systemic body clearance]` | 0.53 |  | only_one_extracted |
| `gpt-oss:120b` | `parameters[terminal disposition half-life]` |  | 7.98 | only_one_extracted |
| `gpt-oss:120b` | `parameters[terminal disposition half-life]` | 7.98 |  | only_one_extracted |
| `gpt-oss:120b` | `screen.dose_compound` | trans-methyl styryl ketone (trans-benzylideneacetone; trans-4-phenyl-3-buten-2-one) | trans-methyl styryl ketone (MSK) | mismatch |
| `gpt-oss:120b` | `screen.primary_analyte` | trans-methyl styryl ketone ([14C]-equivalents) | trans-methyl styryl ketone (MSK) | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q23 | pass | [length] ** 3 / [time] |  | ['Sauer_1997:abstract'] |
| C5_dimension_Q53 | pass | [time] |  | ['Sauer_1997:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Sauer_1997:abstract'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Sauer_1997:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.53 | ['Sauer_1997:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q23 | pass | clearance within physiological range | 2.23e+03 L/h | ['Sauer_1997:abstract'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 233 L | ['Sauer_1997:abstract'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | C_central (measured=trans-methyl styryl ketone ([14C]-equivalents)) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 1 scholar param(s) emitted or defaulted | 1 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.167 (2 of 12 compared fields agree, 8 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.167 | cross-check contradicted by a second reader: verdict disputed; agreement 0.167 (2 of 12 compared fields agree, 8 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_t_half_terminal | reference | fail | 0.133 | 0.08822 | 0.6633 | reported 0.133 h→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_benzylideneacetone/Benzylideneacetone_Sauer1997_reference/Benzylideneacetone_Sauer1997_reference_modelica.zip" download>Benzylideneacetone_Sauer1997_reference_modelica.zip</a> <span class="pk-size">(4.4 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_benzylideneacetone/Benzylideneacetone_Sauer1997_reference/Benzylideneacetone_Sauer1997_reference_fmi.zip" download>Benzylideneacetone_Sauer1997_reference_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_1C.fmu" download>PK_1C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_benzylideneacetone/Benzylideneacetone_Sauer1997_reference/Benzylideneacetone_Sauer1997_reference_matlab.zip" download>Benzylideneacetone_Sauer1997_reference_matlab.zip</a> <span class="pk-size">(4.3 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_benzylideneacetone/Benzylideneacetone_Sauer1997_reference/Benzylideneacetone_Sauer1997_reference_matlab_simbio.zip" download>Benzylideneacetone_Sauer1997_reference_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_benzylideneacetone/Benzylideneacetone_Sauer1997_reference/Benzylideneacetone_Sauer1997_reference_sbml.zip" download>Benzylideneacetone_Sauer1997_reference_sbml.zip</a> <span class="pk-size">(2.8 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_benzylideneacetone/Benzylideneacetone_Sauer1997_reference/Benzylideneacetone_Sauer1997_reference_cellml.zip" download>Benzylideneacetone_Sauer1997_reference_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/toxin_benzylideneacetone/Benzylideneacetone_Sauer1997_reference/Benzylideneacetone_Sauer1997_reference_nlmixr2.zip" download>Benzylideneacetone_Sauer1997_reference_nlmixr2.zip</a> <span class="pk-size">(2.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-05 | kg |
| input | model | `Cl` | 0.0006183 | m3/s |
| input | model | `VdPerKg` | 0.00333 | m3/kg |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Sauer JM, Bao J, Smith RL, Kuester RK, Mayersohn M, Sipes IG. Absorption, disposition, and metabolism of trans-methyl styryl ketone in female B6C3F1 mice. Drug metabolism and disposition: the biological fate of chemicals 25(10):1184–1190 (1997).

**This record:** Pharmacolibrary, model `Benzylideneacetone_Sauer1997_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_benzylideneacetone/Benzylideneacetone_Sauer1997_reference>

```bibtex
@misc{pharmacolibrary_BenzylideneacetoneSauer1997reference,
  title  = {{Pharmacolibrary model Benzylideneacetone_Sauer1997_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_benzylideneacetone/Benzylideneacetone_Sauer1997_reference},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 10 mg infusion over 10 min, single dose. _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/toxin_benzylideneacetone/Benzylideneacetone_Sauer1997_reference/Benzylideneacetone_Sauer1997_reference_params.json" metaurl="assets/fmu/PK_1C.vr.json" wasmurl="assets/fmu/PK_1C.js" controlsurl="drugs/toxin_benzylideneacetone/Benzylideneacetone_Sauer1997_reference/Benzylideneacetone_Sauer1997_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C` · parameters `Benzylideneacetone_Sauer1997_reference_params.json` · controls `Benzylideneacetone_Sauer1997_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbenzylideneacetone%5D%20Benzylideneacetone_Sauer1997_reference&amp;body=Drug%3A%20benzylideneacetone%0ARecord%3A%20Benzylideneacetone_Sauer1997_reference%0APaper%3A%20Sauer_1997%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_benzylideneacetone%2FBenzylideneacetone_Sauer1997_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-14 18:39 UTC</sub>
