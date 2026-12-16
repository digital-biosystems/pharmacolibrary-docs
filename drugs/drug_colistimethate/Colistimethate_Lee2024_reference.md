<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Colistimethate&quot;,&quot;href&quot;:&quot;drugs/drug_colistimethate/&quot;},{&quot;label&quot;:&quot;Lee_2024 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Colistimethate_De2024_reference&quot;,&quot;label&quot;:&quot;De_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_colistimethate/Colistimethate_De2024_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Colistimethate_Lee2024_reference&quot;,&quot;label&quot;:&quot;Lee_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_colistimethate/Colistimethate_Lee2024_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Colistimethate_Zamri2025_reference&quot;,&quot;label&quot;:&quot;Zamri_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_colistimethate/Colistimethate_Zamri2025_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Colistimethate — `Colistimethate_Lee2024_reference`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span>

> Extracted and checked against closed-form rules; no simulation has been compared with the paper yet.

<div class="pk-model-meta" hidden drug="Colistimethate" model-id="Colistimethate_Lee2024_reference" status="extracted" stale="false" population="adults with ventilator-associated pneumonia" measured-compound="colistin" parameterization="apparent" topology="1C"></div>

## Citation
Lee DH, Kim SY, Kim YK, Jung SY, Jang JH, Jang HJ et al. Intrapulmonary and Systemic Pharmacokinetics of Colistin Following Nebulization of Low-Dose Colistimethate Sodium in Patients with Ventilator-Associated Pneumonia Caused by Carbapenem-Resistant. Antibiotics (Basel, Switzerland) 13(3) (2024).
  ·  DOI: [10.3390/antibiotics13030258](https://doi.org/10.3390/antibiotics13030258)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** adults with ventilator-associated pneumonia · condition ventilator-associated pneumonia · age group adult.

**Dosing:** 0.9375 MIU, inhaled, multiple, every 6 h.

**Dosed compound ≠ measured compound:** dosed colistimethate, measured colistin.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CLm/F, Vm/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 3 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_colistimethate/Colistimethate_Lee2024_reference/Colistimethate_Lee2024_reference.svg" alt="Colistimethate_Lee2024_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="clm_f_colistin vm_f_colistin kabs_colistin"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| CL/f m (mL/min) | CLm/F | 0.541 | mL/min | 124 (None% RSE) |
| V/f m (mL or L) | Vm/F | 23.0 | mL | 59.7 (None% RSE) |
| KAMAX | kabs | 0.531 | 1/h |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_colistimethate/Colistimethate_Lee2024_reference/Colistimethate_Lee2024_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.364). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has colistimethate, the second reading colistimethate sodium; it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| CL/f m (mL/min) | `Q351` · CLm/F | 0.541 | mL/min | 9.017e-09 | m3/s | ml/min | exact (1) | tab_2:row4:col1, tab_2:row4:col4 | 124 (None% RSE) |
| V/f m (mL or L) | `Q367` · Vm/F | 23.0 | mL | 2.3e-05 | m3 | L | exact (1) | tab_2:row5:col1, tab_2:row5:col4 | 59.7 (None% RSE) |
| KAMAX | `Q49` · kabs | 0.531 | 1/h | 0.0001475 | 1/s | 1/h | exact (1) | tab_2:row6:col1, tab_2:row6:col4 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- table section iiv: 'CL/f m (%)' routed out of structural estimates ('Interindividual variability')
- table section iiv: 'V/f m (%)' routed out of structural estimates ('Interindividual variability')
- table section iiv: 'KAMAX (%)' routed out of structural estimates ('Interindividual variability')
- table section iiv: 'RA' routed out of structural estimates ('Interindividual variability')
- table section iiv: 'GAM' routed out of structural estimates ('Interindividual variability')
- table section residual_error: 'Proportional error (%)' routed out of structural estimates ('Residual variability')
- table representations disagree for 'CL/f m (mL/min)'; source reconciliation required
- table representations disagree for 'V/f m (mL or L)'; source reconciliation required
- table representations disagree for 'KAMAX'; source reconciliation required
- table representations disagree for 'RA'; source reconciliation required
- table representations disagree for 'GAM'; source reconciliation required
- unit_dimension_unknown: 'mL or L' (Vm/F)
- dropped unlinked row (NIL): 'RA' — extend the ontology if this is a real PK parameter (source ['tab_2:row7:col1', 'tab_2:row7:col4'])
- dropped unlinked row (NIL): 'GAM' — extend the ontology if this is a real PK parameter (source ['tab_2:row8:col1', 'tab_2:row8:col4'])
- implicit units: 'V/f m (mL or L)' → mL (from the paper text: "The table footnote states: 'V, volume of distribution (mL for epithelial lining fluid, L for plasma)'. The parameter nam")
- implicit units: 'KAMAX' → 1/h (from the popPK convention: "The table footnote defines KAMAX as 'the maximum rate of absorption' within a Weibull absorption model. While the footno")
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=colistin
- template fit: none — only the metabolite is modelled — no parent compartment
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=compartmental; 9/9 row label(s) assigned, 6 linked by role
- molar mass: none of 1 PubChem candidate(s) is 'colistin' (LLM) — left in mass units
- molar mass: none found for 'colistin' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'colistin', not colistimethate — the review values are the parent's

**Extraction notes:**
- table tab_2: unbound_uncertainty
- table tab_2: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.364 (4/11 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl/f m]` | 0.541 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl/fm]` |  | 0.541 | only_one_extracted |
| `gpt-oss-120b` | `parameters[kamax].rse_percent` |  | 16.1 | mismatch |
| `gpt-oss-120b` | `parameters[ra]` |  | 2.16 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v/f m]` | 23.0 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v/fm]` |  | 23.0 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | colistimethate | colistimethate sodium | mismatch |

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
| C5_dimension_Q351 | pass | [length] ** 3 / [time] |  | ['tab_2:row4:col1', 'tab_2:row4:col4'] |
| C5_dimension_Q367 | pass | [length] ** 3 |  | ['tab_2:row5:col1', 'tab_2:row5:col4'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['tab_2:row6:col1', 'tab_2:row6:col4'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_colistimethate/Colistimethate_Lee2024_reference/Colistimethate_Lee2024_reference_modelica.zip" download>Colistimethate_Lee2024_reference_modelica.zip</a> <span class="pk-size">(4.6 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_colistimethate/Colistimethate_Lee2024_reference/Colistimethate_Lee2024_reference_fmi.zip" download>Colistimethate_Lee2024_reference_fmi.zip</a> <span class="pk-size">(4.2 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_colistimethate/Colistimethate_Lee2024_reference/Colistimethate_Lee2024_reference_matlab.zip" download>Colistimethate_Lee2024_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_colistimethate/Colistimethate_Lee2024_reference/Colistimethate_Lee2024_reference_matlab_simbio.zip" download>Colistimethate_Lee2024_reference_matlab_simbio.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_colistimethate/Colistimethate_Lee2024_reference/Colistimethate_Lee2024_reference_sbml.zip" download>Colistimethate_Lee2024_reference_sbml.zip</a> <span class="pk-size">(2.8 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_colistimethate/Colistimethate_Lee2024_reference/Colistimethate_Lee2024_reference_cellml.zip" download>Colistimethate_Lee2024_reference_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_colistimethate/Colistimethate_Lee2024_reference/Colistimethate_Lee2024_reference_nlmixr2.zip" download>Colistimethate_Lee2024_reference_nlmixr2.zip</a> <span class="pk-size">(2.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-12).</p>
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
| input | model | `Cl` | 9.017e-09 | m3/s |
| input | model | `VdPerKg` | 3.286e-07 | m3/kg |
| input | model | `ka` | 0.0001475 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Lee DH, Kim SY, Kim YK, Jung SY, Jang JH, Jang HJ et al. Intrapulmonary and Systemic Pharmacokinetics of Colistin Following Nebulization of Low-Dose Colistimethate Sodium in Patients with Ventilator-Associated Pneumonia Caused by Carbapenem-Resistant. Antibiotics (Basel, Switzerland) 13(3) (2024). [doi:10.3390/antibiotics13030258](https://doi.org/10.3390/antibiotics13030258)

**This record:** Pharmacolibrary, model `Colistimethate_Lee2024_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_colistimethate/Colistimethate_Lee2024_reference>

```bibtex
@misc{pharmacolibrary_ColistimethateLee2024reference,
  title  = {{Pharmacolibrary model Colistimethate_Lee2024_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_colistimethate/Colistimethate_Lee2024_reference},
  note   = {Parameters from doi:10.3390/antibiotics13030258},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 100 mg, single dose, first-order absorption (ka 0.531 /h, F 1). _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/drug_colistimethate/Colistimethate_Lee2024_reference/Colistimethate_Lee2024_reference_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/drug_colistimethate/Colistimethate_Lee2024_reference/Colistimethate_Lee2024_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `Colistimethate_Lee2024_reference_params.json` · controls `Colistimethate_Lee2024_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcolistimethate%5D%20Colistimethate_Lee2024_reference&amp;body=Drug%3A%20colistimethate%0ARecord%3A%20Colistimethate_Lee2024_reference%0APaper%3A%20Lee_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_colistimethate%2FColistimethate_Lee2024_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 05:37 UTC</sub>
