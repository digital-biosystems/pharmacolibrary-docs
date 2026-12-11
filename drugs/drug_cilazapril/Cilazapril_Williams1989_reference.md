<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;C09A&quot;,&quot;href&quot;:&quot;atc/C09A.md&quot;},{&quot;label&quot;:&quot;cilazapril&quot;,&quot;href&quot;:&quot;drugs/drug_cilazapril/&quot;},{&quot;label&quot;:&quot;Williams_1989 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Cilazapril_Meredith1989_reference&quot;,&quot;label&quot;:&quot;Meredith_1989_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_cilazapril/Cilazapril_Meredith1989_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Cilazapril_Song2002_reference&quot;,&quot;label&quot;:&quot;Song_2002_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_cilazapril/Cilazapril_Song2002_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Cilazapril_Williams1989v2_reference&quot;,&quot;label&quot;:&quot;Williams_1989_2_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_cilazapril/Cilazapril_Williams1989v2_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# cilazapril — `Cilazapril_Williams1989_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The model does not reproduce the paper's terminal half-life (paper 0.904, model 1.23); x1_cross_check.

<div class="pk-model-meta" hidden drug="cilazapril" model-id="Cilazapril_Williams1989_reference" status="needs_review" stale="false" population="healthy males" measured-compound="cilazapril" parameterization="mechanistic" topology="general_linear"></div>

## Citation
Williams PE, Brown AN, Rajaguru S, Francis RJ, Walters GE, McEwen J et al. The pharmacokinetics and bioavailability of cilazapril in normal man. British journal of clinical pharmacology 27 Suppl 2(Suppl 2):181S–188S (1989).
  ·  DOI: [10.1111/j.1365-2125.1989.tb03480.x](https://doi.org/10.1111/j.1365-2125.1989.tb03480.x)

## Population and dosing

**Population:** healthy males · condition healthy · age group adult · n = 11.

**Dosing:** 2.5 mg, oral, single.

## Model

**Structure:** 1-compartment general linear model (non-mammillary edges) — template `PK_General_Linear`.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** Model available in **Models**; browser simulation unavailable.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cmax_cilazapril tmax_cilazapril t1_2z_cilazapril cl_cilazapril v_cilazapril tlag_cilazapril"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Peak concentration | Cmax | 81.8 | ng ml-1 |
| Time to peak | tmax | 0.833 | h |
| t₁/₂ (1-8 h) | t1/2z | 1.32 | h |
| Plasma clearance | CL | 14.3 | l h-1 |
| Distribution volume | V | 25.4 | l |
| Ego-onset ( h) | tlag | -1.6 | h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_cilazapril/Cilazapril_Williams1989_reference/Cilazapril_Williams1989_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--orange" title="re-read by gpt-oss-120b (partly confirmed, agreement 0.211). Primary extraction retained.">cross-check: partial</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The model does not reproduce the paper's terminal half-life (paper 0.904, model 1.23); x1_cross_check.**

Simulated as the paper dosed it, the model's terminal half-life differs from the value the paper reports by more than the tolerance. A reported unit could not be converted (Cmax), so that value has no SI equivalent. Extracted — cilazapril: Cmax 81.8 ng ml-1, tmax 0.833 h, t1/2z 1.32 h, CL 14.3 l h-1, V 25.4 l, tlag -1.6 h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of distribution volume: this record has 25.4, the second reading none; it also differs on 14 more fields. That field does not shape the model.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Peak concentration | `Q32` · Cmax | 81.8 | ng ml-1 |  |  | ng ml-1 | exact (1) | Williams_1989_table_2:row0:col2, Williams_1989_table_2:row0:col3 |
| Time to peak | `Q56` · tmax | 0.833 | h | 2999 | s | h | llm_corrected (0.6) | Williams_1989_table_2:row1:col2, Williams_1989_table_2:row1:col3 |
| t₁/₂ (1-8 h) | `Q57` · t1/2z | 1.32 | h | 4752 | s | h | exact (1) | Williams_1989_table_2:row2:col2, Williams_1989_table_2:row2:col3 |
| Plasma clearance | `Q22` · CL | 14.3 | l h-1 | 3.972e-06 | m3/s | L/h | llm_confirmed (0.6) | Williams_1989_table_2:row3:col2, Williams_1989_table_2:row3:col3 |
| Distribution volume | `Q61` · V | 25.4 | l | 0.0254 | m3 | L | exact (1) | Williams_1989_table_2:row4:col2, Williams_1989_table_2:row4:col3 |
| Ego-onset ( h) | `Q83` · tlag | -1.6 | h | -5760 | s | h | review_gapfill (0.7) | Massarella_1989:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- implicit units: 'Peak concentration' → ng ml-1 (from the paper text: 'The text states: "Plasma concentrations of the parent drug increased rapidly after oral administration, to yield maximum')
- implicit units: 'Time to peak' → h (from the paper text: 'The text states: "...at less than 1 h" regarding the time to maximum for the parent drug. Additionally, sampling times a')
- implicit units: 't₁/₂ (1-8 h)' → h (from the paper text: 'The text states: "After the peak there was a single log-linear decline up to 8 h with a mean half-life of 1.3 h". The pa')
- implicit units: 'Plasma clearance' → l h-1 (from the paper text: 'The text states: "Clearance was estimated at 14 1 h-1" (where \'1\' is likely a typo or OCR error for \'l\', as seen in "7 1')
- implicit units: 'Distribution volume' → l (from the paper text: 'The text states: "...and the apparent distribution volume was 251." (Here \'251\' is clearly \'25 l\' where \'l\' is the unit ')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=cilazapril
- topology: 1 first-order transfer(s) across 2 compounds → general_linear
- template fit: none — noncompartmental model — not a compartmental parent–metabolite model
- base model from table(s) without population columns (Williams_1989:other_prose, Williams_1989_table_2); populations after cilazapril mean, after cilazaprilat mean kept as separate records
- row roles (LLM): model_class=noncompartmental; 15/15 row label(s) assigned, 4 linked by role; re-tagged cilazapril→parent ×22, cilazapril→cilazaprilat ×40
- skipped review gap-fill of V2: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is GENERAL_LINEAR (peripheral family needs ≥2C)
- gap-filled Q83 (tlag) from Massarella_1989's review values (primary lacked it)

**Extraction notes:**
- table Williams_1989_table_2: units_need_context
- companion parameter table 3 transcribed (52 record(s))
- LLM selected parameter table(s) 2, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--orange">cross-check: partial</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | partly confirmed | 0.211 (4/19 fields) | 15 |

<details><summary>15 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[auc]` |  | 192 | only_one_extracted |
| `gpt-oss-120b` | `parameters[distribution volume]` | 25.4 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[distribution volume]` |  | 25.4 | only_one_extracted |
| `gpt-oss-120b` | `parameters[ego-onset]` | -1.6 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[inhibition at 24 h]` |  | 66.5 | only_one_extracted |
| `gpt-oss-120b` | `parameters[peak concentration]` | 81.8 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[peak concentration]` |  | 194 | only_one_extracted |
| `gpt-oss-120b` | `parameters[plasma clearance]` | 14.3 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[plasma clearance]` |  | 14.3 | only_one_extracted |
| `gpt-oss-120b` | `parameters[renal clearance]` |  | 12.1 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2]` | 1.32 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[t1/2]` |  | 1.32 | only_one_extracted |
| `gpt-oss-120b` | `parameters[time to peak]` | 0.833 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[time to peak]` |  | 0.190 | only_one_extracted |
| `gpt-oss-120b` | `parameters[urinary recovery]` |  | 78.0 | only_one_extracted |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Williams_1989_table_2:row3:col2', 'Williams_1989_table_2:row3:col3'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Williams_1989_table_2:row0:col2', 'Williams_1989_table_2:row0:col3'] |
| C5_dimension_Q56 | pass | [time] |  | ['Williams_1989_table_2:row1:col2', 'Williams_1989_table_2:row1:col3'] |
| C5_dimension_Q57 | pass | [time] |  | ['Williams_1989_table_2:row2:col2', 'Williams_1989_table_2:row2:col3'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Williams_1989_table_2:row4:col2', 'Williams_1989_table_2:row4:col3'] |
| C5_dimension_Q83 | pass | [time] |  | ['Massarella_1989:review'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 14.3 | ['Williams_1989_table_2:row3:col2', 'Williams_1989_table_2:row3:col3'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 14.3 L/h | ['Williams_1989_table_2:row3:col2', 'Williams_1989_table_2:row3:col3'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 25.4 L | ['Williams_1989_table_2:row4:col2', 'Williams_1989_table_2:row4:col3'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | ratio | note |
|---|---|---|---|---|---|---|
| T0_analyte_identity |  | pass |  |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T2_covariates |  | skipped |  |  |  | no covariate effects in record |
| T3_output_variable |  | pass | C_central (measured=cilazapril) | C_central |  | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 3 scholar param(s) emitted or defaulted | 3 covered |  | all structural parameters accounted for |
| T3_rate_constant_conversion |  | pass | Kfm (rate_constant) → CL = k·V | no explicit k·V edge found in model |  | rate constant must not be used raw as a clearance |
| T3_topology_template |  | pass | general_linear → PK_General_Linear* | PK_General_Linear |  | engineer template must match the scholar topology |
| T6_deviations |  | pass |  |  |  | no engineer deviations to adjudicate |
| X1_cross_check |  | fail | no second reader contradicts | verdict partial; agreement 0.211 (4 of 19 compared fields agree, 15 extracted by one reader only); 1 of 1 reader(s) without a contradiction (gpt-oss-120b) | 0.211 | cross-check agreement 0.211 is below 0.5: verdict partial; agreement 0.211 (4 of 19 compared fields agree, 15 extracted by one reader only); 1 of 1 reader(s) without a contradiction (gpt-oss-120b) |
| T1_cmax | reference | skipped | 194 | 9.395e-05 |  | unresolved concentration unit (exp 'ng ml-1', sim 'kg/m3') |
| T1_t_half_beta | reference | skipped |  | 1.229 |  | the transcribed record carries no number for this value |
| T1_t_half_beta | reference | fail | 1.8 | 1.229 | 0.6826 | reported 1.8 h→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 0.904 | 1.229 | 1.359 | reported 0.904 h→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 46.2 | 1.229 | 0.0266 | reported 46.2 h→SI vs simulated h |
| T1_t_half_terminal | reference | fail | 0.9 | 1.229 | 1.365 | reported 0.9 h→SI vs simulated h |
| T1_t_half_terminal | reference | pass | 1.3 | 1.229 | 0.9452 | reported 1.3 h→SI vs simulated h |
| T1_tmax | reference | pass | 0.19 | 0.1833 | 0.9649 | reported 0.19 h→SI vs simulated h |
| T1_tmax | reference | pass | 0.19 | 0.1833 | 0.9649 | reported 0.19 h→SI vs simulated h |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><a href="drugs/drug_cilazapril/Cilazapril_Williams1989_reference/Cilazapril_Williams1989_reference_modelica.zip" download>Cilazapril_Williams1989_reference_modelica.zip</a> <span class="pk-size">(5.1 kB)</span></td><td><span class="pk-check" title="the canonical run every other format is compared with">reference</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><a href="drugs/drug_cilazapril/Cilazapril_Williams1989_reference/Cilazapril_Williams1989_reference_matlab.zip" download>Cilazapril_Williams1989_reference_matlab.zip</a> <span class="pk-size">(4.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><a href="drugs/drug_cilazapril/Cilazapril_Williams1989_reference/Cilazapril_Williams1989_reference_matlab_simbio.zip" download>Cilazapril_Williams1989_reference_matlab_simbio.zip</a> <span class="pk-size">(3.0 kB)</span></td><td><span class="pk-missing">not checked</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><a href="drugs/drug_cilazapril/Cilazapril_Williams1989_reference/Cilazapril_Williams1989_reference_sbml.zip" download>Cilazapril_Williams1989_reference_sbml.zip</a> <span class="pk-size">(2.6 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><a href="drugs/drug_cilazapril/Cilazapril_Williams1989_reference/Cilazapril_Williams1989_reference_cellml.zip" download>Cilazapril_Williams1989_reference_cellml.zip</a> <span class="pk-size">(3.3 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><a href="drugs/drug_cilazapril/Cilazapril_Williams1989_reference/Cilazapril_Williams1989_reference_nlmixr2.zip" download>Cilazapril_Williams1989_reference_nlmixr2.zip</a> <span class="pk-size">(2.1 kB)</span></td><td><span class="pk-check pk-check-pass" title="Cmax and AUC within 2 % of the .mo run">PASS</span></td></tr>
</tbody></table>
<p>Archives contain model source, a simulation script, and execution instructions.</p>
<p><b>Consistency:</b> each format's script run against the <code>.mo</code> in OpenModelica; PASS when Cmax and AUC agree within 2 % (checked 2026-12-10).</p>
</div></div>

## How to cite

**Source paper** (the parameters are its): Williams PE, Brown AN, Rajaguru S, Francis RJ, Walters GE, McEwen J et al. The pharmacokinetics and bioavailability of cilazapril in normal man. British journal of clinical pharmacology 27 Suppl 2(Suppl 2):181S–188S (1989). [doi:10.1111/j.1365-2125.1989.tb03480.x](https://doi.org/10.1111/j.1365-2125.1989.tb03480.x)

**This record:** Pharmacolibrary, model `Cilazapril_Williams1989_reference`. <https://pharmacolibrary.github.io/#/drugs/drug_cilazapril/Cilazapril_Williams1989_reference>

```bibtex
@misc{pharmacolibrary_CilazaprilWilliams1989reference,
  title  = {{Pharmacolibrary model Cilazapril_Williams1989_reference}},
  author = {{Pharmacolibrary}},
  url    = {https://pharmacolibrary.github.io/#/drugs/drug_cilazapril/Cilazapril_Williams1989_reference},
  note   = {Parameters from doi:10.1111/j.1365-2125.1989.tb03480.x},
}
```

Licence of the model files: not set yet. The parameter values belong to the cited paper.

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no shared WebAssembly template. The **Models** tab provides the record-specific FMI archive._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcilazapril%5D%20Cilazapril_Williams1989_reference&amp;body=Drug%3A%20cilazapril%0ARecord%3A%20Cilazapril_Williams1989_reference%0APaper%3A%20Williams_1989%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_cilazapril%2FCilazapril_Williams1989_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-20 11:17 UTC</sub>
