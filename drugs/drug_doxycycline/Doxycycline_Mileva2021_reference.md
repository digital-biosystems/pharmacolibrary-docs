<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;A01A&quot;,&quot;href&quot;:&quot;atc/A01A.md&quot;},{&quot;label&quot;:&quot;doxycycline&quot;,&quot;href&quot;:&quot;drugs/drug_doxycycline/&quot;},{&quot;label&quot;:&quot;Mileva_2021 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Doxycycline_Altan2024_reference&quot;,&quot;label&quot;:&quot;Altan_2024_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_doxycycline/Doxycycline_Altan2024_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Doxycycline_Mileva2021_reference&quot;,&quot;label&quot;:&quot;Mileva_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_doxycycline/Doxycycline_Mileva2021_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:true},{&quot;id&quot;:&quot;Doxycycline_Petkova2022_reference&quot;,&quot;label&quot;:&quot;Petkova_2022_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_doxycycline/Doxycycline_Petkova2022_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Doxycycline_Thompson2019_reference&quot;,&quot;label&quot;:&quot;Thompson_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_doxycycline/Doxycycline_Thompson2019_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Doxycycline_Zhang2016_reference&quot;,&quot;label&quot;:&quot;Zhang_2016_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_doxycycline/Doxycycline_Zhang2016_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Zhang_2016_kill_rate&quot;,&quot;label&quot;:&quot;Zhang_2016 \u00b7 kill rate&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_doxycycline/pd_Zhang_2016_kill_rate.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Zhang_2019_kill_rate&quot;,&quot;label&quot;:&quot;Zhang_2019 \u00b7 kill rate&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/drug_doxycycline/pd_Zhang_2019_kill_rate.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# doxycycline — `Doxycycline_Mileva2021_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">rabbit</span>

> The model does not reproduce the paper's time of the peak (tmax) (paper 3.4, model 0.183); x1_cross_check.

<div class="pk-model-meta" hidden drug="doxycycline" model-id="Doxycycline_Mileva2021_reference" status="needs_review" stale="false" population="mature and immature rabbits" measured-compound="doxycycline" parameterization="mechanistic" topology="1C"></div>

## Citation
Mileva R, Rusenov A, Milanova A. Population Pharmacokinetic Modelling of Orally Administered Doxycycline to Rabbits at Different Ages. Antibiotics (Basel, Switzerland) 10(3) (2021).
  ·  DOI: [10.3390/antibiotics10030310](https://doi.org/10.3390/antibiotics10030310)

<div class="pk-card-split"><div class="pk-card-text">

## Population and dosing

**Population:** mature and immature rabbits · condition healthy · age group mixed.

**Dosing:** 350 mg, oral, single.

**Dosed compound ≠ measured compound:** dosed doxycycline hyclate, measured doxycycline.

> **Species: rabbit.** This record comes from an animal study (rabbit), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).

## Model

**Structure:** 1-compartment, IV mammillary model — template `PK_1C`.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** Model and browser simulation available in **Models** and **Simulation**.

</div>
<figure class="pk-models-diagram"><img src="drugs/drug_doxycycline/Doxycycline_Mileva2021_reference/Doxycycline_Mileva2021_reference.svg" alt="Doxycycline_Mileva2021_reference diagram"><figcaption>Modelica diagram · Pharmacolibrary · OpenModelica.</figcaption></figure>
</div>

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v_doxycycline cl_doxycycline t1_2z_doxycycline auc_doxycycline"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| tvV | V | 4.429 | L/kg | 3.038 |
| tVCl | CL | 1.473 | L/kg/h | 1.313 |
| Half-life k10 | t1/2z | 2.09 | h | 1.47 |
| AUC0-∞ | AUC∞ | 3.40 | µg·h/mL | 3.02 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_doxycycline/Doxycycline_Mileva2021_reference/Doxycycline_Mileva2021_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.833). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (rabbit), not measured in people (from an LLM reading of the title and abstract by gpt-6-luna, p(non-human) 1.00).">rabbit</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's time of the peak (tmax) (paper 3.4, model 0.183); x1_cross_check.**

