<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Epirubicin&quot;,&quot;href&quot;:&quot;drugs/toxin_epirubicin/&quot;},{&quot;label&quot;:&quot;Janssen_2023 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Epirubicin_Camaggi1988_reference&quot;,&quot;label&quot;:&quot;Camaggi_1988_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_epirubicin/Epirubicin_Camaggi1988_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Epirubicin_Janssen2023_reference&quot;,&quot;label&quot;:&quot;Janssen_2023_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_epirubicin/Epirubicin_Janssen2023_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Epirubicin_Twelves1992_group_1&quot;,&quot;label&quot;:&quot;Twelves_1992_group_1&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_epirubicin/Epirubicin_Twelves1992_group_1.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Epirubicin_Twelves1992_group_2&quot;,&quot;label&quot;:&quot;Twelves_1992_group_2&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_epirubicin/Epirubicin_Twelves1992_group_2.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Epirubicin_Twelves1992_group_3&quot;,&quot;label&quot;:&quot;Twelves_1992_group_3&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_epirubicin/Epirubicin_Twelves1992_group_3.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Epirubicin_Robert1994_reference&quot;,&quot;label&quot;:&quot;Robert_1994_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_epirubicin/Epirubicin_Robert1994_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Epirubicin — `Epirubicin_Janssen2023_reference`

> ## <span class="pk-badge pk-badge--blue">Simulated</span>

<div class="pk-model-meta" hidden drug="Epirubicin" model-id="Epirubicin_Janssen2023_reference" status="simulated" stale="false" population="pregnant patients" measured-compound="Epirubicin" parameterization="mechanistic" topology="2C"></div>

## Citation
Janssen JM, Damoiseaux D, van Hasselt JGC, Amant FCH, van Calsteren K, Beijnen JH et al. Semi-physiological Enriched Population Pharmacokinetic Modelling to Predict the Effects of Pregnancy on the Pharmacokinetics of Cytotoxic Drugs. Clinical pharmacokinetics 62(8):1157-1167 (2023).
  ·  DOI: [10.1007/s40262-023-01263-1](https://doi.org/10.1007/s40262-023-01263-1)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** pregnant patients · condition pregnancy · age group adult.

**Dosing:** 80 mg/m2, iv, multiple.

## Model

**Structure:** 2-compartment, IV mammillary model — template `PK_2C`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/toxin_epirubicin/Epirubicin_Janssen2023_reference/Epirubicin_Janssen2023_reference.svg" alt="Epirubicin_Janssen2023_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="cl_epirubicin v1_epirubicin v2_epirubicin q_epirubicin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL (L/h) | CL | 10.4 | L/h |
| V1 (L) | V1 | 4.26 | L |
| V2 (L) | V2 | 4.63 | L |
| Q1 | Q | 6.1 | L/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_epirubicin/Epirubicin_Janssen2023_reference/Epirubicin_Janssen2023_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--blue">Simulated</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Simulated: every check that could be run on this record passed; no value reported in the paper was compared with the simulation.**

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL (L/h) | `Q22` · CL | 10.4 | L/h | 2.889e-06 | m3/s | L/h | exact (1) | Janssen_2023:other_prose |
| V1 (L) | `Q63` · V1 | 4.26 | L | 0.00426 | m3 | L | exact (1) | Janssen_2023:other_prose |
| V2 (L) | `Q64` · V2 | 4.63 | L | 0.00463 | m3 | L | exact (1) | Janssen_2023:other_prose |
| Q1 | `Q30` · Q | 6.1 | L/h | 1.694e-06 | m3/s | L/h | exact (1) | Janssen_2023:prose |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- salvaged Q22 ('CL (L/h)'=10.4) from results prose — parameter table was unreadable
- salvaged Q63 ('V1 (L)'=4.26) from results prose — parameter table was unreadable
- salvaged Q64 ('V2 (L)'=4.63) from results prose — parameter table was unreadable
- salvaged Q30 ('Q1'=6.1) from results prose — parameter table was unreadable
- implicit units: 'CL (L/h)' → L/h (from the paper text: "Table 1 explicitly lists CL units as L/h in the paper text excerpt: 'ECL = 44.1 L/h (29.4%)'.")
- implicit units: 'V1 (L)' → L (from the paper text: "Table 1 explicitly lists V1 units as L in the paper text excerpt: 'V1 = 8.9 L (37.8%)'.")
- implicit units: 'V2 (L)' → L (from the paper text: "Table 1 explicitly lists V2 units as L in the paper text excerpt: 'V2 = 7.3 L'.")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Epirubicin
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted

**Extraction notes:**
- table Tab3: no_numeric_grid
- final table Tab3: no supported point estimates; targeted recovery unresolved
- table Janssen_2023_table_4: no_numeric_grid
- companion parameter table 4 transcribed (0 record(s))
- LLM selected parameter table(s) 3, 4
- toxin: the located table(s) gave no kinetic value — 34 record(s) read from the paper's prose

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Janssen_2023:other_prose'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Janssen_2023:other_prose'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Janssen_2023:other_prose'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 10.4 | ['Janssen_2023:other_prose'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 10.4 L/h | ['Janssen_2023:other_prose'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 4.26 L | ['Janssen_2023:other_prose'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 4.63 L | ['Janssen_2023:other_prose'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | note |
|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  | no covariate effects in record |
| T3_output_variable |  | pass | C_central (measured=Epirubicin) | C_central | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 4 scholar param(s) emitted or defaulted | 4 covered | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | skipped |  |  | no second reading of this record |
| T1_cmax | reference | skipped | -10.1 | 0.001744 | unresolved concentration unit (exp '', sim 'kg/m3') |
| T1_cmax | reference | skipped | -2.46 | 0.001744 | unresolved concentration unit (exp '', sim 'kg/m3') |
| T1_cmax | reference | skipped | -4.69 | 0.001744 | unresolved concentration unit (exp '', sim 'kg/m3') |
| T1_cmax | reference | skipped | 1.28 | 0.001744 | unresolved concentration unit (exp '', sim 'kg/m3') |
| T1_cmax | reference | skipped | -15.2 | 0.001744 | unresolved concentration unit (exp '', sim 'kg/m3') |
| T1_cmax | reference | skipped | -10.7 | 0.001744 | unresolved concentration unit (exp '', sim 'kg/m3') |
| T1_cmax | reference | skipped | -7.8 | 0.001744 | unresolved concentration unit (exp '', sim 'kg/m3') |
| T1_cmax | reference | skipped | 2.71 | 0.001744 | unresolved concentration unit (exp '', sim 'kg/m3') |
| T1_cmax | reference | skipped | -13.8 | 0.001744 | unresolved concentration unit (exp '', sim 'kg/m3') |
| T1_cmax | reference | skipped | -14 | 0.001744 | unresolved concentration unit (exp '', sim 'kg/m3') |
| T1_cmax | reference | skipped | -8.52 | 0.001744 | unresolved concentration unit (exp '', sim 'kg/m3') |
| T1_cmax | reference | skipped | 0.49 | 0.001744 | unresolved concentration unit (exp '', sim 'kg/m3') |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_epirubicin/Epirubicin_Janssen2023_reference/Epirubicin_Janssen2023_reference_modelica.zip" download>Epirubicin_Janssen2023_reference_modelica.zip</a> <span class="pk-size">(3.8 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_epirubicin/Epirubicin_Janssen2023_reference/Epirubicin_Janssen2023_reference_fmi.zip" download>Epirubicin_Janssen2023_reference_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_2C.fmu" download>PK_2C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_epirubicin/Epirubicin_Janssen2023_reference/Epirubicin_Janssen2023_reference_matlab.zip" download>Epirubicin_Janssen2023_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_epirubicin/Epirubicin_Janssen2023_reference/Epirubicin_Janssen2023_reference_matlab_simbio.zip" download>Epirubicin_Janssen2023_reference_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_epirubicin/Epirubicin_Janssen2023_reference/Epirubicin_Janssen2023_reference_sbml.zip" download>Epirubicin_Janssen2023_reference_sbml.zip</a> <span class="pk-size">(2.7 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_epirubicin/Epirubicin_Janssen2023_reference/Epirubicin_Janssen2023_reference_cellml.zip" download>Epirubicin_Janssen2023_reference_cellml.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/toxin_epirubicin/Epirubicin_Janssen2023_reference/Epirubicin_Janssen2023_reference_nlmixr2.zip" download>Epirubicin_Janssen2023_reference_nlmixr2.zip</a> <span class="pk-size">(2.2 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.5435 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-05 | kg |
| input | model | `Cl` | 2.889e-06 | m3/s |
| input | model | `VdPerKg` | 6.086e-05 | m3/kg |
| input | model | `VdpPerKg` | 6.614e-05 | m3/kg |
| input | model | `k12` | 1.694e-06 | m3/s |
| input | model | `k21` | 1.694e-06 | m3/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `C_central` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Janssen JM, Damoiseaux D, van Hasselt JGC, Amant FCH, van Calsteren K, Beijnen JH et al. Semi-physiological Enriched Population Pharmacokinetic Modelling to Predict the Effects of Pregnancy on the Pharmacokinetics of Cytotoxic Drugs. Clinical pharmacokinetics 62(8):1157-1167 (2023). [doi:10.1007/s40262-023-01263-1](https://doi.org/10.1007/s40262-023-01263-1)

**This record:** Pharmacolibrary, model `Epirubicin_Janssen2023_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_epirubicin/Epirubicin_Janssen2023_reference>

```bibtex
@misc{pharmacolibrary_EpirubicinJanssen2023reference,
  title  = {{Pharmacolibrary model Epirubicin_Janssen2023_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_epirubicin/Epirubicin_Janssen2023_reference},
  note   = {Parameters from doi:10.1007/s40262-023-01263-1},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 10 mg infusion over 10 min, single dose. _The paper's dose was not captured; the simulator's default is used._

<dbs-fmusim paramsurl="drugs/toxin_epirubicin/Epirubicin_Janssen2023_reference/Epirubicin_Janssen2023_reference_params.json" metaurl="assets/fmu/PK_2C.vr.json" wasmurl="assets/fmu/PK_2C.js" controlsurl="drugs/toxin_epirubicin/Epirubicin_Janssen2023_reference/Epirubicin_Janssen2023_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C` · parameters `Epirubicin_Janssen2023_reference_params.json` · controls `Epirubicin_Janssen2023_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bepirubicin%5D%20Epirubicin_Janssen2023_reference&amp;body=Drug%3A%20epirubicin%0ARecord%3A%20Epirubicin_Janssen2023_reference%0APaper%3A%20Janssen_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_epirubicin%2FEpirubicin_Janssen2023_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-14 13:06 UTC</sub>
