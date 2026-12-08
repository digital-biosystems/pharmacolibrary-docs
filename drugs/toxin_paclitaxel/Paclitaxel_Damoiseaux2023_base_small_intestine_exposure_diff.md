<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Plant toxins&quot;,&quot;href&quot;:&quot;toxins/PLANT.md&quot;},{&quot;label&quot;:&quot;Paclitaxel&quot;,&quot;href&quot;:&quot;drugs/toxin_paclitaxel/&quot;},{&quot;label&quot;:&quot;Damoiseaux_2023 \u00b7 base_small_intestine_exposure_difference_from_base_model&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Paclitaxel_Fujita1994_reference&quot;,&quot;label&quot;:&quot;Fujita_1994_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_paclitaxel/Paclitaxel_Fujita1994_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Paclitaxel — `Paclitaxel_Damoiseaux2023_base_small_intestine_exposure_diff`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> C9 clearance/volume outside physiological window (implausible magnitude — unit/scale extraction error).

<div class="pk-model-meta" hidden drug="Paclitaxel" model-id="Paclitaxel_Damoiseaux2023_base_small_intestine_exposure_diff" status="rejected" stale="false" population="infants 0 to 1 years old" measured-compound="Paclitaxel" parameterization="mechanistic" topology="1C"></div>

## Citation
Damoiseaux D, Amant F, Beijnen JH, Barnett S, Veal GJ, Huitema ADR et al. Physiologically-based pharmacokinetic model to predict doxorubicin and paclitaxel exposure in infants through breast milk. CPT: pharmacometrics & systems pharmacology 12(12):1931–1944 (2023).
  ·  DOI: [10.1002/psp4.13043](https://doi.org/10.1002/psp4.13043)

## Population and dosing

**Population:** infants 0 to 1 years old · condition exposure through breastfeeding after maternal chemotherapy (simulated) · age group infant · n = 500.

**Dosing:** 2.73, 18.97 mg, oral, multiple.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 7 extracted, plus 1 covariate effect.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="fg_doxorubicin fu_doxorubicin ktr_doxorubicin clh_doxorubicin calculation_method_for_the_partition_coefficient_pk_sim_doxorubicin mtt_doxorubicin cl_paclitaxel v_paclitaxel"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Specific intestinal permeability +100% | FG | 97 |  |
| Fraction unbound −25% | fu | 100 |  |
| GIT transit time small intestine +25% | ktr | 107 |  |
| Hepatic clearance −25% | CLH | 103 |  |
| calculation_method_for_the_partition_coefficient_pk_sim | calculation_method_for_the_partition_coefficient_pk_sim | 73 |  |
| GIT transit time stomach +25% | MTT | 100 |  |
| CLPTX | CL | 0.909 | mL/h |
| VNPcentral | V | 1.32 | mL |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_paclitaxel/Paclitaxel_Damoiseaux2023_base_small_intestine_exposure_diff/Paclitaxel_Damoiseaux2023_base_small_intestine_exposure_diff_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.529). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**C9 clearance/volume outside physiological window (implausible magnitude — unit/scale extraction error).**

Extracted — Doxorubicin: FG 97, fu 100, ktr 107, CLH 103, MTT 100; paclitaxel: CL 0.909 mL/h, V 1.32 mL.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on bioavailability: this record has none, the second reading 4; it also differs on 7 more fields. That field shapes the model, so the record is marked disputed.

<sub>the checker's own wording — not yet put into words by an LLM</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Specific intestinal permeability +100% | `Q41` · FG | 97 |  | 0.97 |  |  | llm (0.6) | psp413043-tbl-0002:row1:col6, Damoiseaux_2023_table_1:row0:col6 |
| Fraction unbound −25% | `Q46` · fu | 100 |  | 1 |  |  | llm_confirmed (0.6) | psp413043-tbl-0002:row3:col6, Damoiseaux_2023_table_1:row2:col6 |
| GIT transit time small intestine +25% | `Q306` · ktr | 107 |  |  |  |  | llm (0.6) | psp413043-tbl-0002:row6:col6, Damoiseaux_2023_table_1:row3:col6 |
| Hepatic clearance −25% | `Q25` · CLH | 103 |  |  |  |  | llm_confirmed (0.6) | psp413043-tbl-0002:row7:col6 |
| calculation_method_for_the_partition_coefficient_pk_sim | `Q900` · calculation_method_for_the_partition_coefficient_pk_sim | 73 |  |  |  |  |  | psp413043-tbl-0002:row10:col6, Damoiseaux_2023_table_1:row12:col6 |
| GIT transit time stomach +25% | `Q81` · MTT | 100 |  |  |  |  | llm (0.6) | psp413043-tbl-0002:row14:col6, Damoiseaux_2023_table_1:row11:col6 |
| CLPTX | `Q22` · CL | 0.909 | mL/h | 2.525e-10 | m3/s | L/h | review_gapfill (0.7) | Cheng_2021:review |
| VNPcentral | `Q61` · V | 1.32 | mL | 1.32e-06 | m3 | L | review_gapfill (0.7) | Cheng_2021:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| bioavailability (paclitaxel, AUC0‐inf) | Q40 | exact |

## Departures & gaps

**Interpretation flags:**
- 'Specific intestinal permeability +100%' → Q41: printed without a unit and above 1 — read as a percentage
- 'Specific intestinal permeability +50%' → Q41: printed without a unit and above 1 — read as a percentage
- dropped duplicate Q41 ('Specific intestinal permeability +50%', value '100') — already have one for this compound
- 'Fraction unbound −25%' → Q46: printed without a unit and above 1 — read as a percentage
- dropped unlinked row (NIL): 'Without food' — extend the ontology if this is a real PK parameter (source ['psp413043-tbl-0002:row4:col6', 'Damoiseaux_2023_table_1:row13:col6'])
- dropped unlinked row (NIL): 'GIT transit time large intestine +25%' — extend the ontology if this is a real PK parameter (source ['psp413043-tbl-0002:row5:col6', 'Damoiseaux_2023_table_1:row8:col6'])
- dropped unlinked row (NIL): 'DNA reference concentration −25%' — extend the ontology if this is a real PK parameter (source ['psp413043-tbl-0002:row8:col6'])
- dropped unlinked row (NIL): 'DNA intestinal reference concentration −25%' — extend the ontology if this is a real PK parameter (source ['psp413043-tbl-0002:row9:col6'])
- covariate level 'Calculation method for the partition coefficient PK‐Sim' → Q900:calculation_method_for_the_partition_coefficient_pk_sim = 73 (additive_shift on Q25)
- dropped unlinked row (NIL): 'Base model' — extend the ontology if this is a real PK parameter (source ['psp413043-tbl-0002:row11:col6', 'Damoiseaux_2023_table_1:row9:col6'])
- dropped unlinked row (NIL): 'DNA reference concentration +25%' — extend the ontology if this is a real PK parameter (source ['psp413043-tbl-0002:row12:col6'])
- dropped unlinked row (NIL): 'DNA other tissue reference concentration −25%' — extend the ontology if this is a real PK parameter (source ['psp413043-tbl-0002:row13:col6'])
- 'Fraction unbound +25%' → Q46: printed without a unit and above 1 — read as a percentage
- dropped duplicate Q46 ('Fraction unbound +25%', value '100') — already have one for this compound
- dropped unlinked row (NIL): 'GIT pH upper ileum of 5.8' — extend the ontology if this is a real PK parameter (source ['Damoiseaux_2023_table_1:row4:col6'])
- dropped unlinked row (NIL): 'GIT pH lower ileum of 6.0' — extend the ontology if this is a real PK parameter (source ['Damoiseaux_2023_table_1:row5:col6'])
- dropped unlinked row (NIL): 'GIT pH lower jejunum of 5.5' — extend the ontology if this is a real PK parameter (source ['Damoiseaux_2023_table_1:row6:col6'])
- dropped unlinked row (NIL): 'GIT pH upper jejunum of 5.0' — extend the ontology if this is a real PK parameter (source ['Damoiseaux_2023_table_1:row7:col6'])
- dropped unlinked row (NIL): 'GIT pH duodenum of 4.8' — extend the ontology if this is a real PK parameter (source ['Damoiseaux_2023_table_1:row10:col6'])
- implicit units: LLM call failed (JSONDecodeError: Extra data: line 1 column 350 (char 349)) — units left missing
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Paclitaxel
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted
- model-stage split: 'small intestine exposure difference from base model (%)' is the base model of Damoiseaux_2023 (paper reports 6 stages: auc0‐inf (μm * h) large intestine, auc0‐inf (μm * h) peripheral blood, auc0‐inf (μm * h) small intestine, large intestine exposure difference from base model (%), peripheral blood exposure difference from base model (%), small intestine exposure difference from base model (%)); same population, different model-building step
- gap-filled Q22 (CL) from Cheng_2021's review values (primary lacked it)
- gap-filled Q61 (V) from Cheng_2021's review values (primary lacked it)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- companion parameter table 1 transcribed (90 record(s))
- LLM selected parameter table(s) 1, 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.529 (9/17 fields) | 8 |

<details><summary>8 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.bioavailability.theta` |  | 4 | only_one_extracted |
| `gpt-oss-120b` | `parameters[bioavailability].value` |  | 4 | mismatch |
| `gpt-oss-120b` | `parameters[calculation_method_for_the_partition_coefficient_pk_sim]` | 73 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[git transit time small intestine +25%].parameter_id` | Q306 | Q311 | mismatch |
| `gpt-oss-120b` | `parameters[hepatic clearance -25%].covariate_forms` | ['additive_shift'] | [] | mismatch |
| `gpt-oss-120b` | `parameters[specific intestinal permeability +100%].covariate_forms` | [] | ['additive_shift'] | mismatch |
| `gpt-oss-120b` | `parameters[specific intestinal permeability +100%].parameter_id` | Q41 | Q410 | mismatch |
| `gpt-oss-120b` | `parameters[theta_kp_category]` |  | 73 | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 5 |  |
| C0c_disposition_complete | fail |  |  |  |
| C2_reference | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Cheng_2021:review'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Cheng_2021:review'] |
| C5_unit_missing_Q25 | fail | [length] ** 3 / [time] |  | ['psp413043-tbl-0002:row7:col6'] |
| C5_unit_missing_Q306 | fail | 1 / [time] |  | ['psp413043-tbl-0002:row6:col6', 'Damoiseaux_2023_table_1:row3:col6'] |
| C5_unit_missing_Q81 | fail | [time] |  | ['psp413043-tbl-0002:row14:col6', 'Damoiseaux_2023_table_1:row11:col6'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 0.909 | ['Cheng_2021:review'] |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | fail | clearance within physiological range | 0.000909 L/h | ['Cheng_2021:review'] |
| C9_phys_window_Q61 | fail | volume within physiological range | 0.00132 L | ['Cheng_2021:review'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bpaclitaxel%5D%20Paclitaxel_Damoiseaux2023_base_small_intestine_exposure_diff&amp;body=Drug%3A%20paclitaxel%0ARecord%3A%20Paclitaxel_Damoiseaux2023_base_small_intestine_exposure_diff%0APaper%3A%20Damoiseaux_2023%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_paclitaxel%2FPaclitaxel_Damoiseaux2023_base_small_intestine_exposure_diff%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-05 23:01 UTC</sub>
