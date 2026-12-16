<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Synthetic toxins&quot;,&quot;href&quot;:&quot;toxins/SYN.md&quot;},{&quot;label&quot;:&quot;Phenacetin&quot;,&quot;href&quot;:&quot;drugs/toxin_phenacetin/&quot;},{&quot;label&quot;:&quot;Xu_2013 \u00b7 multiple_dose&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Phenacetin_Shi2021_phenacetin_group_a&quot;,&quot;label&quot;:&quot;Shi_2021_phenacetin_group_a&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_phenacetin/Phenacetin_Shi2021_phenacetin_group_a.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Phenacetin_Shi2021_phenacetin_group_b&quot;,&quot;label&quot;:&quot;Shi_2021_phenacetin_group_b&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_phenacetin/Phenacetin_Shi2021_phenacetin_group_b.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Phenacetin_Shi2021_phenacetin_group_c&quot;,&quot;label&quot;:&quot;Shi_2021_phenacetin_group_c&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_phenacetin/Phenacetin_Shi2021_phenacetin_group_c.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Phenacetin_Xu2013_control&quot;,&quot;label&quot;:&quot;Xu_2013_control&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_phenacetin/Phenacetin_Xu2013_control.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Phenacetin_Xu2013_multiple_dose&quot;,&quot;label&quot;:&quot;Xu_2013_multiple_dose&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_phenacetin/Phenacetin_Xu2013_multiple_dose.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Phenacetin — `Phenacetin_Xu2013_multiple_dose`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> Ka use library defaults, not estimates from this paper; t6_deviations (+1 more).

<div class="pk-model-meta" hidden drug="Phenacetin" model-id="Phenacetin_Xu2013_multiple_dose" status="needs_review" stale="false" population="rats" measured-compound="Phenacetin" parameterization="apparent" topology="1C"></div>

## Citation
Xu RA, Xu ZS, Lin GY, Hu LF, Wang XQ, Ma JS. Effect of Repeated Wuniu Early Tea Administration on the CYP450 Activity Using a Cocktail Method. Indian journal of pharmaceutical sciences 75(1):94–98 (2013).
  ·  DOI: [10.4103/0250-474X.113536](https://doi.org/10.4103/0250-474X.113536)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** rats · condition repeated Wuniu early tea administration · age group adult · n = 12.

**Dosing:** 210, 1050 mg, gastric irrigation, single.

**Dosed compound ≠ measured compound:** dosed Phenacetin, Tolbutamide, Omeprazole, Bupropion, Wuniu early tea, measured Phenacetin.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** CL/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 5 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/toxin_phenacetin/Phenacetin_Xu2013_multiple_dose/Phenacetin_Xu2013_multiple_dose.svg" alt="Phenacetin_Xu2013_multiple_dose diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_phenacetin cmax_phenacetin auc_phenacetin v_phenacetin cl_f_phenacetin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| t1/2z (h) | t1/2z | 7.698 | h |
| Cmax (ng/ml) | Cmax | 30708.279 | ng/ml |
| AUC(0-∞) (ng.h/ml) | AUC | 402478.216 | ng.h/ml |
| Vz (l/kg) | V | 0.115 | l/kg |
| CLz (l/h/kg) | CL/F | 0.013 | l/h/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_phenacetin/Phenacetin_Xu2013_multiple_dose/Phenacetin_Xu2013_multiple_dose_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.889). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Ka use library defaults, not estimates from this paper; t6_deviations (+1 more).**

These values affect the simulated profile but are not supported by this paper; they need to be extracted or explicitly justified as conventions. Extracted — phenacetin: t1/2z 7.7 h, Cmax 3.07e+04 ng/ml, AUC 4.02e+05 ng.h/ml, V 0.115 l/kg, CL/F 0.013 l/h/kg.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has Phenacetin, Tolbutamide, Omeprazole, Bupropion, Wuniu early tea, the second reading phenacetin. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| t1/2z (h) | `Q57` · t1/2z | 7.698 | h | 2.771e+04 | s | h | half_life_rule (0.95) | Xu_2013_table_p4_1:row0:col3, Xu_2013_table_p4_1:row5:col3, Xu_2013_table_p4_1:row10:col3, Xu_2013_table_p4_1:row15:col3 |
| Cmax (ng/ml) | `Q32` · Cmax | 30708.279 | ng/ml | 0.03071 | kg/m3 | ng/ml | exact (1) | Xu_2013_table_p4_1:row1:col3, Xu_2013_table_p4_1:row6:col3, Xu_2013_table_p4_1:row11:col3, Xu_2013_table_p4_1:row16:col3 |
| AUC(0-∞) (ng.h/ml) | `Q88` · AUC | 402478.216 | ng.h/ml | 1449 | kg*s/m3 | (h·ng)/ml | space_fold (0.95) | Xu_2013_table_p4_1:row2:col3, Xu_2013_table_p4_1:row7:col3, Xu_2013_table_p4_1:row12:col3, Xu_2013_table_p4_1:row17:col3 |
| Vz (l/kg) | `Q61` · V | 0.115 | l/kg | 0.00805 | m3 | l/kg | exact (1) | Xu_2013_table_p4_1:row3:col3, Xu_2013_table_p4_1:row8:col3, Xu_2013_table_p4_1:row13:col3, Xu_2013_table_p4_1:row18:col3 |
| CLz (l/h/kg) | `Q27` · CL/F | 0.013 | l/h/kg | 2.528e-07 | m3/s | l/(h·kg) | exact (1) | Xu_2013_table_p4_1:row4:col3, Xu_2013_table_p4_1:row9:col3, Xu_2013_table_p4_1:row14:col3, Xu_2013_table_p4_1:row19:col3 |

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
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Phenacetin
- population split: 'multiple dose' subgroup of Xu_2013 (paper reports 2 populations: control, multiple dose)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.889 (8/9 fields) | 1 |

<details><summary>1 field discrepancy</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `screen.dose_compound` | Phenacetin, Tolbutamide, Omeprazole, Bupropion, Wuniu early tea | phenacetin | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Xu_2013_table_p4_1:row4:col3', 'Xu_2013_table_p4_1:row9:col3', 'Xu_2013_table_p4_1:row14:col3', 'Xu_2013_table_p4_1:row19:col3'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Xu_2013_table_p4_1:row1:col3', 'Xu_2013_table_p4_1:row6:col3', 'Xu_2013_table_p4_1:row11:col3', 'Xu_2013_table_p4_1:row16:col3'] |
| C5_dimension_Q57 | pass | [time] |  | ['Xu_2013_table_p4_1:row0:col3', 'Xu_2013_table_p4_1:row5:col3', 'Xu_2013_table_p4_1:row10:col3', 'Xu_2013_table_p4_1:row15:col3'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Xu_2013_table_p4_1:row3:col3', 'Xu_2013_table_p4_1:row8:col3', 'Xu_2013_table_p4_1:row13:col3', 'Xu_2013_table_p4_1:row18:col3'] |
| C5_dimension_Q88 | pass | [mass] * [time] / [length] ** 3 |  | ['Xu_2013_table_p4_1:row2:col3', 'Xu_2013_table_p4_1:row7:col3', 'Xu_2013_table_p4_1:row12:col3', 'Xu_2013_table_p4_1:row17:col3'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 0.91 L/h | ['Xu_2013_table_p4_1:row4:col3', 'Xu_2013_table_p4_1:row9:col3', 'Xu_2013_table_p4_1:row14:col3', 'Xu_2013_table_p4_1:row19:col3'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 8.05 L | ['Xu_2013_table_p4_1:row3:col3', 'Xu_2013_table_p4_1:row8:col3', 'Xu_2013_table_p4_1:row13:col3', 'Xu_2013_table_p4_1:row18:col3'] |

**Reviewer per-scenario checks:**

| check | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|
| T0_analyte_identity | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates | skipped |  |  |  | no covariate effects in record |
| T3_apparent_invariant | pass |  | F=Fm=1, no molar correction |  | apparent params must not be double-corrected |
| T3_output_variable | pass | C_central (measured=Phenacetin) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage | pass | 2 scholar param(s) emitted or defaulted | 2 covered |  | all structural parameters accounted for |
| T3_topology_template | pass | 1C → PK_1C* | PK_1C_enteral |  | engineer template must match the scholar topology |
| T6_deviations | fail |  | defaulted_parameters: not acceptable; invented_absorption: not acceptable |  | LLM adjudication → deterministic rule |
| X1_cross_check | fail | no second reader contradicts | verdict disputed; agreement 0.889 (8 of 9 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.889 | cross-check contradicted by a second reader: verdict disputed; agreement 0.889 (8 of 9 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/toxin_phenacetin/Phenacetin_Xu2013_multiple_dose/Phenacetin_Xu2013_multiple_dose_modelica.zip" download>Phenacetin_Xu2013_multiple_dose_modelica.zip</a> <span class="pk-size">(4.0 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/toxin_phenacetin/Phenacetin_Xu2013_multiple_dose/Phenacetin_Xu2013_multiple_dose_fmi.zip" download>Phenacetin_Xu2013_multiple_dose_fmi.zip</a> <span class="pk-size">(4.3 kB)</span><br><a href="models/fmu/PK_1C_enteral.fmu" download>PK_1C_enteral.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/toxin_phenacetin/Phenacetin_Xu2013_multiple_dose/Phenacetin_Xu2013_multiple_dose_matlab.zip" download>Phenacetin_Xu2013_multiple_dose_matlab.zip</a> <span class="pk-size">(4.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/toxin_phenacetin/Phenacetin_Xu2013_multiple_dose/Phenacetin_Xu2013_multiple_dose_matlab_simbio.zip" download>Phenacetin_Xu2013_multiple_dose_matlab_simbio.zip</a> <span class="pk-size">(3.2 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/toxin_phenacetin/Phenacetin_Xu2013_multiple_dose/Phenacetin_Xu2013_multiple_dose_sbml.zip" download>Phenacetin_Xu2013_multiple_dose_sbml.zip</a> <span class="pk-size">(2.9 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/toxin_phenacetin/Phenacetin_Xu2013_multiple_dose/Phenacetin_Xu2013_multiple_dose_cellml.zip" download>Phenacetin_Xu2013_multiple_dose_cellml.zip</a> <span class="pk-size">(3.5 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/toxin_phenacetin/Phenacetin_Xu2013_multiple_dose/Phenacetin_Xu2013_multiple_dose_nlmixr2.zip" download>Phenacetin_Xu2013_multiple_dose_nlmixr2.zip</a> <span class="pk-size">(2.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C_enteral.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.1792 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `Tlag` | 0 | s |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.00021 | kg |
| input | model | `Cl` | 2.528e-07 | m3/s |
| input | model | `VdPerKg` | 0.000115 | m3/kg |
| input | model | `ka` | 0.0001389 | 1/s |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C_enteral`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Xu RA, Xu ZS, Lin GY, Hu LF, Wang XQ, Ma JS. Effect of Repeated Wuniu Early Tea Administration on the CYP450 Activity Using a Cocktail Method. Indian journal of pharmaceutical sciences 75(1):94–98 (2013). [doi:10.4103/0250-474X.113536](https://doi.org/10.4103/0250-474X.113536)

**This record:** Pharmacolibrary, model `Phenacetin_Xu2013_multiple_dose`. <https://pharmacolibrary.github.io/#/drugs/toxin_phenacetin/Phenacetin_Xu2013_multiple_dose>

```bibtex
@misc{pharmacolibrary_PhenacetinXu2013multipledose,
  title  = {{Pharmacolibrary model Phenacetin_Xu2013_multiple_dose}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/toxin_phenacetin/Phenacetin_Xu2013_multiple_dose},
  note   = {Parameters from doi:10.4103/0250-474X.113536},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: oral** — 210 mg, single dose, first-order absorption (ka 0.5 /h, F 1). Doses in the paper: 210, 1050 mg.

<dbs-fmusim paramsurl="drugs/toxin_phenacetin/Phenacetin_Xu2013_multiple_dose/Phenacetin_Xu2013_multiple_dose_params.json" metaurl="assets/fmu/PK_1C_enteral.vr.json" wasmurl="assets/fmu/PK_1C_enteral.js" controlsurl="drugs/toxin_phenacetin/Phenacetin_Xu2013_multiple_dose/Phenacetin_Xu2013_multiple_dose_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C_enteral` · parameters `Phenacetin_Xu2013_multiple_dose_params.json` · controls `Phenacetin_Xu2013_multiple_dose_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bphenacetin%5D%20Phenacetin_Xu2013_multiple_dose&amp;body=Drug%3A%20phenacetin%0ARecord%3A%20Phenacetin_Xu2013_multiple_dose%0APaper%3A%20Xu_2013%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_phenacetin%2FPhenacetin_Xu2013_multiple_dose%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-07 20:16 UTC</sub>
