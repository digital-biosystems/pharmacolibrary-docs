<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;toxins/DRUG.md&quot;},{&quot;label&quot;:&quot;Cyclophosphamide&quot;,&quot;href&quot;:&quot;drugs/toxin_cyclophosphamide/&quot;},{&quot;label&quot;:&quot;Campagne_2019 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Cyclophosphamide_Barnett2021_reference&quot;,&quot;label&quot;:&quot;Barnett_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_cyclophosphamide/Cyclophosphamide_Barnett2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Cyclophosphamide_Baudry2019_reference&quot;,&quot;label&quot;:&quot;Baudry_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_cyclophosphamide/Cyclophosphamide_Baudry2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Cyclophosphamide_Campagne2019_reference&quot;,&quot;label&quot;:&quot;Campagne_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_cyclophosphamide/Cyclophosphamide_Campagne2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Cyclophosphamide_Hong2025_reference&quot;,&quot;label&quot;:&quot;Hong_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_cyclophosphamide/Cyclophosphamide_Hong2025_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Cyclophosphamide_Veal2016_reference&quot;,&quot;label&quot;:&quot;Veal_2016_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_cyclophosphamide/Cyclophosphamide_Veal2016_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Cyclophosphamide — `Cyclophosphamide_Campagne2019_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

> Cyclophosphamide bioavailability and intercompartmental rate lack extracted values, relying on placeholders instead of paper estimates.

<div class="pk-model-meta" hidden drug="Cyclophosphamide" model-id="Cyclophosphamide_Campagne2019_reference" status="needs_review" stale="false" population="CD1-nude mice (non-tumor-bearing and tumor-bearing)" measured-compound="Cyclophosphamide" parameterization="mechanistic" topology="2C"></div>

## Citation
Campagne O, Davis A, Zhong B, Nair S, Haberman V, T Patel Y et al. CNS Penetration of Cyclophosphamide and Metabolites in Mice Bearing Group 3 Medulloblastoma and Non-Tumor Bearing Mice. Journal of pharmacy & pharmaceutical sciences : a publication of the Canadian Society for Pharmaceutical Sciences, Societe canadienne des sciences pharmaceutiques 22(1):612–629 (2019).
  ·  DOI: [10.18433/jpps30608](https://doi.org/10.18433/jpps30608)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** CD1-nude mice (non-tumor-bearing and tumor-bearing) · condition orthotopic Group 3 medulloblastoma xenograft / non-tumor-bearing.

**Dosing:** 9100 mg, other, single.

> **Species: mouse.** This record comes from an animal study (mouse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 2-compartment, oral mammillary model — template `PK_2C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/toxin_cyclophosphamide/Cyclophosphamide_Campagne2019_reference/Cyclophosphamide_Campagne2019_reference.svg" alt="Cyclophosphamide_Campagne2019_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_cyclophosphamide v1_cyclophosphamide q_cyclophosphamide v2_cyclophosphamide kabs_cyclophosphamide"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| Central clearance CL (L/h/kg) | CL | 4.4 | L/h/kg | 3.7 | 0.11 (17% RSE) |
| Central volume V (L/kg) | V1 | 0.65 | L/kg | 5.0 | 0.22 (21% RSE) |
| Peripheral clearance Q (L/h/kg) | Q | 0.18 | L/h/kg | 4.3 |  |
| Peripheral volume Vp (L/kg) | V2 | 0.062 | L/kg | 2.6 |  |
| K a | kabs | 0.773 | day -1 |  |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_cyclophosphamide/Cyclophosphamide_Campagne2019_reference/Cyclophosphamide_Campagne2019_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (mouse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">mouse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Cyclophosphamide bioavailability and intercompartmental rate lack extracted values, relying on placeholders instead of paper estimates.**

Bioavailability and the intercompartmental transfer rate were not estimated from the study data. Instead, library placeholder values were used for these parameters. This results in a model where key pharmacokinetic properties are not supported by fitted values from the Campagne record. Extracted — cyclophosphamide: CL 4.4 L/h/kg, V1 0.65 L/kg, Q 0.18 L/h/kg, V2 0.062 L/kg, kabs 0.773 day -1.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| Central clearance CL (L/h/kg) | `Q22` · CL | 4.4 | L/h/kg | 8.556e-05 | m3/s | l/(h·kg) | 3.7 | llm_confirmed (0.6) | T2:row4:col1, T2:row4:col2, T2:row4:col3 | 0.11 (17% RSE) |
| Central volume V (L/kg) | `Q63` · V1 | 0.65 | L/kg | 0.0455 | m3 | l/kg | 5.0 | llm_confirmed (0.6) | T2:row5:col1, T2:row5:col2, T2:row5:col3 | 0.22 (21% RSE) |
| Peripheral clearance Q (L/h/kg) | `Q30` · Q | 0.18 | L/h/kg | 3.5e-06 | m3/s | l/(h·kg) | 4.3 | llm_corrected (0.6) | T2:row6:col1, T2:row6:col2, T2:row6:col3 |  |
| Peripheral volume Vp (L/kg) | `Q64` · V2 | 0.062 | L/kg | 0.00434 | m3 | l/kg | 2.6 | llm_confirmed (0.6) | T2:row7:col1, T2:row7:col2, T2:row7:col3 |  |
| K a | `Q49` · kabs | 0.773 | day -1 | 8.947e-06 | 1/s | 1/h |  | review_gapfill (0.7) | Luo_2022:review |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Deviations:**
- `defaulted_parameters`: ['F', 'Tlag', 'k12']

**Interpretation flags:**
- table section iiv: 'Central clearance η-CL' routed out of structural estimates ('Inter-individual variabilities (IIV)')
- table section iiv: 'Central volume η-V' routed out of structural estimates ('Inter-individual variabilities (IIV)')
- table section iiv: 'Influx clearance η-CLin' routed out of structural estimates ('Inter-individual variabilities (IIV)')
- table section iiv: 'Efflux clearance η-CLef' routed out of structural estimates ('Inter-individual variabilities (IIV)')
- table representations disagree for 'Central clearance CL (L/h/kg)'; source reconciliation required
- table representations disagree for 'Central volume V (L/kg)'; source reconciliation required
- table representations disagree for 'Peripheral clearance Q (L/h/kg)'; source reconciliation required
- table representations disagree for 'Peripheral volume Vp (L/kg)'; source reconciliation required
- table representations disagree for 'Proportional residual variability εprop'; source reconciliation required
- dropped value-less row: 'CTX'
- dropped value-less row: '4OH-CTX'
- dropped value-less row: 'CEPM'
- dropped value-less row: 'ECF'
- NIL: refused to back-fill base 'equation variable' from footnote/prose loose number None (source ['T2:footnote']); the table cell was unparseable — needs review
- dropped value-less row: 'θPi'
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Cyclophosphamide
- toxin: 2 screen link(s) set aside — no transfer parameter and no metabolite row; one substance's kinetics
- template fit: none — a metabolite is formed from another metabolite (a chain)
- status held at "Needs review" — not promoted
- row roles (LLM): model_class=compartmental; 16/16 row label(s) assigned, 12 linked by role
- gap-filled Q49 (kabs) from Luo_2022's review values (primary lacked it)

**Extraction notes:**
- table T2: unparsed_numeric_cell
- table T2: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 2

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['T2:row4:col1', 'T2:row4:col2', 'T2:row4:col3'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['T2:row6:col1', 'T2:row6:col2', 'T2:row6:col3'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Luo_2022:review'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['T2:row5:col1', 'T2:row5:col2', 'T2:row5:col3'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['T2:row7:col1', 'T2:row7:col2', 'T2:row7:col3'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 4.4 | ['T2:row4:col1', 'T2:row4:col2', 'T2:row4:col3'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 308 L/h | ['T2:row4:col1', 'T2:row4:col2', 'T2:row4:col3'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 45.5 L | ['T2:row5:col1', 'T2:row5:col2', 'T2:row5:col3'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 4.34 L | ['T2:row7:col1', 'T2:row7:col2', 'T2:row7:col3'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | note |
|---|---|---|---|---|
| T0_analyte_identity | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  | no covariate effects in record |
| T3_output_variable | pass | C_central (measured=Cyclophosphamide) | central.C | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 5 scholar param(s) emitted or defaulted | 5 covered | all structural parameters accounted for |
| T3_topology_template | pass | 2C → PK_2C* | PK_2C_enteral | engineer template must match the scholar topology |
| T6_deviations | fail |  | defaulted_parameters: not acceptable | LLM adjudication → deterministic rule |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_cyclophosphamide/Cyclophosphamide_Campagne2019_reference/Cyclophosphamide_Campagne2019_reference_modelica.zip" download>Cyclophosphamide_Campagne2019_reference_modelica.zip</a> <span class="pk-size">(4.5 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_cyclophosphamide/Cyclophosphamide_Campagne2019_reference/Cyclophosphamide_Campagne2019_reference_fmi.zip" download>Cyclophosphamide_Campagne2019_reference_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_2C_enteral.fmu" download>PK_2C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_cyclophosphamide/Cyclophosphamide_Campagne2019_reference/Cyclophosphamide_Campagne2019_reference_matlab.zip" download>Cyclophosphamide_Campagne2019_reference_matlab.zip</a> <span class="pk-size">(3.4 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_cyclophosphamide/Cyclophosphamide_Campagne2019_reference/Cyclophosphamide_Campagne2019_reference_matlab_simbio.zip" download>Cyclophosphamide_Campagne2019_reference_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_cyclophosphamide/Cyclophosphamide_Campagne2019_reference/Cyclophosphamide_Campagne2019_reference_sbml.zip" download>Cyclophosphamide_Campagne2019_reference_sbml.zip</a> <span class="pk-size">(2.7 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_cyclophosphamide/Cyclophosphamide_Campagne2019_reference/Cyclophosphamide_Campagne2019_reference_cellml.zip" download>Cyclophosphamide_Campagne2019_reference_cellml.zip</a> <span class="pk-size">(3.1 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_2C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.2611 | kg/mol |
| input | dosing | `F` | 0.9 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.0091 | kg |
| input | model | `Cl` | 8.556e-05 | m3/s |
| input | model | `VdPerKg` | 0.00065 | m3/kg |
| input | model | `k21` | 0.0008065 | m3/s |
| input | model | `ka` | 8.947e-06 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_2C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Campagne O, Davis A, Zhong B, Nair S, Haberman V, T Patel Y et al. CNS Penetration of Cyclophosphamide and Metabolites in Mice Bearing Group 3 Medulloblastoma and Non-Tumor Bearing Mice. Journal of pharmacy & pharmaceutical sciences : a publication of the Canadian Society for Pharmaceutical Sciences, Societe canadienne des sciences pharmaceutiques 22(1):612–629 (2019). [doi:10.18433/jpps30608](https://doi.org/10.18433/jpps30608)

**This record:** Pharmacolibrary, model `Cyclophosphamide_Campagne2019_reference`. <https://pharmacolibrary.github.io/#/drugs/toxin_cyclophosphamide/Cyclophosphamide_Campagne2019_reference>

```bibtex
@misc{pharmacolibrary_CyclophosphamideCampagne2019reference,
  title  = {{Pharmacolibrary model Cyclophosphamide_Campagne2019_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_cyclophosphamide/Cyclophosphamide_Campagne2019_reference},
  note   = {Parameters from doi:10.18433/jpps30608},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 9100 mg, single dose, first-order absorption (ka 0.0322 /h, F 0.9). Dose in the paper: 9100 mg.

<dbs-fmusim paramsurl="drugs/toxin_cyclophosphamide/Cyclophosphamide_Campagne2019_reference/Cyclophosphamide_Campagne2019_reference_params.json" metaurl="assets/fmu/PK_2C_enteral.vr.json" wasmurl="assets/fmu/PK_2C_enteral.js" controlsurl="drugs/toxin_cyclophosphamide/Cyclophosphamide_Campagne2019_reference/Cyclophosphamide_Campagne2019_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_2C_enteral` · parameters `Cyclophosphamide_Campagne2019_reference_params.json` · controls `Cyclophosphamide_Campagne2019_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcyclophosphamide%5D%20Cyclophosphamide_Campagne2019_reference&amp;body=Drug%3A%20cyclophosphamide%0ARecord%3A%20Cyclophosphamide_Campagne2019_reference%0APaper%3A%20Campagne_2019%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_cyclophosphamide%2FCyclophosphamide_Campagne2019_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-14 05:24 UTC</sub>
