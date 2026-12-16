<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Damoctocog alfa pegol&quot;,&quot;href&quot;:&quot;drugs/drug_damoctocog_alfa_pegol/&quot;},{&quot;label&quot;:&quot;Benson_2021 \u00b7 traumatic&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;DamoctocogAlfaPegol_Benson2021_traumatic&quot;,&quot;label&quot;:&quot;Benson_2021_traumatic&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_damoctocog_alfa_pegol/DamoctocogAlfaPegol_Benson2021_traumatic.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;DamoctocogAlfaPegol_Solms2020_reference&quot;,&quot;label&quot;:&quot;Solms_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_damoctocog_alfa_pegol/DamoctocogAlfaPegol_Solms2020_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Damoctocog alfa pegol — `DamoctocogAlfaPegol_Benson2021_traumatic`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span>

> Extracted and checked against closed-form rules; no simulation has been compared with the paper yet.

<div class="pk-model-meta" hidden drug="Damoctocog alfa pegol" model-id="DamoctocogAlfaPegol_Benson2021_traumatic" status="extracted" stale="false" population="adults and adolescents with severe hemophilia A" measured-compound="damoctocog alfa pegol" parameterization="mechanistic" topology="1C"></div>

## Citation
Benson G, Morton T, Thomas H, Lee XY. Long-Term Outcomes of Previously Treated Adult and Adolescent Patients with Severe Hemophilia A Receiving Prophylaxis with Extended Half-Life FVIII Treatments: An Economic Analysis from a United Kingdom Perspective. ClinicoEconomics and outcomes research : CEOR 13:39–51 (2021).
  ·  DOI: [10.2147/CEOR.S280574](https://doi.org/10.2147/CEOR.S280574)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** adults and adolescents with severe hemophilia A · condition severe hemophilia A · age group mixed.

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 3 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_damoctocog_alfa_pegol/DamoctocogAlfaPegol_Benson2021_traumatic/DamoctocogAlfaPegol_Benson2021_traumatic.svg" alt="DamoctocogAlfaPegol_Benson2021_traumatic diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="clnorm_damoctocog_alfa_pegol cl_damoctocog_alfa_pegol vss_damoctocog_alfa_pegol"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Units/kg per | CLnorm | 280 | mL/kg/h |
| Clearance | CL | 1.50 | mL/min |
| Vss | Vss | 37.60 | mL/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_damoctocog_alfa_pegol/DamoctocogAlfaPegol_Benson2021_traumatic/DamoctocogAlfaPegol_Benson2021_traumatic_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.625). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has damoctocog alfa pegol, the second reading damoctocog_alfa_pegol; it also differs on 2 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Units/kg per | `Q354` · CLnorm | 280 | mL/kg/h | 5.444e-06 | m3/s | L/h | llm (0.6) | tab_0:row5:col3 |
| Clearance | `Q22` · CL | 1.50 | mL/min | 2.5e-08 | m3/s | L/h | exact (1) | tab_0:row5:col4 |
| Vss | `Q65` · Vss | 37.60 | mL/kg | 0.002632 | m3 | L | exact (1) | tab_0:row5:col5 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `vss_as_v`: Vss (Q65) used as the distribution volume — no Vc/V reported

**Interpretation flags:**
- dropped unlinked row (NIL): 'Dose Frequency' — extend the ontology if this is a real PK parameter (source ['tab_0:row5:col2'])
- implicit units: 'Units/kg per' → mL/kg/h (from the popPK convention: 'The parameter is CLnorm (Total clearance normalized to a standard body size). The value 280 is too large for mL/min (whi')
- implicit units: 'Clearance' → mL/min (from the popPK convention: 'Clearance (CL) is a standard PK parameter. For Factor VIII products, clearance is commonly reported in mL/min or mL/h. G')
- implicit units: 'Vss' → mL/kg (from the paper text: "The paper text explicitly states: 'where MRT is the mean residence time (h), IR is the incremental recovery ([IU/ mL]/[I")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=damoctocog alfa pegol
- molar mass: none found for 'damoctocog_alfa_pegol' — its concentrations stay mass-only
- molar mass: none found for 'damoctocog alfa pegol' — its concentrations stay mass-only

**Extraction notes:**
- table tab_0: units_need_context
- transposed table tab_0: logical view retains original source coordinates
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.625 (5/8 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[units/kg per].parameter_id` | Q354 | Q30 | mismatch |
| `gpt-oss-120b` | `screen.dose_compound` | damoctocog alfa pegol | damoctocog_alfa_pegol | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | damoctocog alfa pegol | damoctocog_alfa_pegol | mismatch |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['tab_0:row5:col4'] |
| C5_dimension_Q354 | pass | [length] ** 3 / [time] |  | ['tab_0:row5:col3'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['tab_0:row5:col5'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 1.5 | ['tab_0:row5:col4'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.09 L/h | ['tab_0:row5:col4'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 2.63 L | ['tab_0:row5:col5'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_damoctocog_alfa_pegol/DamoctocogAlfaPegol_Benson2021_traumatic/DamoctocogAlfaPegol_Benson2021_traumatic_modelica.zip" download>DamoctocogAlfaPegol_Benson2021_traumatic_modelica.zip</a> <span class="pk-size">(4.4 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_damoctocog_alfa_pegol/DamoctocogAlfaPegol_Benson2021_traumatic/DamoctocogAlfaPegol_Benson2021_traumatic_fmi.zip" download>DamoctocogAlfaPegol_Benson2021_traumatic_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_1C.fmu" download>PK_1C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_damoctocog_alfa_pegol/DamoctocogAlfaPegol_Benson2021_traumatic/DamoctocogAlfaPegol_Benson2021_traumatic_matlab.zip" download>DamoctocogAlfaPegol_Benson2021_traumatic_matlab.zip</a> <span class="pk-size">(4.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_damoctocog_alfa_pegol/DamoctocogAlfaPegol_Benson2021_traumatic/DamoctocogAlfaPegol_Benson2021_traumatic_matlab_simbio.zip" download>DamoctocogAlfaPegol_Benson2021_traumatic_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_damoctocog_alfa_pegol/DamoctocogAlfaPegol_Benson2021_traumatic/DamoctocogAlfaPegol_Benson2021_traumatic_sbml.zip" download>DamoctocogAlfaPegol_Benson2021_traumatic_sbml.zip</a> <span class="pk-size">(2.8 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_damoctocog_alfa_pegol/DamoctocogAlfaPegol_Benson2021_traumatic/DamoctocogAlfaPegol_Benson2021_traumatic_cellml.zip" download>DamoctocogAlfaPegol_Benson2021_traumatic_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_damoctocog_alfa_pegol/DamoctocogAlfaPegol_Benson2021_traumatic/DamoctocogAlfaPegol_Benson2021_traumatic_nlmixr2.zip" download>DamoctocogAlfaPegol_Benson2021_traumatic_nlmixr2.zip</a> <span class="pk-size">(2.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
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
| input | model | `Cl` | 2.5e-08 | m3/s |
| input | model | `VdPerKg` | 3.76e-05 | m3/kg |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Benson G, Morton T, Thomas H, Lee XY. Long-Term Outcomes of Previously Treated Adult and Adolescent Patients with Severe Hemophilia A Receiving Prophylaxis with Extended Half-Life FVIII Treatments: An Economic Analysis from a United Kingdom Perspective. ClinicoEconomics and outcomes research : CEOR 13:39–51 (2021). [doi:10.2147/CEOR.S280574](https://doi.org/10.2147/CEOR.S280574)

**This record:** Pharmacolibrary, model `DamoctocogAlfaPegol_Benson2021_traumatic`. <https://pharmacolibrary.github.io/#/drugs/drug_damoctocog_alfa_pegol/DamoctocogAlfaPegol_Benson2021_traumatic>

```bibtex
@misc{pharmacolibrary_DamoctocogAlfaPegolBenson2021traumatic,
  title  = {{Pharmacolibrary model DamoctocogAlfaPegol_Benson2021_traumatic}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_damoctocog_alfa_pegol/DamoctocogAlfaPegol_Benson2021_traumatic},
  note   = {Parameters from doi:10.2147/CEOR.S280574},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 10 mg infusion over 10 min, single dose. _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/drug_damoctocog_alfa_pegol/DamoctocogAlfaPegol_Benson2021_traumatic/DamoctocogAlfaPegol_Benson2021_traumatic_params.json" metaurl="assets/fmu/PK_1C.vr.json" wasmurl="assets/fmu/PK_1C.js" controlsurl="drugs/drug_damoctocog_alfa_pegol/DamoctocogAlfaPegol_Benson2021_traumatic/DamoctocogAlfaPegol_Benson2021_traumatic_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C` · parameters `DamoctocogAlfaPegol_Benson2021_traumatic_params.json` · controls `DamoctocogAlfaPegol_Benson2021_traumatic_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdamoctocog_alfa_pegol%5D%20DamoctocogAlfaPegol_Benson2021_traumatic&amp;body=Drug%3A%20damoctocog_alfa_pegol%0ARecord%3A%20DamoctocogAlfaPegol_Benson2021_traumatic%0APaper%3A%20Benson_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_damoctocog_alfa_pegol%2FDamoctocogAlfaPegol_Benson2021_traumatic%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 21:22 UTC</sub>
