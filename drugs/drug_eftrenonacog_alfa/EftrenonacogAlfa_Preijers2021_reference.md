<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Eftrenonacog alfa&quot;,&quot;href&quot;:&quot;drugs/drug_eftrenonacog_alfa/&quot;},{&quot;label&quot;:&quot;Preijers_2021 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;EftrenonacogAlfa_Diao2014_nlmixr2lib&quot;,&quot;label&quot;:&quot;Diao_2014_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_eftrenonacog_alfa/EftrenonacogAlfa_Diao2014_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Eftrenonacog alfa — `EftrenonacogAlfa_Preijers2021_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Eftrenonacog alfa" model-id="EftrenonacogAlfa_Preijers2021_reference" status="rejected" stale="false" population="virtual severe hemophilia B patients" measured-compound="factor IX" parameterization="mechanistic" topology="2C"></div>

## Citation
Preijers T, Bukkems L, van Spengler M, Leebeek F, Cnossen M, Mathôt R. In silico comparison of pharmacokinetic properties of three extended half-life factor IX concentrates. European journal of clinical pharmacology 77(8):1193–1200 (2021).
  ·  DOI: [10.1007/s00228-021-03111-2](https://doi.org/10.1007/s00228-021-03111-2)

## Population and dosing

**Population:** virtual severe hemophilia B patients · condition hemophilia B · age group adult.

**Dosing:** 40 IU/kg, iv, multiple, every 168 h.

**Dosed compound ≠ measured compound:** dosed factor IX concentrates, measured factor IX.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 6 extracted, plus 6 covariate effects.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_factor_ix v1_factor_ix q_factor_ix v2_factor_ix q3_factor_ix v3_factor_ix bodyweight_effect_on_cl_factor_ix bodyweight_effect_on_q2_and_q3_factor_ix bodyweight_effect_on_v1_factor_ix bodyweight_effect_on_v2_factor_ix bodyweight_effect_on_v3_factor_ix weight_adjusted_dose_on_v1_factor_ix"></div>

| label | parameter | value | unit |
|---|---|---|---|
| CL (mL/h) | CL | 0.5101 | mL/h |
| V1 (mL) | V1 | 58.9213 | mL |
| Q2 (mL/h) | Q | 167 | mL/h |
| V2 (mL) | V2 | 8700 | mL |
| Q3 (mL/h) | Q3 | 3930 | mL/h |
| V3 (mL) | V3 | 3990 | mL |
| bodyweight_effect_on_cl | bodyweight_effect_on_cl | 0.436 |  |
| bodyweight_effect_on_q2_and_q3 | bodyweight_effect_on_q2_and_q3 | 0.66 |  |
| bodyweight_effect_on_v1 | bodyweight_effect_on_v1 | 0.396 |  |
| bodyweight_effect_on_v2 | bodyweight_effect_on_v2 | 0.79 |  |
| bodyweight_effect_on_v3 | bodyweight_effect_on_v3 | 0.64 |  |
| weight_adjusted_dose_on_v1 | weight_adjusted_dose_on_v1 | 0.38 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_eftrenonacog_alfa/EftrenonacogAlfa_Preijers2021_reference/EftrenonacogAlfa_Preijers2021_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.471). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has factor IX concentrates, the second reading N9-GP, rIX-FP, rFIXFc, rFIX; it also differs on 8 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| CL (mL/h) | `Q22` · CL | 0.5101 | mL/h | 1.417e-10 | m3/s | ml/h | exact (1) | Preijers_2021_table_p3_1:row0:col1, Preijers_2021_table_p3_1:row0:col2, Preijers_2021_table_p3_1:row0:col3, Preijers_2021_table_p3_1:row0:col4 |
| V1 (mL) | `Q63` · V1 | 58.9213 | mL | 5.892e-05 | m3 | ml | exact (1) | Preijers_2021_table_p3_1:row1:col1, Preijers_2021_table_p3_1:row1:col2, Preijers_2021_table_p3_1:row1:col3, Preijers_2021_table_p3_1:row1:col4 |
| Q2 (mL/h) | `Q30` · Q | 167 | mL/h | 4.639e-08 | m3/s | ml/h | special_case (0.95) | Preijers_2021_table_p3_1:row2:col2, Preijers_2021_table_p3_1:row2:col3, Preijers_2021_table_p3_1:row2:col4 |
| V2 (mL) | `Q64` · V2 | 8700 | mL | 0.0087 | m3 | ml | exact (1) | Preijers_2021_table_p3_1:row3:col2, Preijers_2021_table_p3_1:row3:col3, Preijers_2021_table_p3_1:row3:col4 |
| Q3 (mL/h) | `Q308` · Q3 | 3930 | mL/h | 1.092e-06 | m3/s | ml/h | exact (1) | Preijers_2021_table_p3_1:row4:col2, Preijers_2021_table_p3_1:row4:col4 |
| V3 (mL) | `Q77` · V3 | 3990 | mL | 0.00399 | m3 | ml | exact (1) | Preijers_2021_table_p3_1:row5:col2, Preijers_2021_table_p3_1:row5:col4 |
| bodyweight_effect_on_cl | `Q900` · bodyweight_effect_on_cl | 0.436 |  |  |  |  |  | Preijers_2021_table_p3_1:row7:col2, Preijers_2021_table_p3_1:row7:col3, Preijers_2021_table_p3_1:row7:col4 |
| bodyweight_effect_on_q2_and_q3 | `Q900` · bodyweight_effect_on_q2_and_q3 | 0.66 |  |  |  |  |  | Preijers_2021_table_p3_1:row8:col4 |
| bodyweight_effect_on_v1 | `Q900` · bodyweight_effect_on_v1 | 0.396 |  |  |  |  |  | Preijers_2021_table_p3_1:row9:col2, Preijers_2021_table_p3_1:row9:col3, Preijers_2021_table_p3_1:row9:col4 |
| bodyweight_effect_on_v2 | `Q900` · bodyweight_effect_on_v2 | 0.79 |  |  |  |  |  | Preijers_2021_table_p3_1:row10:col3, Preijers_2021_table_p3_1:row10:col4 |
| bodyweight_effect_on_v3 | `Q900` · bodyweight_effect_on_v3 | 0.64 |  |  |  |  |  | Preijers_2021_table_p3_1:row11:col4 |
| weight_adjusted_dose_on_v1 | `Q900` · weight_adjusted_dose_on_v1 | 0.38 |  |  |  |  |  | Preijers_2021_table_p3_1:row12:col3 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'IIV on CL (%)' routed out of structural estimates ('Inter-individual variability (IIV)')
- table section iiv: 'IIV on V1 (%)' routed out of structural estimates ('Inter-individual variability (IIV)')
- table section iiv: 'IIV on Q2 (%)' routed out of structural estimates ('Inter-individual variability (IIV)')
- table section iiv: 'IIV on V2 (%)' routed out of structural estimates ('Inter-individual variability (IIV)')
- table section iiv: 'IIV on V3 (%)' routed out of structural estimates ('Inter-individual variability (IIV)')
- table section iiv: 'Correlation between IIV CL and V1 (%)' routed out of structural estimates ('Inter-individual variability (IIV)')
- table section iiv: 'IOV on CL (%)' routed out of structural estimates ('Inter-individual variability (IOV)')
- table section iiv: 'IOV on V1 (%)' routed out of structural estimates ('Inter-individual variability (IOV)')
- table section residual_error: 'Additive error (IU/mL)' routed out of structural estimates ('Residual variability')
- table section residual_error: 'Proportional error (%)' routed out of structural estimates ('Residual variability')
- covariate level 'Bodyweight effect on CL' → Q900:bodyweight_effect_on_cl = 0.436 (linear_fractional on Q22)
- covariate level 'Bodyweight effect on Q2 and Q3' → Q900:bodyweight_effect_on_q2_and_q3 = 0.66 (linear_fractional on Q22)
- covariate level 'Bodyweight effect on V1' → Q900:bodyweight_effect_on_v1 = 0.396 (linear_fractional on Q22)
- covariate level 'Bodyweight effect on V2' → Q900:bodyweight_effect_on_v2 = 0.79 (linear_fractional on Q22)
- covariate level 'Bodyweight effect on V3' → Q900:bodyweight_effect_on_v3 = 0.64 (linear_fractional on Q22)
- covariate level 'Weight adjusted dose on V1' → Q900:weight_adjusted_dose_on_v1 = 0.38 (linear_fractional on Q22)
- dropped unlinked row (NIL): 'Age effect on V2 (% change with age different from 23 years)' — extend the ontology if this is a real PK parameter (source ['Preijers_2021_table_p3_1:row13:col4'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=factor IX
- structure disagreement: deterministic 2C vs LLM 3C — review compartment count
- base model from table(s) without population columns (Preijers_2021:results_prose, Preijers_2021_table_p3_1); populations n9-gp, rfix, rfixfc, rix-fp kept as separate records
- molar mass: no plausible PubChem entry for 'factor IX' ('factor IX') — left in mass units
- molar mass: none found for 'eftrenonacog_alfa' — its concentrations stay mass-only
- molar mass: none found for 'factor IX' — its concentrations stay mass-only

**Extraction notes:**
- table Preijers_2021_table_p3_1: unparsed_numeric_cell
- table Preijers_2021_table_1: unknown_column_role
- table Preijers_2021_table_1: unbound_uncertainty
- table Preijers_2021_table_1: ragged_grid
- companion parameter table 1 transcribed (83 record(s))
- LLM selected parameter table(s) 1

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.471 (8/17 fields) | 9 |

<details><summary>9 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[bodyweight_effect_on_q2_and_q3]` | 0.66 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[bodyweight_effect_on_v2]` | 0.79 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[bodyweight_effect_on_v3]` | 0.64 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[cl].covariate_forms` | ['linear_fractional', 'linear_fractional', 'linear_fractional', 'linear_fractional', 'linear_fractional', 'linear_fractional'] | ['linear_fractional', 'linear_fractional'] | mismatch |
| `gpt-oss-120b` | `parameters[cl].value` | 0.5101 | 239 | mismatch |
| `gpt-oss-120b` | `parameters[v1].value` | 58.9213 | 7140 | mismatch |
| `gpt-oss-120b` | `parameters[weight_adjusted_dose_on_v1]` | 0.38 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | factor IX concentrates | N9-GP, rIX-FP, rFIXFc, rFIX | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | factor IX | FIX activity | mismatch |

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
| C2_reference | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Preijers_2021_table_p3_1:row0:col1', 'Preijers_2021_table_p3_1:row0:col2', 'Preijers_2021_table_p3_1:row0:col3', 'Preijers_2021_table_p3_1:row0:col4'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Preijers_2021_table_p3_1:row2:col2', 'Preijers_2021_table_p3_1:row2:col3', 'Preijers_2021_table_p3_1:row2:col4'] |
| C5_dimension_Q308 | pass | [length] ** 3 / [time] |  | ['Preijers_2021_table_p3_1:row4:col2', 'Preijers_2021_table_p3_1:row4:col4'] |
| C5_dimension_Q63 | pass | [length] ** 3 |  | ['Preijers_2021_table_p3_1:row1:col1', 'Preijers_2021_table_p3_1:row1:col2', 'Preijers_2021_table_p3_1:row1:col3', 'Preijers_2021_table_p3_1:row1:col4'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Preijers_2021_table_p3_1:row3:col2', 'Preijers_2021_table_p3_1:row3:col3', 'Preijers_2021_table_p3_1:row3:col4'] |
| C5_dimension_Q77 | pass | [length] ** 3 |  | ['Preijers_2021_table_p3_1:row5:col2', 'Preijers_2021_table_p3_1:row5:col4'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.5101 | ['Preijers_2021_table_p3_1:row0:col1', 'Preijers_2021_table_p3_1:row0:col2', 'Preijers_2021_table_p3_1:row0:col3', 'Preijers_2021_table_p3_1:row0:col4'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | fail | clearance within physiological range | 0.00051 L/h | ['Preijers_2021_table_p3_1:row0:col1', 'Preijers_2021_table_p3_1:row0:col2', 'Preijers_2021_table_p3_1:row0:col3', 'Preijers_2021_table_p3_1:row0:col4'] |
| C9_phys_window_Q63 | fail | volume within physiological range | 0.0589 L | ['Preijers_2021_table_p3_1:row1:col1', 'Preijers_2021_table_p3_1:row1:col2', 'Preijers_2021_table_p3_1:row1:col3', 'Preijers_2021_table_p3_1:row1:col4'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 8.7 L | ['Preijers_2021_table_p3_1:row3:col2', 'Preijers_2021_table_p3_1:row3:col3', 'Preijers_2021_table_p3_1:row3:col4'] |

<details class="legend">
<summary>Validation definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>check</code></td><td>Validation identifier. C0: structural parameters; C0b: volume or clearance/elimination; C0c: both; C1: half-life consistency; C2: covariate-effect plausibility; C3: clearance–dose–AUC consistency; C4: analytic AUC; C5: dimensional consistency.</td></tr><tr><td><code>status</code></td><td>pass, fail, or skipped. Skipped checks lack required inputs and provide no validation evidence.</td></tr><tr><td><code>expected</code></td><td>Source- or ontology-derived reference value.</td></tr><tr><td><code>obtained</code></td><td>Value derived from the extracted record or simulation.</td></tr><tr><td><code>ratio</code></td><td>Obtained/reference value.</td></tr><tr><td><code>tol</code></td><td>Acceptance tolerance.</td></tr><tr><td><code>source</code></td><td>Reference-value provenance.</td></tr><tr><td><code>scenario</code></td><td>Evaluated covariate scenario (reviewer checks).</td></tr><tr><td><code>note</code></td><td>Evaluation or exclusion rationale.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>


</details>

<div class="pk-tab-mark" data-tab="Models"></div>

## Models

<p>Downloads unavailable: the record is <b>rejected</b>. Previously generated model archives are removed.</p>

<div class="pk-tab-mark" data-tab="Simulation"></div>

_Browser simulation unavailable: no model was built for this record. The engineer builds a model only from a record that passed validation; see the record's status and the checks that blocked it._

<div class="pk-tab-end"></div>

---
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Beftrenonacog_alfa%5D%20EftrenonacogAlfa_Preijers2021_reference&amp;body=Drug%3A%20eftrenonacog_alfa%0ARecord%3A%20EftrenonacogAlfa_Preijers2021_reference%0APaper%3A%20Preijers_2021%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_eftrenonacog_alfa%2FEftrenonacogAlfa_Preijers2021_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-15 07:51 UTC</sub>
