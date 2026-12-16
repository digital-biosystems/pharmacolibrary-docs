<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Epoetin beta&quot;,&quot;href&quot;:&quot;drugs/drug_epoetin_beta/&quot;},{&quot;label&quot;:&quot;Athanasiadou_2019_PAGE \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;EpoetinBeta_Athanasiadou2019_reference&quot;,&quot;label&quot;:&quot;Athanasiadou_2019_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_epoetin_beta/EpoetinBeta_Athanasiadou2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Epoetin beta — `EpoetinBeta_Athanasiadou2019_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> cross_check_disputed; x1_cross_check.

<div class="pk-model-meta" hidden drug="Epoetin beta" model-id="EpoetinBeta_Athanasiadou2019_reference" status="needs_review" stale="false" population="healthy athletes" measured-compound="epoetin_beta" parameterization="mechanistic" topology="1C"></div>

## Citation
I. Athanasiadou, A. Dokoumetzidis, SC. Voss, W. El Saftawy, M. Al-Maadheed, C. Georgakopoulos et al. Hyperhydration effect on pharmacokinetic parameters of recombinant human erythropoietin in urine and serum doping control analysis. PAGE 28 (2019) (2019).

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** healthy athletes · condition healthy · age group adult · n = 7.

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_epoetin_beta/EpoetinBeta_Athanasiadou2019_reference/EpoetinBeta_Athanasiadou2019_reference.svg" alt="EpoetinBeta_Athanasiadou2019_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="tlag_epoetin_beta v_epoetin_beta cl_epoetin_beta"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| Tlag (water hyperhydration) | tlag | 1.4 | h | 59.3 (None% RSE) |
| Vd (baseline) | V | 63.1 | L | 67.1 (None% RSE) |
| CL (baseline) | CL | 0.775 | L/h | 14.5 (None% RSE) |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_epoetin_beta/EpoetinBeta_Athanasiadou2019_reference/EpoetinBeta_Athanasiadou2019_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.714). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**cross_check_disputed; x1_cross_check.**

Only the abstract was available, so reported summary statistics stand in for a fitted model. Extracted — epoetin beta: tlag 1.4 h, V 63.1 L, CL 0.775 L/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has epoetin_beta, the second reading epoetin beta; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| Tlag (water hyperhydration) | `Q83` · tlag | 1.4 | h | 5040 | s | h | exact (1) | Athanasiadou_2019_PAGE:abstract | 59.3 (None% RSE) |
| Vd (baseline) | `Q61` · V | 63.1 | L | 0.0631 | m3 | l | exact (1) | Athanasiadou_2019_PAGE:abstract | 67.1 (None% RSE) |
| CL (baseline) | `Q22` · CL | 0.775 | L/h | 2.153e-07 | m3/s | l/h | exact (1) | Athanasiadou_2019_PAGE:abstract | 14.5 (None% RSE) |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q83 ('Tlag (sports drink hyperhydration)', value 0.7) — already have one for this compound
- dropped duplicate Q61 ('Vd (water hyperhydration)', value 53.4) — already have one for this compound
- dropped duplicate Q61 ('Vd (sports drink hyperhydration)', value 24.7) — already have one for this compound
- dropped duplicate Q22 ('CL (water hyperhydration)', value 2.22) — already have one for this compound
- dropped duplicate Q22 ('CL (sports drink hyperhydration)', value 2.03) — already have one for this compound
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q61 (Vd (baseline)); Q22 (CL (baseline))
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=epoetin_beta
- molar mass: none found for 'epoetin_beta' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Athanasiadou_2019_PAGE_metadata.yaml (16 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.714 (5/7 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `screen.dose_compound` | epoetin_beta | epoetin beta | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | epoetin_beta | epoetin beta | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 3 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Athanasiadou_2019_PAGE:abstract'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Athanasiadou_2019_PAGE:abstract'] |
| C5_dimension_Q83 | pass | [time] |  | ['Athanasiadou_2019_PAGE:abstract'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.775 | ['Athanasiadou_2019_PAGE:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.775 L/h | ['Athanasiadou_2019_PAGE:abstract'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 63.1 L | ['Athanasiadou_2019_PAGE:abstract'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_output_variable | pass | C_central (measured=epoetin_beta) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 3 scholar param(s) emitted or defaulted | 3 covered |  | all structural parameters accounted for |
| T3_topology_template | pass | 1C → PK_1C* | PK_1C |  | engineer template must match the scholar topology |
| T6_deviations | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check | fail | no second reader contradicts | verdict disputed; agreement 0.714 (5 of 7 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.714 | cross-check contradicted by a second reader: verdict disputed; agreement 0.714 (5 of 7 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_epoetin_beta/EpoetinBeta_Athanasiadou2019_reference/EpoetinBeta_Athanasiadou2019_reference_modelica.zip" download>EpoetinBeta_Athanasiadou2019_reference_modelica.zip</a> <span class="pk-size">(3.9 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_epoetin_beta/EpoetinBeta_Athanasiadou2019_reference/EpoetinBeta_Athanasiadou2019_reference_fmi.zip" download>EpoetinBeta_Athanasiadou2019_reference_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_1C.fmu" download>PK_1C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_epoetin_beta/EpoetinBeta_Athanasiadou2019_reference/EpoetinBeta_Athanasiadou2019_reference_matlab.zip" download>EpoetinBeta_Athanasiadou2019_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_epoetin_beta/EpoetinBeta_Athanasiadou2019_reference/EpoetinBeta_Athanasiadou2019_reference_matlab_simbio.zip" download>EpoetinBeta_Athanasiadou2019_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_epoetin_beta/EpoetinBeta_Athanasiadou2019_reference/EpoetinBeta_Athanasiadou2019_reference_sbml.zip" download>EpoetinBeta_Athanasiadou2019_reference_sbml.zip</a> <span class="pk-size">(2.7 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_epoetin_beta/EpoetinBeta_Athanasiadou2019_reference/EpoetinBeta_Athanasiadou2019_reference_cellml.zip" download>EpoetinBeta_Athanasiadou2019_reference_cellml.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_epoetin_beta/EpoetinBeta_Athanasiadou2019_reference/EpoetinBeta_Athanasiadou2019_reference_nlmixr2.zip" download>EpoetinBeta_Athanasiadou2019_reference_nlmixr2.zip</a> <span class="pk-size">(2.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-12).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-05 | kg |
| input | model | `Cl` | 2.153e-07 | m3/s |
| input | model | `VdPerKg` | 0.0009014 | m3/kg |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): I. Athanasiadou, A. Dokoumetzidis, SC. Voss, W. El Saftawy, M. Al-Maadheed, C. Georgakopoulos et al. Hyperhydration effect on pharmacokinetic parameters of recombinant human erythropoietin in urine and serum doping control analysis. PAGE 28 (2019) (2019).

**This record:** Pharmacolibrary, model `EpoetinBeta_Athanasiadou2019_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_epoetin_beta/EpoetinBeta_Athanasiadou2019_reference>

```bibtex
@misc{pharmacolibrary_EpoetinBetaAthanasiadou2019reference,
  title  = {{Pharmacolibrary model EpoetinBeta_Athanasiadou2019_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_epoetin_beta/EpoetinBeta_Athanasiadou2019_reference},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 10 mg infusion over 10 min, single dose. _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/drug_epoetin_beta/EpoetinBeta_Athanasiadou2019_reference/EpoetinBeta_Athanasiadou2019_reference_params.json" metaurl="assets/fmu/PK_1C.vr.json" wasmurl="assets/fmu/PK_1C.js" controlsurl="drugs/drug_epoetin_beta/EpoetinBeta_Athanasiadou2019_reference/EpoetinBeta_Athanasiadou2019_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C` · parameters `EpoetinBeta_Athanasiadou2019_reference_params.json` · controls `EpoetinBeta_Athanasiadou2019_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bepoetin_beta%5D%20EpoetinBeta_Athanasiadou2019_reference&amp;body=Drug%3A%20epoetin_beta%0ARecord%3A%20EpoetinBeta_Athanasiadou2019_reference%0APaper%3A%20Athanasiadou_2019_PAGE%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_epoetin_beta%2FEpoetinBeta_Athanasiadou2019_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 14:09 UTC</sub>
