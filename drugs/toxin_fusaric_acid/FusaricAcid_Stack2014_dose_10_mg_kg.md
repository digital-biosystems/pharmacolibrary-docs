<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Fungal toxins&quot;,&quot;href&quot;:&quot;toxins/FUNG.md&quot;},{&quot;label&quot;:&quot;Fusaric Acid&quot;,&quot;href&quot;:&quot;drugs/toxin_fusaric_acid/&quot;},{&quot;label&quot;:&quot;Stack_2014 \u00b7 dose_10_mg_kg&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;FusaricAcid_Stack2014_reference&quot;,&quot;label&quot;:&quot;Stack_2014_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_fusaric_acid/FusaricAcid_Stack2014_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Fusaric Acid — `FusaricAcid_Stack2014_dose_10_mg_kg`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> The record was rejected because the volume of distribution is listed as 135.7 mL, causing an implausibly low clearance-to-volume ratio due to a missing unit conversion.

<div class="pk-model-meta" hidden drug="Fusaric Acid" model-id="FusaricAcid_Stack2014_dose_10_mg_kg" status="rejected" stale="false" population="Male Sprague-Dawley rats" measured-compound="Fusaric Acid" parameterization="mechanistic" topology="1C"></div>

## Citation
Stack BC, Ye J, Willis R, Hubbard M, Hendrickson HP. Determination of oral bioavailability of fusaric acid in male Sprague-Dawley rats. Drugs in R&D 14(2):139–145 (2014).
  ·  DOI: [10.1007/s40268-014-0051-y](https://doi.org/10.1007/s40268-014-0051-y)

## Population and dosing

**Population:** Male Sprague-Dawley rats.

**Dosing:** 1750 mg, other, single.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2z_fusaric_acid auc_fusaric_acid v_fusaric_acid cl_fusaric_acid"></div>

| label | parameter | value | unit |
|---|---|---|---|
| t ½ (min) | t1/2z | 40.3 | min |
| AUC∞ (mol-min/L) | AUC∞ | 26723 | mol-min/L |
| Vd (ml) | V | 135.7 | ml |
| CL (min/ml-kg) | CL | 3.07 | mL/min/kg |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_fusaric_acid/FusaricAcid_Stack2014_dose_10_mg_kg/FusaricAcid_Stack2014_dose_10_mg_kg_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record was rejected because the volume of distribution is listed as 135.7 mL, causing an implausibly low clearance-to-volume ratio due to a missing unit conversion.**

The clearance of 3.07 mL/min/kg and volume of 135.7 mL create a terminal half-life of only 30 seconds, contradicting the reported 40.3 min. The volume unit was not converted to an absolute scale, leaving the parameter in unnormalized milliliters rather than weight-adjusted units. This unit mismatch caused the physiological plausibility check for the clearance-to-volume ratio to fail. Extracted — fusaric acid: t1/2z 40.3 min, AUC∞ 2.67e+04 mol-min/L, V 136 ml, CL 3.07 mL/min/kg.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| t ½ (min) | `Q57` · t1/2z | 40.3 | min | 2418 | s | min | half_life_rule (0.95) | Stack_2014_table_3:row1:col1 |
| AUC∞ (mol-min/L) | `Q17` · AUC∞ | 26723 | mol-min/L |  |  | (min·m·ol)/l | exact (1) | Stack_2014_table_3:row2:col1 |
| Vd (ml) | `Q61` · V | 135.7 | ml | 0.0001357 | m3 | ml | exact (1) | Stack_2014_table_3:row3:col1 |
| CL (min/ml-kg) | `Q22` · CL | 3.07 | mL/min/kg | 3.582e-06 | m3/s | L/h | exact (1) | Stack_2014_table_3:row4:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- unit_dimension_unknown: 'mol-min/L' (AUC∞)
- unit_dimension_unknown: 'min/ml-kg' (CL)
- dropped value-less row: 'AUC IV'
- dropped value-less row: 'AUC PO'
- dropped value-less row: 'CL'
- dropped value-less row: 'C max'
- dropped value-less row: 'IV'
- dropped value-less row: 'PO'
- dropped value-less row: 'T ½'
- dropped value-less row: 'T max'
- dropped value-less row: 'Vd'
- dropped value-less row: 'a'
- dropped value-less row: 'b'
- dropped value-less row: 'c'
- implicit units: 'AUC∞ (mol-min/L)' — the LLM proposed 'mol-min/L', whose dimension does not fit Q17; left unset
- implicit units: 'CL (min/ml-kg)' → mL/min/kg (from the popPK convention: "The provided label 'min/ml-kg' indicates a clearance normalized by body weight. In population pharmacokinetics, clearanc")
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Fusaric Acid
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- population split: 'dose / 10 mg/kg' subgroup of Stack_2014 (paper reports 4 populations: average, dose / 10 mg/kg, dose / 25 mg/kg, dose / 75 mg/kg)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of Q: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- transposed table Tab2: logical view retains original source coordinates
- companion parameter table 3 transcribed (12 record(s))
- LLM selected parameter table(s) 2, 3

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | ratio | tol | source |
|---|---|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |  |  |
| C0b_disposition_core | pass |  |  |  |  |  |
| C0c_disposition_complete | pass |  |  |  |  |  |
| C1_half_life_beta | pass | 33 | 30.64 | 0.9284 | 0.25 | reported t½β |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  |  |  | ['Stack_2014_table_3:row4:col1'] |
| C5_dimension_Q57 | pass | [time] |  |  |  | ['Stack_2014_table_3:row1:col1'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  |  |  | ['Stack_2014_table_3:row3:col1'] |
| C5_unit_missing_Q17 | fail | [mass] * [time] / [length] ** 3 | mol-min/L |  |  | ['Stack_2014_table_3:row2:col1'] |
| C6_cl_magnitude | pass | &lt;= 90.0 L/h | 3.07 |  |  | ['Stack_2014_table_3:row4:col1'] |
| C8_topology | pass |  |  |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 12.9 L/h |  |  | ['Stack_2014_table_3:row4:col1'] |
| C9_phys_window_Q61 | fail | volume within physiological range | 0.136 L |  |  | ['Stack_2014_table_3:row3:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfusaric_acid%5D%20FusaricAcid_Stack2014_dose_10_mg_kg&amp;body=Drug%3A%20fusaric_acid%0ARecord%3A%20FusaricAcid_Stack2014_dose_10_mg_kg%0APaper%3A%20Stack_2014%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_fusaric_acid%2FFusaricAcid_Stack2014_dose_10_mg_kg%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-19 05:13 UTC</sub>