Simulated as the paper dosed it, the model's time of the peak (tmax) differs from the value the paper reports by more than the tolerance. A reported unit could not be converted (AUC∞), so that value has no SI equivalent. Extracted — doxycycline: V 4.43 L/kg, CL 1.47 L/kg/h, t1/2z 2.09 h, AUC∞ 3.4 µg·h/mL.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has doxycycline hyclate, the second reading unknown; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| tvV | `Q61` · V | 4.429 | L/kg | 0.31 | m3 | L | 3.038 | tv_prefix (0.95) | antibiotics-10-00310-t001:row2:col1, antibiotics-10-00310-t001:row2:col3, antibiotics-10-00310-t001:row2:col4, antibiotics-10-00310-t001:row2:col5, antibiotics-10-00310-t001:row2:col6 |
| tVCl | `Q22` · CL | 1.473 | L/kg/h | 2.864e-05 | m3/s | L/h | 1.313 | tv_prefix (0.95) | antibiotics-10-00310-t001:row3:col1, antibiotics-10-00310-t001:row3:col3, antibiotics-10-00310-t001:row3:col4, antibiotics-10-00310-t001:row3:col5, antibiotics-10-00310-t001:row3:col6 |
| Half-life k10 | `Q57` · t1/2z | 2.09 | h | 7524 | s | h | 1.47 | llm_corrected (0.6) | antibiotics-10-00310-t001:row6:col1, antibiotics-10-00310-t001:row6:col3, antibiotics-10-00310-t001:row6:col4, antibiotics-10-00310-t001:row6:col5, antibiotics-10-00310-t001:row6:col6 |
| AUC0-∞ | `Q17` · AUC∞ | 3.40 | µg·h/mL |  |  | µg·h/mL | 3.02 | exact (1) | antibiotics-10-00310-t001:row7:col1, antibiotics-10-00310-t001:row7:col3, antibiotics-10-00310-t001:row7:col4, antibiotics-10-00310-t001:row7:col5, antibiotics-10-00310-t001:row7:col6 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- column 'units' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'parameter name' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped unlinked row (NIL): 'Thetas (typical value)' — extend the ontology if this is a real PK parameter (source ['antibiotics-10-00310-t001:row1:col2', 'antibiotics-10-00310-t001:row1:col3', 'antibiotics-10-00310-t001:row1:col4', 'antibiotics-10-00310-t001:row1:col5', 'antibiotics-10-00310-t001:row1:col6', 'antibiotics-10-00310-t001:row1:col7'])
- routed 'stdev0' → Q315 (sigma) to residual_error — variability estimate, not a structural parameter
- dropped unlinked row (NIL): 'Secondary parameters' — extend the ontology if this is a real PK parameter (source ['antibiotics-10-00310-t001:row5:col2', 'antibiotics-10-00310-t001:row5:col3', 'antibiotics-10-00310-t001:row5:col4', 'antibiotics-10-00310-t001:row5:col5', 'antibiotics-10-00310-t001:row5:col6', 'antibiotics-10-00310-t001:row5:col7'])
- implicit units: 'tvV' → L/kg (from the paper text: "The abstract states: 'The estimated typical value of volume of distribution (tvV)... were 4.429 L/kg'.")
- implicit units: 'tVCl' → L/kg/h (from the paper text: "The abstract states: 'The estimated typical value of... total body clearance... were... 1.473 L/kg/h'.")
- implicit units: 'Half-life k10' → h (from the paper text: "The text states: 'The published values of t1/2el of doxycycline hyclate in rabbits were between 2.12 h and 9 h', indicat")
- implicit units: 'AUC0-∞' → µg·h/mL (from the popPK convention: "The paper does not explicitly state the unit for AUC. However, the text mentions plasma concentrations in 'µg·mL−1' and ")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=doxycycline
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- unparsed cell antibiotics-10-00310-t001:row5:col1 = 'k10'
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.833 (10/12 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `screen.dose_compound` | doxycycline hyclate | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | doxycycline | unknown | mismatch |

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
| C5_dimension_Q17 | pass | [mass] * [time] / [length] ** 3 |  | ['antibiotics-10-00310-t001:row7:col1', 'antibiotics-10-00310-t001:row7:col3', 'antibiotics-10-00310-t001:row7:col4', 'antibiotics-10-00310-t001:row7:col5', 'antibiotics-10-00310-t001:row7:col6'] |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['antibiotics-10-00310-t001:row3:col1', 'antibiotics-10-00310-t001:row3:col3', 'antibiotics-10-00310-t001:row3:col4', 'antibiotics-10-00310-t001:row3:col5', 'antibiotics-10-00310-t001:row3:col6'] |
| C5_dimension_Q57 | pass | [time] |  | ['antibiotics-10-00310-t001:row6:col1', 'antibiotics-10-00310-t001:row6:col3', 'antibiotics-10-00310-t001:row6:col4', 'antibiotics-10-00310-t001:row6:col5', 'antibiotics-10-00310-t001:row6:col6'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['antibiotics-10-00310-t001:row2:col1', 'antibiotics-10-00310-t001:row2:col3', 'antibiotics-10-00310-t001:row2:col4', 'antibiotics-10-00310-t001:row2:col5', 'antibiotics-10-00310-t001:row2:col6'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 1.473 | ['antibiotics-10-00310-t001:row3:col1', 'antibiotics-10-00310-t001:row3:col3', 'antibiotics-10-00310-t001:row3:col4', 'antibiotics-10-00310-t001:row3:col5', 'antibiotics-10-00310-t001:row3:col6'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 103 L/h | ['antibiotics-10-00310-t001:row3:col1', 'antibiotics-10-00310-t001:row3:col3', 'antibiotics-10-00310-t001:row3:col4', 'antibiotics-10-00310-t001:row3:col5', 'antibiotics-10-00310-t001:row3:col6'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 310 L | ['antibiotics-10-00310-t001:row2:col1', 'antibiotics-10-00310-t001:row2:col3', 'antibiotics-10-00310-t001:row2:col4', 'antibiotics-10-00310-t001:row2:col5', 'antibiotics-10-00310-t001:row2:col6'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | C_central (measured=doxycycline) | central.C |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 2 scholar param(s) emitted or defaulted | 2 covered |  | all structural parameters accounted for |
| T3_topology_template |  | pass | 1C → PK_1C* | PK_1C |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | fail | no second reader contradicts | verdict disputed; agreement 0.833 (10 of 12 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.833 | cross-check contradicted by a second reader: verdict disputed; agreement 0.833 (10 of 12 compared fields agree); 0 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_cmax | reference | skipped | 0.58 | 0.001098 |  | unresolved concentration unit (exp 'μg·mL−1', sim 'kg/m3') |
| T1_tmax | reference | fail | 3.4 | 0.1833 | 0.0539 | reported 3.4 h→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_doxycycline/Doxycycline_Mileva2021_reference/Doxycycline_Mileva2021_reference_modelica.zip" download>Doxycycline_Mileva2021_reference_modelica.zip</a> <span class="pk-size">(4.6 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td>parameters + fmpy driver (FMU below)</td><td><a href="drugs/drug_doxycycline/Doxycycline_Mileva2021_reference/Doxycycline_Mileva2021_reference_fmi.zip" download>Doxycycline_Mileva2021_reference_fmi.zip</a> <span class="pk-size">(4.1 kB)</span><br><a href="models/fmu/PK_1C.fmu" download>PK_1C.fmu</a> <span class="pk-size">(1.3 MB, shared)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_doxycycline/Doxycycline_Mileva2021_reference/Doxycycline_Mileva2021_reference_matlab.zip" download>Doxycycline_Mileva2021_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_doxycycline/Doxycycline_Mileva2021_reference/Doxycycline_Mileva2021_reference_matlab_simbio.zip" download>Doxycycline_Mileva2021_reference_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_doxycycline/Doxycycline_Mileva2021_reference/Doxycycline_Mileva2021_reference_sbml.zip" download>Doxycycline_Mileva2021_reference_sbml.zip</a> <span class="pk-size">(2.6 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_doxycycline/Doxycycline_Mileva2021_reference/Doxycycline_Mileva2021_reference_cellml.zip" download>Doxycycline_Mileva2021_reference_cellml.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_doxycycline/Doxycycline_Mileva2021_reference/Doxycycline_Mileva2021_reference_nlmixr2.zip" download>Doxycycline_Mileva2021_reference_nlmixr2.zip</a> <span class="pk-size">(2.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>FMI requires two downloads:</b> the record-specific parameters/driver archive and the shared <code>PK_1C.fmu</code>. Place the FMU beside the script or specify <code>--fmu PATH</code>.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## Model interface

The parameters this record sets on the template, in the template's SI units, and the outputs the simulator reads.

| direction | role | name | value | unit (SI) |
|---|---|---|---|---|
| input | compound | `MM` | 0.4444 | kg/mol |
| input | dosing | `F` | 1 | 1 |
| input | dosing | `adminCount` | 1 | 1 |
| input | dosing | `adminDuration` | 600 | s |
| input | dosing | `adminMass` | 0.00035 | kg |
| input | model | `Cl` | 2.864e-05 | m3/s |
| input | model | `VdPerKg` | 0.004429 | m3/kg |
| input | subject | `weight` | 70 | kg |
| output | concentration | `central.C` |  | kg/m3 |

## Tested with

- Template `Pharmacolibrary.Pharmacokinetic.Models.PK_1C`, compiled by OpenModelica Compiler OpenModelica 1.26.7~1-g2b913cc.
- Reference peak computed with FMPy from the compiled FMU; the Simulation tab re-runs the same FMU in the browser and compares its peak with it.
- No automated comparison across the download formats runs for this template yet; the FMI archive is the reference implementation.

## How to cite

**Source paper** (the parameters are its): Mileva R, Rusenov A, Milanova A. Population Pharmacokinetic Modelling of Orally Administered Doxycycline to Rabbits at Different Ages. Antibiotics (Basel, Switzerland) 10(3) (2021). [doi:10.3390/antibiotics10030310](https://doi.org/10.3390/antibiotics10030310)

**This record:** Pharmacolibrary, model `Doxycycline_Mileva2021_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_doxycycline/Doxycycline_Mileva2021_reference>

```bibtex
@misc{pharmacolibrary_DoxycyclineMileva2021reference,
  title  = {{Pharmacolibrary model Doxycycline_Mileva2021_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_doxycycline/Doxycycline_Mileva2021_reference},
  note   = {Parameters from doi:10.3390/antibiotics10030310},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

**Administration: intravenous** — 350 mg infusion over 10 min, single dose. Dose in the paper: 350 mg.

<dbs-fmusim paramsurl="drugs/drug_doxycycline/Doxycycline_Mileva2021_reference/Doxycycline_Mileva2021_reference_params.json" metaurl="assets/fmu/PK_1C.vr.json" wasmurl="assets/fmu/PK_1C.js" controlsurl="drugs/drug_doxycycline/Doxycycline_Mileva2021_reference/Doxycycline_Mileva2021_reference_sim_controls.json"></dbs-fmusim>

<sub>WebAssembly simulation using extracted parameters. The reference check compares the browser peak with the recorded FMPy result and is disabled after parameter edits. Template `PK_1C` · parameters `Doxycycline_Mileva2021_reference_params.json` · controls `Doxycycline_Mileva2021_reference_sim_controls.json`. *Simulator value* denotes a template default, not an extracted estimate.</sub>

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bdoxycycline%5D%20Doxycycline_Mileva2021_reference&amp;body=Drug%3A%20doxycycline%0ARecord%3A%20Doxycycline_Mileva2021_reference%0APaper%3A%20Mileva_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_doxycycline%2FDoxycycline_Mileva2021_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-04 00:42 UTC</sub>
