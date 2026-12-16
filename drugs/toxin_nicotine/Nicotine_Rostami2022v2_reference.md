<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Nicotine&quot;,&quot;href&quot;:&quot;drugs/toxin_nicotine/&quot;},{&quot;label&quot;:&quot;Rostami_2022_2 \u00b7 reference&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Nicotine_Kovar2020_reference&quot;,&quot;label&quot;:&quot;Kovar_2020_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_nicotine/Nicotine_Kovar2020_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Kovar_2020_HR&quot;,&quot;label&quot;:&quot;Kovar_2020 \u00b7 HR&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/toxin_nicotine/pd_Kovar_2020_HR.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Rostami_2022_2_HR&quot;,&quot;label&quot;:&quot;Rostami_2022_2 \u00b7 HR&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/toxin_nicotine/pd_Rostami_2022_2_HR.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Nicotine — `Nicotine_Rostami2022v2_reference`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> Nicotine clearance and volume of distribution were mislabeled with wrong units, causing double correction and implausible magnitudes.

<div class="pk-model-meta" hidden drug="Nicotine" model-id="Nicotine_Rostami2022v2_reference" status="rejected" stale="false" population="adults" measured-compound="Nicotine" parameterization="apparent" topology="1C"></div>

## Citation
Rostami AA, Campbell JL, Pithawalla YB, Pourhashem H, Muhammad-Kah RS, Sarkar MA et al. A comprehensive physiologically based pharmacokinetic (PBPK) model for nicotine in humans from using nicotine-containing products with different routes of exposure. Scientific reports 12(1):1091 (2022).
  ·  DOI: [10.1038/s41598-022-05108-y](https://doi.org/10.1038/s41598-022-05108-y)

## Population and dosing

**Population:** adults · condition exposure · age group adult.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** CLm,norm/F, V/F — apparent, F unknown (apparent — bioavailability not identifiable).  
**Parameters:** 6 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="blood_air_partition_nicotine qh_nicotine q_nicotine fab_nicotine kabs_nicotine v_f_nicotine"></div>

| label | parameter | value | unit |
|---|---|---|---|
| Blood:Air | blood_air_partition | 10000.00 |  |
| Lung | QH | 0.90 | L/h |
| Rapidly perfused | Q | 1.50 | L/h |
| Oral bioavailability | Fab | 0.67 |  |
| Oral absorption rate (h−1) | kabs | 1.34 | h−1 |
| V fc | V/F | 1.34 | mL |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_nicotine/Nicotine_Rostami2022v2_reference/Nicotine_Rostami2022v2_reference_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.5). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Nicotine clearance and volume of distribution were mislabeled with wrong units, causing double correction and implausible magnitudes.**

The apparent clearance parameter was normalized for body weight while also being flagged for apparent bioavailability, creating a double correction error. The volume of distribution was recorded as 1.34 mL instead of typical liters, violating physiological magnitude limits. Additionally, the hepatic flow parameter was mislabeled as lung flow, further indicating extraction errors. Extracted — nicotine: blood_air_partition 1e+04, QH 0.9 L/h, Q 1.5 L/h, Fab 0.67, kabs 1.34 h−1, V/F 1.34 mL.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on how the model is parameterised: this record has apparent, the second reading mechanistic; it also differs on 9 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| Blood:Air | `Q411` · blood_air_partition | 10000.00 |  |  |  |  | llm (0.6) | Tab2:row3:col2 |
| Lung | `Q369` · QH | 0.90 | L/h | 2.5e-07 | m3/s | L/h | llm (0.6) | Tab2:row4:col2 |
| Rapidly perfused | `Q30` · Q | 1.50 | L/h | 4.167e-07 | m3/s | L/h | llm (0.6) | Tab2:row11:col2, Tab2:row16:col2 |
| Oral bioavailability | `Q40` · Fab | 0.67 |  |  |  |  | exact (1) | Tab2:row26:col2 |
| Oral absorption rate (h−1) | `Q49` · kabs | 1.34 | h−1 | 0.0003722 | 1/s | 1/h | llm_confirmed (0.6) | Tab2:row27:col2 |
| V fc | `Q76` · V/F | 1.34 | mL | 1.34e-06 | m3 | L | review_gapfill (0.7) | Ho_2024:review |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

### Unresolved rows _(no Q-code or no value — not parameters)_

| label (paper) | Q-code | link |
|---|---|---|
| Metabolism (L/h/kg BW0.75) | Q375 | llm |
| Urinary clearance (L/h/kg BW0.75) | Q24 | llm_corrected |

## Departures & gaps

**Interpretation flags:**
- table representations disagree for 'Blood:Air'; source reconciliation required
- table representations disagree for 'Lung'; source reconciliation required
- table representations disagree for 'Fat'; source reconciliation required
- table representations disagree for 'Brain'; source reconciliation required
- table representations disagree for 'Liver'; source reconciliation required
- table representations disagree for 'Heart'; source reconciliation required
- table representations disagree for 'Skin'; source reconciliation required
- table representations disagree for 'Muscle'; source reconciliation required
- table representations disagree for 'Rapidly perfused'; source reconciliation required
- table representations disagree for 'Slowly perfused'; source reconciliation required
- column 'label' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- table representations disagree for 'Metabolism (L/h/kg BW0.75)'; source reconciliation required
- column 'source' classified 'other' by the LLM but kept: the deterministic diagnostic-column test disagrees (a stratum column is a value column, not a statistic)
- table representations disagree for 'Nicotine in liver'; source reconciliation required
- table representations disagree for 'Fraction to cotinine'; source reconciliation required
- table representations disagree for 'Cotinine in liver'; source reconciliation required
- table representations disagree for 'Urinary clearance (L/h/kg BW0.75)'; source reconciliation required
- table representations disagree for 'Nicotine'; source reconciliation required
- table representations disagree for 'Cotinine'; source reconciliation required
- table representations disagree for 'Oral bioavailability'; source reconciliation required
- table representations disagree for 'Oral absorption rate (h−1)'; source reconciliation required
- table representations disagree for 'Concentration effect relationship'; source reconciliation required
- table representations disagree for 'First-order rate of loss of tolerance'; source reconciliation required
- table representations disagree for 'Tolerance ‘‘concentration’’'; source reconciliation required
- dropped unlinked row (NIL): 'Fat' — extend the ontology if this is a real PK parameter (source ['Tab2:row5:col2', 'Tab2:row18:col2'])
- dropped unlinked row (NIL): 'Brain' — extend the ontology if this is a real PK parameter (source ['Tab2:row6:col2'])
- dropped unlinked row (NIL): 'Liver' — extend the ontology if this is a real PK parameter (source ['Tab2:row7:col2', 'Tab2:row14:col2'])
- dropped unlinked row (NIL): 'Heart' — extend the ontology if this is a real PK parameter (source ['Tab2:row8:col2'])
- dropped unlinked row (NIL): 'Skin' — extend the ontology if this is a real PK parameter (source ['Tab2:row9:col2'])
- dropped unlinked row (NIL): 'Muscle' — extend the ontology if this is a real PK parameter (source ['Tab2:row10:col2', 'Tab2:row15:col2'])
- dropped unlinked row (NIL): 'Slowly perfused' — extend the ontology if this is a real PK parameter (source ['Tab2:row12:col2', 'Tab2:row17:col2'])
- unit_dimension_unknown: 'L/h/kg BW0.75' (CLm,norm/F)
- dropped unlinked row (NIL): 'Nicotine in liver' — extend the ontology if this is a real PK parameter (source ['Tab2:row20:col2'])
- dropped unlinked row (NIL): 'Fraction to cotinine' — extend the ontology if this is a real PK parameter (source ['Tab2:row21:col2'])
- dropped unlinked row (NIL): 'Cotinine in liver' — extend the ontology if this is a real PK parameter (source ['Tab2:row22:col2'])
- unit_dimension_unknown: 'L/h/kg BW0.75' (CLu)
- dropped unlinked row (NIL): 'Nicotine' — extend the ontology if this is a real PK parameter (source ['Tab2:row24:col2'])
- dropped unlinked row (NIL): 'Cotinine' — extend the ontology if this is a real PK parameter (source ['Tab2:row25:col2'])
- dropped unlinked row (NIL): 'Concentration effect relationship' — extend the ontology if this is a real PK parameter (source ['Tab2:row29:col2'])
- dropped unlinked row (NIL): 'First-order rate of loss of tolerance' — extend the ontology if this is a real PK parameter (source ['Tab2:row30:col2'])
- dropped unlinked row (NIL): 'Tolerance ‘‘concentration’’' — extend the ontology if this is a real PK parameter (source ['Tab2:row31:col2'])
- implicit units: 'Lung' → L/h (from the popPK convention: "The parameter label 'QH' (Hepatic blood flow) in a Physiological-Based Pharmacokinetic (PBPK) model represents a volumet")
- implicit units: 'Rapidly perfused' → L/h (from the popPK convention: "The parameter label 'Q' with a description of 'intercompartmental clearance' or blood flow to 'Rapidly perfused' tissues")
- apparent-ness (ontology-grounded): parameterization=apparent, measured_compound=Nicotine
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- status held at "Needs review" — not promoted
- gap-filled Q76 (V/F) from Ho_2024's review values (primary lacked it)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)
- skipped review gap-fill of TLAG: primary's parameterization (rate-constant / ka-only) does not use it

**Extraction notes:**
- table Tab2: representations disagree; selected evidence retained, not merged
- LLM selected parameter table(s) 2

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.5 (10/20 fields) | 10 |

<details><summary>10 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `model.parameterization` | apparent | mechanistic | mismatch |
| `gpt-oss-120b` | `parameters[fat]` |  | 0.50 | only_one_extracted |
| `gpt-oss-120b` | `parameters[fraction to cotinine]` |  | 0.80 | only_one_extracted |
| `gpt-oss-120b` | `parameters[liver]` |  | 2.00 | only_one_extracted |
| `gpt-oss-120b` | `parameters[lung].parameter_id` | Q369 | Q410 | mismatch |
| `gpt-oss-120b` | `parameters[metabolism].parameter_id` | Q375 | Q22 | mismatch |
| `gpt-oss-120b` | `parameters[nicotine in liver]` |  | 2.70 | only_one_extracted |
| `gpt-oss-120b` | `parameters[rapidly perfused]` | 1.50 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[skin]` |  | 1.50 | only_one_extracted |
| `gpt-oss-120b` | `parameters[tolerance ‘‘concentration’’]` |  | 0.0152 | only_one_extracted |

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
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['Tab2:row11:col2', 'Tab2:row16:col2'] |
| C5_dimension_Q369 | pass | [length] ** 3 / [time] |  | ['Tab2:row4:col2'] |
| C5_dimension_Q49 | pass | 1 / [time] |  | ['Tab2:row27:col2'] |
| C5_dimension_Q76 | pass | [length] ** 3 |  | ['Ho_2024:review'] |
| C7_apparent_coherence | fail | F==1, Fm==1, no molar corr. | absolute F=0.67 with apparent parameterization |  |
| C8_topology | pass |  |  |  |
| C9_phys_window_Q76 | fail | volume within physiological range | 0.00134 L | ['Ho_2024:review'] |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bnicotine%5D%20Nicotine_Rostami2022v2_reference&amp;body=Drug%3A%20nicotine%0ARecord%3A%20Nicotine_Rostami2022v2_reference%0APaper%3A%20Rostami_2022_2%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_nicotine%2FNicotine_Rostami2022v2_reference%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 15:57 UTC</sub>
