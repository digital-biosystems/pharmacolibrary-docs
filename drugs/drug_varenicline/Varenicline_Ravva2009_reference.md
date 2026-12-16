<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;N07B&quot;,&quot;href&quot;:&quot;atc/N07B.md&quot;},{&quot;label&quot;:&quot;varenicline&quot;,&quot;href&quot;:&quot;drugs/drug_varenicline/&quot;},{&quot;label&quot;:&quot;Ravva_2009 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Varenicline_Fediuk2021_nlmixr2lib&quot;,&quot;label&quot;:&quot;Fediuk_2021_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_varenicline/Varenicline_Fediuk2021_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Varenicline_Fediuk2021_reference&quot;,&quot;label&quot;:&quot;Fediuk_2021_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_varenicline/Varenicline_Fediuk2021_reference.md&quot;,&quot;status&quot;:&quot;Reproduces with caveats&quot;,&quot;css&quot;:&quot;pk-badge--green&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Varenicline_Ravva2009_nlmixr2lib&quot;,&quot;label&quot;:&quot;Ravva_2009_nlmixr2lib&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_varenicline/Varenicline_Ravva2009_nlmixr2lib.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Varenicline_Glatard2016_reference&quot;,&quot;label&quot;:&quot;Glatard_2016_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_varenicline/Varenicline_Glatard2016_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Varenicline_Glatard2017_reference&quot;,&quot;label&quot;:&quot;Glatard_2017_PAGE_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_varenicline/Varenicline_Glatard2017_reference.md&quot;,&quot;status&quot;:&quot;Not simulated&quot;,&quot;css&quot;:&quot;pk-badge--neutral&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;Varenicline_Glatard2019_reference&quot;,&quot;label&quot;:&quot;Glatard_2019_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/drug_varenicline/Varenicline_Glatard2019_reference.md&quot;,&quot;status&quot;:&quot;Rejected&quot;,&quot;css&quot;:&quot;pk-badge--red&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# varenicline — `Varenicline_Ravva2009_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q95 unit h⁻¹ (1 / [time]) vs [time].

<div class="pk-model-meta" hidden drug="varenicline" model-id="Varenicline_Ravva2009_reference" status="rejected" stale="false" population="adult smokers" measured-compound="varenicline" parameterization="mechanistic" topology="1C"></div>

## Citation
Ravva P, Gastonguay MR, Tensfeldt TG, Faessel HM. Population pharmacokinetic analysis of varenicline in adult smokers. British journal of clinical pharmacology 68(5):669–681 (2009).
  ·  DOI: [10.1111/j.1365-2125.2009.03520.x](https://doi.org/10.1111/j.1365-2125.2009.03520.x)

## Population and dosing

**Population:** adult smokers · condition smoking · age group adult · n = 1878.

**Dosing:** 0.3, 3 mg day -1, oral, multiple.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="cl_varenicline clr_varenicline equation_variable_varenicline v2_varenicline v3_varenicline q2_varenicline t1_2ka_varenicline t1_2_varenicline other_varenicline kabs_varenicline"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| θ_CL | CL | 10.4 | l h⁻¹ | None (None% RSE) |
| θ_CRCL | CLR | 0.54 | l h⁻¹ |  |
| θ_black | equation variable | 0.92 | l |  |
| θ_V2 | V2 | 337 | l | None (None% RSE) |
| θ_V3 | V3 | 78.1 | l |  |
| θ_Q | Q2 | 2.08 | l h⁻¹ |  |
| θ_ka | t1/2ka | 1.69 | h⁻¹ |  |
| θ_Al原因ag | t1/2α | 0.43 | h |  |
| θ_other | θ_other | 0.71 |  |  |
| ka fixed | kabs | 0.98 | h -1 |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_varenicline/Varenicline_Ravva2009_reference/Varenicline_Ravva2009_reference_provenance.json" list="off"></dbs-provenance></details>

## Compared with the nlmixr2lib model

nlmixr2lib has a published model of the same paper, [`Ravva_2009_varenicline`](https://github.com/nlmixr2/nlmixr2lib/blob/2a61de6bd837d7dae34f4e864dc6637d30bda7c5/inst/modeldb/specificDrugs/Ravva_2009_varenicline.R) (commit `2a61de6bd8`), imported as [`Varenicline_Ravva2009_nlmixr2lib`](drugs/drug_varenicline/Varenicline_Ravva2009_nlmixr2lib.md). This record's Modelica model is compared with that model solved in rxode2 (same dose and pulse), and the parameters both carry are compared value by value.

**Verdict: Not comparable** — the pipeline's record has no simulated Modelica model.  
_No comparison of the curves: the pipeline's record has no simulated model, the import kept no rxode2 curve, the routes or the typical subjects' body weights differ, or the paper's DOI does not match._

| parameter | this pipeline | nlmixr2lib | ratio | |
|---|---|---|---|---|
| CL | 10.4 l h⁻¹ | 10.4 L/h | 1 | ✓ |
| V1 | 337 l | 337 L | 1 | ✓ |
| Q | — | 2.08 L/h | — | nlmixr2lib only |
| V2 | 78.1 l | 78.1 L | 1 | ✓ |
| Q2 | 2.08 l h⁻¹ | — | — | pipeline only |
| ka | 0.98 h -1 | 1.69 1/h | 0.5799 | ✗ |
| tlag | — | 0.43 h | — | nlmixr2lib only |

<sub>Typical values as printed; compared in SI units within 5%. Apparent (CL/F) and plain (CL) values are one row; a central volume numbered V2 (NONMEM) is V1 here.</sub>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.579). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C5 dimension mismatch on a structural parameter — unit dimension conflicts with the parameter: Q95 unit h⁻¹ (1 / [time]) vs [time].**

A reported unit could not be converted (equation variable and t1/2ka ), so that value has no SI equivalent. Extracted — varenicline: CL 10.4 l h⁻¹, CLR 0.54 l h⁻¹, V2 337 l, V3 78.1 l, Q2 2.08 l h⁻¹, t1/2ka 1.69 h⁻¹, t1/2α 0.43 h, kabs 0.98 h -1.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on the value of 059: this record has none, the second reading 19715.9; it also differs on 7 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| θ_CL | `Q22` · CL | 10.4 | l h⁻¹ | 2.889e-06 | m3/s | l/h | llm (0.6) | Ravva_2009_table_p6_2:row1:col1 | None (None% RSE) |
| θ_CRCL | `Q26` · CLR | 0.54 | l h⁻¹ | 1.5e-07 | m3/s | l/h | llm (0.6) | Ravva_2009_table_p6_2:row2:col1 |  |
| θ_black | `Q900` · equation variable | 0.92 | l |  |  | l | llm (0.6) | Ravva_2009_table_p6_2:row3:col1, Ravva_2009_table_p6_2:row9:col1 |  |
| θ_V2 | `Q64` · V2 | 337 | l | 0.337 | m3 | l | llm (0.6) | Ravva_2009_table_p6_2:row6:col1 | None (None% RSE) |
| θ_V3 | `Q77` · V3 | 78.1 | l | 0.0781 | m3 | l | llm (0.6) | Ravva_2009_table_p6_2:row12:col1 |  |
| θ_Q | `Q99` · Q2 | 2.08 | l h⁻¹ | 5.778e-07 | m3/s | l/h | llm (0.6) | Ravva_2009_table_p6_2:row15:col1 |  |
| θ_ka | `Q95` · t1/2ka | 1.69 | h⁻¹ |  |  | 1/h | llm (0.6) | Ravva_2009_table_p6_2:row18:col1 |  |
| θ_Al原因ag | `Q59` · t1/2α | 0.43 | h | 1548 | s | h | llm (0.6) | Ravva_2009_table_p6_2:row20:col1 |  |
| θ_other | `Q900` · θ_other | 0.71 |  |  |  |  |  |  |  |
| ka fixed | `Q49` · kabs | 0.98 | h -1 | 0.0002722 | 1/s | 1/h | review_gapfill (0.7) | Glatard_2019:review |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'ω²_CL' routed out of structural estimates ('Interindividual variance')
- table section iiv: 'ω²_V2' routed out of structural estimates ('Interindividual variance')
- table section iiv: 'ω²_Ka' routed out of structural estimates ('Interindividual variance')
- table section iiv: 'cov_Ka-V2' routed out of structural estimates ('Interindividual variance')
- table section iiv: 'cov_CL-V2' routed out of structural estimates ('Interindividual variance')
- table section iiv: 'cov_Ka-CL' routed out of structural estimates ('Interindividual variance')
- table section iiv: 'ω²_V3' routed out of structural estimates ('Interindividual variance')
- table section iiv: 'ω²_Q' routed out of structural estimates ('Interindividual variance')
- kept covariate coefficient θ_other=0.71 (covariate other) — not an ontology parameter
- dropped duplicate Q22 ('θ_WT', value '0.75') — already have one for this compound
- routed 'θ_AGE' → Q314 (omega_cov) to covariance — variability estimate, not a structural parameter
- unit_dimension_mismatch: 'θ_ka' → Q95 (unit '1 / [time]' vs ontology '[time]') — route to review
- dropped unlinked row (NIL): '013' — extend the ontology if this is a real PK parameter (source ['Ravva_2009_table_p6_1:row1:col2'])
- dropped unlinked row (NIL): '016' — extend the ontology if this is a real PK parameter (source ['Ravva_2009_table_p6_1:row3:col2'])
- dropped duplicate Q900 ('042', value '-823') — already have one for this compound
- dropped unlinked row (NIL): '043' — extend the ontology if this is a real PK parameter (source ['Ravva_2009_table_p6_1:row5:col2', 'Ravva_2009_table_p6_1:row5:col3'])
- dropped unlinked row (NIL): '059' — extend the ontology if this is a real PK parameter (source ['Ravva_2009_table_p6_1:row7:col2', 'Ravva_2009_table_p6_1:row7:col3'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=varenicline
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 3C — review compartment count
- status held at "Needs review" — not promoted
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)
- gap-filled Q49 (kabs) from Glatard_2019's review values (primary lacked it)

**Extraction notes:**
- table Ravva_2009_table_p6_2: unbound_uncertainty
- table Ravva_2009_table_p6_1: units_need_context
- table Ravva_2009_table_p6_1: unparsed_numeric_cell
- companion parameter table p6_1 transcribed (8 record(s), model stage 'full')

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.579 (11/19 fields) | 8 |

<details><summary>8 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[059]` |  | 19715.9 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ_age]` |  | 0.13 | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ_al原因ag].parameter_id` | Q59 | Q83 | mismatch |
| `gpt-oss-120b` | `parameters[θ_black].parameter_id` | Q900 | Q61 | mismatch |
| `gpt-oss-120b` | `parameters[θ_crcl]` | 0.54 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ_ka].parameter_id` | Q95 | Q49 | mismatch |
| `gpt-oss-120b` | `parameters[θ_other]` | 0.71 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[θ_q].parameter_id` | Q99 | Q30 | mismatch |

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
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Ravva_2009_table_p6_2:row1:col1'] |
| C5_dimension_Q26 | pass | [length] ** 3 / [time] |  | ['Ravva_2009_table_p6_2:row2:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Glatard_2019:review'] |
| C5_dimension_Q59 | pass | [time] |  | ['Ravva_2009_table_p6_2:row20:col1'] |
| C5_dimension_Q64 | pass | [length] ** 3 |  | ['Ravva_2009_table_p6_2:row6:col1'] |
| C5_dimension_Q77 | pass | [length] ** 3 |  | ['Ravva_2009_table_p6_2:row12:col1'] |
| C5_dimension_Q95 | fail | [time] | h⁻¹ (1 / [time]) | ['Ravva_2009_table_p6_2:row18:col1'] |
| C5_dimension_Q99 | pass | [length] ** 3 / [time] |  | ['Ravva_2009_table_p6_2:row15:col1'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 10.4 | ['Ravva_2009_table_p6_2:row1:col1'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 10.4 L/h | ['Ravva_2009_table_p6_2:row1:col1'] |
| C9_phys_window_Q64 | pass | volume within physiological range | 337 L | ['Ravva_2009_table_p6_2:row6:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bvarenicline%5D%20Varenicline_Ravva2009_reference&amp;body=Drug%3A%20varenicline%0ARecord%3A%20Varenicline_Ravva2009_reference%0APaper%3A%20Ravva_2009%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_varenicline%2FVarenicline_Ravva2009_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-23 16:50 UTC</sub>
