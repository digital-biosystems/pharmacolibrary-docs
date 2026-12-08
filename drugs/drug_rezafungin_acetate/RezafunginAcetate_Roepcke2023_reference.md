<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;J02A&quot;,&quot;href&quot;:&quot;atc/J02A.md&quot;},{&quot;label&quot;:&quot;rezafungin acetate&quot;,&quot;href&quot;:&quot;drugs/drug_rezafungin_acetate/&quot;},{&quot;label&quot;:&quot;Roepcke_2023 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# rezafungin acetate — `RezafunginAcetate_Roepcke2023_reference`

> ## <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span>

> The covariate scenarios were not simulated; model_quarantined: peripheral parameter(s) of a multi-compartment model left to base-class default: Vdp (+1 more).

<div class="pk-model-meta" hidden drug="rezafungin acetate" model-id="RezafunginAcetate_Roepcke2023_reference" status="model_quarantined" stale="false" population="healthy volunteers and patients with candidemia/invasive candidiasis" measured-compound="rezafungin" parameterization="mechanistic" topology="2C"></div>

## Citation
Roepcke S, Passarell J, Walker H, Flanagan S. Population pharmacokinetic modeling and target attainment analyses of rezafungin for the treatment of candidemia and invasive candidiasis. Antimicrobial agents and chemotherapy 67(12):e0091623 (2023).
  ·  DOI: [10.1128/aac.00916-23](https://doi.org/10.1128/aac.00916-23)

## Population and dosing

**Population:** healthy volunteers and patients with candidemia/invasive candidiasis · condition candidemia and invasive candidiasis · age group adult · n = 277.

**Dosing:** 50, 1400 mg, iv, multiple.

## Model

**Structure:** 2-compartment, IV mammillary model — template `PK_2C`.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted, plus 6 covariate effects.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_rezafungin v1_rezafungin q_rezafungin v_rezafungin q3_rezafungin theta_q32_category_rezafungin theta_q319_weight_power_rezafungin theta_q319_weight_power_rezafungin_2 theta_v1_category_rezafungin theta_q319_weight_power_rezafungin_3 theta_q319_weight_power_rezafungin_4"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| CL | CL | 0.328 | L/h | 13.7 |
| V1 | V1 | 17.7 | L | 14.7 |
| Q2 | Q | 0.236 | L/h |  |
| V23 | V | 19.1 | L | 18.9 |
| Q3 | Q3 | 12.4 | L/h |  |
| theta_q32_category | theta_q32_category | 9.25 |  |  |
| theta_q319_weight_power | theta_q319_weight_power | 16.4 |  |  |
| theta_q319_weight_power | theta_q319_weight_power | 9.47 |  |  |
| theta_v1_category | theta_v1_category | 18.1 |  |  |
| theta_q319_weight_power | theta_q319_weight_power | 11.4 |  |  |
| theta_q319_weight_power | theta_q319_weight_power | 14.9 |  |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_rezafungin_acetate/RezafunginAcetate_Roepcke2023_reference/RezafunginAcetate_Roepcke2023_reference_provenance.json" list="off"></dbs-provenance></details>

## Caveats

- Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange" title="covariates_not_exercised: Reference-individual predictions reproduce the source; covariate scenarios were not evaluated.">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.368). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The covariate scenarios were not simulated; model_quarantined: peripheral parameter(s) of a multi-compartment model left to base-class default: Vdp (+1 more).**

The base model was simulated, not the covariate effects the record defines. Extracted — rezafungin acetate: CL 0.328 L/h, V1 17.7 L, Q 0.236 L/h, V 19.1 L, Q3 12.4 L/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has rezafungin, the second reading rezafungin_acetate; it also differs on 11 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| CL | `Q22` · CL | 0.328 | L/h | 9.111e-08 | m3/s | L/h | 13.7 | exact (1) | T2:row2:col2, T2:row2:col3, T2:row2:col5 |
| V1 | `Q63` · V1 | 17.7 | L | 0.0177 | m3 | L | 14.7 | exact (1) | T2:row5:col2, T2:row5:col3, T2:row5:col5 |
| Q2 | `Q30` · Q | 0.236 | L/h | 6.556e-08 | m3/s | L/h |  | special_case (0.95) | T2:row8:col1, T2:row8:col2, T2:row8:col3 |
| V23 | `Q61` · V | 19.1 | L | 0.0191 | m3 | L | 18.9 | llm (0.6) | T2:row9:col2, T2:row9:col3, T2:row9:col5 |
| Q3 | `Q308` · Q3 | 12.4 | L/h | 3.444e-06 | m3/s | L/h |  | exact (1) | T2:row12:col1, T2:row12:col2, T2:row12:col3 |
| theta_q32_category | `Q900` · theta_q32_category | 9.25 |  |  |  |  |  |  | T2:row3:col1, T2:row3:col2 |
| theta_q319_weight_power | `Q900` · theta_q319_weight_power | 16.4 |  |  |  |  |  |  | T2:row4:col1, T2:row4:col2 |
| theta_q319_weight_power | `Q900` · theta_q319_weight_power | 9.47 |  |  |  |  |  |  | T2:row6:col1, T2:row6:col2 |
| theta_v1_category | `Q900` · theta_v1_category | 18.1 |  |  |  |  |  |  | T2:row7:col1, T2:row7:col2 |
| theta_q319_weight_power | `Q900` · theta_q319_weight_power | 11.4 |  |  |  |  |  |  | T2:row10:col1, T2:row10:col2 |
| theta_q319_weight_power | `Q900` · theta_q319_weight_power | 14.9 |  |  |  |  |  |  | T2:row11:col1, T2:row11:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Minimum value of the objective function = 2067.21' — extend the ontology if this is a real PK parameter (source ['T2:row17:col1', 'T2:row17:col2', 'T2:row17:col3', 'T2:row17:col4', 'T2:row17:col5'])
- covariate effect for Q32 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q319 has no base parameter row (kept as unattached equation-variable)
- implicit units: 'CL' → L/h (from the popPK convention: "The paper text identifies the parameter as 'clearance (CL)' in a three-compartment model with body surface area (BSA) as")
- implicit units: 'V1' → L (from the popPK convention: "The paper text identifies the parameter as 'central volume (V1)'. The paper does not explicitly state the unit in the pr")
- implicit units: 'Q2' → L/h (from the popPK convention: "The paper text identifies the parameter as 'intercompartmental clearance 1' (Q2). The paper does not explicitly state th")
- implicit units: 'V23' → L (from the popPK convention: "The paper text identifies the parameter as 'peripheral volume (V23)'. The paper does not explicitly state the unit in th")
- implicit units: 'Q3' → L/h (from the popPK convention: "The paper text identifies the parameter as 'intercompartmental clearance 2' (Q3). The paper does not explicitly state th")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=rezafungin
- structure disagreement: deterministic 2C vs LLM 3C — review compartment count
- review gap-fill skipped: this record measures 'rezafungin', not rezafungin_acetate — the review values are the parent's

**Extraction notes:**
- unparsed cell T2:row2:col4 = '30.5%CV'
- unparsed cell T2:row5:col4 = '37.6%CV'
- unparsed cell T2:row9:col1 = 'Peripheral volume 1 and 2 (L)'
- unparsed cell T2:row9:col4 = '29.3%CV'
- unparsed cell T2:row13:col1 = 'cov(IIV in V1, IIV in CL)'
- unparsed cell T2:row13:col2 = '0.0560b'
- unparsed cell T2:row14:col1 = 'cov(IIV in V23, IIV in CL)'
- unparsed cell T2:row14:col2 = '0.0619c'
- unparsed cell T2:row15:col1 = 'cov(IIV in V23, IIV in V1)'
- unparsed cell T2:row15:col2 = '0.0373d'
- unparsed cell T2:row16:col4 = '9.74%CV'
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.368 (7/19 fields) | 12 |

<details><summary>12 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl].rse_percent` | 13.7 |  | mismatch |
| `gpt-oss-120b` | `parameters[cl].value` | 2.77 | 13.7 | mismatch |
| `gpt-oss-120b` | `parameters[q2].rse_percent` |  | 5.38 | mismatch |
| `gpt-oss-120b` | `parameters[q2].value` | 5.38 | 0.236 | mismatch |
| `gpt-oss-120b` | `parameters[q3].rse_percent` |  | 4.37 | mismatch |
| `gpt-oss-120b` | `parameters[q3].value` | 4.37 | 12.4 | mismatch |
| `gpt-oss-120b` | `parameters[v1].parameter_id` | Q61 | Q63 | mismatch |
| `gpt-oss-120b` | `parameters[v1].rse_percent` | 14.7 |  | mismatch |
| `gpt-oss-120b` | `parameters[v1].value` | 3.96 | 14.7 | mismatch |
| `gpt-oss-120b` | `parameters[v23]` |  | 18.9 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | rezafungin | rezafungin_acetate | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | rezafungin | rezafungin_acetate | mismatch |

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
| C2_reference | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['T2:row2:col2', 'T2:row2:col3', 'T2:row2:col5'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['T2:row8:col1', 'T2:row8:col2', 'T2:row8:col3'] |
| C5_dimension_Q308 | pass | [length] ** 3 / [time] |  | ['T2:row12:col1', 'T2:row12:col2', 'T2:row12:col3'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['T2:row9:col2', 'T2:row9:col3', 'T2:row9:col5'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['T2:row5:col2', 'T2:row5:col3', 'T2:row5:col5'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.328 | ['T2:row2:col2', 'T2:row2:col3', 'T2:row2:col5'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.328 L/h | ['T2:row2:col2', 'T2:row2:col3', 'T2:row2:col5'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 19.1 L | ['T2:row9:col2', 'T2:row9:col3', 'T2:row9:col5'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 17.7 L | ['T2:row5:col2', 'T2:row5:col3', 'T2:row5:col5'] |

**Reviewer per-scenario checks:**

| check | scenario | status | expected | obtained | note |
|---|---|---|---|---|---|
| T2_covariates_not_exercised | (all) | fail |  |  | record has covariate_effects but the engineer simulated only the reference individual — covariate scenarios were not exercised |
| T0_analyte_identity |  | pass |  |  | V/CL labels are the drug's (or a metabolite's), no biomarker signal |
| T3_output_variable |  | pass | C_central (measured=rezafungin) | central.C | output must be the measured/analyte compartment |
| T3_param_coverage |  | pass | 4 scholar param(s) emitted or defaulted | 4 covered | all structural parameters accounted for |
| T3_topology_template |  | pass | 2C → PK_2C* | PK_2C | engineer template must match the scholar topology |
| T6_deviations |  | fail |  | defaulted_parameters: not acceptable | LLM adjudication → deterministic rule |
| X1_cross_check |  | skipped |  |  | no second reading of this record |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th><th>consistency</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td><td></td></tr>
</tbody></table>
<p>No model archives available.</p>
</div></div>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brezafungin_acetate%5D%20RezafunginAcetate_Roepcke2023_reference&amp;body=Drug%3A%20rezafungin_acetate%0ARecord%3A%20RezafunginAcetate_Roepcke2023_reference%0APaper%3A%20Roepcke_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_rezafungin_acetate%2FRezafunginAcetate_Roepcke2023_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-07 12:58 UTC</sub>
