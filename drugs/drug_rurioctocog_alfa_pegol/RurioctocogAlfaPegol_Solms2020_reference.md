<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Rurioctocog alfa pegol&quot;,&quot;href&quot;:&quot;drugs/drug_rurioctocog_alfa_pegol/&quot;},{&quot;label&quot;:&quot;Solms_2020 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;RurioctocogAlfaPegol_Solms2020_reference&quot;,&quot;label&quot;:&quot;Solms_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_rurioctocog_alfa_pegol/RurioctocogAlfaPegol_Solms2020_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Rurioctocog alfa pegol — `RurioctocogAlfaPegol_Solms2020_reference`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span>

> Extracted and checked against closed-form rules; no simulation has been compared with the paper yet.

<div class="pk-model-meta" hidden drug="Rurioctocog alfa pegol" model-id="RurioctocogAlfaPegol_Solms2020_reference" status="extracted" stale="false" population="adults with severe hemophilia A" measured-compound="FVIII" parameterization="apparent" topology="2C"></div>

## Citation
Solms A, Shah A, Berntorp E, Tiede A, Iorio A, Linardi C et al. Direct comparison of two extended half-life PEGylated recombinant FVIII products: a randomized, crossover pharmacokinetic study in patients with severe hemophilia A. Annals of hematology 99(11):2689–2698 (2020).
  ·  DOI: [10.1007/s00277-020-04280-3](https://doi.org/10.1007/s00277-020-04280-3)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** adults with severe hemophilia A · condition severe hemophilia A · age group adult · n = 18.

**Dosing:** 50 IU/kg, iv, single.

**Dosed compound ≠ measured compound:** dosed rurioctocog alfa pegol, measured FVIII.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** Q/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 4 extracted, plus 1 covariate effect.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_rurioctocog_alfa_pegol/RurioctocogAlfaPegol_Solms2020_reference/RurioctocogAlfaPegol_Solms2020_reference.svg" alt="RurioctocogAlfaPegol_Solms2020_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_fviii v1_fviii q_f_fviii v2_fviii theta_q31_category_fviii"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL, dL/h | CL | 1.63 | dL/h |
| V1, dL | V1 | 39.4 | dL |
| Q rurioctocog alfa pegol, dL/h | Q/F | 3.00 | dL/h |
| V2 rurioctocog alfa pegol, dL | V2 | 5.32 | dL |
| theta_q31_category | theta_q31_category | 1.21 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_rurioctocog_alfa_pegol/RurioctocogAlfaPegol_Solms2020_reference/RurioctocogAlfaPegol_Solms2020_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.556). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has rurioctocog alfa pegol, the second reading rurioctocog_alfa_pegol; it also differs on 3 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL, dL/h | `Q22` · CL | 1.63 | dL/h | 4.528e-08 | m3/s | dl/h | exact (1) | Tab3:row1:col1 |
| V1, dL | `Q63` · V1 | 39.4 | dL | 0.00394 | m3 | dl | exact (1) | Tab3:row2:col1 |
| Q rurioctocog alfa pegol, dL/h | `Q69` · Q/F | 3.00 | dL/h | 8.333e-08 | m3/s | dl/h | llm (0.6) | Tab3:row3:col1 |
| V2 rurioctocog alfa pegol, dL | `Q64` · V2 | 5.32 | dL | 0.000532 | m3 | dl | llm_confirmed (0.6) | Tab3:row4:col1 |
| theta_q31_category | `Q900` · theta_q31_category | 1.21 |  |  |  |  |  | Tab3:row5:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['ka', 'Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)
- `invented_absorption`: ka defaulted — not reported in source
- `input_model`: first-order depot input — apparent (/F) parameterization ⇒ extravascular dosing

**Interpretation flags:**
- covariate effect for Q31 has no base parameter row (kept as unattached equation-variable)
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=FVIII
- molar mass: no plausible PubChem entry for 'FVIII' ('Factor VIII') — left in mass units
- molar mass: none found for 'FVIII' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'FVIII', not rurioctocog_alfa_pegol — the review values are the parent's

**Extraction notes:**
- LLM selected parameter table(s) 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.556 (5/9 fields) | 4 |

<details><summary>4 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.parameterization` | apparent | mechanistic | mismatch |
| `gpt-oss-120b` | `parameters[q rurioctocog alfa pegol]` | 3.00 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | rurioctocog alfa pegol | rurioctocog_alfa_pegol | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | FVIII | rurioctocog_alfa_pegol | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | pass |  |  |  |  |  |
| C1_half_life_beta | pass | 17 | 19.17 | 1.128 | 0.25 | reported t½β |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  |  |  | ['Tab3:row1:col1'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  |  |  | ['Tab3:row2:col1'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  |  |  | ['Tab3:row4:col1'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  |  |  | ['Tab3:row3:col1'] |
| C7_apparent_coherence | pass |  |  |  |  |  |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.163 L/h |  |  | ['Tab3:row1:col1'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 3.94 L |  |  | ['Tab3:row2:col1'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 0.532 L |  |  | ['Tab3:row4:col1'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_rurioctocog_alfa_pegol/RurioctocogAlfaPegol_Solms2020_reference/RurioctocogAlfaPegol_Solms2020_reference_modelica.zip" download>RurioctocogAlfaPegol_Solms2020_reference_modelica.zip</a> <span class="pk-size">(4.3 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_rurioctocog_alfa_pegol/RurioctocogAlfaPegol_Solms2020_reference/RurioctocogAlfaPegol_Solms2020_reference_fmi.zip" download>RurioctocogAlfaPegol_Solms2020_reference_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_rurioctocog_alfa_pegol/RurioctocogAlfaPegol_Solms2020_reference/RurioctocogAlfaPegol_Solms2020_reference_matlab.zip" download>RurioctocogAlfaPegol_Solms2020_reference_matlab.zip</a> <span class="pk-size">(4.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_rurioctocog_alfa_pegol/RurioctocogAlfaPegol_Solms2020_reference/RurioctocogAlfaPegol_Solms2020_reference_matlab_simbio.zip" download>RurioctocogAlfaPegol_Solms2020_reference_matlab_simbio.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_rurioctocog_alfa_pegol/RurioctocogAlfaPegol_Solms2020_reference/RurioctocogAlfaPegol_Solms2020_reference_sbml.zip" download>RurioctocogAlfaPegol_Solms2020_reference_sbml.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_rurioctocog_alfa_pegol/RurioctocogAlfaPegol_Solms2020_reference/RurioctocogAlfaPegol_Solms2020_reference_cellml.zip" download>RurioctocogAlfaPegol_Solms2020_reference_cellml.zip</a> <span class="pk-size">(3.7 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_rurioctocog_alfa_pegol/RurioctocogAlfaPegol_Solms2020_reference/RurioctocogAlfaPegol_Solms2020_reference_nlmixr2.zip" download>RurioctocogAlfaPegol_Solms2020_reference_nlmixr2.zip</a> <span class="pk-size">(2.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-13).</p>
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
| input | model | `Cl` | 4.528e-08 | m3/s |
| input | model | `VdPerKg` | 5.629e-05 | m3/kg |
| input | model | `VdpPerKg` | 7.6e-06 | m3/kg |
| input | model | `k12` | 8.333e-08 | m3/s |
| input | model | `k21` | 8.333e-08 | m3/s |
| input | model | `ka` | 0.0001389 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Solms A, Shah A, Berntorp E, Tiede A, Iorio A, Linardi C et al. Direct comparison of two extended half-life PEGylated recombinant FVIII products: a randomized, crossover pharmacokinetic study in patients with severe hemophilia A. Annals of hematology 99(11):2689–2698 (2020). [doi:10.1007/s00277-020-04280-3](https://doi.org/10.1007/s00277-020-04280-3)

**This record:** Pharmacolibrary, model `RurioctocogAlfaPegol_Solms2020_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_rurioctocog_alfa_pegol/RurioctocogAlfaPegol_Solms2020_reference>

```bibtex
@misc{pharmacolibrary_RurioctocogAlfaPegolSolms2020reference,
  title  = {{Pharmacolibrary model RurioctocogAlfaPegol_Solms2020_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_rurioctocog_alfa_pegol/RurioctocogAlfaPegol_Solms2020_reference},
  note   = {Parameters from doi:10.1007/s00277-020-04280-3},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 100 mg, single dose, first-order absorption (ka 0.5 /h, F 1). _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/drug_rurioctocog_alfa_pegol/RurioctocogAlfaPegol_Solms2020_reference/RurioctocogAlfaPegol_Solms2020_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_rurioctocog_alfa_pegol/RurioctocogAlfaPegol_Solms2020_reference/RurioctocogAlfaPegol_Solms2020_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `RurioctocogAlfaPegol_Solms2020_reference_params.json` · controls `RurioctocogAlfaPegol_Solms2020_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brurioctocog_alfa_pegol%5D%20RurioctocogAlfaPegol_Solms2020_reference&amp;body=Drug%3A%20rurioctocog_alfa_pegol%0ARecord%3A%20RurioctocogAlfaPegol_Solms2020_reference%0APaper%3A%20Solms_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_rurioctocog_alfa_pegol%2FRurioctocogAlfaPegol_Solms2020_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 23:56 UTC</sub>
