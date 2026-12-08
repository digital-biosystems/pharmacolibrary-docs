<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Fungal toxins&quot;,&quot;href&quot;:&quot;toxins/FUNG.md&quot;},{&quot;label&quot;:&quot;Fusaric Acid&quot;,&quot;href&quot;:&quot;drugs/toxin_fusaric_acid/&quot;},{&quot;label&quot;:&quot;Stack_2014 \u00b7 average&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;FusaricAcid_Stack2014_reference&quot;,&quot;label&quot;:&quot;Stack_2014_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_fusaric_acid/FusaricAcid_Stack2014_reference.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Fusaric Acid — `FusaricAcid_Stack2014_average`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

> The record was refused because the Cmax of 290 µM for fusaric acid has a unit dimension incompatible with mass concentration.

<div class="pk-model-meta" hidden drug="Fusaric Acid" model-id="FusaricAcid_Stack2014_average" status="rejected" stale="false" population="Male Sprague-Dawley rats" measured-compound="Fusaric Acid" parameterization="apparent" topology="2C"></div>

## Citation
Stack BC, Ye J, Willis R, Hubbard M, Hendrickson HP. Determination of oral bioavailability of fusaric acid in male Sprague-Dawley rats. Drugs in R&D 14(2):139–145 (2014).
  ·  DOI: [10.1007/s40268-014-0051-y](https://doi.org/10.1007/s40268-014-0051-y)

## Population and dosing

**Population:** Male Sprague-Dawley rats.

**Dosing:** 1750 mg, other, single.

> **Species: rat.** This record comes from an animal study (rat), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 8 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="t1_2_fusaric_acid t1_2z_fusaric_acid v_fusaric_acid v_f_fusaric_acid cl_fusaric_acid tmax_fusaric_acid cmax_fusaric_acid auc_fusaric_acid"></div>

| label | parameter | value | unit |
|---|---|---|---|
| t ½ (min)b / IV | t1/2β | 33 | min |
| t ½ (min)b / PO | t1/2z | 24 | min |
| Vd (ml/kg)c / IV | V | 251 | ml/kg |
| Vd (ml/kg)c / PO | V/F | 182 | ml/kg |
| CL (ml/min/kg) / IV | CL | 5.4 | ml/min/kg |
| T max (min) | tmax | 19 | min |
| C max (µM) | Cmax | 290 | µM |
| AUCiv (mol-min/L) | AUC | 26408 | mol-min/L |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_fusaric_acid/FusaricAcid_Stack2014_average/FusaricAcid_Stack2014_average_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (rat), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">rat</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**The record was refused because the Cmax of 290 µM for fusaric acid has a unit dimension incompatible with mass concentration.**

The Cmax value of 290 µM was flagged for a unit dimension conflict, as micromolar concentration does not align with the required mass-per-volume dimension. Consequently, the unit could not be converted to SI units, preventing proper model construction. No other parameter values are cited as causes for the rejection. Extracted — fusaric acid: t1/2β 33 min, t1/2z 24 min, V 251 ml/kg, V/F 182 ml/kg, CL 5.4 ml/min/kg, tmax 19 min, Cmax 290 µM, AUC 2.64e+04 mol-min/L.

<sub>reviewed by qwen3.8-flash-next</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| t ½ (min)b / IV | `Q60` · t1/2β | 33 | min | 1980 | s | min | llm (0.6) | Tab2:row6:col1 |
| t ½ (min)b / PO | `Q57` · t1/2z | 24 | min | 1440 | s | min | llm (0.6) | Tab2:row6:col2 |
| Vd (ml/kg)c / IV | `Q61` · V | 251 | ml/kg | 0.01757 | m3 | ml/kg | llm_confirmed (0.6) | Tab2:row6:col3 |
| Vd (ml/kg)c / PO | `Q76` · V/F | 182 | ml/kg | 0.01274 | m3 | ml/kg | llm_corrected (0.6) | Tab2:row6:col4 |
| CL (ml/min/kg) / IV | `Q22` · CL | 5.4 | ml/min/kg | 6.3e-06 | m3/s | ml/(min·kg) | llm_confirmed (0.6) | Tab2:row6:col5 |
| T max (min) | `Q56` · tmax | 19 | min | 1140 | s | min | space_fold (0.95) | Tab2:row6:col7 |
| C max (µM) | `Q32` · Cmax | 290 | µM |  |  | µM | space_fold (0.95) | Tab2:row6:col8 |
| AUCiv (mol-min/L) | `Q88` · AUC | 26408 | mol-min/L |  |  | (min·m·ol)/l | route_fold (0.9) | Tab2:row6:col9 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- dropped duplicate Q22 ('CL (ml/min/kg) / PO', value '5.3') — already have one for this compound
- unit_dimension_mismatch: 'C max (µM)' → Q32 (unit '[length]' vs ontology '[mass] / [length] ** 3') — route to review
- unit_dimension_unknown: 'mol-min/L' (AUC)
- dropped duplicate Q88 ('AUCpo (mol-min/L)', value '15529') — already have one for this compound
- dropped unlinked row (NIL): '(F %)' — extend the ontology if this is a real PK parameter (source ['Tab2:row6:col11'])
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
- implicit units: 'AUCiv (mol-min/L)' — the LLM proposed 'mol-min/L', whose dimension does not fit Q88; left unset
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Fusaric Acid
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- population split: 'average' subgroup of Stack_2014 (paper reports 4 populations: average, dose / 10 mg/kg, dose / 25 mg/kg, dose / 75 mg/kg)

**Extraction notes:**
- transposed table Tab2: logical view retains original source coordinates
- companion parameter table 3 transcribed (12 record(s))
- LLM selected parameter table(s) 2, 3

## Validation

**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 8 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q22 | pass | [length] ** 3 / [time] |  | ['Tab2:row6:col5'] |
| C5_dimension_Q32 | fail | [mass] / [length] ** 3 | µM ([length]) | ['Tab2:row6:col8'] |
| C5_dimension_Q56 | pass | [time] |  | ['Tab2:row6:col7'] |
| C5_dimension_Q57 | pass | [time] |  | ['Tab2:row6:col2'] |
| C5_dimension_Q60 | pass | [time] |  | ['Tab2:row6:col1'] |
| C5_dimension_Q61 | pass | [length] ** 3 |  | ['Tab2:row6:col3'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Tab2:row6:col4'] |
| C5_unit_missing_Q88 | fail | [mass] * [time] / [length] ** 3 | mol-min/L | ['Tab2:row6:col9'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q22 | pass | clearance within physiological range | 22.7 L/h | ['Tab2:row6:col5'] |
| C9_phys_window_Q61 | pass | volume within physiological range | 17.6 L | ['Tab2:row6:col3'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 12.7 L | ['Tab2:row6:col4'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bfusaric_acid%5D%20FusaricAcid_Stack2014_average&amp;body=Drug%3A%20fusaric_acid%0ARecord%3A%20FusaricAcid_Stack2014_average%0APaper%3A%20Stack_2014%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_fusaric_acid%2FFusaricAcid_Stack2014_average%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-11-19 05:13 UTC</sub>
