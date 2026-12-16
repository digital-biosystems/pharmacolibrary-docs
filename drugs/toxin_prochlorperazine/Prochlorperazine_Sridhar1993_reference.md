<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Prochlorperazine&quot;,&quot;href&quot;:&quot;drugs/toxin_prochlorperazine/&quot;},{&quot;label&quot;:&quot;Sridhar_1993 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Prochlorperazine_Olver1989v2_reference&quot;,&quot;label&quot;:&quot;Olver_1989_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_prochlorperazine/Prochlorperazine_Olver1989v2_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Prochlorperazine_Sridhar1993_reference&quot;,&quot;label&quot;:&quot;Sridhar_1993_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_prochlorperazine/Prochlorperazine_Sridhar1993_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Prochlorperazine_Taylor1987_reference&quot;,&quot;label&quot;:&quot;Taylor_1987_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_prochlorperazine/Prochlorperazine_Taylor1987_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Prochlorperazine — `Prochlorperazine_Sridhar1993_reference`

> ## <span class="pk-badge pk-badge--blue">Simulated</span>

<div class="pk-model-meta" hidden drug="Prochlorperazine" model-id="Prochlorperazine_Sridhar1993_reference" status="simulated" stale="false" population="patients with advanced, incurable, nonhematologic tumors" measured-compound="Prochlorperazine" parameterization="mechanistic" topology="1C"></div>

## Citation
Sridhar KS, Krishan A, Samy TS, Sauerteig A, Wellham LL, McPhee G et al. Prochlorperazine as a doxorubicin-efflux blocker: phase I clinical and pharmacokinetics studies. Cancer chemotherapy and pharmacology 31(6):423–430 (1993).
  ·  DOI: [10.1007/BF00685030](https://doi.org/10.1007/BF00685030)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** patients with advanced, incurable, nonhematologic tumors · condition advanced cancer · age group adult · n = 13.

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/toxin_prochlorperazine/Prochlorperazine_Sridhar1993_reference/Prochlorperazine_Sridhar1993_reference.svg" alt="Prochlorperazine_Sridhar1993_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="t1_2_prochlorperazine t1_2_prochlorperazine_2 t1_2_prochlorperazine_3 v_prochlorperazine cl_prochlorperazine auc_prochlorperazine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| t1/2 alpha | t1/2α | 20.9 | min |
| t1/2 beta | t1/2β | 1.8 | h |
| t1/2 gamma | t1/2γ | 21.9 | h |
| Vd | V | 2254 | l/m2 |
| ClT | CL | 60.2 | L/h |
| AUC | AUC | 1624 | ng ml-1 h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_prochlorperazine/Prochlorperazine_Sridhar1993_reference/Prochlorperazine_Sridhar1993_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--blue">Simulated</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Every check that could be run on this record passed.**

Only the abstract was available, so reported summary statistics stand in for a fitted model.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| t1/2 alpha | `Q59` · t1/2α | 20.9 | min | 1254 | s | min | half_life_rule (0.95) | Sridhar_1993:abstract |
| t1/2 beta | `Q60` · t1/2β | 1.8 | h | 6480 | s | h | half_life_rule (0.95) | Sridhar_1993:abstract |
| t1/2 gamma | `Q89` · t1/2γ | 21.9 | h | 7.884e+04 | s | h | half_life_rule (0.95) | Sridhar_1993:abstract |
| Vd | `Q61` · V | 2254 | l/m2 | 3.899 | m3 | l/m2 | exact (1) | Sridhar_1993:abstract |
| ClT | `Q22` · CL | 60.2 | L/h | 1.672e-05 | m3/s | L/h | exact (1) | Sridhar_1993:abstract |
| AUC | `Q88` · AUC | 1624 | ng ml-1 h | 5.846 | kg*s/m3 | ng/(h·ml) | exact (1) | Sridhar_1993:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'PCZ' — extend the ontology if this is a real PK parameter (source ['Sridhar_1993:abstract'])
- dropped unlinked row (NIL): 'DOX' — extend the ontology if this is a real PK parameter (source ['Sridhar_1993:abstract'])
- unit_dimension_unknown: 'l m-2 h-1' (CL)
- implicit units: 'ClT' → L/h (from the popPK convention: 'The paper provides no text or table footnotes specifying units. Based on population PK conventions, total clearance (ClT')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Prochlorperazine
- toxin: 1 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- structure disagreement: deterministic 1C vs LLM 3C — review compartment count
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Sridhar_1993_metadata.yaml (8 record(s)); values are summary statistics, not a fitted model
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review
- 0 value(s) printed only as a range — midpoint taken, record routed to review

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Sridhar_1993:abstract'] |
| C5_dimension_Q59 | pass | [time] |  | ['Sridhar_1993:abstract'] |
| C5_dimension_Q60 | pass | [time] |  | ['Sridhar_1993:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Sridhar_1993:abstract'] |
| C5_dimension_Q88 | pass | [mass] * [time] / [length] ** 3 |  | ['Sridhar_1993:abstract'] |
| C5_dimension_Q89 | pass | [time] |  | ['Sridhar_1993:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 60.2 | ['Sridhar_1993:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 60.2 L/h | ['Sridhar_1993:abstract'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 3.9e+03 L | ['Sridhar_1993:abstract'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | note |
|---|---|---|---|---|
| T0_analyte_identity | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  | no covariate effects in record |
| T3_output_variable | pass | C_central (measured=Prochlorperazine) | central.C | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 2 scholar param(s) emitted or defaulted | 2 covered | all structural parameters accounted for |
| T3_topology_template | pass | 1C → PK_1C* | PK_1C | engineer template must match the scholar topology |
| T6_deviations | pass |  |  | no engineer deviations to adjudicate |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_prochlorperazine/Prochlorperazine_Sridhar1993_reference/Prochlorperazine_Sridhar1993_reference_modelica.zip" download>Prochlorperazine_Sridhar1993_reference_modelica.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_prochlorperazine/Prochlorperazine_Sridhar1993_reference/Prochlorperazine_Sridhar1993_reference_fmi.zip" download>Prochlorperazine_Sridhar1993_reference_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_1C.fmu" download>PK_1C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_prochlorperazine/Prochlorperazine_Sridhar1993_reference/Prochlorperazine_Sridhar1993_reference_matlab.zip" download>Prochlorperazine_Sridhar1993_reference_matlab.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_prochlorperazine/Prochlorperazine_Sridhar1993_reference/Prochlorperazine_Sridhar1993_reference_matlab_simbio.zip" download>Prochlorperazine_Sridhar1993_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_prochlorperazine/Prochlorperazine_Sridhar1993_reference/Prochlorperazine_Sridhar1993_reference_sbml.zip" download>Prochlorperazine_Sridhar1993_reference_sbml.zip</a> <span class="pk-size">(2.5 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_prochlorperazine/Prochlorperazine_Sridhar1993_reference/Prochlorperazine_Sridhar1993_reference_cellml.zip" download>Prochlorperazine_Sridhar1993_reference_cellml.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.3739 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 5e-05 | kg |
| input | model | `Cl` | 1.672e-05 | m3/s |
| input | model | `VdPerKg` | 0.05571 | m3/kg |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Sridhar KS, Krishan A, Samy TS, Sauerteig A, Wellham LL, McPhee G et al. Prochlorperazine as a doxorubicin-efflux blocker: phase I clinical and pharmacokinetics studies. Cancer chemotherapy and pharmacology 31(6):423–430 (1993). [doi:10.1007/BF00685030](https://doi.org/10.1007/BF00685030)

**This record:** Pharmacolibrary, model `Prochlorperazine_Sridhar1993_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_prochlorperazine/Prochlorperazine_Sridhar1993_reference>

```bibtex
@misc{pharmacolibrary_ProchlorperazineSridhar1993reference,
  title  = {{Pharmacolibrary model Prochlorperazine_Sridhar1993_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_prochlorperazine/Prochlorperazine_Sridhar1993_reference},
  note   = {Parameters from doi:10.1007/BF00685030},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 50 mg infusion over 10 min, single dose. _The paper's dose was not captured; the default is the WHO ATC DDD 50 mg parenteral (N05AB04) (defined daily dose)._

<dbs-fmusim paramsurl="drugs/toxin_prochlorperazine/Prochlorperazine_Sridhar1993_reference/Prochlorperazine_Sridhar1993_reference_params.json" metaurl="assets/fmu/PK_1C.vr.json" wasmurl="assets/fmu/PK_1C.js" controlsurl="drugs/toxin_prochlorperazine/Prochlorperazine_Sridhar1993_reference/Prochlorperazine_Sridhar1993_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C` · parameters `Prochlorperazine_Sridhar1993_reference_params.json` · controls `Prochlorperazine_Sridhar1993_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bprochlorperazine%5D%20Prochlorperazine_Sridhar1993_reference&amp;body=Drug%3A%20prochlorperazine%0ARecord%3A%20Prochlorperazine_Sridhar1993_reference%0APaper%3A%20Sridhar_1993%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_prochlorperazine%2FProchlorperazine_Sridhar1993_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-13 00:39 UTC</sub>
