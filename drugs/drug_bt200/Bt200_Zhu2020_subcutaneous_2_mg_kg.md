<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;BT200&quot;,&quot;href&quot;:&quot;drugs/drug_bt200/&quot;},{&quot;label&quot;:&quot;Zhu_2020 \u00b7 subcutaneous_2_mg_kg&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Bt200_Zhu2020_subcutaneous_0_5_mg_kg&quot;,&quot;label&quot;:&quot;Zhu_2020_subcutaneous_0_5_mg_kg&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_bt200/Bt200_Zhu2020_subcutaneous_0_5_mg_kg.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Bt200_Zhu2020_subcutaneous_10_mg_kg&quot;,&quot;label&quot;:&quot;Zhu_2020_subcutaneous_10_mg_kg&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_bt200/Bt200_Zhu2020_subcutaneous_10_mg_kg.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Bt200_Zhu2020_subcutaneous_2_mg_kg&quot;,&quot;label&quot;:&quot;Zhu_2020_subcutaneous_2_mg_kg&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_bt200/Bt200_Zhu2020_subcutaneous_2_mg_kg.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# BT200 — `Bt200_Zhu2020_subcutaneous_2_mg_kg`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--species" title="Animal study (monkey), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">monkey</span>

> Extracted and checked against closed-form rules; no simulation has been compared with the paper yet.

<div class="pk-model-meta" hidden drug="BT200" model-id="Bt200_Zhu2020_subcutaneous_2_mg_kg" status="extracted" stale="false" population="cynomolgus monkeys" measured-compound="BT200" parameterization="apparent" topology="1C"></div>

## Citation
Zhu S, Gilbert JC, Hatala P, Harvey W, Liang Z, Gao S et al. The development and characterization of a long acting anti-thrombotic von Willebrand factor (VWF) aptamer. Journal of thrombosis and haemostasis : JTH 18(5):1113–1123 (2020).
  ·  DOI: [10.1111/jth.14755](https://doi.org/10.1111/jth.14755)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** cynomolgus monkeys · condition thrombosis model.

**Dosing:** 35, 70, 140, 210, 700 mg, iv/sc, single.

> **Species: monkey.** This record comes from an animal study (monkey), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CL/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 7 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_bt200/Bt200_Zhu2020_subcutaneous_2_mg_kg/Bt200_Zhu2020_subcutaneous_2_mg_kg.svg" alt="Bt200_Zhu2020_subcutaneous_2_mg_kg diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
<div class="pk-prov-rows" hidden data-keys="auclast_bt200 cmax_bt200 mrt_bt200 tmax_bt200 cl_f_bt200 v_f_bt200 fab_bt200"></div>

| label | parameter | value | unit |
|---|---|---|---|
| AUC∞‐OBS (h·μg/mL) | AUClast | 3680 | h·μg/mL |
| C max (μg/mL) | Cmax | 27.4 | μg/mL |
| MRTlast (h) | MRT | 104 | h |
| T max (h) | tmax | 28.0 | h |
| Cl/F obs (mL/h/kg) | CL/F | 0.554 | mL/h/kg |
| Vz/F obs (mL/kg) | V/F | 65.4 | mL/kg |
| F | Fab | 77.5 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_bt200/Bt200_Zhu2020_subcutaneous_2_mg_kg/Bt200_Zhu2020_subcutaneous_2_mg_kg_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.857). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (monkey), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">monkey</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on `parameters[aucinf‐obs].parameter_id`: this record has Q74, the second reading Q17; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| AUC∞‐OBS (h·μg/mL) | `Q74` · AUClast | 3680 | h·μg/mL | 1.325e+04 | kg*s/m3 | (h·µg)/ml | llm_corrected (0.6) | jth14755-tbl-0002:row2:col3 |
| C max (μg/mL) | `Q32` · Cmax | 27.4 | μg/mL | 0.0274 | kg/m3 | µg/ml | space_fold (0.95) | jth14755-tbl-0002:row6:col3 |
| MRTlast (h) | `Q53` · MRT | 104 | h | 3.744e+05 | s | h | exact (1) | jth14755-tbl-0002:row7:col3 |
| T max (h) | `Q56` · tmax | 28.0 | h | 1.008e+05 | s | h | space_fold (0.95) | jth14755-tbl-0002:row9:col3 |
| Cl/F obs (mL/h/kg) | `Q27` · CL/F | 0.554 | mL/h/kg | 1.077e-08 | m3/s | ml/(h·kg) | llm_confirmed (0.6) | jth14755-tbl-0002:row10:col3 |
| Vz/F obs (mL/kg) | `Q76` · V/F | 65.4 | mL/kg | 0.004578 | m3 | ml/kg | llm_confirmed (0.6) | jth14755-tbl-0002:row13:col3 |
| F | `Q40` · Fab | 77.5 |  |  |  |  | exact (1) | jth14755-tbl-0002:row14:col3 |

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
- dropped duplicate Q74 ('AUClast (h·μg/mL)', value '3490') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=BT200
- population split: 'subcutaneous / 2 mg/kg' subgroup of Zhu_2020 (paper reports 4 populations: intravenous / 2 mg/kg, subcutaneous / 0.5 mg/kg, subcutaneous / 10 mg/kg, subcutaneous / 2 mg/kg)
- molar mass: none found for 'bt200' — its concentrations stay mass-only
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- table jth14755-tbl-0002: unparsed_numeric_cell
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.857 (12/14 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[aucinf‐obs].parameter_id` | Q74 | Q17 | mismatch |
| `gpt-oss-120b` | `parameters[auclast]` |  | 3490 | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 7 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['jth14755-tbl-0002:row10:col3'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['jth14755-tbl-0002:row6:col3'] |
| C5_dimension_Q53 | pass | [time] |  | ['jth14755-tbl-0002:row7:col3'] |
| C5_dimension_Q56 | pass | [time] |  | ['jth14755-tbl-0002:row9:col3'] |
| C5_dimension_Q74 | pass | [time] * [mass] / [length] ** 3 |  | ['jth14755-tbl-0002:row2:col3'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['jth14755-tbl-0002:row13:col3'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 0.0388 L/h | ['jth14755-tbl-0002:row10:col3'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 4.58 L | ['jth14755-tbl-0002:row13:col3'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_bt200/Bt200_Zhu2020_subcutaneous_2_mg_kg/Bt200_Zhu2020_subcutaneous_2_mg_kg_modelica.zip" download>Bt200_Zhu2020_subcutaneous_2_mg_kg_modelica.zip</a> <span class="pk-size">(4.3 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_bt200/Bt200_Zhu2020_subcutaneous_2_mg_kg/Bt200_Zhu2020_subcutaneous_2_mg_kg_fmi.zip" download>Bt200_Zhu2020_subcutaneous_2_mg_kg_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_bt200/Bt200_Zhu2020_subcutaneous_2_mg_kg/Bt200_Zhu2020_subcutaneous_2_mg_kg_matlab.zip" download>Bt200_Zhu2020_subcutaneous_2_mg_kg_matlab.zip</a> <span class="pk-size">(4.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_bt200/Bt200_Zhu2020_subcutaneous_2_mg_kg/Bt200_Zhu2020_subcutaneous_2_mg_kg_matlab_simbio.zip" download>Bt200_Zhu2020_subcutaneous_2_mg_kg_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_bt200/Bt200_Zhu2020_subcutaneous_2_mg_kg/Bt200_Zhu2020_subcutaneous_2_mg_kg_sbml.zip" download>Bt200_Zhu2020_subcutaneous_2_mg_kg_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_bt200/Bt200_Zhu2020_subcutaneous_2_mg_kg/Bt200_Zhu2020_subcutaneous_2_mg_kg_cellml.zip" download>Bt200_Zhu2020_subcutaneous_2_mg_kg_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_bt200/Bt200_Zhu2020_subcutaneous_2_mg_kg/Bt200_Zhu2020_subcutaneous_2_mg_kg_nlmixr2.zip" download>Bt200_Zhu2020_subcutaneous_2_mg_kg_nlmixr2.zip</a> <span class="pk-size">(2.4 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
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
| input | dosing | `adminMass` | 3.5e-05 | kg |
| input | model | `Cl` | 1.077e-08 | m3/s |
| input | model | `VdPerKg` | 6.54e-05 | m3/kg |
| input | model | `ka` | 0.0001389 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Zhu S, Gilbert JC, Hatala P, Harvey W, Liang Z, Gao S et al. The development and characterization of a long acting anti-thrombotic von Willebrand factor (VWF) aptamer. Journal of thrombosis and haemostasis : JTH 18(5):1113–1123 (2020). [doi:10.1111/jth.14755](https://doi.org/10.1111/jth.14755)

**This record:** Pharmacolibrary, model `Bt200_Zhu2020_subcutaneous_2_mg_kg`. <https://pharmacolibrary.github.io/#/drugs/drug_bt200/Bt200_Zhu2020_subcutaneous_2_mg_kg>

```bibtex
@misc{pharmacolibrary_Bt200Zhu2020subcutaneous2mgkg,
  title  = {{Pharmacolibrary model Bt200_Zhu2020_subcutaneous_2_mg_kg}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_bt200/Bt200_Zhu2020_subcutaneous_2_mg_kg},
  note   = {Parameters from doi:10.1111/jth.14755},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 35 mg, single dose, first-order absorption (ka 0.5 /h, F 1). Doses in the paper: 35, 70, 140, 210, 700 mg.

<dbs-fmusim paramsurl="drugs/drug_bt200/Bt200_Zhu2020_subcutaneous_2_mg_kg/Bt200_Zhu2020_subcutaneous_2_mg_kg_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/drug_bt200/Bt200_Zhu2020_subcutaneous_2_mg_kg/Bt200_Zhu2020_subcutaneous_2_mg_kg_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `Bt200_Zhu2020_subcutaneous_2_mg_kg_params.json` · controls `Bt200_Zhu2020_subcutaneous_2_mg_kg_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbt200%5D%20Bt200_Zhu2020_subcutaneous_2_mg_kg&amp;body=Drug%3A%20bt200%0ARecord%3A%20Bt200_Zhu2020_subcutaneous_2_mg_kg%0APaper%3A%20Zhu_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_bt200%2FBt200_Zhu2020_subcutaneous_2_mg_kg%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 23:25 UTC</sub>
