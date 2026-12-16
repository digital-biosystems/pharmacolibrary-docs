<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;D08A&quot;,&quot;href&quot;:&quot;atc/D08A.md&quot;},{&quot;label&quot;:&quot;chloroxylenol&quot;,&quot;href&quot;:&quot;drugs/drug_chloroxylenol/&quot;},{&quot;label&quot;:&quot;Dorantes_1992 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Chloroxylenol_Dorantes1992_reference&quot;,&quot;label&quot;:&quot;Dorantes_1992_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_chloroxylenol/Chloroxylenol_Dorantes1992_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# chloroxylenol — `Chloroxylenol_Dorantes1992_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (dog), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">dog</span>

> The model does not reproduce the paper's terminal half-life (paper 1.84, model 1.06); x1_cross_check.

<div class="pk-model-meta" hidden drug="chloroxylenol" model-id="Chloroxylenol_Dorantes1992_reference" status="needs_review" stale="false" population="healthy mongrel dogs" measured-compound="p-chloro-m-xylenol" parameterization="mechanistic" topology="1C"></div>

## Citation
Dorantes A, Stavchansky S. Pharmacokinetic and metabolic disposition of p-chloro-m-xylenol (PCMX) in dogs. Pharmaceutical research 9(5):677–682 (1992).
  ·  DOI: [10.1023/a:1015814513373](https://doi.org/10.1023/a:1015814513373)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** healthy mongrel dogs · condition healthy · age group adult.

> **Species: dog.** This record comes from an animal study (dog), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_chloroxylenol/Chloroxylenol_Dorantes1992_reference/Chloroxylenol_Dorantes1992_reference.svg" alt="Chloroxylenol_Dorantes1992_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_p_chloro_m_xylenol mrt_p_chloro_m_xylenol vss_p_chloro_m_xylenol cl_p_chloro_m_xylenol fab_p_chloro_m_xylenol"></div>

| label | parameter | value | unit |
|---|---|---|---|
| elimination half-life | t1/2z | 1.84 | hr |
| mean residence time | MRT | 1.69 | hr |
| apparent volume of distribution at steady state | Vss | 22.4 | liters |
| plasma clearance | CL | 14.6 | liters/hr |
| bioavailability of PCMX | Fab | 21 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_chloroxylenol/Chloroxylenol_Dorantes1992_reference/Chloroxylenol_Dorantes1992_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.2). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (dog), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">dog</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's terminal half-life (paper 1.84, model 1.06); x1_cross_check.**

Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — chloroxylenol: t1/2z 1.84 hr, MRT 1.69 hr, Vss 22.4 liters, CL 14.6 liters/hr, Fab 21.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has p-chloro-m-xylenol, the second reading p-chloro-m-xylenol (PCMX); it also differs on 11 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| elimination half-life | `Q57` · t1/2z | 1.84 | hr | 6624 | s | h | half_life_rule (0.95) | Dorantes_1992:abstract |
| mean residence time | `Q53` · MRT | 1.69 | hr | 6084 | s | h | exact (1) | Dorantes_1992:abstract |
| apparent volume of distribution at steady state | `Q65` · Vss | 22.4 | liters | 0.0224 | m3 | l | llm_corrected (0.6) | Dorantes_1992:abstract |
| plasma clearance | `Q22` · CL | 14.6 | liters/hr | 4.056e-06 | m3/s | l/h | llm_confirmed (0.6) | Dorantes_1992:abstract |
| bioavailability of PCMX | `Q40` · Fab | 21 |  |  |  |  | llm_confirmed (0.6) | Dorantes_1992:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `vss_as_v`: Vss (Q65) used as the distribution volume — no Vc/V reported

**Interpretation flags:**
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=p-chloro-m-xylenol
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Dorantes_1992_metadata.yaml (5 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.2 (3/15 fields) | 12 |

<details><summary>12 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[apparent volume of distribution at steady state]` | 22.4 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[apparent volume of distribution at steady state]` |  | 22.4 | only_one_extracted |
| `gpt-oss-120b` | `parameters[bioavailability of pcmx]` | 21 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[bioavailability of pcmx]` |  | 21 | only_one_extracted |
| `gpt-oss-120b` | `parameters[elimination half-life]` | 1.84 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[elimination half-life]` |  | 1.84 | only_one_extracted |
| `gpt-oss-120b` | `parameters[mean residence time]` | 1.69 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[mean residence time]` |  | 1.69 | only_one_extracted |
| `gpt-oss-120b` | `parameters[plasma clearance]` | 14.6 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[plasma clearance]` |  | 14.6 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | p-chloro-m-xylenol | p-chloro-m-xylenol (PCMX) | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | p-chloro-m-xylenol | p-chloro-m-xylenol (PCMX) | mismatch |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Dorantes_1992:abstract'] |
| C5_dimension_Q53 | pass | [time] |  | ['Dorantes_1992:abstract'] |
| C5_dimension_Q57 | pass | [time] |  | ['Dorantes_1992:abstract'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Dorantes_1992:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 14.6 | ['Dorantes_1992:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 14.6 L/h | ['Dorantes_1992:abstract'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 22.4 L | ['Dorantes_1992:abstract'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | C_central (measured=p-chloro-m-xylenol) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 1 scholar param(s) emitted or defaulted | 1 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.2 (3 of 15 compared fields agree, 10 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.2 | cross-check contradicted by a second reader: verdict disputed; agreement 0.2 (3 of 15 compared fields agree, 10 extracted by one reader only); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_t_half_terminal | reference | fail | 1.84 | 1.063 | 0.5777 | reported 1.84 h→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_chloroxylenol/Chloroxylenol_Dorantes1992_reference/Chloroxylenol_Dorantes1992_reference_modelica.zip" download>Chloroxylenol_Dorantes1992_reference_modelica.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_chloroxylenol/Chloroxylenol_Dorantes1992_reference/Chloroxylenol_Dorantes1992_reference_fmi.zip" download>Chloroxylenol_Dorantes1992_reference_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_1C.fmu" download>PK_1C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_chloroxylenol/Chloroxylenol_Dorantes1992_reference/Chloroxylenol_Dorantes1992_reference_matlab.zip" download>Chloroxylenol_Dorantes1992_reference_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_chloroxylenol/Chloroxylenol_Dorantes1992_reference/Chloroxylenol_Dorantes1992_reference_matlab_simbio.zip" download>Chloroxylenol_Dorantes1992_reference_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_chloroxylenol/Chloroxylenol_Dorantes1992_reference/Chloroxylenol_Dorantes1992_reference_sbml.zip" download>Chloroxylenol_Dorantes1992_reference_sbml.zip</a> <span class="pk-size">(2.7 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_chloroxylenol/Chloroxylenol_Dorantes1992_reference/Chloroxylenol_Dorantes1992_reference_cellml.zip" download>Chloroxylenol_Dorantes1992_reference_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_chloroxylenol/Chloroxylenol_Dorantes1992_reference/Chloroxylenol_Dorantes1992_reference_nlmixr2.zip" download>Chloroxylenol_Dorantes1992_reference_nlmixr2.zip</a> <span class="pk-size">(2.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.1566 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-05 | kg |
| input | model | `Cl` | 4.056e-06 | m3/s |
| input | model | `VdPerKg` | 0.00032 | m3/kg |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Dorantes A, Stavchansky S. Pharmacokinetic and metabolic disposition of p-chloro-m-xylenol (PCMX) in dogs. Pharmaceutical research 9(5):677–682 (1992). [doi:10.1023/a:1015814513373](https://doi.org/10.1023/a:1015814513373)

**This record:** Pharmacolibrary, model `Chloroxylenol_Dorantes1992_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_chloroxylenol/Chloroxylenol_Dorantes1992_reference>

```bibtex
@misc{pharmacolibrary_ChloroxylenolDorantes1992reference,
  title  = {{Pharmacolibrary model Chloroxylenol_Dorantes1992_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_chloroxylenol/Chloroxylenol_Dorantes1992_reference},
  note   = {Parameters from doi:10.1023/a:1015814513373},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 10 mg infusion over 10 min, single dose. _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/drug_chloroxylenol/Chloroxylenol_Dorantes1992_reference/Chloroxylenol_Dorantes1992_reference_params.json" metaurl="assets/fmu/PK_1C.vr.json" wasmurl="assets/fmu/PK_1C.js" controlsurl="drugs/drug_chloroxylenol/Chloroxylenol_Dorantes1992_reference/Chloroxylenol_Dorantes1992_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C` · parameters `Chloroxylenol_Dorantes1992_reference_params.json` · controls `Chloroxylenol_Dorantes1992_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bchloroxylenol%5D%20Chloroxylenol_Dorantes1992_reference&amp;body=Drug%3A%20chloroxylenol%0ARecord%3A%20Chloroxylenol_Dorantes1992_reference%0APaper%3A%20Dorantes_1992%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_chloroxylenol%2FChloroxylenol_Dorantes1992_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-23 19:41 UTC</sub>
