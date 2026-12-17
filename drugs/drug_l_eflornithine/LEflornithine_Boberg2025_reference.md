<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L-Eflornithine&quot;,&quot;href&quot;:&quot;drugs/drug_l_eflornithine/&quot;},{&quot;label&quot;:&quot;Boberg_2025 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# L-Eflornithine — `LEflornithine_Boberg2025_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="L-Eflornithine" model-id="LEflornithine_Boberg2025_reference" status="rejected" stale="false" population="adults with human African trypanosomiasis" measured-compound="L-eflornithine" parameterization="apparent" topology="3C"></div>

## Citation
Boberg M, Na-Bangchang K, Ashton M, Jansson-Löfmark R. Pharmacokinetics of Racemic Eflornithine in Human Plasma and Cerebrospinal Fluid: Clinical Perspectives for L-eflornithine Against Human African Trypanosomiasis. The AAPS journal 27(6):139 (2025).
  ·  DOI: [10.1208/s12248-025-01123-9](https://doi.org/10.1208/s12248-025-01123-9)

## Population and dosing

**Population:** adults with human African trypanosomiasis · condition human African trypanosomiasis · age group adult.

**Dosing:** 7000, 8750 mg, oral, multiple, every 6 h.

**Dosed compound ≠ measured compound:** dosed eflornithine, measured L-eflornithine.

## Model

**Structure:** 3-compartment; no model was built for this record.  
**Parameterization:** CL/F, Q/F, V1/F, V2/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 9 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_f_l_eflornithine v1_f_l_eflornithine v2_f_l_eflornithine q_f_l_eflornithine fab_l_eflornithine tlag_l_eflornithine kabs_l_eflornithine cl_ratio_l_eflornithine v_l_eflornithine"></div>

| label | parameter | value | unit | RSE% | IIV |
|---|---|---|---|---|---|
| CL/F (L/h) | CL/F | 8.21 | L/h |  | 18.4 (None% RSE) |
| V_central/F (L) | V1/F | 31.6 | L |  |  |
| V_peripheral/F (L) | V2/F | 14.3 | L |  |  |
| Q/F (L/h) | Q/F | 1.27 | L/h |  |  |
| F | Fab | 1 |  |  | 28.0 (None% RSE) |
| T_lag (h) | tlag | 0.344 | h |  |  |
| K_a (h⁻¹) | kabs | 1.44 | h⁻¹ |  | 114 (None% RSE) |
| CSF CL_in/CL_out ratio | CL_ratio | 0.154 |  | 9.99 |  |
| V_CSF (L) | V | 0.150 | L |  |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_l_eflornithine/LEflornithine_Boberg2025_reference/LEflornithine_Boberg2025_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.867). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has eflornithine, the second reading unknown; it also differs on 1 more field. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | RSE% | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|---|
| CL/F (L/h) | `Q27` · CL/F | 8.21 | L/h | 2.281e-06 | m3/s | l/h |  | exact (1) | Boberg_2025_table_p5_1:row1:col1, Boberg_2025_table_p5_1:row18:col1 | 18.4 (None% RSE) |
| V_central/F (L) | `Q290` · V1/F | 31.6 | L | 0.0316 | m3 | l |  | llm (0.6) | Boberg_2025_table_p5_1:row2:col1, Boberg_2025_table_p5_1:row19:col1 |  |
| V_peripheral/F (L) | `Q82` · V2/F | 14.3 | L | 0.0143 | m3 | l |  | llm (0.6) | Boberg_2025_table_p5_1:row3:col1, Boberg_2025_table_p5_1:row20:col1 |  |
| Q/F (L/h) | `Q69` · Q/F | 1.27 | L/h | 3.528e-07 | m3/s | l/h |  | exact (1) | Boberg_2025_table_p5_1:row4:col1, Boberg_2025_table_p5_1:row21:col1 |  |
| F | `Q40` · Fab | 1 |  |  |  |  |  | exact (1) | Boberg_2025_table_p5_1:row5:col1, Boberg_2025_table_p5_1:row22:col1 | 28.0 (None% RSE) |
| T_lag (h) | `Q83` · tlag | 0.344 | h | 1238 | s | h |  | exact (1) | Boberg_2025_table_p5_1:row6:col1, Boberg_2025_table_p5_1:row23:col1 |  |
| K_a (h⁻¹) | `Q49` · kabs | 1.44 | h⁻¹ | 0.0004 | 1/s | 1/h |  | exact (1) | Boberg_2025_table_p5_1:row7:col1, Boberg_2025_table_p5_1:row24:col1 | 114 (None% RSE) |
| CSF CL_in/CL_out ratio | `Q31` · CL_ratio | 0.154 |  | 0.154 |  |  | 9.99 | llm (0.6) | Boberg_2025_table_p5_1:row9:col1, Boberg_2025_table_p5_1:row26:col1 |  |
| V_CSF (L) | `Q61` · V | 0.150 | L | 0.00015 | m3 | l |  | llm (0.6) | Boberg_2025_table_p5_1:row10:col1, Boberg_2025_table_p5_1:row27:col1 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>RSE%</code></td><td>Reported relative standard error (%).</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped unlinked row (NIL): 'Duration (h)' — extend the ontology if this is a real PK parameter (source ['Boberg_2025_table_p5_1:row8:col1', 'Boberg_2025_table_p5_1:row25:col1'])
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=L-eflornithine
- structure disagreement: deterministic 3C vs LLM 2C — review compartment count

**Extraction notes:**
- no TEI final-model table id; trying text-pointer table recovery

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.867 (13/15 fields) | 2 |

<details><summary>2 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `screen.dose_compound` | eflornithine | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | L-eflornithine | unknown | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 9 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Boberg_2025_table_p5_1:row1:col1', 'Boberg_2025_table_p5_1:row18:col1'] |
| C5_dimension_Q290 | pass | [length] ** 3 |  | ['Boberg_2025_table_p5_1:row2:col1', 'Boberg_2025_table_p5_1:row19:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Boberg_2025_table_p5_1:row7:col1', 'Boberg_2025_table_p5_1:row24:col1'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Boberg_2025_table_p5_1:row10:col1', 'Boberg_2025_table_p5_1:row27:col1'] |
| C5_dimension_Q69 | pass | [length] ** 3 / [time] |  | ['Boberg_2025_table_p5_1:row4:col1', 'Boberg_2025_table_p5_1:row21:col1'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['Boberg_2025_table_p5_1:row3:col1', 'Boberg_2025_table_p5_1:row20:col1'] |
| C5_dimension_Q83 | pass | [time] |  | ['Boberg_2025_table_p5_1:row6:col1', 'Boberg_2025_table_p5_1:row23:col1'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 8.21 L/h | ['Boberg_2025_table_p5_1:row1:col1', 'Boberg_2025_table_p5_1:row18:col1'] |
| C9_phys_window_Q290 | pass | volume within physiological range | 31.6 L | ['Boberg_2025_table_p5_1:row2:col1', 'Boberg_2025_table_p5_1:row19:col1'] |
| C9_phys_window_Q61 | fail | volume within physiological range | 0.15 L | ['Boberg_2025_table_p5_1:row10:col1', 'Boberg_2025_table_p5_1:row27:col1'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 14.3 L | ['Boberg_2025_table_p5_1:row3:col1', 'Boberg_2025_table_p5_1:row20:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bl_eflornithine%5D%20LEflornithine_Boberg2025_reference&amp;body=Drug%3A%20l_eflornithine%0ARecord%3A%20LEflornithine_Boberg2025_reference%0APaper%3A%20Boberg_2025%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_l_eflornithine%2FLEflornithine_Boberg2025_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-15 15:31 UTC</sub>
