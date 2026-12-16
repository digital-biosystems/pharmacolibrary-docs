<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;RLYB212&quot;,&quot;href&quot;:&quot;drugs/drug_rlyb212/&quot;},{&quot;label&quot;:&quot;Moc_2024 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# RLYB212 — `Rlyb212_Moc2024_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="RLYB212" model-id="Rlyb212_Moc2024_reference" status="needs_review" stale="false" population="HPA-1b/b volunteers" measured-compound="RLYB212" parameterization="apparent" topology="2C"></div>

## Citation
Moc Willeford C, Shetty K, Sheridan D, Engler F. Informing pregnancy dose via target-mediated drug disposition modeling and simulations for a recombinant human monoclonal antibody. CPT: pharmacometrics & systems pharmacology 13(11):2002-2015 (2024).
  ·  DOI: [10.1002/psp4.13250](https://doi.org/10.1002/psp4.13250)

## Population and dosing

**Population:** HPA-1b/b volunteers · condition healthy · age group adult.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** CL/F, Q/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_rlyb212 v1_f_rlyb212 cl_f_rlyb212 q_f_rlyb212 v2_f_rlyb212 q_rlyb212 v3_rlyb212 koff_rlyb212"></div>

| label | parameter | value | unit | RSE% |
|---|---|---|---|---|
| ka | kabs | 0.0058 | 1/h | 0.05 |
| Central V (V1)/F | V1/F | 4.61 | L | 0.4 |
| CL/F | CL/F | 0.0119 | L/h | 0.3 |
| Q/F | Q/F | 0.693 | L/h | 3.8 |
| Peripheral V (V2)/F | V2/F | 5.61 | L | 0.06 |
| QP | Q | 2.45 | L/h | 1.7 |
| Peripheral V (V3) | V3 | 0.523 | L | 2.6 |
| koff | koff | 0.0001 | 1/h |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_rlyb212/Rlyb212_Moc2024_reference/Rlyb212_Moc2024_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.9). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the links between molecules: this record has none, the second reading rlyb212 → hpa-1a-positive platelets (interconversion); it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source |
|---|---|---|---|---|---|---|---|---|---|
| ka | `Q49` · kabs | 0.0058 | 1/h | 1.611e-06 | 1/s | 1/h | 0.05 | exact (1) | Moc_2024_table_p8_1:row0:col2 |
| Central V (V1)/F | `Q290` · V1/F | 4.61 | L | 0.00461 | m3 | l | 0.4 | llm_corrected (0.6) | Moc_2024_table_p8_1:row1:col2 |
| CL/F | `Q27` · CL/F | 0.0119 | L/h | 3.306e-09 | m3/s | l/h | 0.3 | exact (1) | Moc_2024_table_p8_1:row2:col2 |
| Q/F | `Q69` · Q/F | 0.693 | L/h | 1.925e-07 | m3/s | l/h | 3.8 | exact (1) | Moc_2024_table_p8_1:row3:col2 |
| Peripheral V (V2)/F | `Q82` · V2/F | 5.61 | L | 0.00561 | m3 | l | 0.06 | llm_corrected (0.6) | Moc_2024_table_p8_1:row4:col2 |
| QP | `Q30` · Q | 2.45 | L/h | 6.806e-07 | m3/s | l/h | 1.7 | exact (1) | Moc_2024_table_p8_1:row6:col2 |
| Peripheral V (V3) | `Q77` · V3 | 0.523 | L | 0.000523 | m3 | l | 2.6 | llm_corrected (0.6) | Moc_2024_table_p8_1:row7:col2 |
| koff | `Q330` · koff | 0.0001 | 1/h | 2.778e-08 | 1/s | 1/h |  | exact (1) | Moc_2024_table_p8_1:row9:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped PD-category row 'kdeg' → Q328 (kout, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['Moc_2024_table_p8_1:row5:col2'])
- unit_dimension_mismatch: 'kon' → Q329 (unit '[time] / [substance] / [length] ** 3' vs ontology '[length] ** 3 / [mass] / [time]') — route to review
- 'kon' left out of the parameters: its unit '1/nM × h' cannot be Q329 (kon) — see dimension_conflicts
- dropped unlinked row (NIL): 'kphagocytosis' — extend the ontology if this is a real PK parameter (source ['Moc_2024_table_p8_1:row10:col2'])
- dropped unlinked row (NIL): 'THRES' — extend the ontology if this is a real PK parameter (source ['Moc_2024_table_p8_1:row11:col2'])
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=RLYB212
- structure disagreement: deterministic 2C vs LLM 3C — review compartment count
- molar mass: none found for 'rlyb212' — its concentrations stay mass-only
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery (table 2 is not among the extracted tables)

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.9 (18/20 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [] | [['rlyb212', 'hpa-1a-positive platelets', 'interconversion']] | mismatch |
| `gpt-oss-120b` | `parameters[kphagocytosis]` |  | 0.197 | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Moc_2024_table_p8_1:row2:col2'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['Moc_2024_table_p8_1:row1:col2'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Moc_2024_table_p8_1:row6:col2'] |
| C5_dimension_Q330 | pass | 1 / [time] |  | ['Moc_2024_table_p8_1:row9:col2'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Moc_2024_table_p8_1:row0:col2'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['Moc_2024_table_p8_1:row3:col2'] |
| C5_dimension_Q77 | pass | [length] ** 3 |  | ['Moc_2024_table_p8_1:row7:col2'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['Moc_2024_table_p8_1:row4:col2'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 0.0119 L/h | ['Moc_2024_table_p8_1:row2:col2'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 4.61 L | ['Moc_2024_table_p8_1:row1:col2'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 5.61 L | ['Moc_2024_table_p8_1:row4:col2'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Model downloads

<div class="pk-models-grid"><div class="pk-models-table">
<table class="pk-models"><thead><tr><th>format</th><th>archive contents</th><th>download</th></tr></thead><tbody>
<tr><td><b>Modelica</b></td><td><code>.mo</code> + Modelica script</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>FMI 2.0 (FMU)</b></td><td><code>.fmu</code> + fmpy driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB &amp; GNU Octave</b></td><td><code>.m</code> ODE function + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>MATLAB (SimBiology)</b></td><td><code>.sbproj</code> + driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>SBML</b></td><td><code>.xml</code> (L3V2) + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>CellML</b></td><td><code>.cellml</code> + Python driver</td><td><span class="pk-missing">unavailable</span></td></tr>
<tr><td><b>nlmixr2 (R)</b></td><td>model function (typical values) + rxode2 driver</td><td><span class="pk-missing">unavailable</span></td></tr>
</tbody></table>
<p>No model archives available.</p>
</div></div>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Brlyb212%5D%20Rlyb212_Moc2024_reference&amp;body=Drug%3A%20rlyb212%0ARecord%3A%20Rlyb212_Moc2024_reference%0APaper%3A%20Moc_2024%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_rlyb212%2FRlyb212_Moc2024_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-13 18:26 UTC</sub>
