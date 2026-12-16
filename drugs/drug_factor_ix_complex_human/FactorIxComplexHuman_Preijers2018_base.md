<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Factor IX Complex (Human)&quot;,&quot;href&quot;:&quot;drugs/drug_factor_ix_complex_human/&quot;},{&quot;label&quot;:&quot;Preijers_2018 \u00b7 base&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Factor IX Complex (Human) — `FactorIxComplexHuman_Preijers2018_base`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Factor IX Complex (Human)" model-id="FactorIxComplexHuman_Preijers2018_base" status="needs_review" stale="false" population="hemophilia B patients undergoing surgery" measured-compound="factor_ix_complex_human" parameterization="mechanistic" topology="2C"></div>

## Citation
Preijers T, Hazendonk HCAM, Liesner R, Chowdary P, Driessens MHE, Hart D et al. Population pharmacokinetics of factor IX in hemophilia B patients undergoing surgery. Journal of thrombosis and haemostasis : JTH 16(11):2196–2207 (2018).
  ·  DOI: [10.1111/jth.14292](https://doi.org/10.1111/jth.14292)

## Population and dosing

**Population:** hemophilia B patients undergoing surgery · condition hemophilia B · age group mixed · n = 118.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="v1_factor_ix_complex_human q2_factor_ix_complex_human v2_factor_ix_complex_human q3_factor_ix_complex_human v3_factor_ix_complex_human"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Volume of central compartment (V1; mL 70 kg-1) | V1 | 5370 | mL/70 kg |
| Distribution clearance to compartment 2 (Q2; mL h-1 70 kg-1) | Q2 | 112 | mL/h/70 kg |
| Volume of compartment 2 (V2; mL 70 kg-1) | V2 | 4720 | mL/70 kg |
| Distribution clearance to compartment 3 (Q3; mL h-1 70 kg-1) | Q3 | 2210 | mL/h/70 kg |
| Volume of compartment 3 (V3; mL 70 kg-1) | V3 | 2160 | mL/70 kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_factor_ix_complex_human/FactorIxComplexHuman_Preijers2018_base/FactorIxComplexHuman_Preijers2018_base_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.7). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has factor_ix_complex_human, the second reading factor IX; it also differs on 2 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Volume of central compartment (V1; mL 70 kg-1) | `Q63` · V1 | 5370 | mL/70 kg | 0.00537 | m3 | L | boundary_compartment (0.9) | Preijers_2018_table_p6_1:row1:col1, Preijers_2018_table_p6_1:row1:col2 |
| Distribution clearance to compartment 2 (Q2; mL h-1 70 kg-1) | `Q99` · Q2 | 112 | mL/h/70 kg | 3.111e-08 | m3/s | L/h | llm_corrected (0.6) | Preijers_2018_table_p6_1:row2:col1, Preijers_2018_table_p6_1:row2:col2 |
| Volume of compartment 2 (V2; mL 70 kg-1) | `Q64` · V2 | 4720 | mL/70 kg | 0.00472 | m3 | L | llm_corrected (0.6) | Preijers_2018_table_p6_1:row3:col1, Preijers_2018_table_p6_1:row3:col2 |
| Distribution clearance to compartment 3 (Q3; mL h-1 70 kg-1) | `Q308` · Q3 | 2210 | mL/h/70 kg | 6.139e-07 | m3/s | L/h | llm_corrected (0.6) | Preijers_2018_table_p6_1:row4:col1, Preijers_2018_table_p6_1:row4:col2 |
| Volume of compartment 3 (V3; mL 70 kg-1) | `Q77` · V3 | 2160 | mL/70 kg | 0.00216 | m3 | L | llm_corrected (0.6) | Preijers_2018_table_p6_1:row5:col1, Preijers_2018_table_p6_1:row5:col2 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'IIV on CL' routed out of structural estimates ('Inter-individual variability (%CV)')
- table section iiv: 'IIV on V1' routed out of structural estimates ('Inter-individual variability (%CV)')
- table section iiv: 'Correlation between CL and V1 (%)' routed out of structural estimates ('Inter-individual variability (%CV)')
- table section iiv: 'IIV on virtual dose' routed out of structural estimates ('Inter-individual variability (%CV)')
- table section iov: 'IOV on virtual dose' routed out of structural estimates ('Inter-occasion variability (%CV)')
- table section residual_error: 'Proportional residual error (%CV)' routed out of structural estimates ('Residual variability')
- unit_dimension_mismatch: 'Clearance (CL; mL h-1 70 kg-1)' → Q22 (unit '[length] ** 6 / [time]' vs ontology '[length] ** 3 / [time]') — route to review
- 'Clearance (CL; mL h-1 70 kg-1)' left out of the parameters: its unit 'CL; mL h-1 70 kg-1' cannot be Q22 (CL) — see dimension_conflicts
- unit_dimension_unknown: 'V1; mL 70 kg-1' (V1)
- unit_dimension_unknown: 'Q2; mL h-1 70 kg-1' (Q2)
- unit_dimension_unknown: 'V2; mL 70 kg-1' (V2)
- unit_dimension_unknown: 'Q3; mL h-1 70 kg-1' (Q3)
- unit_dimension_unknown: 'V3; mL 70 kg-1' (V3)
- dropped unlinked row (NIL): 'Virtual dose' — extend the ontology if this is a real PK parameter (source ['Preijers_2018_table_p6_1:row6:col1', 'Preijers_2018_table_p6_1:row6:col2'])
- routed 'Condition number' → Q315 (sigma) to residual_error — variability estimate, not a structural parameter
- implicit units: 'Volume of central compartment (V1; mL 70 kg-1)' → mL/70 kg (from the paper text: "The 'Essentials' section states 'Population PK parameter values for clearance and V1 were 284 mL h À1 70 kg À1 and 5450 ")
- implicit units: 'Distribution clearance to compartment 2 (Q2; mL h-1 70 kg-1)' → mL/h/70 kg (from the popPK convention: "The paper states in the 'Essentials' and Results sections that Clearance (CL) is in 'mL h À1 70 kg À1'. Intercompartment")
- implicit units: 'Volume of compartment 2 (V2; mL 70 kg-1)' → mL/70 kg (from the popPK convention: "V2 is a volume of distribution (peripheral compartment). The paper explicitly defines V1 (central volume) as 'mL70 kg À1")
- implicit units: 'Distribution clearance to compartment 3 (Q3; mL h-1 70 kg-1)' → mL/h/70 kg (from the popPK convention: 'Q3 is an intercompartmental clearance. Like Q2 and CL, its unit is volume/time per standard weight. The paper defines CL')
- implicit units: 'Volume of compartment 3 (V3; mL 70 kg-1)' → mL/70 kg (from the popPK convention: "V3 is a volume of distribution (second peripheral compartment). The paper explicitly defines V1 as 'mL70 kg À1'. By conv")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=factor_ix_complex_human
- structure disagreement: deterministic 2C vs LLM 3C — review compartment count
- model-stage split: 'structural model' is the base model of Preijers_2018 (paper reports 2 stages: final model, structural model); same population, different model-building step
- molar mass: none found for 'factor_ix_complex_human' — its concentrations stay mass-only

**Extraction notes:**
- table Preijers_2018_table_p6_1: ambiguous_uncertainty_binding
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.7 (7/10 fields) | 3 |

<details><summary>3 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[virtual dose]` |  | 0.998 | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | factor_ix_complex_human | factor IX | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | factor_ix_complex_human | factor IX | mismatch |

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
| C0c_disposition_complete | fail |  |  |  |
| C5_dimension_Q308 | pass | [length] ** 3 / [time] |  | ['Preijers_2018_table_p6_1:row4:col1', 'Preijers_2018_table_p6_1:row4:col2'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Preijers_2018_table_p6_1:row1:col1', 'Preijers_2018_table_p6_1:row1:col2'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Preijers_2018_table_p6_1:row3:col1', 'Preijers_2018_table_p6_1:row3:col2'] |
| C5_dimension_Q77 | pass | [length] ** 3 |  | ['Preijers_2018_table_p6_1:row5:col1', 'Preijers_2018_table_p6_1:row5:col2'] |
| C5_dimension_Q99 | pass | [length] ** 3 / [time] |  | ['Preijers_2018_table_p6_1:row2:col1', 'Preijers_2018_table_p6_1:row2:col2'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q63 | pass | volume within physiological range | 5.37 L | ['Preijers_2018_table_p6_1:row1:col1', 'Preijers_2018_table_p6_1:row1:col2'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 4.72 L | ['Preijers_2018_table_p6_1:row3:col1', 'Preijers_2018_table_p6_1:row3:col2'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfactor_ix_complex_human%5D%20FactorIxComplexHuman_Preijers2018_base&amp;body=Drug%3A%20factor_ix_complex_human%0ARecord%3A%20FactorIxComplexHuman_Preijers2018_base%0APaper%3A%20Preijers_2018%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_factor_ix_complex_human%2FFactorIxComplexHuman_Preijers2018_base%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-13 01:43 UTC</sub>
