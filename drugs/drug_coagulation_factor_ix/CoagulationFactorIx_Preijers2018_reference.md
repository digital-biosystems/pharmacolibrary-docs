<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;B02B&quot;,&quot;href&quot;:&quot;atc/B02B.md&quot;},{&quot;label&quot;:&quot;coagulation factor IX&quot;,&quot;href&quot;:&quot;drugs/drug_coagulation_factor_ix/&quot;},{&quot;label&quot;:&quot;Preijers_2018 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# coagulation factor IX — `CoagulationFactorIx_Preijers2018_reference`

> ## <span class="pk-badge pk-badge--orange">Needs review</span>

> The clearance plausibility check could not be computed.

<div class="pk-model-meta" hidden drug="coagulation factor IX" model-id="CoagulationFactorIx_Preijers2018_reference" status="needs_review" stale="false" population="hemophilia B patients undergoing surgery" measured-compound="factor IX" parameterization="mechanistic" topology="2C"></div>

## Citation
Preijers T, Hazendonk HCAM, Liesner R, Chowdary P, Driessens MHE, Hart D et al. Population pharmacokinetics of factor IX in hemophilia B patients undergoing surgery. Journal of thrombosis and haemostasis : JTH 16(11):2196–2207 (2018).
  ·  DOI: [10.1111/jth.14292](https://doi.org/10.1111/jth.14292)

## Population and dosing

**Population:** hemophilia B patients undergoing surgery · condition hemophilia B · age group mixed.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Needs review": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_factor_ix v1_factor_ix q_factor_ix v2_factor_ix q3_factor_ix v3_factor_ix"></div>

| label | parameter | value | unit |
|---|---|---|---|
| clearance | CL | 284 | L/h |
| V1 | V1 | 5450 | mL70 kg-1 |
| Q2 | Q | 110 | L/h |
| V2 | V2 | 4800 | mL70 kg-1 |
| Q3 | Q3 | 1610 | L/h |
| V3 | V3 | 2040 | mL70 kg-1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_coagulation_factor_ix/CoagulationFactorIx_Preijers2018_reference/CoagulationFactorIx_Preijers2018_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--orange">Needs review</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.188). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The clearance plausibility check could not be computed.**

The check had no reference to compare the clearance against, so the value is unverified rather than shown to be wrong. None of the extracted parameters is coagulation factor ix's own; they describe factor IX. Extracted — factor IX: CL 284 L/h, V1 5.45e+03 mL70 kg-1, Q 110 L/h, V2 4.8e+03 mL70 kg-1, Q3 1.61e+03 L/h, V3 2.04e+03 mL70 kg-1.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has factor IX, the second reading FIX concentrate; it also differs on 12 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by rule template (no LLM)</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| clearance | `Q22` · CL | 284 | L/h | 7.889e-05 | m3/s | L/h | exact (1) | Preijers_2018:abstract |
| V1 | `Q63` · V1 | 5450 | mL70 kg-1 | 0.3815 | m3 | ml/kg | exact (1) | Preijers_2018:abstract, Preijers_2018:abstract, Preijers_2018:abstract, Preijers_2018:abstract |
| Q2 | `Q30` · Q | 110 | L/h | 3.056e-05 | m3/s | L/h | special_case (0.95) | Preijers_2018:abstract |
| V2 | `Q64` · V2 | 4800 | mL70 kg-1 | 0.336 | m3 | ml/kg | exact (1) | Preijers_2018:abstract |
| Q3 | `Q308` · Q3 | 1610 | L/h | 0.0004472 | m3/s | L/h | exact (1) | Preijers_2018:abstract |
| V3 | `Q77` · V3 | 2040 | mL70 kg-1 | 0.1428 | m3 | ml/kg | exact (1) | Preijers_2018:abstract |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_unknown: 'mL h-170 kg-1' (CL)
- dropped duplicate Q22 ('CL', value 284) — already have one for this compound
- unit_dimension_unknown: 'mL h-170 kg-1' (Q)
- unit_dimension_unknown: 'mL h-170 kg-1' (Q3)
- implicit units: 'clearance' → L/h (from the popPK convention: 'Clearance is conventionally expressed in L/h in population PK; the magnitude 284 is consistent with this unit.')
- implicit units: 'Q2' → L/h (from the popPK convention: 'Intercompartmental clearance is conventionally expressed in L/h; the magnitude 110 is consistent with this unit.')
- implicit units: 'Q3' → L/h (from the popPK convention: 'Intercompartmental clearance is conventionally expressed in L/h; the magnitude 1610 is consistent with this unit.')
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=factor IX
- structure disagreement: deterministic 2C vs LLM 3C — review compartment count
- molar mass: no plausible PubChem entry for 'factor IX' ('factor IX') — left in mass units
- molar mass: none found for 'coagulation_factor_ix' — its concentrations stay mass-only
- molar mass: none found for 'factor IX' — its concentrations stay mass-only
- abstract-only: no full text was available, so these values were read from the abstract's prose — reported summary statistics, not a fitted model
- review gap-fill skipped: this record measures 'factor IX', not coagulation_factor_ix — the review values are the parent's

**Extraction notes:**
- no GROBID TEI available — transcribed from abstract in Preijers_2018_metadata.yaml (12 record(s)); values are summary statistics, not a fitted model

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.188 (3/16 fields) | 13 |

<details><summary>13 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[cl]` |  | 284 | only_one_extracted |
| `gpt-oss-120b` | `parameters[clearance]` | 284 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[q2]` |  | 110 | only_one_extracted |
| `gpt-oss-120b` | `parameters[q2]` | 110 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[q3]` |  | 1610 | only_one_extracted |
| `gpt-oss-120b` | `parameters[q3]` | 1610 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v1]` |  | 5450 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v1]` | 5450 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v2]` |  | 4800 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v2]` | 4800 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[v3]` |  | 2040 | only_one_extracted |
| `gpt-oss-120b` | `parameters[v3]` | 2040 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | factor IX | FIX concentrate | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 6 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Preijers_2018:abstract'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Preijers_2018:abstract'] |
| C5_dimension_Q308 | pass | [length] ** 3 / [time] |  | ['Preijers_2018:abstract'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Preijers_2018:abstract', 'Preijers_2018:abstract', 'Preijers_2018:abstract', 'Preijers_2018:abstract'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Preijers_2018:abstract'] |
| C5_dimension_Q77 | pass | [length] ** 3 |  | ['Preijers_2018:abstract'] |
| C6_cl_magnitude | fail | &lt;= 90.0 L/h | 284 | ['Preijers_2018:abstract'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 284 L/h | ['Preijers_2018:abstract'] |
| C9_phys_window_Q63 | pass | volume within physiological range | 382 L | ['Preijers_2018:abstract', 'Preijers_2018:abstract', 'Preijers_2018:abstract', 'Preijers_2018:abstract'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 336 L | ['Preijers_2018:abstract'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bcoagulation_factor_ix%5D%20CoagulationFactorIx_Preijers2018_reference&amp;body=Drug%3A%20coagulation_factor_ix%0ARecord%3A%20CoagulationFactorIx_Preijers2018_reference%0APaper%3A%20Preijers_2018%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_coagulation_factor_ix%2FCoagulationFactorIx_Preijers2018_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-10-05 17:40 UTC</sub>
