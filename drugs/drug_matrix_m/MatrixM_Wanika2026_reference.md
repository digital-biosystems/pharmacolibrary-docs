<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Matrix-M&quot;,&quot;href&quot;:&quot;drugs/drug_matrix_m/&quot;},{&quot;label&quot;:&quot;Wanika_2026 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;MatrixM_Dumont2013_reference&quot;,&quot;label&quot;:&quot;Dumont_2013_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_matrix_m/MatrixM_Dumont2013_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;MatrixM_Kwack2026_human_expert&quot;,&quot;label&quot;:&quot;Kwack_2026_human_expert&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_matrix_m/MatrixM_Kwack2026_human_expert.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;MatrixM_Kwack2026_pkgpt_agent&quot;,&quot;label&quot;:&quot;Kwack_2026_pkgpt_agent&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_matrix_m/MatrixM_Kwack2026_pkgpt_agent.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Matrix-M — `MatrixM_Wanika2026_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Matrix-M" model-id="MatrixM_Wanika2026_reference" status="rejected" stale="false" population="simulated data" measured-compound="matrix-m" parameterization="mechanistic" topology="2C"></div>

## Citation
Wanika L, Rusten IS, Kermode J, Chappell MJ. The 95% CDIRAs, a Credible Interval Based Method to Capture Uncertainty in Population Modeling: Pharmacokinetics Versus Sum of Exponentials Case Study. CPT: pharmacometrics & systems pharmacology 15(9):e70326 (2026).
  ·  DOI: [10.1002/psp4.70326](https://doi.org/10.1002/psp4.70326)

## Population and dosing

**Population:** simulated data.

**Dosing:** 100 mg, oral, single.

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_matrix_m cl_matrix_m v_matrix_m kel_matrix_m q_matrix_m v2_matrix_m equation_variable_matrix_m 2_matrix_m"></div>

| label | parameter | value | unit |
|---|---|---|---|
| KAPOP (h−1) | kabs | 0.323 | h−1 |
| CLPOP (L/h) | CL | 1.051 | L/h |
| VDPOP (L) | V | 8.053 | L |
| KAOMEGA (h−1) | kel | 0.115 | h−1 |
| CLOMEGA (L/h) | Q | 0.241 | L/h |
| VDOMEGA (L) | V2 | 0.152 | L |
| a (No units) | equation variable | 0.210 | No units |
| β1POP (h−1) | λ2 | 0.124 | h−1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_matrix_m/MatrixM_Wanika2026_reference/MatrixM_Wanika2026_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.417). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has matrix-m, the second reading matrix_m; it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| KAPOP (h−1) | `Q49` · kabs | 0.323 | h−1 | 8.972e-05 | 1/s | 1/h | llm (0.6) | psp470326-tbl-0003:row2:col1, psp470326-tbl-0003:row2:col2, psp470326-tbl-0003:row2:col3, psp470326-tbl-0003:row2:col4, psp470326-tbl-0003:row2:col5, psp470326-tbl-0003:row2:col6, psp470326-tbl-0003:row2:col7, psp470326-tbl-0003:row11:col1, psp470326-tbl-0003:row11:col2, psp470326-tbl-0003:row11:col3, psp470326-tbl-0003:row11:col4, psp470326-tbl-0003:row11:col5, psp470326-tbl-0003:row11:col6, psp470326-tbl-0003:row11:col7, Wanika_2026_table_1:row1:col1, Wanika_2026_table_1:row1:col2, Wanika_2026_table_1:row1:col4, Wanika_2026_table_1:row1:col5 |
| CLPOP (L/h) | `Q22` · CL | 1.051 | L/h | 2.919e-07 | m3/s | l/h | llm (0.6) | psp470326-tbl-0003:row3:col1, psp470326-tbl-0003:row3:col2, psp470326-tbl-0003:row3:col3, psp470326-tbl-0003:row3:col4, psp470326-tbl-0003:row3:col5, psp470326-tbl-0003:row3:col6, psp470326-tbl-0003:row3:col7, psp470326-tbl-0003:row12:col1, psp470326-tbl-0003:row12:col2, psp470326-tbl-0003:row12:col3, psp470326-tbl-0003:row12:col4, psp470326-tbl-0003:row12:col5, psp470326-tbl-0003:row12:col6, psp470326-tbl-0003:row12:col7, Wanika_2026_table_1:row2:col1, Wanika_2026_table_1:row2:col2, Wanika_2026_table_1:row2:col4, Wanika_2026_table_1:row2:col5 |
| VDPOP (L) | `Q61` · V | 8.053 | L | 0.008053 | m3 | l | llm (0.6) | psp470326-tbl-0003:row4:col1, psp470326-tbl-0003:row4:col2, psp470326-tbl-0003:row4:col3, psp470326-tbl-0003:row4:col4, psp470326-tbl-0003:row4:col5, psp470326-tbl-0003:row4:col6, psp470326-tbl-0003:row4:col7, psp470326-tbl-0003:row13:col1, psp470326-tbl-0003:row13:col2, psp470326-tbl-0003:row13:col3, psp470326-tbl-0003:row13:col4, psp470326-tbl-0003:row13:col5, psp470326-tbl-0003:row13:col6, psp470326-tbl-0003:row13:col7, Wanika_2026_table_1:row3:col1, Wanika_2026_table_1:row3:col2, Wanika_2026_table_1:row3:col4, Wanika_2026_table_1:row3:col5 |
| KAOMEGA (h−1) | `Q47` · kel | 0.115 | h−1 | 3.194e-05 | 1/s | 1/h | llm (0.6) | psp470326-tbl-0003:row5:col1, psp470326-tbl-0003:row5:col2, psp470326-tbl-0003:row5:col3, psp470326-tbl-0003:row5:col4, psp470326-tbl-0003:row5:col5, psp470326-tbl-0003:row5:col6, psp470326-tbl-0003:row5:col7, psp470326-tbl-0003:row14:col1, psp470326-tbl-0003:row14:col2, psp470326-tbl-0003:row14:col3, psp470326-tbl-0003:row14:col4, psp470326-tbl-0003:row14:col5, psp470326-tbl-0003:row14:col6, psp470326-tbl-0003:row14:col7, Wanika_2026_table_1:row4:col1, Wanika_2026_table_1:row4:col2, Wanika_2026_table_1:row4:col4, Wanika_2026_table_1:row4:col5 |
| CLOMEGA (L/h) | `Q30` · Q | 0.241 | L/h | 6.694e-08 | m3/s | l/h | llm (0.6) | psp470326-tbl-0003:row6:col1, psp470326-tbl-0003:row6:col2, psp470326-tbl-0003:row6:col3, psp470326-tbl-0003:row6:col4, psp470326-tbl-0003:row6:col5, psp470326-tbl-0003:row6:col6, psp470326-tbl-0003:row6:col7, psp470326-tbl-0003:row15:col1, psp470326-tbl-0003:row15:col2, psp470326-tbl-0003:row15:col3, psp470326-tbl-0003:row15:col4, psp470326-tbl-0003:row15:col5, psp470326-tbl-0003:row15:col6, psp470326-tbl-0003:row15:col7, Wanika_2026_table_1:row5:col1, Wanika_2026_table_1:row5:col2, Wanika_2026_table_1:row5:col4, Wanika_2026_table_1:row5:col5 |
| VDOMEGA (L) | `Q64` · V2 | 0.152 | L | 0.000152 | m3 | l | llm (0.6) | psp470326-tbl-0003:row7:col1, psp470326-tbl-0003:row7:col2, psp470326-tbl-0003:row7:col3, psp470326-tbl-0003:row7:col4, psp470326-tbl-0003:row7:col5, psp470326-tbl-0003:row7:col6, psp470326-tbl-0003:row7:col7, psp470326-tbl-0003:row16:col1, psp470326-tbl-0003:row16:col2, psp470326-tbl-0003:row16:col3, psp470326-tbl-0003:row16:col4, psp470326-tbl-0003:row16:col5, psp470326-tbl-0003:row16:col6, psp470326-tbl-0003:row16:col7, Wanika_2026_table_1:row6:col1, Wanika_2026_table_1:row6:col2, Wanika_2026_table_1:row6:col4, Wanika_2026_table_1:row6:col5 |
| a (No units) | `Q900` · equation variable | 0.210 | No units |  |  | no·units | llm (0.6) | psp470326-tbl-0003:row8:col1, psp470326-tbl-0003:row8:col2, psp470326-tbl-0003:row8:col3, psp470326-tbl-0003:row8:col4, psp470326-tbl-0003:row8:col5, psp470326-tbl-0003:row8:col6, psp470326-tbl-0003:row8:col7, psp470326-tbl-0003:row17:col1, psp470326-tbl-0003:row17:col2, psp470326-tbl-0003:row17:col3, psp470326-tbl-0003:row17:col4, psp470326-tbl-0003:row17:col5, psp470326-tbl-0003:row17:col6, psp470326-tbl-0003:row17:col7, Wanika_2026_table_1:row7:col1, Wanika_2026_table_1:row7:col2, Wanika_2026_table_1:row7:col4, Wanika_2026_table_1:row7:col5, Wanika_2026_table_1:row16:col1, Wanika_2026_table_1:row16:col2, Wanika_2026_table_1:row16:col4, Wanika_2026_table_1:row16:col5 |
| β1POP (h−1) | `Q68` · λ2 | 0.124 | h−1 | 3.444e-05 | 1/s | 1/h | llm (0.6) | Wanika_2026_table_1:row11:col1, Wanika_2026_table_1:row11:col2, Wanika_2026_table_1:row11:col4, Wanika_2026_table_1:row11:col5 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'KAPOP (h−1)'; source reconciliation required
- column 'r^' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'ess_bulk' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'ess_tail' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- table representations disagree for 'CLPOP (L/h)'; source reconciliation required
- table representations disagree for 'VDPOP (L)'; source reconciliation required
- table representations disagree for 'KAOMEGA (h−1)'; source reconciliation required
- table representations disagree for 'CLOMEGA (L/h)'; source reconciliation required
- table representations disagree for 'VDOMEGA (L)'; source reconciliation required
- table representations disagree for 'a (No units)'; source reconciliation required
- table representations disagree for 'b (No units)'; source reconciliation required
- unit_dimension_unknown: 'No units' (equation variable)
- dropped unlinked row (NIL): 'b (No units)' — extend the ontology if this is a real PK parameter (source ['psp470326-tbl-0003:row9:col1', 'psp470326-tbl-0003:row9:col2', 'psp470326-tbl-0003:row9:col3', 'psp470326-tbl-0003:row9:col4', 'psp470326-tbl-0003:row9:col5', 'psp470326-tbl-0003:row9:col6', 'psp470326-tbl-0003:row9:col7', 'psp470326-tbl-0003:row18:col1', 'psp470326-tbl-0003:row18:col2', 'psp470326-tbl-0003:row18:col3', 'psp470326-tbl-0003:row18:col4', 'psp470326-tbl-0003:row18:col5', 'psp470326-tbl-0003:row18:col6', 'psp470326-tbl-0003:row18:col7', 'Wanika_2026_table_1:row8:col1', 'Wanika_2026_table_1:row8:col2', 'Wanika_2026_table_1:row8:col4', 'Wanika_2026_table_1:row8:col5', 'Wanika_2026_table_1:row17:col1', 'Wanika_2026_table_1:row17:col2', 'Wanika_2026_table_1:row17:col4', 'Wanika_2026_table_1:row17:col5'])
- dropped unlinked row (NIL): 'αPOP (Mg/L)' — extend the ontology if this is a real PK parameter (source ['Wanika_2026_table_1:row10:col1', 'Wanika_2026_table_1:row10:col2', 'Wanika_2026_table_1:row10:col4', 'Wanika_2026_table_1:row10:col5'])
- dropped duplicate Q68 ('β2POP (h−1)', value '0.345') — already have one for this compound
- routed 'αOMEGA (Mg/L)' → Q312 (IIV) to iiv — variability estimate, not a structural parameter
- routed 'β1OMEGA (h−1)' → Q314 (omega_cov) to covariance — variability estimate, not a structural parameter
- dropped duplicate Q68 ('β2OMEGA (h−1)', value '0.069') — already have one for this compound
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q22 (CLPOP (L/h)); Q61 (VDPOP (L)); Q30 (CLOMEGA (L/h)); Q64 (VDOMEGA (L))
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=matrix-m
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- molar mass: none found for 'matrix_m' — its concentrations stay mass-only
- molar mass: none found for 'matrix-m' — its concentrations stay mass-only
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table psp470326-tbl-0003: representations disagree; selected evidence retained, not merged
- table Wanika_2026_table_1: unbound_uncertainty
- table Wanika_2026_table_1: unparsed_numeric_cell
- companion parameter table 1 transcribed (78 record(s))
- LLM selected parameter table(s) 1, 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.417 (5/12 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[a]` | 0.210 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[clomega]` | 0.241 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[kaomega]` | 0.115 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[vdomega]` | 0.152 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[β1pop]` | 0.124 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | matrix-m | matrix_m | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | matrix-m | matrix_m | mismatch |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['psp470326-tbl-0003:row3:col1', 'psp470326-tbl-0003:row3:col2', 'psp470326-tbl-0003:row3:col3', 'psp470326-tbl-0003:row3:col4', 'psp470326-tbl-0003:row3:col5', 'psp470326-tbl-0003:row3:col6', 'psp470326-tbl-0003:row3:col7', 'psp470326-tbl-0003:row12:col1', 'psp470326-tbl-0003:row12:col2', 'psp470326-tbl-0003:row12:col3', 'psp470326-tbl-0003:row12:col4', 'psp470326-tbl-0003:row12:col5', 'psp470326-tbl-0003:row12:col6', 'psp470326-tbl-0003:row12:col7', 'Wanika_2026_table_1:row2:col1', 'Wanika_2026_table_1:row2:col2', 'Wanika_2026_table_1:row2:col4', 'Wanika_2026_table_1:row2:col5'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['psp470326-tbl-0003:row6:col1', 'psp470326-tbl-0003:row6:col2', 'psp470326-tbl-0003:row6:col3', 'psp470326-tbl-0003:row6:col4', 'psp470326-tbl-0003:row6:col5', 'psp470326-tbl-0003:row6:col6', 'psp470326-tbl-0003:row6:col7', 'psp470326-tbl-0003:row15:col1', 'psp470326-tbl-0003:row15:col2', 'psp470326-tbl-0003:row15:col3', 'psp470326-tbl-0003:row15:col4', 'psp470326-tbl-0003:row15:col5', 'psp470326-tbl-0003:row15:col6', 'psp470326-tbl-0003:row15:col7', 'Wanika_2026_table_1:row5:col1', 'Wanika_2026_table_1:row5:col2', 'Wanika_2026_table_1:row5:col4', 'Wanika_2026_table_1:row5:col5'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['psp470326-tbl-0003:row5:col1', 'psp470326-tbl-0003:row5:col2', 'psp470326-tbl-0003:row5:col3', 'psp470326-tbl-0003:row5:col4', 'psp470326-tbl-0003:row5:col5', 'psp470326-tbl-0003:row5:col6', 'psp470326-tbl-0003:row5:col7', 'psp470326-tbl-0003:row14:col1', 'psp470326-tbl-0003:row14:col2', 'psp470326-tbl-0003:row14:col3', 'psp470326-tbl-0003:row14:col4', 'psp470326-tbl-0003:row14:col5', 'psp470326-tbl-0003:row14:col6', 'psp470326-tbl-0003:row14:col7', 'Wanika_2026_table_1:row4:col1', 'Wanika_2026_table_1:row4:col2', 'Wanika_2026_table_1:row4:col4', 'Wanika_2026_table_1:row4:col5'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['psp470326-tbl-0003:row2:col1', 'psp470326-tbl-0003:row2:col2', 'psp470326-tbl-0003:row2:col3', 'psp470326-tbl-0003:row2:col4', 'psp470326-tbl-0003:row2:col5', 'psp470326-tbl-0003:row2:col6', 'psp470326-tbl-0003:row2:col7', 'psp470326-tbl-0003:row11:col1', 'psp470326-tbl-0003:row11:col2', 'psp470326-tbl-0003:row11:col3', 'psp470326-tbl-0003:row11:col4', 'psp470326-tbl-0003:row11:col5', 'psp470326-tbl-0003:row11:col6', 'psp470326-tbl-0003:row11:col7', 'Wanika_2026_table_1:row1:col1', 'Wanika_2026_table_1:row1:col2', 'Wanika_2026_table_1:row1:col4', 'Wanika_2026_table_1:row1:col5'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['psp470326-tbl-0003:row4:col1', 'psp470326-tbl-0003:row4:col2', 'psp470326-tbl-0003:row4:col3', 'psp470326-tbl-0003:row4:col4', 'psp470326-tbl-0003:row4:col5', 'psp470326-tbl-0003:row4:col6', 'psp470326-tbl-0003:row4:col7', 'psp470326-tbl-0003:row13:col1', 'psp470326-tbl-0003:row13:col2', 'psp470326-tbl-0003:row13:col3', 'psp470326-tbl-0003:row13:col4', 'psp470326-tbl-0003:row13:col5', 'psp470326-tbl-0003:row13:col6', 'psp470326-tbl-0003:row13:col7', 'Wanika_2026_table_1:row3:col1', 'Wanika_2026_table_1:row3:col2', 'Wanika_2026_table_1:row3:col4', 'Wanika_2026_table_1:row3:col5'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['psp470326-tbl-0003:row7:col1', 'psp470326-tbl-0003:row7:col2', 'psp470326-tbl-0003:row7:col3', 'psp470326-tbl-0003:row7:col4', 'psp470326-tbl-0003:row7:col5', 'psp470326-tbl-0003:row7:col6', 'psp470326-tbl-0003:row7:col7', 'psp470326-tbl-0003:row16:col1', 'psp470326-tbl-0003:row16:col2', 'psp470326-tbl-0003:row16:col3', 'psp470326-tbl-0003:row16:col4', 'psp470326-tbl-0003:row16:col5', 'psp470326-tbl-0003:row16:col6', 'psp470326-tbl-0003:row16:col7', 'Wanika_2026_table_1:row6:col1', 'Wanika_2026_table_1:row6:col2', 'Wanika_2026_table_1:row6:col4', 'Wanika_2026_table_1:row6:col5'] |
| C5_dimension_Q68 | pass | 1 / [time] |  | ['Wanika_2026_table_1:row11:col1', 'Wanika_2026_table_1:row11:col2', 'Wanika_2026_table_1:row11:col4', 'Wanika_2026_table_1:row11:col5'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 1.051 | ['psp470326-tbl-0003:row3:col1', 'psp470326-tbl-0003:row3:col2', 'psp470326-tbl-0003:row3:col3', 'psp470326-tbl-0003:row3:col4', 'psp470326-tbl-0003:row3:col5', 'psp470326-tbl-0003:row3:col6', 'psp470326-tbl-0003:row3:col7', 'psp470326-tbl-0003:row12:col1', 'psp470326-tbl-0003:row12:col2', 'psp470326-tbl-0003:row12:col3', 'psp470326-tbl-0003:row12:col4', 'psp470326-tbl-0003:row12:col5', 'psp470326-tbl-0003:row12:col6', 'psp470326-tbl-0003:row12:col7', 'Wanika_2026_table_1:row2:col1', 'Wanika_2026_table_1:row2:col2', 'Wanika_2026_table_1:row2:col4', 'Wanika_2026_table_1:row2:col5'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 1.05 L/h | ['psp470326-tbl-0003:row3:col1', 'psp470326-tbl-0003:row3:col2', 'psp470326-tbl-0003:row3:col3', 'psp470326-tbl-0003:row3:col4', 'psp470326-tbl-0003:row3:col5', 'psp470326-tbl-0003:row3:col6', 'psp470326-tbl-0003:row3:col7', 'psp470326-tbl-0003:row12:col1', 'psp470326-tbl-0003:row12:col2', 'psp470326-tbl-0003:row12:col3', 'psp470326-tbl-0003:row12:col4', 'psp470326-tbl-0003:row12:col5', 'psp470326-tbl-0003:row12:col6', 'psp470326-tbl-0003:row12:col7', 'Wanika_2026_table_1:row2:col1', 'Wanika_2026_table_1:row2:col2', 'Wanika_2026_table_1:row2:col4', 'Wanika_2026_table_1:row2:col5'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 8.05 L | ['psp470326-tbl-0003:row4:col1', 'psp470326-tbl-0003:row4:col2', 'psp470326-tbl-0003:row4:col3', 'psp470326-tbl-0003:row4:col4', 'psp470326-tbl-0003:row4:col5', 'psp470326-tbl-0003:row4:col6', 'psp470326-tbl-0003:row4:col7', 'psp470326-tbl-0003:row13:col1', 'psp470326-tbl-0003:row13:col2', 'psp470326-tbl-0003:row13:col3', 'psp470326-tbl-0003:row13:col4', 'psp470326-tbl-0003:row13:col5', 'psp470326-tbl-0003:row13:col6', 'psp470326-tbl-0003:row13:col7', 'Wanika_2026_table_1:row3:col1', 'Wanika_2026_table_1:row3:col2', 'Wanika_2026_table_1:row3:col4', 'Wanika_2026_table_1:row3:col5'] |
| C9_phys_window_Q64 | fail | volume within physiological range | 0.152 L | ['psp470326-tbl-0003:row7:col1', 'psp470326-tbl-0003:row7:col2', 'psp470326-tbl-0003:row7:col3', 'psp470326-tbl-0003:row7:col4', 'psp470326-tbl-0003:row7:col5', 'psp470326-tbl-0003:row7:col6', 'psp470326-tbl-0003:row7:col7', 'psp470326-tbl-0003:row16:col1', 'psp470326-tbl-0003:row16:col2', 'psp470326-tbl-0003:row16:col3', 'psp470326-tbl-0003:row16:col4', 'psp470326-tbl-0003:row16:col5', 'psp470326-tbl-0003:row16:col6', 'psp470326-tbl-0003:row16:col7', 'Wanika_2026_table_1:row6:col1', 'Wanika_2026_table_1:row6:col2', 'Wanika_2026_table_1:row6:col4', 'Wanika_2026_table_1:row6:col5'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bmatrix_m%5D%20MatrixM_Wanika2026_reference&amp;body=Drug%3A%20matrix_m%0ARecord%3A%20MatrixM_Wanika2026_reference%0APaper%3A%20Wanika_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_matrix_m%2FMatrixM_Wanika2026_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-12 21:49 UTC</sub>
