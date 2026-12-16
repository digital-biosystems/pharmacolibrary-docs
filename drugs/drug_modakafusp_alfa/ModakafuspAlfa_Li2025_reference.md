<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Modakafusp alfa&quot;,&quot;href&quot;:&quot;drugs/drug_modakafusp_alfa/&quot;},{&quot;label&quot;:&quot;Li_2025 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Modakafusp alfa — `ModakafuspAlfa_Li2025_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Modakafusp alfa" model-id="ModakafuspAlfa_Li2025_reference" status="needs_review" stale="false" population="patients with relapsed or refractory multiple myeloma" measured-compound="modakafusp alfa" parameterization="mechanistic" topology="1C"></div>

## Citation
Li C, Santulli A, Van Wart S, Yang L, Suryanarayan K, Cook SF et al. Population Pharmacokinetic and Pharmacokinetic-Pharmacodynamic Modeling of Serum M-Protein Response for Modakafusp Alfa in a Phase 1/2 Study of Patients With Relapsed or Refractory Multiple Myeloma. Clinical and translational science 18(7):e70296 (2025).
  ·  DOI: [10.1111/cts.70296](https://doi.org/10.1111/cts.70296)

## Population and dosing

**Population:** patients with relapsed or refractory multiple myeloma · age group adult.

**Dosing:** 0.07, 0.7, 7, 14, 21, 28, 52.5, 105, 210, 420 mg, iv, multiple.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted, plus 2 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kel_modakafusp_alfa cl_modakafusp_alfa vss_modakafusp_alfa q_modakafusp_alfa v2_modakafusp_alfa kon_modakafusp_alfa koff_modakafusp_alfa theta_q319_weight_power_modakafusp_alfa theta_q333_ada_power_modakafusp_alfa"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| kg (week−1) | kel | 0.0303 | week−1 | 18.5 |  |
| CL (L/day) | CL | 0.0553 | L/day | 8.97 | 0.307 (85.1% RSE) |
| Vc (L) coefficient for a typical 80.8 kg patient b | Vss | 5.08 | L | 6.44 |  |
| Q (L/day) | Q | 0.137 | L/day | 16.4 |  |
| Vp (L) | V2 | 4.01 | L | 16.7 | 1.04 (36.9% RSE) |
| kon,ADA (nM−1·h−1) | kon | 3.6 | nM−1·h−1 |  |  |
| koff,ADA,max (h−1) when ADA titer = 0 d | koff | 3600.0 | h−1 |  |  |
| theta_q319_weight_power | theta_q319_weight_power | 0.509 |  | 30.4 |  |
| theta_q333_ada_power | theta_q333_ada_power | 0.412 |  | 4.29 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_modakafusp_alfa/ModakafuspAlfa_Li2025_reference/ModakafuspAlfa_Li2025_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.952). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on `parameters[vc (l) coefficient for a typical 80.8 kg patient b].parameter_id`: this record has Q65, the second reading Q63. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| kg (week−1) | `Q47` · kel | 0.0303 | week−1 | 5.01e-08 | 1/s | 1/week | 18.5 | llm (0.6) | cts70296-tbl-0003:row3:col1 |  |
| CL (L/day) | `Q22` · CL | 0.0553 | L/day | 6.4e-10 | m3/s | l/d | 8.97 | exact (1) | Li_2025_table_2:row0:col1 | 0.307 (85.1% RSE) |
| Vc (L) coefficient for a typical 80.8 kg patient b | `Q65` · Vss | 5.08 | L | 0.00508 | m3 | l | 6.44 | llm_corrected (0.6) | Li_2025_table_2:row1:col1 |  |
| Q (L/day) | `Q30` · Q | 0.137 | L/day | 1.586e-09 | m3/s | l/d | 16.4 | exact (1) | Li_2025_table_2:row3:col1 |  |
| Vp (L) | `Q64` · V2 | 4.01 | L | 0.00401 | m3 | l | 16.7 | exact (1) | Li_2025_table_2:row4:col1 | 1.04 (36.9% RSE) |
| kon,ADA (nM−1·h−1) | `Q329` · kon | 3.6 | nM−1·h−1 |  |  | (l·nM)/h |  | llm_confirmed (0.6) | Li_2025_table_2:row9:col1 |  |
| koff,ADA,max (h−1) when ADA titer = 0 d | `Q330` · koff | 3600.0 | h−1 | 1 | 1/s | 1/h |  | llm_confirmed (0.6) | Li_2025_table_2:row10:col1 |  |
| theta_q319_weight_power | `Q900` · theta_q319_weight_power | 0.509 |  |  |  |  | 30.4 |  | Li_2025_table_2:row2:col1 |  |
| theta_q333_ada_power | `Q900` · theta_q333_ada_power | 0.412 |  |  |  |  | 4.29 |  | Li_2025_table_2:row8:col1 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'MP0 (g/L) coefficient for' — extend the ontology if this is a real PK parameter (source ['cts70296-tbl-0003:row1:col1'])
- dropped unlinked row (NIL): 'ALB0 effect coefficient on MP0 a' — extend the ontology if this is a real PK parameter (source ['cts70296-tbl-0003:row2:col1'])
- dropped duplicate Q47 ('kr (week−1)', value '0.0568') — already have one for this compound
- dropped PD-category row 'EC50 (ng/mL, unbound drug driver)' → Q321 (EC50, category G11) — pharmacodynamic parameters belong to scholarpd, not the PK model (source ['cts70296-tbl-0003:row5:col1'])
- unit_dimension_mismatch: 'kkill,max (week−1)' → Q3 (unit '1 / [time]' vs ontology '[length] ** 3 / [time] / [mass]') — route to review
- 'kkill,max (week−1)' left out of the parameters: its unit 'week−1' cannot be Q3 (CLint) — see dimension_conflicts
- unit_dimension_mismatch: 'Vmax (nmol/h)' → Q66 (unit '[substance] / [time]' vs ontology '[mass] / [time]') — route to review
- 'Vmax (nmol/h)' left out of the parameters: its unit 'nmol/h' cannot be Q66 (Vmax) — see dimension_conflicts
- unit_dimension_mismatch: 'KM (nM)' → Q1 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- 'KM (nM)' left out of the parameters: its unit 'nM' cannot be Q1 (Km) — see dimension_conflicts
- unit_dimension_mismatch: 'Rtot,ADA coefficient for ADA titer of 81 (nM) c' → Q333 (unit '[substance] / [length] ** 3' vs ontology '[mass] / [length] ** 3') — route to review
- 'Rtot,ADA coefficient for ADA titer of 81 (nM) c' left out of the parameters: its unit 'nM' cannot be Q333 (Rtot) — see dimension_conflicts
- unit_dimension_unknown: 'nM−1·h−1' (kon)
- dropped duplicate Q330 ('koff,ADA,min (h−1) when ADA titer approaches ∞', value '0.036') — already have one for this compound
- dropped duplicate Q47 ('kel,ADA (h−1)', value '0.210') — already have one for this compound
- dropped duplicate Q47 ('kdec', value '0.0275') — already have one for this compound
- NIL: refused to back-fill base 'omega_cov' from footnote/prose loose number None (source ['cts70296-tbl-0003:footnote']); the table cell was unparseable — needs review
- covariate effect for Q319 has no base parameter row (kept as unattached equation-variable)
- covariate effect for Q333 has no base parameter row (kept as unattached equation-variable)
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=modakafusp alfa
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- model equation 'TVVcL = 5.08*(Weight/80)^0.5' not bound — neither LHS nor base term 'Weight' linked to an ontology parameter
- status held at "Needs review" — not promoted
- molar mass: none found for 'modakafusp_alfa' — its concentrations stay mass-only
- molar mass: none found for 'modakafusp alfa' — its concentrations stay mass-only

**Extraction notes:**
- table cts70296-tbl-0003: unbound_uncertainty
- table cts70296-tbl-0003: unparsed_numeric_cell
- companion parameter table 2 transcribed (39 record(s))
- LLM selected parameter table(s) 2, 3
- captured model equation TVVcL = 5.08*(Weight/80)^0.5

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.952 (20/21 fields) | 1 |

<details><summary>1 field discrepancy</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[vc (l) coefficient for a typical 80.8 kg patient b].parameter_id` | Q65 | Q63 | mismatch |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Li_2025_table_2:row0:col1'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Li_2025_table_2:row3:col1'] |
| C5_dimension_Q330 | pass | 1 / [time] |  | ['Li_2025_table_2:row10:col1'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['cts70296-tbl-0003:row3:col1'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Li_2025_table_2:row4:col1'] |
| C5_dimension_Q65 | pass | [length] ** 3 |  | ['Li_2025_table_2:row1:col1'] |
| C5_unit_missing_Q329 | fail | [length] ** 3 / [time] / [mass] | nM−1·h−1 | ['Li_2025_table_2:row9:col1'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.0553 | ['Li_2025_table_2:row0:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 0.0023 L/h | ['Li_2025_table_2:row0:col1'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 4.01 L | ['Li_2025_table_2:row4:col1'] |
| C9_phys_window_Q65 | pass | volume within physiological range | 5.08 L | ['Li_2025_table_2:row1:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmodakafusp_alfa%5D%20ModakafuspAlfa_Li2025_reference&amp;body=Drug%3A%20modakafusp_alfa%0ARecord%3A%20ModakafuspAlfa_Li2025_reference%0APaper%3A%20Li_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_modakafusp_alfa%2FModakafuspAlfa_Li2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-13 04:49 UTC</sub>
