<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;177Lu-PSMA-I&amp;T&quot;,&quot;href&quot;:&quot;drugs/drug_177lu_psma_it/&quot;},{&quot;label&quot;:&quot;VanAsten_2025_PAGE \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;D_177luPsmaIt_VanAsten2025_reference&quot;,&quot;label&quot;:&quot;VanAsten_2025_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_177lu_psma_it/D_177luPsmaIt_VanAsten2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# 177Lu-PSMA-I&T — `D_177luPsmaIt_VanAsten2025_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> cross_check_disputed; x1_cross_check.

<div class="pk-model-meta" hidden drug="177Lu-PSMA-I&amp;T" model-id="D_177luPsmaIt_VanAsten2025_reference" status="needs_review" stale="false" population="adults with metastatic castration-resistant prostate cancer" measured-compound="177lu_psma_it" parameterization="mechanistic" topology="1C"></div>

## Citation
Debra van Asten, M. Dotinga, B.J. de Wit-van der Veen, A.D.R. Huitema, H. Huisman-Siebinga. Quantifying the exposure-toxicity relationship of [177Lu]Lu-PSMA-I&T using a population PK-PD model. PAGE 33 (2025) (2025).

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** adults with metastatic castration-resistant prostate cancer · condition metastatic castration-resistant prostate cancer · age group adult · n = 139.

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_177lu_psma_it/D_177luPsmaIt_VanAsten2025_reference/D_177luPsmaIt_VanAsten2025_reference.svg" alt="D_177luPsmaIt_VanAsten2025_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="k14_177lu_psma_it kcomp_177lu_psma_it v_177lu_psma_it kel_177lu_psma_it k13_177lu_psma_it"></div>

| label | parameter | value | unit |
|---|---|---|---|
| k14 | k14 | 145 | 1/h |
| k15 | kcomp | 67 | 1/h |
| V1 | V | 118 | L |
| k10 | kel | 47 | 1/h |
| k13 | k13 | 60 | 1/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_177lu_psma_it/D_177luPsmaIt_VanAsten2025_reference/D_177luPsmaIt_VanAsten2025_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.778). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**cross_check_disputed; x1_cross_check.**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — 177lu psma it: k14 145 1/h, kcomp 67 1/h, V 118 L, kel 47 1/h, k13 60 1/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has 177lu_psma_it, the second reading [177Lu]Lu-PSMA-I&T; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| k14 | `Q347` · k14 | 145 | 1/h | 0.04028 | 1/s | 1/h | exact (1) | VanAsten_2025_PAGE:abstract |
| k15 | `Q48` · kcomp | 67 | 1/h | 0.01861 | 1/s | 1/h | exact (1) | VanAsten_2025_PAGE:abstract |
| V1 | `Q61` · V | 118 | L | 0.118 | m3 | L | exact (1) | VanAsten_2025_PAGE:abstract |
| k10 | `Q47` · kel | 47 | 1/h | 0.01306 | 1/s | 1/h | exact (1) | VanAsten_2025_PAGE:abstract |
| k13 | `Q303` · k13 | 60 | 1/h | 0.01667 | 1/s | 1/h | exact (1) | VanAsten_2025_PAGE:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q48 ('k16', value 79) — already have one for this compound
- dropped PD-category row 'kin rest compartment (k17)' → Q327 (kin, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['VanAsten_2025_PAGE:abstract'])
- implicit units: 'k14' → 1/h (from the popPK convention: 'k14 is defined as a first-order transfer rate constant; the standard unit for first-order rate constants in population P')
- implicit units: 'k15' → 1/h (from the popPK convention: 'kcomp is defined as a micro-rate constant governing distribution; the standard unit for such rate constants is 1/h.')
- implicit units: 'V1' → L (from the popPK convention: 'V1 is defined as the volume of distribution of the central compartment; the standard unit for volume of distribution is ')
- implicit units: 'k10' → 1/h (from the popPK convention: 'k10 is defined as an elimination rate constant; the standard unit for first-order rate constants is 1/h.')
- implicit units: 'k13' → 1/h (from the popPK convention: 'k13 is defined as a first-order transfer rate constant; the standard unit for first-order rate constants is 1/h.')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=177lu_psma_it
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- 1C volume normalization: Q63→Q61 (single-compartment model has no central/peripheral split; 'V1' is the general volume)
- molar mass: none found for '177lu_psma_it' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- derived CL=5546 L/h from Ke × V = CL (Q47 × Q61); not separately reported

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in VanAsten_2025_PAGE_metadata.yaml (7 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.778 (7/9 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `screen.dose_compound` | 177lu_psma_it | [177Lu]Lu-PSMA-I&T | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | 177lu_psma_it | [177Lu]Lu-PSMA-I&T | mismatch |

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
| C5_dimension_Q303 | pass | 1 / [time] |  | ['VanAsten_2025_PAGE:abstract'] |
| C5_dimension_Q347 | pass | 1 / [time] |  | ['VanAsten_2025_PAGE:abstract'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['VanAsten_2025_PAGE:abstract'] |
| C5_dimension_Q48 | pass | 1 / [time] |  | ['VanAsten_2025_PAGE:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['VanAsten_2025_PAGE:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q61 | pass | volume within physiological range | 118 L | ['VanAsten_2025_PAGE:abstract'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_derived_parameters | pass | 1 deterministic parameter derivation(s) emitted | derived values and bindings match the report |  | rate-derived clearance must be the value the Modelica model uses |
| T3_output_variable | pass | C_central (measured=177lu_psma_it) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 3 scholar param(s) emitted or defaulted | 3 covered |  | all structural parameters accounted for |
| T3_topology_template | pass | 1C → PK_1C* | PK_1C |  | engineer template must match the scholar topology |
| T6_deviations | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check | fail | no second reader contradicts | verdict disputed; agreement 0.778 (7 of 9 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.778 | cross-check contradicted by a second reader: verdict disputed; agreement 0.778 (7 of 9 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_177lu_psma_it/D_177luPsmaIt_VanAsten2025_reference/D_177luPsmaIt_VanAsten2025_reference_modelica.zip" download>D_177luPsmaIt_VanAsten2025_reference_modelica.zip</a> <span class="pk-size">(4.6 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_177lu_psma_it/D_177luPsmaIt_VanAsten2025_reference/D_177luPsmaIt_VanAsten2025_reference_fmi.zip" download>D_177luPsmaIt_VanAsten2025_reference_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_1C.fmu" download>PK_1C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_177lu_psma_it/D_177luPsmaIt_VanAsten2025_reference/D_177luPsmaIt_VanAsten2025_reference_matlab.zip" download>D_177luPsmaIt_VanAsten2025_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_177lu_psma_it/D_177luPsmaIt_VanAsten2025_reference/D_177luPsmaIt_VanAsten2025_reference_matlab_simbio.zip" download>D_177luPsmaIt_VanAsten2025_reference_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_177lu_psma_it/D_177luPsmaIt_VanAsten2025_reference/D_177luPsmaIt_VanAsten2025_reference_sbml.zip" download>D_177luPsmaIt_VanAsten2025_reference_sbml.zip</a> <span class="pk-size">(2.7 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_177lu_psma_it/D_177luPsmaIt_VanAsten2025_reference/D_177luPsmaIt_VanAsten2025_reference_cellml.zip" download>D_177luPsmaIt_VanAsten2025_reference_cellml.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_177lu_psma_it/D_177luPsmaIt_VanAsten2025_reference/D_177luPsmaIt_VanAsten2025_reference_nlmixr2.zip" download>D_177luPsmaIt_VanAsten2025_reference_nlmixr2.zip</a> <span class="pk-size">(2.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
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
| input | model | `Cl` | 0.001541 | m3/s |
| input | model | `VdPerKg` | 0.001686 | m3/kg |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Debra van Asten, M. Dotinga, B.J. de Wit-van der Veen, A.D.R. Huitema, H. Huisman-Siebinga. Quantifying the exposure-toxicity relationship of [177Lu]Lu-PSMA-I&T using a population PK-PD model. PAGE 33 (2025) (2025).

**This record:** Pharmacolibrary, model `D_177luPsmaIt_VanAsten2025_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_177lu_psma_it/D_177luPsmaIt_VanAsten2025_reference>

```bibtex
@misc{pharmacolibrary_D177luPsmaItVanAsten2025reference,
  title  = {{Pharmacolibrary model D_177luPsmaIt_VanAsten2025_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_177lu_psma_it/D_177luPsmaIt_VanAsten2025_reference},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 10 mg infusion over 10 min, single dose. _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/drug_177lu_psma_it/D_177luPsmaIt_VanAsten2025_reference/D_177luPsmaIt_VanAsten2025_reference_params.json" metaurl="assets/fmu/PK_1C.vr.json" wasmurl="assets/fmu/PK_1C.js" controlsurl="drugs/drug_177lu_psma_it/D_177luPsmaIt_VanAsten2025_reference/D_177luPsmaIt_VanAsten2025_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C` · parameters `D_177luPsmaIt_VanAsten2025_reference_params.json` · controls `D_177luPsmaIt_VanAsten2025_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5B177lu_psma_it%5D%20D_177luPsmaIt_VanAsten2025_reference&amp;body=Drug%3A%20177lu_psma_it%0ARecord%3A%20D_177luPsmaIt_VanAsten2025_reference%0APaper%3A%20VanAsten_2025_PAGE%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_177lu_psma_it%2FD_177luPsmaIt_VanAsten2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 01:45 UTC</sub>
