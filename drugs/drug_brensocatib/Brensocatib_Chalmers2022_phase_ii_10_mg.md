<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Brensocatib&quot;,&quot;href&quot;:&quot;drugs/drug_brensocatib/&quot;},{&quot;label&quot;:&quot;Chalmers_2022 \u00b7 phase_ii_10_mg&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Brensocatib_Chalmers2022_phase_ii_10_mg&quot;,&quot;label&quot;:&quot;Chalmers_2022_phase_ii_10_mg&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_brensocatib/Brensocatib_Chalmers2022_phase_ii_10_mg.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Brensocatib_Chalmers2022_phase_ii_25_mg&quot;,&quot;label&quot;:&quot;Chalmers_2022_phase_ii_25_mg&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_brensocatib/Brensocatib_Chalmers2022_phase_ii_25_mg.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Brensocatib_Usansky2026v2_reference&quot;,&quot;label&quot;:&quot;Usansky_2026_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_brensocatib/Brensocatib_Usansky2026v2_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Brensocatib_Yeung2025_reference&quot;,&quot;label&quot;:&quot;Yeung_2025_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_brensocatib/Brensocatib_Yeung2025_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Brensocatib — `Brensocatib_Chalmers2022_phase_ii_10_mg`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span>

> Extracted and checked against closed-form rules; no simulation has been compared with the paper yet.

<div class="pk-model-meta" hidden drug="Brensocatib" model-id="Brensocatib_Chalmers2022_phase_ii_10_mg" status="extracted" stale="false" population="healthy adults and adults with non-cystic fibrosis bronchiectasis" measured-compound="brensocatib" parameterization="apparent" topology="1C"></div>

## Citation
Chalmers JD, Usansky H, Rubino CM, Teper A, Fernandez C, Zou J et al. Pharmacokinetic/Pharmacodynamic Evaluation of the Dipeptidyl Peptidase 1 Inhibitor Brensocatib for Non-cystic Fibrosis Bronchiectasis. Clinical pharmacokinetics 61(10):1457–1469 (2022).
  ·  DOI: [10.1007/s40262-022-01147-w](https://doi.org/10.1007/s40262-022-01147-w)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** healthy adults and adults with non-cystic fibrosis bronchiectasis · age group adult.

**Dosing:** 10, 25, 40 mg, oral, multiple, every 24 h.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 8 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_brensocatib/Brensocatib_Chalmers2022_phase_ii_10_mg/Brensocatib_Chalmers2022_phase_ii_10_mg.svg" alt="Brensocatib_Chalmers2022_phase_ii_10_mg diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="auct_brensocatib cmax_brensocatib tmax_brensocatib cmin_brensocatib cl_f_brensocatib v_f_brensocatib t1_2_brensocatib t1_2_brensocatib_2"></div>

| label | parameter | value | unit |
|---|---|---|---|
| AUCτ, ng·h/mL | AUCt | 1760 | ng·h/mL |
| Cmax, ng/mL | Cmax | 101 | ng/mL |
| Tmax, h | tmax | 1.27 | h |
| Cmin, ng/mL | Cmin | 54.4 | ng/mL |
| CL/F, L/h | CL/F | 5.68 | L/h |
| Vc/F, L | V/F | 207 | L |
| t½,α, h | t1/2α | 5.83 | h |
| t½,β, h | t1/2β | 38.5 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_brensocatib/Brensocatib_Chalmers2022_phase_ii_10_mg/Brensocatib_Chalmers2022_phase_ii_10_mg_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--green" title="re-read by gpt-oss-120b (confirmed, agreement 1.0). Primary extraction retained.">cross-checked ✓</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

Independently confirmed by `gpt-oss-120b`.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| AUCτ, ng·h/mL | `Q19` · AUCt | 1760 | ng·h/mL | 6.336 | kg*s/m3 | (h·ng)/ml | exact (1) | Chalmers_2022_table_3:row1:col4 |
| Cmax, ng/mL | `Q32` · Cmax | 101 | ng/mL | 0.000101 | kg/m3 | ng/ml | exact (1) | Chalmers_2022_table_3:row2:col4 |
| Tmax, h | `Q56` · tmax | 1.27 | h | 4572 | s | h | exact (1) | Chalmers_2022_table_3:row3:col4 |
| Cmin, ng/mL | `Q36` · Cmin | 54.4 | ng/mL | 5.44e-05 | kg/m3 | ng/ml | exact (1) | Chalmers_2022_table_3:row4:col4 |
| CL/F, L/h | `Q27` · CL/F | 5.68 | L/h | 1.578e-06 | m3/s | l/h | exact (1) | Chalmers_2022_table_3:row5:col4 |
| Vc/F, L | `Q76` · V/F | 207 | L | 0.207 | m3 | l | exact (1) | Chalmers_2022_table_3:row6:col4 |
| t½,α, h | `Q59` · t1/2α | 5.83 | h | 2.099e+04 | s | h | half_life_rule (0.95) | Chalmers_2022_table_3:row7:col4 |
| t½,β, h | `Q60` · t1/2β | 38.5 | h | 1.386e+05 | s | h | half_life_rule (0.95) | Chalmers_2022_table_3:row8:col4 |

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
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=brensocatib
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- 1C volume normalization: Q290→Q76 (single-compartment model has no central/peripheral split; 'Vc/F, L' is the general volume)
- population split: 'phase ii / 10 mg (n = 75)' subgroup of Chalmers_2022 (paper reports 6 populations: final model / estimate, phase i / 10 mg (n = 16), phase i / 25 mg (n = 17), phase i / 40 mg (n = 35), phase ii / 10 mg (n = 75), phase ii / 25 mg (n = 82))
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- companion parameter table 3 transcribed (40 record(s))
- LLM selected parameter table(s) 2, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--green">cross-checked ✓</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | confirmed | 1.0 (12/12 fields) | none |

_All readers agree on the compared fields of this record._

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | pass |  |  |  |  |  |
| C1_half_life_beta | pass | 24.3 | 25.26 | 1.04 | 0.25 | reported t½β |
| C5_dimension_Q19 | pass | [mass] * [time] / [length] ** 3 |  |  |  | ['Chalmers_2022_table_3:row1:col4'] |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  |  |  | ['Chalmers_2022_table_3:row5:col4'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  |  |  | ['Chalmers_2022_table_3:row2:col4'] |
| C5_dimension_Q36 | pass | [mass] / [length] ** 3 |  |  |  | ['Chalmers_2022_table_3:row4:col4'] |
| C5_dimension_Q56 | pass | [time] |  |  |  | ['Chalmers_2022_table_3:row3:col4'] |
| C5_dimension_Q59 | pass | [time] |  |  |  | ['Chalmers_2022_table_3:row7:col4'] |
| C5_dimension_Q60 | pass | [time] |  |  |  | ['Chalmers_2022_table_3:row8:col4'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  |  |  | ['Chalmers_2022_table_3:row6:col4'] |
| C7_apparent_coherence | pass |  |  |  |  |  |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 5.68 L/h |  |  | ['Chalmers_2022_table_3:row5:col4'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 207 L |  |  | ['Chalmers_2022_table_3:row6:col4'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_brensocatib/Brensocatib_Chalmers2022_phase_ii_10_mg/Brensocatib_Chalmers2022_phase_ii_10_mg_modelica.zip" download>Brensocatib_Chalmers2022_phase_ii_10_mg_modelica.zip</a> <span class="pk-size">(4.4 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_brensocatib/Brensocatib_Chalmers2022_phase_ii_10_mg/Brensocatib_Chalmers2022_phase_ii_10_mg_fmi.zip" download>Brensocatib_Chalmers2022_phase_ii_10_mg_fmi.zip</a> <span class="pk-size">(4.4 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_brensocatib/Brensocatib_Chalmers2022_phase_ii_10_mg/Brensocatib_Chalmers2022_phase_ii_10_mg_matlab.zip" download>Brensocatib_Chalmers2022_phase_ii_10_mg_matlab.zip</a> <span class="pk-size">(4.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_brensocatib/Brensocatib_Chalmers2022_phase_ii_10_mg/Brensocatib_Chalmers2022_phase_ii_10_mg_matlab_simbio.zip" download>Brensocatib_Chalmers2022_phase_ii_10_mg_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_brensocatib/Brensocatib_Chalmers2022_phase_ii_10_mg/Brensocatib_Chalmers2022_phase_ii_10_mg_sbml.zip" download>Brensocatib_Chalmers2022_phase_ii_10_mg_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_brensocatib/Brensocatib_Chalmers2022_phase_ii_10_mg/Brensocatib_Chalmers2022_phase_ii_10_mg_cellml.zip" download>Brensocatib_Chalmers2022_phase_ii_10_mg_cellml.zip</a> <span class="pk-size">(3.6 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_brensocatib/Brensocatib_Chalmers2022_phase_ii_10_mg/Brensocatib_Chalmers2022_phase_ii_10_mg_nlmixr2.zip" download>Brensocatib_Chalmers2022_phase_ii_10_mg_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-11).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.4205 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 1e-05 | kg |
| input | model | `Cl` | 1.578e-06 | m3/s |
| input | model | `VdPerKg` | 0.002957 | m3/kg |
| input | model | `ka` | 0.0001389 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Chalmers JD, Usansky H, Rubino CM, Teper A, Fernandez C, Zou J et al. Pharmacokinetic/Pharmacodynamic Evaluation of the Dipeptidyl Peptidase 1 Inhibitor Brensocatib for Non-cystic Fibrosis Bronchiectasis. Clinical pharmacokinetics 61(10):1457–1469 (2022). [doi:10.1007/s40262-022-01147-w](https://doi.org/10.1007/s40262-022-01147-w)

**This record:** Pharmacolibrary, model `Brensocatib_Chalmers2022_phase_ii_10_mg`. <https://pharmacolibrary.github.io/#/drugs/drug_brensocatib/Brensocatib_Chalmers2022_phase_ii_10_mg>

```bibtex
@misc{pharmacolibrary_BrensocatibChalmers2022phaseii10mg,
  title  = {{Pharmacolibrary model Brensocatib_Chalmers2022_phase_ii_10_mg}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_brensocatib/Brensocatib_Chalmers2022_phase_ii_10_mg},
  note   = {Parameters from doi:10.1007/s40262-022-01147-w},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 10 mg, single dose, first-order absorption (ka 0.5 /h, F 1). Doses in the paper: 10, 25, 40 mg.

<dbs-fmusim paramsurl="drugs/drug_brensocatib/Brensocatib_Chalmers2022_phase_ii_10_mg/Brensocatib_Chalmers2022_phase_ii_10_mg_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/drug_brensocatib/Brensocatib_Chalmers2022_phase_ii_10_mg/Brensocatib_Chalmers2022_phase_ii_10_mg_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `Brensocatib_Chalmers2022_phase_ii_10_mg_params.json` · controls `Brensocatib_Chalmers2022_phase_ii_10_mg_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbrensocatib%5D%20Brensocatib_Chalmers2022_phase_ii_10_mg&amp;body=Drug%3A%20brensocatib%0ARecord%3A%20Brensocatib_Chalmers2022_phase_ii_10_mg%0APaper%3A%20Chalmers_2022%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_brensocatib%2FBrensocatib_Chalmers2022_phase_ii_10_mg%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-11 19:33 UTC</sub>
