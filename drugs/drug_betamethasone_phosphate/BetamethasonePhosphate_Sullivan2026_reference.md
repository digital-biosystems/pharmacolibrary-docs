<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Drugs&quot;,&quot;href&quot;:&quot;README.md&quot;},{&quot;label&quot;:&quot;Betamethasone phosphate&quot;,&quot;href&quot;:&quot;drugs/drug_betamethasone_phosphate/&quot;},{&quot;label&quot;:&quot;Sullivan_2026 \u00b7 reference&quot;}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Betamethasone phosphate — `BetamethasonePhosphate_Sullivan2026_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--species" title="Animal study (horse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">horse</span>

> The values below are the extraction as recorded and are not verified; Evidence & review says what failed.

<div class="pk-model-meta" hidden drug="Betamethasone phosphate" model-id="BetamethasonePhosphate_Sullivan2026_reference" status="rejected" stale="false" population="exercised Thoroughbred horses" measured-compound="betamethasone" parameterization="apparent" topology="2C"></div>

## Citation
Sullivan J, Blea J, McKemie DS, Kass PH, Knych HK. Pharmacokinetics and Anti-Inflammatory Effects of Intramuscular Betamethasone in Exercised Thoroughbred Horses. Journal of veterinary pharmacology and therapeutics 49(3):295–305 (2026).
  ·  DOI: [10.1111/jvp.70052](https://doi.org/10.1111/jvp.70052)

## Population and dosing

**Population:** exercised Thoroughbred horses.

**Dosing:** 12 mg, im, single.

**Dosed compound ≠ measured compound:** dosed betamethasone sodium phosphate and betamethasone acetate, measured betamethasone.

> **Species: horse.** This record comes from an animal study (horse), not from people. The values, the model and its simulation are shown as the paper reports them — they describe that system, not human pharmacology (read from the LLM relevance screen, p(non-human) 1.00).

## Model

**Structure:** 2-compartment; no model was built for this record.  
**Parameterization:** CL/F, V/F, V2/F, V3/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 10 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="kabs_betamethasone v_f_betamethasone v2_f_betamethasone v3_f_betamethasone cl_f_betamethasone kel_betamethasone cmax_betamethasone tmax_betamethasone auc_betamethasone t1_2z_betamethasone"></div>

| label | parameter | value | unit | IIV |
|---|---|---|---|---|
| tvKa (1/h) | kabs | 0.272 | 1/h | 0.013 (None% RSE) |
| tvV/F (L/kg) | V/F | 0.108 | L/kg |  |
| tvV2/F (L/kg) | V2/F | 2.92 | L/kg |  |
| tvV3/F (L/kg) | V3/F | 5.60 | L/kg |  |
| tvCl/F (mL/min/kg) | CL/F | 5.85 | mL/min/kg |  |
| Ke (1/h) | kel | 3.26 | 1/h |  |
| C max (ng/mL) | Cmax | 6.43 | ng/mL |  |
| T max (h) | tmax | 0.69 | h |  |
| AUC (ng h/mL) | AUC | 64.0 | ng h/mL |  |
| Terminal HL (h) | t1/2z | 30.5 | h |  |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/drug_betamethasone_phosphate/BetamethasonePhosphate_Sullivan2026_reference/BetamethasonePhosphate_Sullivan2026_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.533). Primary extraction retained.">cross-check: disputed</span> <span class="pk-badge pk-badge--species" title="Animal study (horse), not measured in people (from the LLM relevance screen, p(non-human) 1.00).">horse</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on which compound was dosed: this record has betamethasone sodium phosphate and betamethasone acetate, the second reading betamethasone sodium phosphate/betamethasone acetate; it also differs on 6 more fields. That field shapes the model, so the record is marked disputed.

_No reviewer record yet — the status is the scholar's closed-form checks; simulation-based reviewer checks have not been run._

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source | IIV |
|---|---|---|---|---|---|---|---|---|---|
| tvKa (1/h) | `Q49` · kabs | 0.272 | 1/h | 7.556e-05 | 1/s | 1/h | tv_prefix (0.95) | Sullivan_2026_table_p6_1:row0:col1 | 0.013 (None% RSE) |
| tvV/F (L/kg) | `Q76` · V/F | 0.108 | L/kg | 0.00756 | m3 | l/kg | tv_prefix (0.95) | Sullivan_2026_table_p6_1:row1:col1 |  |
| tvV2/F (L/kg) | `Q82` · V2/F | 2.92 | L/kg | 0.2044 | m3 | l/kg | tv_prefix (0.95) | Sullivan_2026_table_p6_1:row2:col1 |  |
| tvV3/F (L/kg) | `Q78` · V3/F | 5.60 | L/kg | 0.392 | m3 | l/kg | tv_prefix (0.95) | Sullivan_2026_table_p6_1:row3:col1 |  |
| tvCl/F (mL/min/kg) | `Q27` · CL/F | 5.85 | mL/min/kg | 6.825e-06 | m3/s | ml/(min·kg) | tv_prefix (0.95) | Sullivan_2026_table_p6_1:row4:col1 |  |
| Ke (1/h) | `Q47` · kel | 3.26 | 1/h | 0.0009056 | 1/s | 1/h | exact (1) | Sullivan_2026_table_p6_1:row8:col1 |  |
| C max (ng/mL) | `Q32` · Cmax | 6.43 | ng/mL | 6.43e-06 | kg/m3 | ng/ml | space_fold (0.95) | Sullivan_2026_table_2:row0:col1, Sullivan_2026_table_2:row0:col2 |  |
| T max (h) | `Q56` · tmax | 0.69 | h | 2484 | s | h | space_fold (0.95) | Sullivan_2026_table_2:row1:col1, Sullivan_2026_table_2:row1:col2 |  |
| AUC (ng h/mL) | `Q88` · AUC | 64.0 | ng h/mL | 0.2304 | kg*s/m3 | (h·ng)/ml | exact (1) | Sullivan_2026_table_2:row2:col1, Sullivan_2026_table_2:row2:col2 |  |
| Terminal HL (h) | `Q57` · t1/2z | 30.5 | h | 1.098e+05 | s | h | llm (0.6) | Sullivan_2026_table_2:row3:col1, Sullivan_2026_table_2:row3:col2 |  |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><td><code>IIV</code></td><td>Reported interindividual variability.</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- table section iiv: 'Ka' routed out of structural estimates ('Between subject variability')
- table section iiv: 'V' routed out of structural estimates ('Between subject variability')
- table section iiv: 'V2' routed out of structural estimates ('Between subject variability')
- table section iiv: 'V3' routed out of structural estimates ('Between subject variability')
- table section iiv: 'Cl' routed out of structural estimates ('Between subject variability')
- table section iiv: 'Cl2' routed out of structural estimates ('Between subject variability')
- table section iiv: 'Cl3' routed out of structural estimates ('Between subject variability')
- column 'mean ± sd' classified 'ci' by the LLM but kept as the estimate: the header names the point value
- dropped duplicate Q27 ('tvCl2/F (mL/min/kg)', value '6.37') — already have one for this compound
- dropped duplicate Q27 ('tvCl3/F (mL/min/kg)', value '2.44') — already have one for this compound
- dropped unlinked row (NIL): 'stdev0' — extend the ontology if this is a real PK parameter (source ['Sullivan_2026_table_p6_1:row7:col1'])
- dropped duplicate Q47 ('HL Ke', value '0.21') — already have one for this compound
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=betamethasone
- structure disagreement: deterministic 2C vs LLM 3C — review compartment count
- molar mass: PubChem entry choice failed (JSONDecodeError)
- molar mass: none of 2 PubChem candidate(s) is 'betamethasone' (LLM) — left in mass units
- molar mass: none found for 'betamethasone' — its concentrations stay mass-only
- review gap-fill skipped: this record measures 'betamethasone', not betamethasone_phosphate — the review values are the parent's

**Extraction notes:**
- table Sullivan_2026_table_p6_1: unbound_uncertainty
- companion parameter table 2 transcribed (12 record(s))
- LLM selected parameter table(s) 2, 3

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.533 (8/15 fields) | 7 |

<details><summary>7 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.links` | [] | [['betamethasone sodium phosphate/betamethasone acetate', 'betamethasone', 'hydrolysis']] | mismatch |
| `gpt-oss-120b` | `parameters[auc]` | 64.0 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[c max]` | 6.43 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[hl ke]` |  | 0.21 | only_one_extracted |
| `gpt-oss-120b` | `parameters[t max]` | 0.69 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[terminal hl]` | 30.5 |  | only_one_extracted |
| `gpt-oss-120b` | `screen.dose_compound` | betamethasone sodium phosphate and betamethasone acetate | betamethasone sodium phosphate/betamethasone acetate | mismatch |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 10 |  |
| C0b_disposition_core | pass |  |  |  |
| C0c_disposition_complete | pass |  |  |  |
| C5_dimension_Q27 | pass | [length] ** 3 / [time] |  | ['Sullivan_2026_table_p6_1:row4:col1'] |
| C5_dimension_Q32 | pass | [mass] / [length] ** 3 |  | ['Sullivan_2026_table_2:row0:col1', 'Sullivan_2026_table_2:row0:col2'] |
| C5_dimension_Q47 | pass | 1 / [time] |  | ['Sullivan_2026_table_p6_1:row8:col1'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Sullivan_2026_table_p6_1:row0:col1'] |
| C5_dimension_Q56 | pass | [time] |  | ['Sullivan_2026_table_2:row1:col1', 'Sullivan_2026_table_2:row1:col2'] |
| C5_dimension_Q57 | pass | [time] |  | ['Sullivan_2026_table_2:row3:col1', 'Sullivan_2026_table_2:row3:col2'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Sullivan_2026_table_p6_1:row1:col1'] |
| C5_dimension_Q78 | pass | [length] ** 3 |  | ['Sullivan_2026_table_p6_1:row3:col1'] |
| C5_dimension_Q82 | pass | [length] ** 3 |  | ['Sullivan_2026_table_p6_1:row2:col1'] |
| C5_dimension_Q88 | pass | [mass] * [time] / [length] ** 3 |  | ['Sullivan_2026_table_2:row2:col1', 'Sullivan_2026_table_2:row2:col2'] |
| C7_apparent_coherence | pass |  |  |  |
| C8_topology | fail |  |  |  |
| C9_phys_window_Q27 | pass | clearance within physiological range | 24.6 L/h | ['Sullivan_2026_table_p6_1:row4:col1'] |
| C9_phys_window_Q76 | pass | volume within physiological range | 7.56 L | ['Sullivan_2026_table_p6_1:row1:col1'] |
| C9_phys_window_Q82 | pass | volume within physiological range | 204 L | ['Sullivan_2026_table_p6_1:row2:col1'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbetamethasone_phosphate%5D%20BetamethasonePhosphate_Sullivan2026_reference&amp;body=Drug%3A%20betamethasone_phosphate%0ARecord%3A%20BetamethasonePhosphate_Sullivan2026_reference%0APaper%3A%20Sullivan_2026%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Fdrug_betamethasone_phosphate%2FBetamethasonePhosphate_Sullivan2026_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-11 22:27 UTC</sub>
