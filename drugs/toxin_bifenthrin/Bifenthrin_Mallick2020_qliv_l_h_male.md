<div class="pk-crumbs" data-crumbs="[{&quot;label&quot;:&quot;Toxins&quot;,&quot;href&quot;:&quot;toxins/README.md&quot;},{&quot;label&quot;:&quot;Pesticides&quot;,&quot;href&quot;:&quot;toxins/PEST.md&quot;},{&quot;label&quot;:&quot;Bifenthrin&quot;,&quot;href&quot;:&quot;drugs/toxin_bifenthrin/&quot;},{&quot;label&quot;:&quot;Mallick_2020 \u00b7 qliv_l_h_male&quot;}]"></div>
<div class="pk-recnav" data-items="[{&quot;id&quot;:&quot;Bifenthrin_Mohd2018_reference&quot;,&quot;label&quot;:&quot;Mohd_2018_reference&quot;,&quot;group&quot;:&quot;popPK&quot;,&quot;href&quot;:&quot;drugs/toxin_bifenthrin/Bifenthrin_Mohd2018_reference.md&quot;,&quot;status&quot;:&quot;Simulated&quot;,&quot;css&quot;:&quot;pk-badge--blue&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Akyeampong_2022_ALRI&quot;,&quot;label&quot;:&quot;Akyeampong_2022 \u00b7 ALRI&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/toxin_bifenthrin/pd_Akyeampong_2022_ALRI.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false},{&quot;id&quot;:&quot;pd_Akyeampong_2022_URI&quot;,&quot;label&quot;:&quot;Akyeampong_2022 \u00b7 URI&quot;,&quot;group&quot;:&quot;PD&quot;,&quot;href&quot;:&quot;drugs/toxin_bifenthrin/pd_Akyeampong_2022_URI.md&quot;,&quot;status&quot;:&quot;Needs review&quot;,&quot;css&quot;:&quot;pk-badge--orange&quot;,&quot;here&quot;:false}]"></div>

<div class="pk-tab-mark" data-tab="Information"></div>

# Bifenthrin — `Bifenthrin_Mallick2020_qliv_l_h_male`

> ## <span class="pk-badge pk-badge--red">Rejected</span>

> Bifenthrin's transit rate constant ktr is recorded with volume units (l/h) instead of reciprocal time (1/h), causing a dimension mismatch.

<div class="pk-model-meta" hidden drug="Bifenthrin" model-id="Bifenthrin_Mallick2020_qliv_l_h_male" status="rejected" stale="false" population="human males" measured-compound="Bifenthrin" parameterization="mechanistic" topology="1C"></div>

