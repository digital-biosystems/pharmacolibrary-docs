<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;L-Baclofen&quot;,&quot;href&quot;:&quot;drugs/drug_l_baclofen/&quot;},{&quot;label&quot;:&quot;Wanika_2026 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;LBaclofen_He2014_reference&quot;,&quot;label&quot;:&quot;He_2014_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_l_baclofen/LBaclofen_He2014_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# L-Baclofen — `LBaclofen_Wanika2026_reference`

> ## <span class="pk-badge pk-badge--neutral">Not simulated</span>

> Extracted and checked against closed-form rules; no simulation has been compared with the paper yet.

<div class="pk-model-meta" hidden drug="L-Baclofen" model-id="LBaclofen_Wanika2026_reference" status="extracted" stale="false" population="simulated data" measured-compound="l-baclofen" parameterization="mechanistic" topology="1C"></div>

## Citation
Wanika L, Rusten IS, Kermode J, Chappell MJ. The 95% CDIRAs, a Credible Interval Based Method to Capture Uncertainty in Population Modeling: Pharmacokinetics Versus Sum of Exponentials Case Study. CPT: pharmacometrics & systems pharmacology 15(9):e70326 (2026).
  ·  DOI: [10.1002/psp4.70326](https://doi.org/10.1002/psp4.70326)

## Population and dosing

**Population:** simulated data.

**Dosing:** 100 mg, oral, single.

## Model

**Structure:** 1-compartment, oral mammillary model — template `PK_1C_enteral`.  
**Parameterization:** mechanistic.  
**Parameters:** 5 extracted.  
**Availability:** Model withheld: a core parameter is unspecified.

## Parameters
<div class="pk-prov-rows" hidden data-keys="kabs_unknown cl_unknown v_unknown equation_variable_unknown 1_unknown 2_unknown"></div>

| label | parameter | value | unit |
|---|---|---|---|
| KAPOP (h−1) | kabs | 0.323 | h−1 |
| CLPOP (L/h) | CL | 1.051 | L/h |
| VDPOP (L) | V | 8.053 | L |
| a (No units) | equation variable | 0.234 | No units |
| β1POP (h−1) | λ1 | 0.124 | h−1 |
| β2POP (h−1) | λ2 | 0.345 | h−1 |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_l_baclofen/LBaclofen_Wanika2026_reference/LBaclofen_Wanika2026_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--neutral">Not simulated</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.462). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has l-baclofen, the second reading unknown; it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| KAPOP (h−1) | `Q49` · kabs | 0.323 | h−1 | 8.972e-05 | 1/s | 1/h | llm (0.6) | psp470326-tbl-0002:row2:col1, psp470326-tbl-0002:row2:col2, psp470326-tbl-0002:row2:col4, psp470326-tbl-0002:row2:col5, Wanika_2026_table_2:row1:col1, Wanika_2026_table_2:row1:col2, Wanika_2026_table_2:row1:col3, Wanika_2026_table_2:row1:col4, Wanika_2026_table_2:row1:col5, Wanika_2026_table_2:row1:col6, Wanika_2026_table_2:row1:col7, Wanika_2026_table_2:row10:col1, Wanika_2026_table_2:row10:col2, Wanika_2026_table_2:row10:col3, Wanika_2026_table_2:row10:col4, Wanika_2026_table_2:row10:col5, Wanika_2026_table_2:row10:col6, Wanika_2026_table_2:row10:col7 |
| CLPOP (L/h) | `Q22` · CL | 1.051 | L/h | 2.919e-07 | m3/s | l/h | llm (0.6) | psp470326-tbl-0002:row3:col1, psp470326-tbl-0002:row3:col2, psp470326-tbl-0002:row3:col4, psp470326-tbl-0002:row3:col5, Wanika_2026_table_2:row2:col1, Wanika_2026_table_2:row2:col2, Wanika_2026_table_2:row2:col3, Wanika_2026_table_2:row2:col4, Wanika_2026_table_2:row2:col5, Wanika_2026_table_2:row2:col6, Wanika_2026_table_2:row2:col7, Wanika_2026_table_2:row11:col1, Wanika_2026_table_2:row11:col2, Wanika_2026_table_2:row11:col3, Wanika_2026_table_2:row11:col4, Wanika_2026_table_2:row11:col5, Wanika_2026_table_2:row11:col6, Wanika_2026_table_2:row11:col7 |
| VDPOP (L) | `Q61` · V | 8.053 | L | 0.008053 | m3 | l | llm (0.6) | psp470326-tbl-0002:row4:col1, psp470326-tbl-0002:row4:col2, psp470326-tbl-0002:row4:col4, psp470326-tbl-0002:row4:col5, Wanika_2026_table_2:row3:col1, Wanika_2026_table_2:row3:col2, Wanika_2026_table_2:row3:col3, Wanika_2026_table_2:row3:col4, Wanika_2026_table_2:row3:col5, Wanika_2026_table_2:row3:col6, Wanika_2026_table_2:row3:col7, Wanika_2026_table_2:row12:col1, Wanika_2026_table_2:row12:col2, Wanika_2026_table_2:row12:col3, Wanika_2026_table_2:row12:col4, Wanika_2026_table_2:row12:col5, Wanika_2026_table_2:row12:col6, Wanika_2026_table_2:row12:col7 |
| a (No units) | `Q900` · equation variable | 0.234 | No units |  |  | no·units | llm (0.6) | psp470326-tbl-0002:row8:col1, psp470326-tbl-0002:row8:col2, psp470326-tbl-0002:row8:col4, psp470326-tbl-0002:row8:col5, psp470326-tbl-0002:row17:col1, psp470326-tbl-0002:row17:col2, psp470326-tbl-0002:row17:col4, psp470326-tbl-0002:row17:col5, Wanika_2026_table_2:row7:col1, Wanika_2026_table_2:row7:col2, Wanika_2026_table_2:row7:col3, Wanika_2026_table_2:row7:col4, Wanika_2026_table_2:row7:col5, Wanika_2026_table_2:row7:col6, Wanika_2026_table_2:row7:col7, Wanika_2026_table_2:row16:col1, Wanika_2026_table_2:row16:col2, Wanika_2026_table_2:row16:col3, Wanika_2026_table_2:row16:col4, Wanika_2026_table_2:row16:col5, Wanika_2026_table_2:row16:col6, Wanika_2026_table_2:row16:col7 |
| β1POP (h−1) | `Q67` · λ1 | 0.124 | h−1 | 3.444e-05 | 1/s | 1/h | llm (0.6) | psp470326-tbl-0002:row12:col1, psp470326-tbl-0002:row12:col2, psp470326-tbl-0002:row12:col4, psp470326-tbl-0002:row12:col5 |
| β2POP (h−1) | `Q68` · λ2 | 0.345 | h−1 | 9.583e-05 | 1/s | 1/h | llm (0.6) | psp470326-tbl-0002:row13:col1, psp470326-tbl-0002:row13:col2, psp470326-tbl-0002:row13:col4, psp470326-tbl-0002:row13:col5 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'KAPOP (h−1)'; source reconciliation required
- table representations disagree for 'CLPOP (L/h)'; source reconciliation required
- table representations disagree for 'VDPOP (L)'; source reconciliation required
- table representations disagree for 'KAOMEGA (h−1)'; source reconciliation required
- table representations disagree for 'CLOMEGA (L/h)'; source reconciliation required
- table representations disagree for 'VDOMEGA (L)'; source reconciliation required
- table representations disagree for 'a (No units)'; source reconciliation required
- table representations disagree for 'b (No units)'; source reconciliation required
- table representations disagree for 'αPOP (Mg/L)'; source reconciliation required
- table representations disagree for 'β1POP (h−1)'; source reconciliation required
- table representations disagree for 'β2POP (h−1)'; source reconciliation required
- table representations disagree for 'αOMEGA (Mg/L)'; source reconciliation required
- table representations disagree for 'β1OMEGA (h−1)'; source reconciliation required
- table representations disagree for 'β2OMEGA (h−1)'; source reconciliation required
- column 'r^' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'ess_bulk' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- column 'ess_tail' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- dropped duplicate Q49 ('KAOMEGA (h−1)', value '0.115') — already have one for this compound
- dropped unlinked row (NIL): 'CLOMEGA (L/h)' — extend the ontology if this is a real PK parameter (source ['psp470326-tbl-0002:row6:col1', 'psp470326-tbl-0002:row6:col2', 'psp470326-tbl-0002:row6:col4', 'psp470326-tbl-0002:row6:col5', 'Wanika_2026_table_2:row5:col1', 'Wanika_2026_table_2:row5:col2', 'Wanika_2026_table_2:row5:col3', 'Wanika_2026_table_2:row5:col4', 'Wanika_2026_table_2:row5:col5', 'Wanika_2026_table_2:row5:col6', 'Wanika_2026_table_2:row5:col7', 'Wanika_2026_table_2:row14:col1', 'Wanika_2026_table_2:row14:col2', 'Wanika_2026_table_2:row14:col3', 'Wanika_2026_table_2:row14:col4', 'Wanika_2026_table_2:row14:col5', 'Wanika_2026_table_2:row14:col6', 'Wanika_2026_table_2:row14:col7'])
- dropped duplicate Q61 ('VDOMEGA (L)', value '0.152') — already have one for this compound
- unit_dimension_unknown: 'No units' (equation variable)
- dropped unlinked row (NIL): 'b (No units)' — extend the ontology if this is a real PK parameter (source ['psp470326-tbl-0002:row9:col1', 'psp470326-tbl-0002:row9:col2', 'psp470326-tbl-0002:row9:col4', 'psp470326-tbl-0002:row9:col5', 'psp470326-tbl-0002:row18:col1', 'psp470326-tbl-0002:row18:col2', 'psp470326-tbl-0002:row18:col4', 'psp470326-tbl-0002:row18:col5', 'Wanika_2026_table_2:row8:col1', 'Wanika_2026_table_2:row8:col2', 'Wanika_2026_table_2:row8:col3', 'Wanika_2026_table_2:row8:col4', 'Wanika_2026_table_2:row8:col5', 'Wanika_2026_table_2:row8:col6', 'Wanika_2026_table_2:row8:col7', 'Wanika_2026_table_2:row17:col1', 'Wanika_2026_table_2:row17:col2', 'Wanika_2026_table_2:row17:col3', 'Wanika_2026_table_2:row17:col4', 'Wanika_2026_table_2:row17:col5', 'Wanika_2026_table_2:row17:col6', 'Wanika_2026_table_2:row17:col7'])
- dropped unlinked row (NIL): 'αPOP (Mg/L)' — extend the ontology if this is a real PK parameter (source ['psp470326-tbl-0002:row11:col1', 'psp470326-tbl-0002:row11:col2', 'psp470326-tbl-0002:row11:col4', 'psp470326-tbl-0002:row11:col5'])
- dropped unlinked row (NIL): 'αOMEGA (Mg/L)' — extend the ontology if this is a real PK parameter (source ['psp470326-tbl-0002:row14:col1', 'psp470326-tbl-0002:row14:col2', 'psp470326-tbl-0002:row14:col4', 'psp470326-tbl-0002:row14:col5'])
- dropped duplicate Q67 ('β1OMEGA (h−1)', value '0.117') — already have one for this compound
- dropped duplicate Q68 ('β2OMEGA (h−1)', value '0.069') — already have one for this compound
- apparent-by-design (ADVISORY, codes unchanged): extravascular dosing with no identifiable F, so these reported disposition parameters are likely apparent unless the model puts first-pass in its structure — Q22 (CLPOP (L/h)); Q61 (VDPOP (L))
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=l-baclofen
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted

**Extraction notes:**
- table psp470326-tbl-0002: unbound_uncertainty
- table psp470326-tbl-0002: unparsed_numeric_cell
- table psp470326-tbl-0002: representations disagree; selected evidence retained, not merged
- companion parameter table 2 transcribed (112 record(s))
- LLM selected parameter table(s) 1, 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.462 (6/13 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[a]` | 0.234 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[b]` |  | 0.165 | only_one_extracted |
| `gpt-oss-120b` | `parameters[β1pop].parameter_id` | Q67 | Q47 | mismatch |
| `gpt-oss-120b` | `parameters[β2omega]` |  | 0.069 | only_one_extracted |
| `gpt-oss-120b` | `parameters[β2pop]` | 0.345 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | l-baclofen | unknown | mismatch |
| `gpt-oss-120b` | `screen.primary_analyte` | l-baclofen | unknown | mismatch |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['psp470326-tbl-0002:row3:col1', 'psp470326-tbl-0002:row3:col2', 'psp470326-tbl-0002:row3:col4', 'psp470326-tbl-0002:row3:col5', 'Wanika_2026_table_2:row2:col1', 'Wanika_2026_table_2:row2:col2', 'Wanika_2026_table_2:row2:col3', 'Wanika_2026_table_2:row2:col4', 'Wanika_2026_table_2:row2:col5', 'Wanika_2026_table_2:row2:col6', 'Wanika_2026_table_2:row2:col7', 'Wanika_2026_table_2:row11:col1', 'Wanika_2026_table_2:row11:col2', 'Wanika_2026_table_2:row11:col3', 'Wanika_2026_table_2:row11:col4', 'Wanika_2026_table_2:row11:col5', 'Wanika_2026_table_2:row11:col6', 'Wanika_2026_table_2:row11:col7'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['psp470326-tbl-0002:row2:col1', 'psp470326-tbl-0002:row2:col2', 'psp470326-tbl-0002:row2:col4', 'psp470326-tbl-0002:row2:col5', 'Wanika_2026_table_2:row1:col1', 'Wanika_2026_table_2:row1:col2', 'Wanika_2026_table_2:row1:col3', 'Wanika_2026_table_2:row1:col4', 'Wanika_2026_table_2:row1:col5', 'Wanika_2026_table_2:row1:col6', 'Wanika_2026_table_2:row1:col7', 'Wanika_2026_table_2:row10:col1', 'Wanika_2026_table_2:row10:col2', 'Wanika_2026_table_2:row10:col3', 'Wanika_2026_table_2:row10:col4', 'Wanika_2026_table_2:row10:col5', 'Wanika_2026_table_2:row10:col6', 'Wanika_2026_table_2:row10:col7'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['psp470326-tbl-0002:row4:col1', 'psp470326-tbl-0002:row4:col2', 'psp470326-tbl-0002:row4:col4', 'psp470326-tbl-0002:row4:col5', 'Wanika_2026_table_2:row3:col1', 'Wanika_2026_table_2:row3:col2', 'Wanika_2026_table_2:row3:col3', 'Wanika_2026_table_2:row3:col4', 'Wanika_2026_table_2:row3:col5', 'Wanika_2026_table_2:row3:col6', 'Wanika_2026_table_2:row3:col7', 'Wanika_2026_table_2:row12:col1', 'Wanika_2026_table_2:row12:col2', 'Wanika_2026_table_2:row12:col3', 'Wanika_2026_table_2:row12:col4', 'Wanika_2026_table_2:row12:col5', 'Wanika_2026_table_2:row12:col6', 'Wanika_2026_table_2:row12:col7'] |
| C5_dimension_Q67 | pass | 1 / [time] |  | ['psp470326-tbl-0002:row12:col1', 'psp470326-tbl-0002:row12:col2', 'psp470326-tbl-0002:row12:col4', 'psp470326-tbl-0002:row12:col5'] |
| C5_dimension_Q68 | pass | 1 / [time] |  | ['psp470326-tbl-0002:row13:col1', 'psp470326-tbl-0002:row13:col2', 'psp470326-tbl-0002:row13:col4', 'psp470326-tbl-0002:row13:col5'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 1.051 | ['psp470326-tbl-0002:row3:col1', 'psp470326-tbl-0002:row3:col2', 'psp470326-tbl-0002:row3:col4', 'psp470326-tbl-0002:row3:col5', 'Wanika_2026_table_2:row2:col1', 'Wanika_2026_table_2:row2:col2', 'Wanika_2026_table_2:row2:col3', 'Wanika_2026_table_2:row2:col4', 'Wanika_2026_table_2:row2:col5', 'Wanika_2026_table_2:row2:col6', 'Wanika_2026_table_2:row2:col7', 'Wanika_2026_table_2:row11:col1', 'Wanika_2026_table_2:row11:col2', 'Wanika_2026_table_2:row11:col3', 'Wanika_2026_table_2:row11:col4', 'Wanika_2026_table_2:row11:col5', 'Wanika_2026_table_2:row11:col6', 'Wanika_2026_table_2:row11:col7'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 1.05 L/h | ['psp470326-tbl-0002:row3:col1', 'psp470326-tbl-0002:row3:col2', 'psp470326-tbl-0002:row3:col4', 'psp470326-tbl-0002:row3:col5', 'Wanika_2026_table_2:row2:col1', 'Wanika_2026_table_2:row2:col2', 'Wanika_2026_table_2:row2:col3', 'Wanika_2026_table_2:row2:col4', 'Wanika_2026_table_2:row2:col5', 'Wanika_2026_table_2:row2:col6', 'Wanika_2026_table_2:row2:col7', 'Wanika_2026_table_2:row11:col1', 'Wanika_2026_table_2:row11:col2', 'Wanika_2026_table_2:row11:col3', 'Wanika_2026_table_2:row11:col4', 'Wanika_2026_table_2:row11:col5', 'Wanika_2026_table_2:row11:col6', 'Wanika_2026_table_2:row11:col7'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 8.05 L | ['psp470326-tbl-0002:row4:col1', 'psp470326-tbl-0002:row4:col2', 'psp470326-tbl-0002:row4:col4', 'psp470326-tbl-0002:row4:col5', 'Wanika_2026_table_2:row3:col1', 'Wanika_2026_table_2:row3:col2', 'Wanika_2026_table_2:row3:col3', 'Wanika_2026_table_2:row3:col4', 'Wanika_2026_table_2:row3:col5', 'Wanika_2026_table_2:row3:col6', 'Wanika_2026_table_2:row3:col7', 'Wanika_2026_table_2:row12:col1', 'Wanika_2026_table_2:row12:col2', 'Wanika_2026_table_2:row12:col3', 'Wanika_2026_table_2:row12:col4', 'Wanika_2026_table_2:row12:col5', 'Wanika_2026_table_2:row12:col6', 'Wanika_2026_table_2:row12:col7'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bl_baclofen%5D%20LBaclofen_Wanika2026_reference&amp;body=Drug%3A%20l_baclofen%0ARecord%3A%20LBaclofen_Wanika2026_reference%0APaper%3A%20Wanika_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_l_baclofen%2FLBaclofen_Wanika2026_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-15 13:46 UTC</sub>
