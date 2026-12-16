<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J05A&quot;,&quot;href&quot;:&quot;atc/J05A.md&quot;},{&quot;label&quot;:&quot;tenofovir alafenamide&quot;,&quot;href&quot;:&quot;drugs/drug_tenofovir_alafenamide/&quot;},{&quot;label&quot;:&quot;Ackaert_2021 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;TenofovirAlafenamide_Ackaert2021_reference&quot;,&quot;label&quot;:&quot;Ackaert_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tenofovir_alafenamide/TenofovirAlafenamide_Ackaert2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;TenofovirAlafenamide_Kawakatsu2026_reference&quot;,&quot;label&quot;:&quot;Kawakatsu_2026_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_tenofovir_alafenamide/TenofovirAlafenamide_Kawakatsu2026_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# tenofovir alafenamide — `TenofovirAlafenamide_Ackaert2021_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The model does not reproduce the paper's time of the peak (tmax) (paper 0.5, model 2.07); the model does not reproduce the paper's terminal half-life (paper 0.45, model 4.53).

<div class="pk-model-meta" hidden drug="tenofovir alafenamide" model-id="TenofovirAlafenamide_Ackaert2021_reference" status="needs_review" stale="false" population="HIV-1-infected adults" measured-compound="tenofovir_alafenamide" parameterization="apparent" topology="2C"></div>

## Citation
Ackaert O, McDougall D, Pérez-Ruixo C, Pérez-Ruixo JJ, Jezorwski J, Crauwels HM. Population Pharmacokinetic Analysis of Darunavir and Tenofovir Alafenamide in HIV-1-Infected Patients on the Darunavir/Cobicistat/Emtricitabine/Tenofovir Alafenamide Single-Tablet Regimen (AMBER and EMERALD Studies). The AAPS Journal 23(4) (2021).
  ·  DOI: [10.1208/s12248-021-00607-8](https://doi.org/10.1208/s12248-021-00607-8)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** HIV-1-infected adults · condition HIV-1 · age group adult.

**Dosing:** 800 mg, oral, multiple, every 24 h.

**Dosed compound ≠ measured compound:** dosed darunavir/cobicistat/emtricitabine/tenofovir_alafenamide, measured tenofovir_alafenamide.

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** CL/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_tenofovir_alafenamide/TenofovirAlafenamide_Ackaert2021_reference/TenofovirAlafenamide_Ackaert2021_reference.svg" alt="TenofovirAlafenamide_Ackaert2021_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_tenofovir_alafenamide v1_f_tenofovir_alafenamide q_tenofovir_alafenamide v2_f_tenofovir_alafenamide kabs_tenofovir_alafenamide"></div>

| label | parameter | value | unit |
|---|---|---|---|
| apparent oral clearance | CL/F | 44.07 | L/h |
| apparent central volume of distribution | V1/F | 88.2 | L |
| Apparent inter-compartmental clearance (CL p /F, L/h) | Q | 24.0 | L/h |
| Apparent volume of distribution for the peripheral compartment (Vp/F, L) | V2/F | 90.0 | L |
| First-order absorption rate constant (KA, h -1 ) | kabs | 0.393 | h -1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_tenofovir_alafenamide/TenofovirAlafenamide_Ackaert2021_reference/TenofovirAlafenamide_Ackaert2021_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's time of the peak (tmax) (paper 0.5, model 2.07); the model does not reproduce the paper's terminal half-life (paper 0.45, model 4.53).**

Simulated as the paper dosed it, the model's time of the peak (tmax) differs from the value the paper reports by more than the tolerance. Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. Extracted — tenofovir alafenamide: CL/F 44.1 L/h, V1/F 88.2 L, Q 24 L/h, V2/F 90 L, kabs 0.393 h -1.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| apparent oral clearance | `Q27` · CL/F | 44.07 | L/h | 1.224e-05 | m3/s | L/h | exact (1) | Ackaert_2021:other_prose |
| apparent central volume of distribution | `Q290` · V1/F | 88.2 | L | 0.0882 | m3 | L | boundary (0.8) | Ackaert_2021:other_prose |
| Apparent inter-compartmental clearance (CL p /F, L/h) | `Q30` · Q | 24.0 | L/h | 6.667e-06 | m3/s | L/h | boundary (0.8) | Ackaert_2021:other_prose |
| Apparent volume of distribution for the peripheral compartment (Vp/F, L) | `Q82` · V2/F | 90.0 | L | 0.09 | m3 | L | boundary_compartment (0.9) | Ackaert_2021:other_prose |
| First-order absorption rate constant (KA, h -1 ) | `Q49` · kabs | 0.393 | h -1 | 0.0001092 | 1/s | 1/h | boundary (0.8) | Ackaert_2021:other_prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['Tlag']
- `apparent_assumption`: F=1, Fm=1, no molar correction (parameterization=apparent)

**Interpretation flags:**
- salvaged Q27 ('apparent oral clearance'=44.07) from results prose — parameter table was unreadable
- salvaged Q290 ('apparent central volume of distribution'=88.2) from results prose — parameter table was unreadable
- salvaged Q30 ('Apparent inter-compartmental clearance (CL p /F, L/h)'=24.0) from results prose — parameter table was unreadable
- salvaged Q82 ('Apparent volume of distribution for the peripheral compartment (Vp/F, L)'=90.0) from results prose — parameter table was unreadable
- salvaged Q49 ('First-order absorption rate constant (KA, h -1 )'=0.393) from results prose — parameter table was unreadable
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=tenofovir_alafenamide
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery (table i is not among the extracted tables)
- text-pointer recovery found no readable extracted parameter table

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 44.1 L/h | ['Ackaert_2021:other_prose'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 88.2 L | ['Ackaert_2021:other_prose'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 90 L | ['Ackaert_2021:other_prose'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_apparent_invariant |  | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable |  | pass | C_central (measured=tenofovir_alafenamide) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 5 scholar param(s) emitted or defaulted | 5 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C_enteral |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  | all deviations documented+quantified |  | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  |  | no second reading of this record |
| T1_t_half_terminal | reference | fail | 0.45 | 4.529 | 10.06 | reported 0.45 h→SI vs simulated h |
| T1_tmax | reference | fail | 0.5 | 2.069 | 4.139 | reported 0.5 h→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_tenofovir_alafenamide/TenofovirAlafenamide_Ackaert2021_reference/TenofovirAlafenamide_Ackaert2021_reference_modelica.zip" download>TenofovirAlafenamide_Ackaert2021_reference_modelica.zip</a> <span class="pk-size">(4.6 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_tenofovir_alafenamide/TenofovirAlafenamide_Ackaert2021_reference/TenofovirAlafenamide_Ackaert2021_reference_fmi.zip" download>TenofovirAlafenamide_Ackaert2021_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_tenofovir_alafenamide/TenofovirAlafenamide_Ackaert2021_reference/TenofovirAlafenamide_Ackaert2021_reference_matlab.zip" download>TenofovirAlafenamide_Ackaert2021_reference_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_tenofovir_alafenamide/TenofovirAlafenamide_Ackaert2021_reference/TenofovirAlafenamide_Ackaert2021_reference_matlab_simbio.zip" download>TenofovirAlafenamide_Ackaert2021_reference_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_tenofovir_alafenamide/TenofovirAlafenamide_Ackaert2021_reference/TenofovirAlafenamide_Ackaert2021_reference_sbml.zip" download>TenofovirAlafenamide_Ackaert2021_reference_sbml.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_tenofovir_alafenamide/TenofovirAlafenamide_Ackaert2021_reference/TenofovirAlafenamide_Ackaert2021_reference_cellml.zip" download>TenofovirAlafenamide_Ackaert2021_reference_cellml.zip</a> <span class="pk-size">(3.6 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_tenofovir_alafenamide/TenofovirAlafenamide_Ackaert2021_reference/TenofovirAlafenamide_Ackaert2021_reference_nlmixr2.zip" download>TenofovirAlafenamide_Ackaert2021_reference_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-12).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.4765 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0008 | kg |
| input | model | `Cl` | 1.224e-05 | m3/s |
| input | model | `VdPerKg` | 0.00126 | m3/kg |
| input | model | `VdpPerKg` | 0.001286 | m3/kg |
| input | model | `k12` | 6.667e-06 | m3/s |
| input | model | `k21` | 6.667e-06 | m3/s |
| input | model | `ka` | 0.0001092 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Ackaert O, McDougall D, Pérez-Ruixo C, Pérez-Ruixo JJ, Jezorwski J, Crauwels HM. Population Pharmacokinetic Analysis of Darunavir and Tenofovir Alafenamide in HIV-1-Infected Patients on the Darunavir/Cobicistat/Emtricitabine/Tenofovir Alafenamide Single-Tablet Regimen (AMBER and EMERALD Studies). The AAPS Journal 23(4) (2021). [doi:10.1208/s12248-021-00607-8](https://doi.org/10.1208/s12248-021-00607-8)

**This record:** Pharmacolibrary, model `TenofovirAlafenamide_Ackaert2021_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_tenofovir_alafenamide/TenofovirAlafenamide_Ackaert2021_reference>

```bibtex
@misc{pharmacolibrary_TenofovirAlafenamideAckaert2021reference,
  title  = {{Pharmacolibrary model TenofovirAlafenamide_Ackaert2021_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_tenofovir_alafenamide/TenofovirAlafenamide_Ackaert2021_reference},
  note   = {Parameters from doi:10.1208/s12248-021-00607-8},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 800 mg, single dose, first-order absorption (ka 0.393 /h, F 1). Dose in the paper: 800 mg.

<dbs-fmusim paramsurl="drugs/drug_tenofovir_alafenamide/TenofovirAlafenamide_Ackaert2021_reference/TenofovirAlafenamide_Ackaert2021_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/drug_tenofovir_alafenamide/TenofovirAlafenamide_Ackaert2021_reference/TenofovirAlafenamide_Ackaert2021_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `TenofovirAlafenamide_Ackaert2021_reference_params.json` · controls `TenofovirAlafenamide_Ackaert2021_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Btenofovir_alafenamide%5D%20TenofovirAlafenamide_Ackaert2021_reference&amp;body=Drug%3A%20tenofovir_alafenamide%0ARecord%3A%20TenofovirAlafenamide_Ackaert2021_reference%0APaper%3A%20Ackaert_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_tenofovir_alafenamide%2FTenofovirAlafenamide_Ackaert2021_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 08:37 UTC</sub>