## Citation
Mallick P, Moreau M, Song G, Efremenko AY, Pendse SN, Creek MR et al. Development and Application of a Life-Stage Physiologically Based Pharmacokinetic (PBPK) Model to the Assessment of Internal Dose of Pyrethroids in Humans. Toxicological sciences : an official journal of the Society of Toxicology 173(1):86–99 (2020).
  ·  DOI: [10.1093/toxsci/kfz211](https://doi.org/10.1093/toxsci/kfz211)

## Population and dosing

**Population:** human males · condition healthy · age group mixed.

## Model

**Structure:** 1-compartment; no model was built for this record.  
**Parameterization:** mechanistic.  
**Parameters:** 4 extracted.  
**Availability:** No model was generated from this record.

## Parameters
> ⚠️ Status "Rejected": these are the values as extracted, **not verified**. Any model or simulator on the other tabs runs on these numbers.

<div class="pk-prov-rows" hidden data-keys="clh_bifenthrin q2_bifenthrin q_bifenthrin equation_variable_bifenthrin ktr_bifenthrin"></div>

| label | parameter | value | unit |
|---|---|---|---|
| 0.5 | CLH | 12.2 | l/h |
| 2 | Q2 | 18.3 | l/h |
| 5 | Q | 24.0 | l/h |
| 12 | equation variable | 38.3 | l/h |
| 19 | ktr | 49.9 | l/h |

<details class="pk-provenance"><summary>Parameter provenance: select a row of the table to trace its value from the paper to the model</summary><dbs-provenance srcurl="drugs/toxin_bifenthrin/Bifenthrin_Mallick2020_qliv_l_h_male/Bifenthrin_Mallick2020_qliv_l_h_male_provenance.json" list="off"></dbs-provenance></details>

<details class="pk-evidence"><summary>Evidence &amp; review</summary>

**Status and checks:** <span class="pk-badge pk-badge--red">Rejected</span> <span class="pk-badge pk-badge--red" title="re-read by gpt-oss-120b (not confirmed, agreement 0.538). Primary extraction retained.">cross-check: disputed</span>

<details class="legend">
<summary>Status and cross-check definitions</summary>
<table><thead><tr><th>Badge</th><th>Definition</th></tr></thead><tbody><tr><td><span class="pk-badge pk-badge--green">Curated (human-checked)</span></td><td>Authored or checked by a person against the paper.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces paper</span></td><td>The model built from the extracted parameters reproduces the paper's reported reference values; not human-verified.</td></tr><tr><td><span class="pk-badge pk-badge--green">Reproduces with caveats</span></td><td>Reproduces the paper's reference values, but an advisory check is open (for example, covariate scenarios not evaluated).</td></tr><tr><td><span class="pk-badge pk-badge--blue">Simulated</span></td><td>The model is built and runs, and no check contradicts it, but no value the paper reported was compared with its simulation (none reported, or none extracted). Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--neutral">Not simulated</span></td><td>Extracted and checked against closed-form rules, but no simulation has compared it with the paper yet. Not a verdict.</td></tr><tr><td><span class="pk-badge pk-badge--orange">Needs review</span></td><td>Incomplete, inconsistent or implausible extraction, or a failed replication; the values are unverified.</td></tr><tr><td><span class="pk-badge pk-badge--red">Rejected</span></td><td>Not accepted; the values are shown for inspection only.</td></tr><tr><td><span class="pk-badge pk-badge--stale">stale</span></td><td>Reviewed before the paper was last screened; a new review is pending, so the status comes from the automatic checks.</td></tr><tr><td><span class="pk-badge pk-badge--green">cross-checked ✓</span></td><td>All responding readers agree on all compared fields; fractions indicate agreeing/total readers.</td></tr><tr><td><span class="pk-badge pk-badge--orange">cross-check: partial</span></td><td>At least one non-structural discrepancy or incomplete reader agreement.</td></tr><tr><td><span class="pk-badge pk-badge--red">cross-check: disputed</span></td><td>At least one structural-parameter discrepancy; primary extraction retained pending review.</td></tr><tr><td><span class="pk-badge pk-badge--species">rat</span></td><td>Non-human or in-vitro evidence; parameters and simulations describe the stated experimental system.</td></tr></tbody></table>
<p><small><b>Status</b> reports validation and review outcomes; <b>cross-check</b> reports agreement between independent extractions. Agreement does not establish plausibility, model validity, or clinical applicability.</small></p>
</details>

### Reviewer guidance

**Bifenthrin's transit rate constant ktr is recorded with volume units (l/h) instead of reciprocal time (1/h), causing a dimension mismatch.**

The transit rate constant ktr is assigned a value of 49.9 l/h, but a rate constant requires reciprocal time units. A reported unit could not be converted to SI, so the parameter lacked a valid standard value for the model. Extracted — bifenthrin: CLH 12.2 l/h, Q2 18.3 l/h, Q 24 l/h, ktr 49.9 l/h.

A second, independent reading of the paper (`gpt-oss-120b`) disagrees on `parameters[0.5].parameter_id`: this record has Q25, the second reading Q22; it also differs on 5 more fields. That field shapes the model, so the record is marked disputed.

<sub>reviewed by qwen3.8-27b</sub>

### All parameter columns

| label (paper) | Q-code · name | value | unit | value_si | unit_si | unit_canonical | link | source |
|---|---|---|---|---|---|---|---|---|
| 0.5 | `Q25` · CLH | 12.2 | l/h | 3.389e-06 | m3/s | l/h | llm (0.6) | kfz211-T2:row2:col1 |
| 2 | `Q99` · Q2 | 18.3 | l/h | 5.083e-06 | m3/s | l/h | llm (0.6) | kfz211-T2:row3:col1 |
| 5 | `Q30` · Q | 24.0 | l/h | 6.667e-06 | m3/s | l/h | llm (0.6) | kfz211-T2:row4:col1 |
| 12 | `Q900` · equation variable | 38.3 | l/h |  |  | l/h | llm (0.6) | kfz211-T2:row5:col1 |
| 19 | `Q306` · ktr | 49.9 | l/h |  |  | l/h | pd_twin_relink (0.6) | kfz211-T2:row6:col1 |

<details class="legend">
<summary>Parameter definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>label (paper)</code></td><td>Verbatim source label (label_verbatim).</td></tr><tr><td><code>Q-code · name</code></td><td>Matched ontology identifier and parameter name; e.g. Q22: clearance, Q27: CL/F, Q49: ka.</td></tr><tr><td><code>value</code></td><td>Reported parameter estimate.</td></tr><tr><td><code>unit</code></td><td>Verbatim source unit (unit_verbatim).</td></tr><tr><td><code>value_si</code></td><td>Normalised estimate in SI base units, 4 significant figures; absent when unit conversion is unavailable.</td></tr><tr><td><code>unit_si</code></td><td>SI unit of value_si (m3/s for a clearance, m3 for a volume, 1/s for a rate constant, s for a time).</td></tr><tr><td><code>unit_canonical</code></td><td>Canonical unit associated with the parameter's Q-code.</td></tr><tr><td><code>link</code></td><td>Ontology-mapping method and confidence. exact/boundary/fuzzy/tv_prefix/caption_compartment/special_case: deterministic; llm/llm_confirmed/llm_corrected: LLM-assisted; review/review_gapfill: secondary-review source; boundary_relink: corrected mapping.</td></tr><tr><td><code>source</code></td><td>Source location: colN (table column), other_prose (text), review (secondary source), or pgx (PGx record).</td></tr><tr><th colspan="2" style="text-align:left;padding-top:10px">placeholders</th></tr><tr><td><code>(empty cell)</code></td><td>Not recorded; not equivalent to zero. A column empty in every row is not shown.</td></tr><tr><td><code>—</code></td><td>Not applicable or not displayed.</td></tr><tr><td><code>not verified</code></td><td>Record not accepted; displayed estimates remain unverified.</td></tr></tbody></table>
</details>

## Departures & gaps

**Interpretation flags:**
- relinked '19' Q338 → Q306 — same-named PK parameter preferred over the PD code in a popPK record
- unit_dimension_mismatch: '19' → Q306 (unit '[length] ** 3 / [time]' vs ontology '1 / [time]') — route to review
- dropped unlinked row (NIL): '25' — extend the ontology if this is a real PK parameter (source ['kfz211-T2:row7:col1'])
- apparent-ness (ontology-grounded): parameterization=mechanistic, measured_compound=Bifenthrin
- held at status:extracted — NIL link or unit issue (mismatch/unknown/normalisation-failed) present
- structure disagreement: deterministic 1C vs LLM 2C — review compartment count
- status held at "Needs review" — not promoted
- population split: 'qliv (l/h) / male' subgroup of Mallick_2020 (paper reports 4 populations: bifenthrin hepatic clint vivo (l/h) / male, cpm hepatic clint_vivo (l/h) / male, dlm hepatic clint_vivo (l/h) / male, qliv (l/h) / male)
- skipped review gap-fill of V2: primary is 1C (peripheral family needs ≥2C)

**Extraction notes:**
- LLM selected parameter table(s) 2
- toxin: the located table(s) gave no kinetic value — 10 record(s) read from the paper's prose

## Validation

**Cross-check (independent readings):** <span class="pk-badge pk-badge--red">cross-check: disputed</span>  
Primary extraction: `qwen3.8:27b-mtp-q8_0`; retained regardless of cross-check verdict.

| second reader | verdict | agreement | disagreements |
|---|---|---|---|
| `gpt-oss-120b` | not confirmed | 0.538 (7/13 fields) | 6 |

<details><summary>6 field discrepancies</summary>

| second reader | field | first reading | second reading | agreement |
|---|---|---|---|---|
| `gpt-oss-120b` | `parameters[0.5].parameter_id` | Q25 | Q22 | mismatch |
| `gpt-oss-120b` | `parameters[12].parameter_id` | Q900 | Q30 | mismatch |
| `gpt-oss-120b` | `parameters[19]` | 49.9 |  | only_one_extracted |
| `gpt-oss-120b` | `parameters[25]` |  | 50.7 | only_one_extracted |
| `gpt-oss-120b` | `parameters[2].parameter_id` | Q99 | Q3 | mismatch |
| `gpt-oss-120b` | `parameters[5]` | 24.0 |  | only_one_extracted |

</details>

<details class="legend">
<summary>Cross-check definitions</summary>
<table><thead><tr><th>Field</th><th>Definition</th></tr></thead><tbody><tr><td><code>second reader</code></td><td>Additional extraction model; the default uses a different model family. Multiple readers are supported.</td></tr><tr><td><code>agreement</code></td><td>Proportion of compared fields in agreement.</td></tr><tr><td><code>verdict</code></td><td>confirmed: full agreement; partly confirmed: non-structural discrepancy; not confirmed: structural discrepancy; primary re-run: hinted retry after an empty primary extraction.</td></tr><tr><td><code>combined</code></td><td>Confirmed only when all responding readers agree; a structural discrepancy makes the result disputed.</td></tr><tr><td><code>kept</code></td><td>Primary extraction retained; discrepancies require review rather than automatic replacement.</td></tr></tbody></table>
</details>


**Scholar closed-form checks:**

| check | status | expected | obtained | source |
|---|---|---|---|---|
| C0_has_structural_params | pass |  | 4 |  |
| C0b_disposition_core | fail |  |  |  |
| C5_dimension_Q25 | pass | [length] ** 3 / [time] |  | ['kfz211-T2:row2:col1'] |
| C5_dimension_Q30 | pass | [length] ** 3 / [time] |  | ['kfz211-T2:row4:col1'] |
| C5_dimension_Q306 | fail | 1 / [time] | l/h ([length] ** 3 / [time]) | ['kfz211-T2:row6:col1'] |
| C5_dimension_Q99 | pass | [length] ** 3 / [time] |  | ['kfz211-T2:row3:col1'] |
| C8_topology | pass |  |  |  |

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
<sub>Research data extracted by software from published papers; not clinically validated and not for dosing decisions. <a href="#/issues?title=%5Bbifenthrin%5D%20Bifenthrin_Mallick2020_qliv_l_h_male&amp;body=Drug%3A%20bifenthrin%0ARecord%3A%20Bifenthrin_Mallick2020_qliv_l_h_male%0APaper%3A%20Mallick_2020%0APage%3A%20https%3A%2F%2Fpharmacolibrary.github.io%2F%23%2Fdrugs%2Ftoxin_bifenthrin%2FBifenthrin_Mallick2020_qliv_l_h_male%0ABuild%3A%20scholarv2%0A%0AWhat%20is%20wrong%3A%0A">Report a problem with this record</a></sub>  
<sub>Pharmacolibrary · extracted 2026-12-06 03:24 UTC</sub>
