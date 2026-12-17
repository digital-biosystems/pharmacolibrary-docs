<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Creatinine&quot;,&quot;href&quot;:&quot;drugs/drug_creatinine/&quot;},{&quot;label&quot;:&quot;Gastine_2022 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Creatinine_Gastine2022_reference&quot;,&quot;label&quot;:&quot;Gastine_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_creatinine/Creatinine_Gastine2022_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Creatinine — `Creatinine_Gastine2022_reference`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span>

> Extracted and checked against closed-form rules; no simulation has been compared with the paper yet.

<div class="pk-model-meta" hidden drug="Creatinine" model-id="Creatinine_Gastine2022_reference" status="extracted" stale="false" population="neonates with sepsis" measured-compound="ampicillin" parameterization="mechanistic" topology="2C"></div>

## Citation
Gastine S, Obiero C, Kane Z, Williams P, Readman J, Murunga S et al. Simultaneous pharmacokinetic/pharmacodynamic (PKPD) assessment of ampicillin and gentamicin in the treatment of neonatal sepsis. The Journal of antimicrobial chemotherapy 77(2):448–456 (2022).
  ·  DOI: [10.1093/jac/dkab413](https://doi.org/10.1093/jac/dkab413)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** neonates with sepsis · condition neonatal sepsis · age group neonate.

**Dosing:** 210, 350, 3500 mg, iv, multiple, every 12 h.

**Dosed compound ≠ measured compound:** dosed ampicillin and gentamicin, measured ampicillin.

## Model

**Structure:** 2-compartment, IV mammillary model — template `PK_2C`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_creatinine/Creatinine_Gastine2022_reference/Creatinine_Gastine2022_reference.svg" alt="Creatinine_Gastine2022_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_ampicillin v1_ampicillin q_ampicillin v2_ampicillin"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| CL GFR (L/h) | CL | 6.89 | L/h | 8 | 38.5 (14% RSE) |
| Central Vd Gent (L) | V1 | 26.4 | L | 18 | 40.6 (40% RSE) |
| Q Gent (L/h) | Q | 0.956 | L/h | 28 |  |
| Peripheral Vd Gent (L) | V2 | 6.69 | L | 36 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_creatinine/Creatinine_Gastine2022_reference/Creatinine_Gastine2022_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.923). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of pna fract: this record has none, the second reading 44.9. That field does not shape the model.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| CL GFR (L/h) | `Q22` · CL | 6.89 | L/h | 1.914e-06 | m3/s | l/h | 8 | llm_confirmed (0.6) | tab_1:row1:col1 | 38.5 (14% RSE) |
| Central Vd Gent (L) | `Q63` · V1 | 26.4 | L | 0.0264 | m3 | l | 18 | llm_confirmed (0.6) | tab_1:row2:col1 | 40.6 (40% RSE) |
| Q Gent (L/h) | `Q30` · Q | 0.956 | L/h | 2.656e-07 | m3/s | l/h | 28 | llm (0.6) | tab_1:row3:col1 |  |
| Peripheral Vd Gent (L) | `Q64` · V2 | 6.69 | L | 0.00669 | m3 | l | 36 | llm_confirmed (0.6) | tab_1:row4:col1 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'CL GFR (L/h)' routed out of structural estimates ('IIV (%) (RSE, %)')
- table section iiv: 'Central Vd Gent (L)' routed out of structural estimates ('IIV (%) (RSE, %)')
- table section iiv: 'CL non-GFR (L/h)' routed out of structural estimates ('IIV (%) (RSE, %)')
- dropped duplicate Q22 ('CL non-GFR (L/h)', value '5.3') — already have one for this compound
- dropped duplicate Q63 ('Central Vd Amp (L)', value '52.7') — already have one for this compound
- dropped unlinked row (NIL): 'PNA fract (%)' — extend the ontology if this is a real PK parameter (source ['tab_1:row7:col1'])
- dropped unlinked row (NIL): 'PNA coeff' — extend the ontology if this is a real PK parameter (source ['tab_1:row8:col1'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=ampicillin
- molar mass: no plausible PubChem entry for 'ampicillin' ('ampicillin') — left in mass units
- molar mass: none found for 'ampicillin' — its concentrations stay mass-only

**Extraction notes:**
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.923 (12/13 fields) | 1 |

<details><summary>1 field discrepancy</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[pna fract]` |  | 44.9 | only_one_extracted |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['tab_1:row1:col1'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['tab_1:row3:col1'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['tab_1:row2:col1'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['tab_1:row4:col1'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 6.89 | ['tab_1:row1:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 6.89 L/h | ['tab_1:row1:col1'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 26.4 L | ['tab_1:row2:col1'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 6.69 L | ['tab_1:row4:col1'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_creatinine/Creatinine_Gastine2022_reference/Creatinine_Gastine2022_reference_modelica.zip" download>Creatinine_Gastine2022_reference_modelica.zip</a> <span class="pk-size">(3.8 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_creatinine/Creatinine_Gastine2022_reference/Creatinine_Gastine2022_reference_fmi.zip" download>Creatinine_Gastine2022_reference_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_2C.fmu" download>PK_2C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_creatinine/Creatinine_Gastine2022_reference/Creatinine_Gastine2022_reference_matlab.zip" download>Creatinine_Gastine2022_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_creatinine/Creatinine_Gastine2022_reference/Creatinine_Gastine2022_reference_matlab_simbio.zip" download>Creatinine_Gastine2022_reference_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_creatinine/Creatinine_Gastine2022_reference/Creatinine_Gastine2022_reference_sbml.zip" download>Creatinine_Gastine2022_reference_sbml.zip</a> <span class="pk-size">(2.7 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_creatinine/Creatinine_Gastine2022_reference/Creatinine_Gastine2022_reference_cellml.zip" download>Creatinine_Gastine2022_reference_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_creatinine/Creatinine_Gastine2022_reference/Creatinine_Gastine2022_reference_nlmixr2.zip" download>Creatinine_Gastine2022_reference_nlmixr2.zip</a> <span class="pk-size">(2.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-15).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.00021 | kg |
| input | model | `Cl` | 1.914e-06 | m3/s |
| input | model | `VdPerKg` | 0.0003771 | m3/kg |
| input | model | `VdpPerKg` | 9.557e-05 | m3/kg |
| input | model | `k12` | 2.656e-07 | m3/s |
| input | model | `k21` | 2.656e-07 | m3/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Gastine S, Obiero C, Kane Z, Williams P, Readman J, Murunga S et al. Simultaneous pharmacokinetic/pharmacodynamic (PKPD) assessment of ampicillin and gentamicin in the treatment of neonatal sepsis. The Journal of antimicrobial chemotherapy 77(2):448–456 (2022). [doi:10.1093/jac/dkab413](https://doi.org/10.1093/jac/dkab413)

**This record:** Pharmacolibrary, model `Creatinine_Gastine2022_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_creatinine/Creatinine_Gastine2022_reference>

```bibtex
@misc{pharmacolibrary_CreatinineGastine2022reference,
  title  = {{Pharmacolibrary model Creatinine_Gastine2022_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_creatinine/Creatinine_Gastine2022_reference},
  note   = {Parameters from doi:10.1093/jac/dkab413},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 210 mg infusion over 10 min, single dose. Doses in the paper: 210, 350, 3500 mg.

<dbs-fmusim paramsurl="drugs/drug_creatinine/Creatinine_Gastine2022_reference/Creatinine_Gastine2022_reference_params.json" metaurl="assets/fmu/PK_2C.vr.json" wasmurl="assets/fmu/PK_2C.js" controlsurl="drugs/drug_creatinine/Creatinine_Gastine2022_reference/Creatinine_Gastine2022_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C` · parameters `Creatinine_Gastine2022_reference_params.json` · controls `Creatinine_Gastine2022_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcreatinine%5D%20Creatinine_Gastine2022_reference&amp;body=Drug%3A%20creatinine%0ARecord%3A%20Creatinine_Gastine2022_reference%0APaper%3A%20Gastine_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_creatinine%2FCreatinine_Gastine2022_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-15 10:27 UTC</sub>
